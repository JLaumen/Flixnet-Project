/*
Handles database connections and database migrations.
 */

import pg from "pg";
import fs from "fs";
import config from "./config.mjs";

const DB_VERSION = 3; // Target database version

const pool = new pg.Pool(config.db);

// The database contains a table db_version with a single integer in it. This number is used to determine whether
// we have added new tables in the meantime in one of the files in the sql directory. This way, we don't have to
// drop all tables in the database to make modifications to the database schema.
(async () => {
  const client = await pool.connect();

  try {
    let upgrading = true;
    while (upgrading) {
      await client.query("BEGIN");

      // Assume that the database is uninitialised
      let currentVersion = 0;

      // Check if the db_version table exists, and if it does, read the current database version
      let result = await client.query("SELECT EXISTS (SELECT * FROM information_schema.tables WHERE table_name = 'db_version')");
      if (result.rows[0].exists) {
        result = await client.query("SELECT version FROM db_version");
        if (result.rows.length !== 0) currentVersion = result.rows[0].version;
      }

      if (currentVersion > DB_VERSION) { // noinspection ExceptionCaughtLocallyJS
        throw new Error(`Found a higher database version (${currentVersion}) than supported (${DB_VERSION})`);
      } else if (currentVersion < DB_VERSION) {
        // Upgrade database
        const sql = fs.readFileSync(new URL(`./sql/${currentVersion}.sql`, import.meta.url)).toString();
        await client.query(sql);
      } else {
        // DB versions match, so stop upgrading
        upgrading = false;
      }

      await client.query("COMMIT");
    }
  } catch (e) {
    await client.query("ROLLBACK");
    throw e;
  } finally {
    client.release();
  }
})();

export const query = (text, params, callback) => pool.query(text, params, callback);
export const connect = callback => pool.connect(callback)

export default {query, connect};
