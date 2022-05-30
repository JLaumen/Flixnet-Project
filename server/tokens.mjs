import crypto from "crypto";
import jwt from "jsonwebtoken";

const JWT_SECRET = crypto.randomBytes(32);

export function createAccessToken(id) {
  return jwt.sign({}, JWT_SECRET, {
    subject: id
  });
}

export function verifyAccessToken(token) {
  let payload;
  try {
    payload = jwt.verify(token, JWT_SECRET, {});
  } catch (e) {
    return null;
  }

  return { uid: payload.sub };
}
