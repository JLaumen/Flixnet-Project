import fetch from "node-fetch";
import config from "./config.js";

const API_KEY = process.env.TMDB_KEY ? process.env.TMDB_KEY : config.TMDBKey;
if (!API_KEY) throw new Error("No TMDB API key provided");

const tmdb_fetch = async (endpoint, params, init) => {
  return (await fetch(`https://api.themoviedb.org/3${endpoint}?api_key=${API_KEY}&${new URLSearchParams(params)}`, init))
      .json();
}

export const getFilm = async (id) => {
  return tmdb_fetch("/movie/" + id, {"append_to_response": "credits,videos"});
}

export const getSeries = (id) => {
  return tmdb_fetch("/tv/" + id, {"append_to_response": "credits,videos"});
}

export default {getFilm, getSeries};
