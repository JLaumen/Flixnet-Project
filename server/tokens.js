const crypto = require("crypto");
const jwt = require("jsonwebtoken");

const JWT_SECRET = crypto.randomBytes(32);

function createAccessToken(id) {
  return jwt.sign({}, JWT_SECRET, {
    subject: id
  });
}

function verifyAccessToken(token) {
  let payload;
  try {
    payload = jwt.verify(token, JWT_SECRET, {});
  } catch (e) {
    return null;
  }

  return { uid: payload.sub };
}

module.exports = { createAccessToken, verifyAccessToken };
