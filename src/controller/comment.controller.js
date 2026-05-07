import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
import ApiResponse from "../utils/ApiResponse.js";
import mongoose from "mongoose";
import { Comment } from "../model/comment.model.js";
import { Video } from "../model/video.model.js";

const addComment = asyncHandler(async (req, res) => {
  const { videoId } = req.params;
  const { content } = req.body;

  

  if (!videoId) {
    throw new ApiError(400, "Video ID is missing!");
  } else if (!mongoose.Types.ObjectId.isValid(videoId)) {
    throw new ApiError(400, "Invalid Video Id");
  } else if (content.trim() === "") {
    throw new ApiError(400, "Content Is Missing");
  }

  const videoDoc = await Video.findById(videoId);

  if (!videoDoc) {
    throw new ApiError(404, "Video Not Found");
  }

  const comment = await Comment.create({
    content: content,
    video: videoId,
    owner: req.user?._id,
  });

  return res
    .status(201)
    .json(new ApiResponse(200, comment, "Comment Successfull"));
});

const updateComment = asyncHandler(async (req, res) => {
  const { commentId } = req.params;
  const { newContent } = req.body;

  // 1. Validate ID
  if (!commentId || !mongoose.Types.ObjectId.isValid(commentId)) {
    throw new ApiError(400, "Invalid Id");
  }

  // 2. Normalize + validate content
  const content = newContent?.trim();
  if (!content) {
    throw new ApiError(400, "Content is required");
  }

  // 3. Fetch comment
  const commentDoc = await Comment.findById(commentId);
  if (!commentDoc) {
    throw new ApiError(404, "Comment Not Found!");
  }

  // 4. Ownership check
  if (commentDoc.owner.toString() !== req.user._id.toString()) {
    throw new ApiError(403, "Unauthorized Request");
  }

  // 5. Update using same document (no extra query)
  commentDoc.content = content;
  await commentDoc.save();

  return res
    .status(200)
    .json(new ApiResponse(200, commentDoc, "Comment Updated Successfully"));
});

const deleteComment = asyncHandler(async (req, res) => {
  const { commentId } = req.params;

  if (!commentId) {
    throw new ApiError(400, "Comment Id Is Missing");
  }

  if (!mongoose.Types.ObjectId.isValid(commentId)) {
    throw new ApiError(400, "Invalid Comment Id");
  }

  const commentForDeletion = await Comment.findById(commentId);

  if (!commentForDeletion) {
    throw new ApiError(404, "Comment Not Found!");
  }

  if (commentForDeletion.owner.toString() !== req.user._id.toString()) {
    throw new ApiError(403, "Unauthorized Request");
  }

  await commentForDeletion.deleteOne();

  return res
    .status(200)
    .json(
      new ApiResponse(
        200,
        commentForDeletion._id,
        "Comment Deleted Successfully",
      ),
    );
});

export { addComment, updateComment, deleteComment };
