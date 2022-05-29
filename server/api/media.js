import express from "express";
import tmdb from "../tmdb.js";

const router = new express.Router();

router.get("/film/:film", (req, res) => {
  if (req.params.film === "now_playing") {
    tmdb.getNowPlayingFilms().then(films => res.status(200).json(films));
  } else if (req.params.film === "upcoming") {
    tmdb.getUpcomingFilms().then(films => res.status(200).json(films));
  } else if (req.params.film === "upcoming") {
    tmdb.getUpcomingFilms().then(films => res.status(200).json(films));
  } else if (req.params.film === "upcoming") {
    tmdb.getUpcomingFilms().then(films => res.status(200).json(films));
  } else {
    tmdb.getFilm(req.params.film).then(film => res.status(200).json(film));
  }
});

router.get("/series/:series", (req, res) => {
  if (req.params.series === "on_the_air") {
    tmdb.getOnTheAirSeries().then(series => res.status(200).json(series));
  } else if (req.params.series === "popular") {
    tmdb.getPopularSeries().then(series => res.status(200).json(series));
  } else if (req.params.series === "top_rated") {
    tmdb.getTopRatedSeries().then(series => res.status(200).json(series));
  } else {
    tmdb.getSeries(req.params.series).then(series => res.status(200).send(series));
  }
});

router.get("/genre/film", (req, res) => {
  tmdb.getFilmGenres().then(genres => res.status(200).json({genres}));
});

router.get("/genre/series", (req, res) => {
  tmdb.getSeriesGenres().then(genres => res.status(200).json({genres}));
});

export default router;
