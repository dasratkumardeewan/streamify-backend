import { Router } from "express";
import {
  getVideoById,
  publishAVideo,
  updateVideo,
  deleteVideo,
  togglePublishStatus
} from "../controller/video.controller.js";
import { upload } from "../middleware/multer.middleware.js";
import verifyJWT from "../middleware/auth.middleware.js";

const router = Router();

router.route("/upload-a-video").post(
  upload.fields([
    {
      name: "video",
      maxCount: 1,
    },
    {
      name: "thumbnail",
      maxCount: 1,
    },
  ]),
  publishAVideo,
);

router
  .route("/updatevideo/:videoId")
  .post(upload.single("thumbnail"), updateVideo)
router.route("/getVideoById/:videoId").get(verifyJWT,getVideoById);
router.route("/deleteVideo/:videoId").post(deleteVideo);
router.route("/toggleIsPublish/:videoId").post(togglePublishStatus)

export default router;
