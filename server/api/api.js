const express = require("express");
const requireLogin = require("../middleware/requireLogin");

const router = express.Router();

router.use("/auth", require('./auth'));

router.get("/me", requireLogin, (req, res) => {
  res.status(200).json(req.user);
});

module.exports = router;
