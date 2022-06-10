/*
Express middleware to verify authentication in requests
 */

import {verifyAccessToken} from "../tokens.mjs";

// Returns a middleware function. If required,
export default (required) => (req, res, next) => {
  const header = req.get("Authorization");
  // If a header was provided, make sure it is valid
  if (header && header.startsWith("Bearer ")) {
    let user = verifyAccessToken(header.slice(7));
    if (user) {
      req.user = user;
      return next();
    }
    required = true;
  }

  // If no header was provided, but we do want one, reject the request with a 401
  if (required) {
    res.set("WWW-Authenticate", "Bearer error=\"invalid_token\"")
    res.status(401).send();
    return;
  }
  next();
};
