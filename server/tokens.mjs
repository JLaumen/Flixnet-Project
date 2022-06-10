/*
Code for signing and verifying JSON Web Tokens for logins. A random secret is generated on startup.
 */

import crypto from "crypto";
import jwt from "jsonwebtoken";

const JWT_SECRET = crypto.randomBytes(32);

// Create a JWT for a user id
export function createAccessToken(id) {
  return jwt.sign({}, JWT_SECRET, {
    subject: id
  });
}

// Check if a JWT is valid. Returns user info if valid, null otherwise
export function verifyAccessToken(token) {
  let payload;
  try {
    payload = jwt.verify(token, JWT_SECRET, {});
  } catch (e) {
    return null;
  }

  return { uid: payload.sub };
}
