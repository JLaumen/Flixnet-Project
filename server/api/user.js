import express from "express";
import db from "../db.js";

const router = new express.Router();

router.get("/:username", (req, res) => {
  db.query("SELECT * FROM logins NATURAL JOIN profiles WHERE login_name = $1", [req.params.username])
      .then(r => {
        if (r.rows.length === 0) {
          res.sendStatus(404);
          return;
        }
        res.status(200).json({
          username: r.rows[0]["login_name"],
          displayName: r.rows[0]["display_name"]
        });
      });
});

router.get("/:username/watchlist/film", (req, res) => {
  db.query("SELECT fid FROM film_watchlists NATURAL JOIN logins WHERE login_name = $1 ORDER BY created_at DESC", [req.params.username])
      .then(result => res.status(200).json(
          {watchlist: result.rows.map(row => ({id: row.fid}))}
      ))
      .catch(() => res.sendStatus(500));
});
router.get("/:username/watchlist/series", (req, res) => {
  db.query("SELECT sid FROM series_watchlists NATURAL JOIN logins WHERE login_name = $1 ORDER BY created_at DESC", [req.params.username])
      .then(result => res.status(200).json(
          {watchlist: result.rows.map(row => ({id: row.sid}))}
      ))
      .catch(() => res.sendStatus(500));
});

export default router;
