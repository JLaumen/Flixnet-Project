import express from "express";
import tmdb from "../tmdb.mjs";
import useLogin from "../middleware/useLogin.mjs";

const router = new express.Router();

router.get("/film/:film", useLogin(false), (req, res) => {
  if (req.params.film === "now_playing") {
    tmdb.getNowPlayingFilms(req.user).then(films => res.status(200).json(films));
  } else if (req.params.film === "upcoming") {
    tmdb.getUpcomingFilms(req.user).then(films => res.status(200).json(films));
  } else if (req.params.film === "popular") {
    tmdb.getPopularFilms(req.user).then(films => res.status(200).json(films));
  } else if (req.params.film === "top_rated") {
    tmdb.getTopRatedFilms(req.user).then(films => res.status(200).json(films));
  } else {
    tmdb.getFilm(req.params.film, req.user).then(film => res.status(200).json(film));
  }
});

router.get("/film/search/:keyword", (req, res) => {
  tmdb.getSearchFilms(req.params.keyword, req.user).then(films => res.status(200).json(films));
});

router.get("/series/:series", useLogin(false), (req, res) => {
  if (req.params.series === "on_the_air") {
    tmdb.getOnTheAirSeries(req.user).then(series => res.status(200).json(series));
  } else if (req.params.series === "popular") {
    tmdb.getPopularSeries(req.user).then(series => res.status(200).json(series));
  } else if (req.params.series === "top_rated") {
    tmdb.getTopRatedSeries(req.user).then(series => res.status(200).json(series));
  } else {
    tmdb.getSeries(req.params.series, req.user).then(series => res.status(200).json(series));
  }
});

router.get("/series/search/:keyword", (req, res) => {
  tmdb.getSearchSeries(req.params.keyword, req.user).then(series => res.status(200).json(series));
});

router.get("/genre/film", (req, res) => {
  tmdb.getFilmGenres().then(genres => res.status(200).json({genres}));
});

router.get("/genre/series", (req, res) => {
  tmdb.getSeriesGenres().then(genres => res.status(200).json({genres}));
});

export default router;
