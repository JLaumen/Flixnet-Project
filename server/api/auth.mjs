/*
Endpoints for everything related to authentication: registering, logging in and updating login credentials
 */

import express from "express";
import rateLimit from "express-rate-limit";
import crypto from "crypto";
import requireFields from "../middleware/requireFields.mjs";
import db from "../db.mjs";
import {createAccessToken} from "../tokens.mjs";
import useLogin from "../middleware/useLogin.mjs";

const router = express.Router();

// Returns true iff str is a valid username
const validUsername = (str) => /^[a-zA-Z\d]+$/.test(str);

// Create a new account
router.post("/register", rateLimit({
  windowMs: 960000, // 10 requests per 15 minutes
  max: 10,
  standardHeaders: true,
  legacyHeaders: false
}), requireFields("username", "password"), (req, res) => {
  if (!validUsername(req.body.username)) {
    res.status(403).send();
    return;
  }

  const uid = crypto.randomUUID().toString();
  const salt = crypto.randomBytes(16);
  const password = crypto.pbkdf2Sync(req.body.password, salt, 130000, 64, "SHA512");

  db.query("INSERT INTO logins (uid, login_name, salt, password) VALUES ($1, $2, $3, $4) ON CONFLICT DO NOTHING",
      [uid, req.body.username, salt, password],
      (err, result) => {
        if (err) {
          // Something bad happened
          res.status(500).send();
        } else if (result.rowCount === 1) {
          // User created, so send back a new token
          res.status(201).json({
            accessToken: createAccessToken(uid)
          });
        } else {
          // Login name was taken probably taken already
          res.status(403).send();
        }
      }
  );
});

// Request access token with username and password
router.post("/login", requireFields("username", "password"), (req, res) => {
  db.query("SELECT uid, salt, password FROM logins WHERE login_name = $1", [req.body.username],
      (err, result) => {
        if (err) {
          res.status(500).send();
          return;
        }

        if (result.rowCount !== 1) {
          res.status(204).send();
          return;
        }

        const password = crypto.pbkdf2Sync(req.body.password, result.rows[0].salt, 130000, 64, "SHA512");
        if (!result.rows[0].password.equals(password)) {
          res.status(204).send();
          return;
        }

        res.status(200).json({
          accessToken: createAccessToken(result.rows[0].uid)
        });
      }
  );
});

// Delete account and verify with password
router.delete("/delete", useLogin(true), requireFields("password"), (req, res) => {
  db.query("SELECT uid, salt, password FROM logins WHERE uid = $1", [req.user.uid],
      (err, result) => {
        if (err) {
          res.status(500).send();
          return;
        }

        if (result.rowCount !== 1) {
          res.status(401).send();
          return;
        }

        const password = crypto.pbkdf2Sync(req.body.password, result.rows[0].salt, 130000, 64, "SHA512");
        if (!result.rows[0].password.equals(password)) {
          res.status(401).send();
          return;
        }

        // Password is correct, delete account now
        db.query("DELETE FROM logins WHERE uid = $1::uuid", [req.user.uid], (err) => {
          if (err) res.status(500).send();
          else res.status(204).send();
        });
      }
  );
});

// Change username
router.post("/username", useLogin(true), requireFields("username"), (req, res) => {
  if (!validUsername(req.body.username)) {
    res.status(403).send();
    return;
  }

  db.query("UPDATE logins SET login_name = $2 WHERE uid = $1::uuid AND NOT EXISTS(SELECT * FROM logins WHERE login_name = $2)",
      [req.user.uid, req.body.username],
      (err, result) => {
        if (err) {
          // Something bad happened
          res.status(500).send();
        } else if (result.rowCount === 1) {
          // Login name updated
          res.status(204).send();
        } else {
          // Login name was taken probably taken already
          res.status(403).send();
        }
      }
  );
});

// Change password and confirm with current password
router.post("/password", useLogin(true), requireFields("password", "new_password"), (req, res) => {
  db.query("SELECT uid, salt, password FROM logins WHERE uid = $1", [req.user.uid],
      (err, result) => {
        if (err) {
          res.status(500).send();
          return;
        }

        if (result.rowCount !== 1) {
          res.status(401).send();
          return;
        }

        const password = crypto.pbkdf2Sync(req.body.password, result.rows[0].salt, 130000, 64, "SHA512");
        if (!result.rows[0].password.equals(password)) {
          res.status(401).send();
          return;
        }

        // Password is correct, update password
        const salt = crypto.randomBytes(16);
        const newPassword = crypto.pbkdf2Sync(req.body.new_password, salt, 130000, 64, "SHA512");
        db.query("UPDATE logins SET (salt, password) = ($2, $3) WHERE uid = $1::uuid",
            [req.user.uid, salt, newPassword], (err) => {
          if (err) res.status(500).send();
          else res.status(204).send();
        });
      }
  );
});

export default router;
