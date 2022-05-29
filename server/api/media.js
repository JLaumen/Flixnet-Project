const express = require("express");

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
  res.status(200).send({
    "adult": false,
    "backdrop_path": "/gG9fTyDL03fiKnOpf2tr01sncnt.jpg",
    "belongs_to_collection": null,
    "budget": 75000000,
    "genres": [
      {
        "id": 28,
        "name": "Action"
      },
      {
        "id": 878,
        "name": "Science Fiction"
      },
      {
        "id": 14,
        "name": "Fantasy"
      }
    ],
    "homepage": "https://www.morbius.movie/",
    "id": 526896,
    "imdb_id": "tt5108870",
    "original_language": "en",
    "original_title": "Morbius",
    "overview": "Dangerously ill with a rare blood disorder, and determined to save others suffering his same fate, Dr. Michael Morbius attempts a desperate gamble. What at first appears to be a radical success soon reveals itself to be a remedy potentially worse than the disease.",
    "popularity": 12854.042,
    "poster_path": "/6JjfSchsU6daXk2AKX8EEBjO3Fm.jpg",
    "production_companies": [
      {
        "id": 5,
        "logo_path": "/71BqEFAF4V3qjjMPCpLuyJFB9A.png",
        "name": "Columbia Pictures",
        "origin_country": "US"
      },
      {
        "id": 7505,
        "logo_path": "/837VMM4wOkODc1idNxGT0KQJlej.png",
        "name": "Marvel Entertainment",
        "origin_country": "US"
      }
    ],
    "production_countries": [
      {
        "iso_3166_1": "US",
        "name": "United States of America"
      }
    ],
    "release_date": "2022-03-30",
    "revenue": 161000000,
    "runtime": 104,
    "spoken_languages": [
      {
        "english_name": "English",
        "iso_639_1": "en",
        "name": "English"
      }
    ],
    "status": "Released",
    "tagline": "A new Marvel legend arrives.",
    "title": "Morbius",
    "video": false,
    "vote_average": 6.4,
    "vote_count": 1098
  })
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
  res.status(200).send({
    "adult": false,
    "backdrop_path": "/1qpUk27LVI9UoTS7S0EixUBj5aR.jpg",
    "created_by": [
      {
        "id": 566273,
        "credit_id": "623ca00ad1a89300885f6b46",
        "name": "Kyle Killen",
        "gender": 2,
        "profile_path": null
      },
      {
        "id": 1324451,
        "credit_id": "623c9fe4a7e363008bde5e74",
        "name": "Steven Kane",
        "gender": 2,
        "profile_path": null
      }
    ],
    "episode_run_time": [
      60
    ],
    "first_air_date": "2022-03-24",
    "genres": [
      {
        "id": 10759,
        "name": "Action & Adventure"
      },
      {
        "id": 10765,
        "name": "Sci-Fi & Fantasy"
      }
    ],
    "homepage": "https://www.paramountplus.com/shows/halo/",
    "id": 52814,
    "in_production": true,
    "languages": [
      "af",
      "en",
      "eo",
      "pt",
      "ug"
    ],
    "last_air_date": "2022-05-19",
    "last_episode_to_air": {
      "air_date": "2022-05-19",
      "episode_number": 9,
      "id": 3619248,
      "name": "Transcendence",
      "overview": "Beaten, battered, and betrayed, John 117 leads the Spartans on a suicide mission to find the Halo and save humanity. But at what price?",
      "production_code": "",
      "runtime": 48,
      "season_number": 1,
      "still_path": "/AkSS0MyRpjbQ6WrOhIwQw4t7Ea8.jpg",
      "vote_average": 7,
      "vote_count": 6
    },
    "name": "Halo",
    "next_episode_to_air": null,
    "networks": [
      {
        "name": "Paramount+",
        "id": 4330,
        "logo_path": "/fi83B1oztoS47xxcemFdPMhIzK.png",
        "origin_country": "US"
      }
    ],
    "number_of_episodes": 9,
    "number_of_seasons": 1,
    "origin_country": [
      "US"
    ],
    "original_language": "en",
    "original_name": "Halo",
    "overview": "Depicting an epic 26th-century conflict between humanity and an alien threat known as the Covenant, the series weaves deeply drawn personal stories with action, adventure and a richly imagined vision of the future.",
    "popularity": 3512.484,
    "poster_path": "/eO0QV5qJaEngP1Ax9w3eV6bJG2f.jpg",
    "production_companies": [
      {
        "id": 7671,
        "logo_path": "/r7KeUsNVv0iggZRh6XmNNq2OEw1.png",
        "name": "Amblin Television",
        "origin_country": "US"
      },
      {
        "id": 115160,
        "logo_path": null,
        "name": "One Big Picture",
        "origin_country": ""
      },
      {
        "id": 115161,
        "logo_path": null,
        "name": "Chapter Eleven",
        "origin_country": ""
      },
      {
        "id": 48856,
        "logo_path": "/gyEyIXqnVkOxjbASaWthewkjGgI.png",
        "name": "343 Industries",
        "origin_country": "US"
      },
      {
        "id": 4343,
        "logo_path": "/rXq1B1Hnkdnw6soz1zoGcslK3wb.png",
        "name": "Showtime Networks",
        "origin_country": "US"
      }
    ],
    "production_countries": [
      {
        "iso_3166_1": "US",
        "name": "United States of America"
      }
    ],
    "seasons": [
      {
        "air_date": "2022-03-24",
        "episode_count": 9,
        "id": 284981,
        "name": "Specials",
        "overview": "",
        "poster_path": null,
        "season_number": 0
      },
      {
        "air_date": "2022-03-24",
        "episode_count": 9,
        "id": 105701,
        "name": "Season 1",
        "overview": "",
        "poster_path": "/nJUHX3XL1jMkk8honUZnUmudFb9.jpg",
        "season_number": 1
      }
    ],
    "spoken_languages": [
      {
        "english_name": "Afrikaans",
        "iso_639_1": "af",
        "name": "Afrikaans"
      },
      {
        "english_name": "English",
        "iso_639_1": "en",
        "name": "English"
      },
      {
        "english_name": "Esperanto",
        "iso_639_1": "eo",
        "name": "Esperanto"
      },
      {
        "english_name": "Portuguese",
        "iso_639_1": "pt",
        "name": "Português"
      },
      {
        "english_name": "Uighur",
        "iso_639_1": "ug",
        "name": ""
      }
    ],
    "status": "Returning Series",
    "tagline": "Find the Halo, win the war.",
    "type": "Scripted",
    "vote_average": 8.6,
    "vote_count": 762
  });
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

module.exports = router;
