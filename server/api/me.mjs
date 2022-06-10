/*
API endpoints for getting and updating account data and own watchlists
 */

import express from "express";
import requireFields from "../middleware/requireFields.mjs";
import db from "../db.mjs";
import {getFilm, getSeries} from "../tmdb.mjs";

const router = new express.Router();

router.get("/", (req, res) => {
  db.query("SELECT * FROM logins LEFT JOIN profiles ON logins.uid = profiles.uid WHERE logins.uid = $1", [req.user.uid])
      .then(r => {
        if (r.rows.length === 0) {
          res.status(500).send();
          return;
        }
        res.status(200).json({
          username: r.rows[0]["login_name"],
          display_name: r.rows[0]["display_name"]
        });
      });
});

// Set user profile
router.post("/", (req, res) => {
  db.connect((err, client, release) => {
    if (err) {
      res.status(500).send();
      return;
    }

    (async () => {
      try {
        await client.query("BEGIN");
        let promises = [];

        if ("display_name" in req.body) {
          let name = req.body.display_name || null; // remove name if an empty string was provided
          promises.push(client.query("INSERT INTO profiles (uid, display_name) VALUES ($1::uuid, $2) ON CONFLICT (uid) DO UPDATE SET display_name=excluded.display_name",
              [req.user.uid, name]));
        }

        await Promise.all(promises);

        await client.query("COMMIT");
      } catch {
        res.status(500).send();
        await client.query("ROLLBACK");
        return;
      }
      release();
      res.status(204).send();
    })();
  });
});

// Get personal film watchlist
router.get("/watchlist/film", (req, res) => {
  db.query("SELECT fid FROM film_watchlists WHERE uid = $1::uuid ORDER BY created_at DESC", [req.user.uid])
      .then((result => Promise.all(result.rows.map(row => getFilm(row.fid)))))
      .then(films => res.status(200).json(
          {watchlist: films}
      ))
      .catch(() => res.sendStatus(500));
});

// Get personal series watchlist
router.get("/watchlist/series", (req, res) => {
  db.query("SELECT sid FROM series_watchlists WHERE uid = $1::uuid ORDER BY created_at DESC", [req.user.uid])
      .then((result => Promise.all(result.rows.map(row => getSeries(row.sid)))))
      .then(series => res.status(200).json(
          {watchlist: series}
      ))
      .catch(() => res.sendStatus(500));
});

// Add or remove media from watchlist
router.post("/watchlist", requireFields("type", "id", "watchlist"), (req, res) => {
  let query;
  switch (req.body.type) {
    case "film":
      if (req.body.watchlist === "true") {
        query = "INSERT INTO film_watchlists (uid, fid) VALUES ($1::uuid, $2) ON CONFLICT DO NOTHING"
      } else {
        query = "DELETE FROM film_watchlists WHERE (uid, fid) = ($1::uuid, $2)"
      }
      break;
    case "series":
      if (req.body.watchlist === "true") {
        query = "INSERT INTO series_watchlists (uid, sid) VALUES ($1::uuid, $2) ON CONFLICT DO NOTHING"
      } else {
        query = "DELETE FROM series_watchlists WHERE (uid, sid) = ($1::uuid, $2)"
      }
      break;
    default:
      res.sendStatus(400);
      return;
  }
  db.query(query, [req.user.uid, req.body.id])
      .then(() => res.status(200).json(({type: req.body.type, id: req.body.id, watchlist: req.body.watchlist === "true"})))
      .catch(() => res.sendStatus(500));
});

export default router;
