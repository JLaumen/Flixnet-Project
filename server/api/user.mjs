/*
Endpoints for querying other users' profiles and watchlists
 */

import express from "express";
import db from "../db.mjs";
import {getFilm, getSeries} from "../tmdb.mjs";
import useLogin from "../middleware/useLogin.mjs";
import requireFields from "../middleware/requireFields.mjs";

const router = new express.Router();

// Get user information. If authenticated, also return if user follows this user
router.get("/:username", useLogin(false), (req, res) => {
  let followingQuery = "";
  let params = [req.params.username];

  // if the user is logged in, insert an extra part into the query
  if (req.user) {
    followingQuery = ", EXISTS(SELECT * FROM followers WHERE (followers.uid, followers.followee) = ($2::uuid, logins.uid))";
    params.push(req.user.uid);
  }
  db.query(`SELECT *${followingQuery} FROM logins LEFT JOIN profiles ON logins.uid = profiles.uid WHERE login_name = $1`, params)
      .then(r => {
        if (r.rows.length === 0) {
          res.status(404).send();
          return;
        }
        res.status(200).json({
          username: r.rows[0]["login_name"],
          display_name: r.rows[0]["display_name"],
          following: "exists" in r.rows[0] ? r.rows[0]["exists"] : undefined
        });
      });
});

// Set whether authenticated user is following this user
router.post("/:username/follow", useLogin(true), requireFields("follow"), (req, res) => {
  db.connect((err, client, release) => {
    if (err) {
      res.status(500).send();
      return;
    }

    (async () => {
      try {
        await client.query("BEGIN");
        // Get uid for followee
        let result = await client.query("SELECT uid FROM logins WHERE login_name = $1", [req.params.username]);
        if (result.rows.length === 0) {
          res.status(404).send();
          return;
        }

        // prevent following yourself
        if (result.rows[0].uid === req.user.uid) {
          res.status(400).send();
          return;
        }

        if (req.body.follow === "true") {
          await client.query("INSERT INTO followers (uid, followee) VALUES ($1::uuid, $2::uuid) ON CONFLICT (uid, followee) DO NOTHING",
              [req.user.uid, result.rows[0].uid]);
        } else {
          // Remove followee
          await client.query("DELETE FROM followers WHERE (uid, followee) = ($1::uuid, $2::uuid)",
              [req.user.uid, result.rows[0].uid]);
        }
        await client.query("COMMIT");
      } catch {
        res.status(500).send();
        return;
      } finally {
        release();
      }

      res.status(204).send();
    })();
  });
});

// Get user's followers
router.get("/:username/followers", useLogin(false), (req, res) => {
  let followingQuery = "";
  let params = [req.params.username];

  // if the user is logged in, insert an extra part into the query
  if (req.user) {
    followingQuery = ", EXISTS(SELECT * FROM followers WHERE (followers.uid, followers.followee) = ($2::uuid, la.uid))";
    params.push(req.user.uid);
  }

  db.query(`SELECT la.login_name, display_name${followingQuery} FROM followers, logins lb, logins la LEFT JOIN profiles ON la.uid = profiles.uid WHERE followers.uid = la.uid AND followee = lb.uid AND lb.login_name = $1`, params)
      .then(r => {
        res.status(200).json({followers: r.rows.map(row => ({
            username: row["login_name"],
            display_name: row["display_name"],
            following: "exists" in row ? row["exists"] : undefined
          }))});
      }).catch(() => res.status(500).send());
});

// Get users followed by this user
router.get("/:username/following", useLogin(false), (req, res) => {
  let followingQuery = "";
  let params = [req.params.username];

  // if the user is logged in, insert an extra part into the query
  if (req.user) {
    followingQuery = ", EXISTS(SELECT * FROM followers WHERE (followers.uid, followers.followee) = ($2::uuid, lb.uid))";
    params.push(req.user.uid);
  }

  db.query(`SELECT lb.login_name, display_name${followingQuery} FROM followers, logins la, logins lb LEFT JOIN profiles ON lb.uid = profiles.uid WHERE followers.uid = la.uid AND followee = lb.uid AND la.login_name = $1`, params)
      .then(r => {
        res.status(200).json({following: r.rows.map(row => ({
            username: row["login_name"],
            display_name: row["display_name"],
            following: "exists" in row ? row["exists"] : undefined
          }))});
      }).catch(() => res.status(500).send());
});

// Get this user's film watchlist
router.get("/:username/watchlist/film", (req, res) => {
  db.query("SELECT fid FROM film_watchlists NATURAL JOIN logins WHERE login_name = $1 ORDER BY created_at DESC", [req.params.username])
      .then((result => Promise.all(result.rows.map(row => getFilm(row.fid)))))
      .then(films => res.status(200).json(
          {watchlist: films}
      ))
      .catch(() => res.sendStatus(500));
});

// Get this user's series watchlist
router.get("/:username/watchlist/series", (req, res) => {
  db.query("SELECT sid FROM series_watchlists NATURAL JOIN logins WHERE login_name = $1 ORDER BY created_at DESC", [req.params.username])
      .then((result => Promise.all(result.rows.map(row => getSeries(row.sid)))))
      .then(series => res.status(200).json(
          {watchlist: series}
      ))
      .catch(() => res.sendStatus(500));
});

export default router;
