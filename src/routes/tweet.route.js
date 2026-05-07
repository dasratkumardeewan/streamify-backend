import { Router } from "express";
import {
  createTweet,
  updateTweet,
  deleteTweet,
} from "../controller/tweet.controller.js";
import verifyJwt from "../middleware/auth.middleware.js";

const router = Router();

router.route("/createTweet").post(verifyJwt, createTweet);
router.route("/updateTweet/:tweetId").post(verifyJwt, updateTweet);
router.route("/deleteTweet/:tweetId").post(verifyJwt, deleteTweet);

export default router;
