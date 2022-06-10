/*
Code for querying the TMDB APIs
 */

import fetch from "node-fetch";
import config from "./config.mjs";
import db from "./db.mjs";

const API_KEY = process.env.TMDB_KEY ? process.env.TMDB_KEY : config.TMDBKey;
if (!API_KEY) throw new Error("No TMDB API key provided");

// Wrapper around fetch to automatically include api key
const tmdbFetch = async (endpoint, params, init) => {
  return (await fetch(`https://api.themoviedb.org/3${endpoint}?api_key=${API_KEY}&${new URLSearchParams(params)}`, init))
      .json();
};

// If user is provided, mark watchlisted films in items as such
const watchlistItems = async (type, items, user) => {
  if (!user) return items;

  const NAMES = {
    film: {col: "fid", table: "film_watchlists"},
    series: {col: "sid", table: "series_watchlists"}
  };

  let table = NAMES[type].table;
  let col = NAMES[type].col;
  let res = await db.query(`SELECT array(SELECT ${col} FROM ${table} WHERE uid = $1::uuid AND ${col} = ANY($2))`,
      [user.uid, items.results.map(item => item.id)]);
  items.results = items.results.map(item => ({
    ...item,
    watchlist: res.rows[0].array.includes(item.id)
  }));
  return items;
}

// Get a single film
export const getFilm = async (id, user) => {
  let film = await tmdbFetch("/movie/" + id, {"append_to_response": "credits,videos,similar,watch/providers"});
  if (!user) return film;
  let res = await db.query("SELECT EXISTS(SELECT * FROM film_watchlists WHERE (uid, fid) = ($1::uuid, $2))", [user.uid, film.id]);
  return {...film, watchlist: res.rows[0].exists};
};

// "Now Playing" from TBDB
export const getNowPlayingFilms = (page, user) => {
  return tmdbFetch("/movie/now_playing", {page: page})
      .then(res => watchlistItems("film", res, user));
};

// "Upcoming" from TBDB
export const getUpcomingFilms = (page, user) => {
  return tmdbFetch("/movie/upcoming", {page: page})
      .then(res => watchlistItems("film", res, user));
};

// "Popular" from TBDB
export const getPopularFilms = (page, user) => {
  return tmdbFetch("/movie/popular", {page: page})
      .then(res => watchlistItems("film", res, user));
};

// "Top Rated" from TBDB
export const getTopRatedFilms = (page, user) => {
  return tmdbFetch("/movie/top_rated", {page: page})
      .then(res => watchlistItems("film", res, user));
};

// Search films on TMDB
export const getSearchFilms = async (page, keyword, user) => {
  return tmdbFetch("/search/movie", {query: keyword, page: page})
      .then(res => watchlistItems("film", res, user));
};

// Get a single series
export const getSeries = async (id, user) => {
  let series = await tmdbFetch("/tv/" + id, {"append_to_response": "credits,videos,similar,watch/providers"});
  if (!user) return series;
  let res = await db.query("SELECT EXISTS(SELECT * FROM series_watchlists WHERE (uid, sid) = ($1::uuid, $2))", [user.uid, series.id]);
  return {...series, watchlist: res.rows[0].exists};
}

// "On the air" on TMDB
export const getOnTheAirSeries = (page, user) => {
  return tmdbFetch("/tv/on_the_air", {page: page})
      .then(res => watchlistItems("film", res, user));
};

// "Popular" on TMDB
export const getPopularSeries = (page, user) => {
  return tmdbFetch("/tv/popular", {page: page})
      .then(res => watchlistItems("film", res, user));
};

// "Top rated" on TMDB
export const getTopRatedSeries = (page, user) => {
  return tmdbFetch("/tv/top_rated", {page: page})
      .then(res => watchlistItems("film", res, user));
};

// Search on TMDB
export const getSearchSeries = async (page, keyword, user) => {
  return tmdbFetch("/search/tv", {query: keyword, page: page})
      .then(res => watchlistItems("film", res, user));
};

// Genres from TMDB
export const getFilmGenres = () => {
  return tmdbFetch("/genre/movie/list").then(res => res.genres);
};
export const getSeriesGenres = () => {
  return tmdbFetch("/genre/tv/list").then(res => res.genres);
};

export default {getFilm, getSeries, getNowPlayingFilms, getPopularFilms, getTopRatedFilms, getUpcomingFilms, getSearchFilms, getPopularSeries, getOnTheAirSeries, getTopRatedSeries, getSearchSeries, getFilmGenres, getSeriesGenres};
