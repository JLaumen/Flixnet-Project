const express = require("express");
const requireFields = require("../middleware/requireFields");

const router = new express.Router();

router.get("/", (req, res) => {
  res.status(200).json({username: req.params.username});
});

router.post("/", (req, res) => {
  res.status(200).json({});
});

router.get("/watchlist/films", (req, res) => {
  res.status(200).json({name: req.params.username});
});
router.get("/watchlist/series", (req, res) => {
  res.status(200).json({name: req.params.username});
});

router.post("/watchlist", requireFields("type", "id", "watchlist"), (req, res) => {
  res.sendStatus(200);
});

module.exports = router;
