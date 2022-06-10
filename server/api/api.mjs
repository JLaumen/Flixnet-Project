/*
Loads other routers and applies rate limits
 */

import express from "express";
import rateLimit from "express-rate-limit";
import useLogin from "../middleware/useLogin.mjs";

import auth from "./auth.mjs";
import me from "./me.mjs";
import user from "./user.mjs";
import media from "./media.mjs";

const router = express.Router();

router.use(rateLimit({
  windowMs: 960000, // 1500 requests per 15 minutes
  max: 1500,
  standardHeaders: true,
  legacyHeaders: false
}));

router.use(express.urlencoded({
  limit: "100kb",
  extended: false
}));

router.use("/auth", auth);

router.use("/me", useLogin(true), me);

router.use("/user", user);

router.use(media);

export default router;
