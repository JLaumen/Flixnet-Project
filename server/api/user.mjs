import express from "express";
import db from "../db.mjs";
import {getFilm, getSeries} from "../tmdb.mjs";

const router = new express.Router();

router.get("/:username", (req, res) => {
  db.query("SELECT * FROM logins LEFT JOIN profiles ON logins.uid = profiles.uid WHERE login_name = $1", [req.params.username])
      .then(r => {
        if (r.rows.length === 0) {
          res.sendStatus(404);
          return;
        }
        res.status(200).json({
          username: r.rows[0]["login_name"],
          display_name: r.rows[0]["display_name"]
        });
      });
});

router.get("/:username/watchlist/film", (req, res) => {
  db.query("SELECT fid FROM film_watchlists NATURAL JOIN logins WHERE login_name = $1 ORDER BY created_at DESC", [req.params.username])
      .then((result => Promise.all(result.rows.map(row => getFilm(row.fid)))))
      .then(films => res.status(200).json(
          {watchlist: films}
      ))
      .catch(() => res.sendStatus(500));
});
router.get("/:username/watchlist/series", (req, res) => {
  db.query("SELECT sid FROM series_watchlists NATURAL JOIN logins WHERE login_name = $1 ORDER BY created_at DESC", [req.params.username])
      .then((result => Promise.all(result.rows.map(row => getSeries(row.sid)))))
      .then(series => res.status(200).json(
          {watchlist: series}
      ))
      .catch(() => res.sendStatus(500));
});

export default router;
