const express = require("express");
const rateLimit = require("express-rate-limit");
const requireLogin = require("../middleware/requireLogin");

const router = express.Router();

router.use(rateLimit({
  windowMs: 960000, // 200 requests per 15 minutes
  max: 200000000000,
  standardHeaders: true,
  legacyHeaders: false
}));

router.use(express.urlencoded({
  limit: "100kb",
  extended: false
}));

router.use("/auth", require("./auth"));

router.use("/me", requireLogin, require("./me"));

router.use("/user/:username", require("./user"));

router.use(require("./tmdb"));

module.exports = router;
