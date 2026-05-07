import { Router } from "express";
import {
  createPlaylist,
  addVideoToPlayList,
  getPlaylistById,
  getUserPlaylists,
  removeVideoFromPlaylist,
  deletePlaylist,
  updatePlaylist
} from "../controller/playlist.controller.js";

import verifyJWT from "../middleware/auth.middleware.js";
const router = Router();
router.route("/createPlaylist").post(verifyJWT, createPlaylist);
router
  .route("/addVideoToPlaylist/:playlistId/:videoId")
  .post(verifyJWT, addVideoToPlayList);
router.route("/getPlaylist/:playlistId").get(verifyJWT, getPlaylistById);
router.route("/getUserPlaylists/:userId").get(verifyJWT, getUserPlaylists);
router
  .route("/deleteVideoFromPlaylist/:playlistId/:videoId")
  .post(verifyJWT, removeVideoFromPlaylist);
router.route("/deletePlaylist/:playlistId").post(verifyJWT, deletePlaylist);
router.route("/updatePlaylist/:playlistId").post(verifyJWT,updatePlaylist)

export default router;
