const express = require("express");

const router = new express.Router();

router.get("/", (req, res) => {
  res.status(200).json({username: req.params.username});
});

router.get("/watchlist/films", (req, res) => {
  res.status(200).json({name: req.params.username});
});
router.get("/watchlist/series", (req, res) => {
  res.status(200).json({name: req.params.username});
});

module.exports = router;
