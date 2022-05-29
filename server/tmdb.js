import fetch from "node-fetch";
import config from "./config.js";

const API_KEY = process.env.TMDB_KEY ? process.env.TMDB_KEY : config.TMDBKey;
if (!API_KEY) throw new Error("No TMDB API key provided");

const tmdbFetch = async (endpoint, params, init) => {
  return (await fetch(`https://api.themoviedb.org/3${endpoint}?api_key=${API_KEY}&${new URLSearchParams(params)}`, init))
      .json();
};

export const getFilm = (id) => {
  return tmdbFetch("/movie/" + id, {"append_to_response": "credits,videos"});
};

export const getNowPlayingFilms = () => {
  return tmdbFetch("/movie/now_playing");
};
export const getUpcomingFilms = () => {
  return tmdbFetch("/movie/upcoming");
};
export const getPopularFilms = () => {
  return tmdbFetch("/movie/popular");
};
export const getTopRatedFilms = () => {
  return tmdbFetch("/movie/top_rated");
};

export const getSeries = (id) => {
  return tmdbFetch("/tv/" + id, {"append_to_response": "credits,videos"});
}
export const getOnTheAirSeries = () => {
  return tmdbFetch("/tv/on_the_air");
};
export const getPopularSeries = () => {
  return tmdbFetch("/tv/popular");
};
export const getTopRatedSeries = () => {
  return tmdbFetch("/tv/top_rated");
};

export const getFilmGenres = () => {
  return tmdbFetch("/genre/movie/list").then(res => res.genres);
};
export const getSeriesGenres = () => {
  return tmdbFetch("/genre/tv/list").then(res => res.genres);
};

export default {getFilm, getSeries, getNowPlayingFilms, getPopularFilms, getTopRatedFilms, getUpcomingFilms, getPopularSeries, getOnTheAirSeries, getTopRatedSeries, getFilmGenres, getSeriesGenres};
