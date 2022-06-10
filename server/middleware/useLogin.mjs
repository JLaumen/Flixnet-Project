/*
Express middleware to verify authentication in requests
 */

import {verifyAccessToken} from "../tokens.mjs";

export default (required) => (req, res, next) => {
  const header = req.get("Authorization");
  if (header && header.startsWith("Bearer ")) {
    let user = verifyAccessToken(header.slice(7));
    if (user) {
      req.user = user;
      return next();
    }
    required = true;
  }
  if (required) {
    res.set("WWW-Authenticate", "Bearer error=\"invalid_token\"")
    res.status(401).send();
    return;
  }
  next();
};
