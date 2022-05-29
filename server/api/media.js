import express from "express";
import tmdb from "../tmdb.js";
import useLogin from "../middleware/useLogin.js";
import db from "../db.js";

const router = new express.Router();

router.get("/film/:film", useLogin(false), (req, res) => {
  if (req.params.film === "now_playing") {
    tmdb.getNowPlayingFilms().then(films => res.status(200).json(films));
  } else if (req.params.film === "upcoming") {
    tmdb.getUpcomingFilms().then(films => res.status(200).json(films));
  } else if (req.params.film === "popular") {
    tmdb.getPopularFilms().then(films => res.status(200).json(films));
  } else if (req.params.film === "top_rated") {
    tmdb.getTopRatedFilms().then(films => res.status(200).json(films));
  } else {
    tmdb.getFilm(req.params.film).then(film => {
      if (req.user) {
        return db.query("SELECT EXISTS(SELECT * FROM film_watchlists WHERE (uid, fid) = ($1::uuid, $2))", [req.user.uid, film.id])
            .then(r => ({...film, watchlist: r.rows[0].exists}));
      }
      return film;
    }).then(film => res.status(200).json(film));
  }
});

router.get("/series/:series", useLogin(false), (req, res) => {
  if (req.params.series === "on_the_air") {
    tmdb.getOnTheAirSeries().then(series => res.status(200).json(series));
  } else if (req.params.series === "popular") {
    tmdb.getPopularSeries().then(series => res.status(200).json(series));
  } else if (req.params.series === "top_rated") {
    tmdb.getTopRatedSeries().then(series => res.status(200).json(series));
  } else {
    tmdb.getSeries(req.params.series).then(series => {
      if (req.user) {
        return db.query("SELECT EXISTS(SELECT * FROM film_watchlists WHERE (uid, fid) = ($1::uuid, $2))", [req.user.uid, series.id])
            .then(r => ({...series, watchlist: r.rows[0].exists}));
      }
      return series;
    }).then(series => res.status(200).json(series));
  }
});

router.get("/genre/film", (req, res) => {
  tmdb.getFilmGenres().then(genres => res.status(200).json({genres}));
});

router.get("/genre/series", (req, res) => {
  tmdb.getSeriesGenres().then(genres => res.status(200).json({genres}));
});

export default router;
