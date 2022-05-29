const express = require("express");
const db = require("../db");

const router = new express.Router();

router.get("/:username", (req, res) => {
  res.status(200).json({username: req.params.username});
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

module.exports = router;
