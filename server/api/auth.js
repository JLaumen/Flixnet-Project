const express = require("express");
const crypto = require("crypto");
const requireFields = require("../middleware/requireFields");
const { createAccessToken } = require("../tokens");

const router = express.Router();

let users = {};

router.post("/register", requireFields("id", "name", "password"), (req, res) => {
  if (users.hasOwnProperty(req.body.id)) {
    res.status(403).send();
    return;
  }

  const salt = crypto.randomBytes(16);
  users[req.body.id] = {
    id: req.body.id,
    name: req.body.name,
    salt: salt,
    password: crypto.pbkdf2Sync(req.body.password, salt, 130000, 64, "SHA512")
  };

  res.status(201).json({ accessToken: createAccessToken(req.body.id) });
});

router.post("/login", requireFields("id", "password"), (req, res) => {
  const user = users[req.body.id];
  if (!user) {
    res.sendStatus(401);
    return;
  }

  const password = crypto.pbkdf2Sync(req.body.password, user.salt, 130000, 64, "SHA512");
  if (!user.password.equals(password)) {
    res.status(401).send();
    return;
  }

  res.status(200).json({ accessToken: createAccessToken(user.id) });
});

module.exports = router;
