import express from "express";
import rateLimit from "express-rate-limit";
import requireLogin from "../middleware/requireLogin.js";

import auth from "./auth.js";
import me from "./me.js";
import user from "./user.js";
import media from "./media.js";

const router = express.Router();

router.use(rateLimit({
  windowMs: 960000, // 200 requests per 15 minutes
  max: 200000000000,
  standardHeaders: true,
  legacyHeaders: false
}));

router.use(express.urlencoded({
  limit: "100kb",
  extended: false
}));

router.use("/auth", auth);

router.use("/me", requireLogin, me);

router.use("/user", user);

router.use(media);

export default router;
