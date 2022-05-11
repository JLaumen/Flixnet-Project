const { verifyAccessToken } = require("../tokens");

function requireLogin(req, res, next) {
  const header = req.get("Authorization");
  if (header && header.startsWith("Bearer ")) {
    let user = verifyAccessToken(header.slice(7));
    if (user) {
      req.user = user;
      return next();
    }
  }
  res.set("WWW-Authenticate", "Bearer error=\"invalid_token\"")
  res.status(401).send();
}

module.exports = requireLogin;
