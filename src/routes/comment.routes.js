import { Router } from "express";
import {
  addComment,
  updateComment,
  deleteComment,
} from "../controller/comment.controller.js";
import verifyJWT from "../middleware/auth.middleware.js";

const router = Router();
router.route("/addComment/:videoId").post(verifyJWT, addComment);
router.route("/updateComment/:commentId").post(verifyJWT, updateComment);
router.route("/deleteComment/:commentId").post(verifyJWT, deleteComment);

export default router;
