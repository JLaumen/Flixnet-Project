import express from "express";
import tmdb from "../tmdb.js";

const router = new express.Router();

router.get("/film/:film", (req, res) => {
  if (["now_playing", "upcoming", "popular", "top_rated"].includes(req.params.film)) {
    res.status(200).json({
      "page": 1,
      "results": [{
        "adult": false,
        "backdrop_path": "/gG9fTyDL03fiKnOpf2tr01sncnt.jpg",
        "genre_ids": [28, 878, 14],
        "id": 526896,
        "original_language": "en",
        "original_title": "Morbius",
        "overview": "Dangerously ill with a rare blood disorder, and determined to save others suffering his same fate, Dr. Michael Morbius attempts a desperate gamble. What at first appears to be a radical success soon reveals itself to be a remedy potentially worse than the disease.",
        "popularity": 12854.042,
        "poster_path": "/6JjfSchsU6daXk2AKX8EEBjO3Fm.jpg",
        "release_date": "2022-03-30",
        "title": "Morbius",
        "video": false,
        "vote_average": 6.4,
        "vote_count": 1091
      }],
      "total_pages": 33651,
      "total_results": 673015
    });
    return;
  }

  tmdb.getFilm(req.params.film).then(film => res.status(200).send(film));
});

router.get("/series/:series", (req, res) => {
  if (["on_the_air", "popular", "top_rated"].includes(req.params.series)) {
    res.status(200).json({
      "page": 1,
      "results": [{
        "backdrop_path": "/1qpUk27LVI9UoTS7S0EixUBj5aR.jpg",
        "first_air_date": "2022-03-24",
        "genre_ids": [10759, 10765],
        "id": 52814,
        "name": "Halo",
        "origin_country": ["US"],
        "original_language": "en",
        "original_name": "Halo",
        "overview": "Depicting an epic 26th-century conflict between humanity and an alien threat known as the Covenant, the series weaves deeply drawn personal stories with action, adventure and a richly imagined vision of the future.",
        "popularity": 3512.484,
        "poster_path": "/eO0QV5qJaEngP1Ax9w3eV6bJG2f.jpg",
        "vote_average": 8.6,
        "vote_count": 754
      }],
      "total_pages": 6629,
      "total_results": 132579
    });
    return;
  }

  tmdb.getSeries(req.params.series).then(series => res.status(200).send(series));
});

router.get("/genre/film", (req, res) => {
  res.status(200).json({
    genres: [
      {
        id: 28,
        name: "Action"
      },
      {
        id: 12,
        name: "Adventure"
      },
      {
        id: 16,
        name: "Animation"
      },
      {
        id: 35,
        name: "Comedy"
      },
      {
        id: 80,
        name: "Crime"
      },
      {
        id: 99,
        name: "Documentary"
      },
      {
        id: 18,
        name: "Drama"
      },
      {
        id: 10751,
        name: "Family"
      },
      {
        id: 14,
        name: "Fantasy"
      },
      {
        id: 36,
        name: "History"
      },
      {
        id: 27,
        name: "Horror"
      },
      {
        id: 10402,
        name: "Music"
      },
      {
        id: 9648,
        name: "Mystery"
      },
      {
        id: 10749,
        name: "Romance"
      },
      {
        id: 878,
        name: "Science Fiction"
      },
      {
        id: 10770,
        name: "TV Movie"
      },
      {
        id: 53,
        name: "Thriller"
      },
      {
        id: 10752,
        name: "War"
      },
      {
        id: 37,
        name: "Western"
      }
    ]
  });
});

router.get("/genre/series", (req, res) => {
  res.status(200).json({
    genres: [
      {
        id: 10759,
        name: "Action & Adventure"
      },
      {
        id: 16,
        name: "Animation"
      },
      {
        id: 35,
        name: "Comedy"
      },
      {
        id: 80,
        name: "Crime"
      },
      {
        id: 99,
        name: "Documentary"
      },
      {
        id: 18,
        name: "Drama"
      },
      {
        id: 10751,
        name: "Family"
      },
      {
        id: 10762,
        name: "Kids"
      },
      {
        id: 9648,
        name: "Mystery"
      },
      {
        id: 10763,
        name: "News"
      },
      {
        id: 10764,
        name: "Reality"
      },
      {
        id: 10765,
        name: "Sci-Fi & Fantasy"
      },
      {
        id: 10766,
        name: "Soap"
      },
      {
        id: 10767,
        name: "Talk"
      },
      {
        id: 10768,
        name: "War & Politics"
      },
      {
        id: 37,
        name: "Western"
      }
    ]
  });
});

export default router;
