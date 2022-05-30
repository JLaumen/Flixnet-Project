import express from "express";
import requireFields from "../middleware/requireFields.mjs";
import db from "../db.mjs";
import {getFilm, getSeries} from "../tmdb.mjs";

const router = new express.Router();

router.get("/", (req, res) => {
  res.status(200).json({username: req.params.username});
});

router.post("/", (req, res) => {
  res.status(200).json({});
});

router.get("/watchlist/film", (req, res) => {
  db.query("SELECT fid FROM film_watchlists WHERE uid = $1::uuid ORDER BY created_at DESC", [req.user.uid])
      .then((result => Promise.all(result.rows.map(row => getFilm(row.fid)))))
      .then(films => res.status(200).json(
          {watchlist: films}
      ))
      .catch(() => res.sendStatus(500));
});
router.get("/watchlist/series", (req, res) => {
  db.query("SELECT sid FROM series_watchlists WHERE uid = $1::uuid ORDER BY created_at DESC", [req.user.uid])
      .then((result => Promise.all(result.rows.map(row => getSeries(row.sid)))))
      .then(series => res.status(200).json(
          {watchlist: series}
      ))
      .catch(() => res.sendStatus(500));
});

// TODO: check if id is valid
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
