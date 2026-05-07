import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
import ApiResponse from "../utils/ApiResponse.js";
import { Video } from "../model/video.model.js";
import { Comment } from "../model/comment.model.js";
import { Tweet } from "../model/Tweet.model.js";
import { Like } from "../model/like.model.js";
import mongoose from "mongoose";

const toggleLikeVideo = asyncHandler(async (req, res) => {
  const { videoId } = req.params;

  if (!videoId) {
    throw new ApiError(400, "Video Id Is missing");
  }
  if (!mongoose.Types.ObjectId.isValid(videoId)) {
    throw new ApiError(400, "Invalid Id");
  }

  const existedVideo = await Video.findById(videoId);
  if (!existedVideo) {
    throw new ApiError(404, "Video Not Found!");
  }

  const liked = await Like.findOne({
    video: videoId,
    user: req.user._id,
  });

  if (liked) {
    await Like.findByIdAndDelete(req.user._id);

    return res
      .status(200)
      .json(new ApiResponse(200, {}, "Video Unliked Successfully"));
  }

  const likeVideo = await Like.create({
    video: videoId,
    likedBy: req.user.id,
  });

  return res
    .status(200)
    .json(new ApiResponse(200, likeVideo, "Video LIked Successfully"));
});

const toggleLikeComment = asyncHandler(async (req, res) => {
  const { commentId } = req.params;
  if (!commentId) {
    throw new ApiError(400, "Id is missing");
  }
  if (!mongoose.Types.ObjectId.isValid(commentId)) {
    throw new ApiError(400, "Invalid Id");
  }

  const existedComment = await Comment.findById(commentId);
  if (!existedComment) {
    throw new ApiError(404, "Comment Not Found");
  }

  const alreadyLiked = await Like.findOne({
    user: req.user._id,
    comment: existedComment._id,
  });

  if (alreadyLiked) {
    await Like.findByIdAndDelete(alreadyLiked._id);
    return res
      .status(200)
      .json(new ApiResponse(200, {}, "Unliked Comment Sucessfully"));
  }

  const likeComment = await Like.create({
    comment: commentId,
    likedBy: req.user._id,
  });

  return res
    .status(200)
    .json(new ApiResponse(200, likeComment, "Comment Liked Successfully"));
});

const toggleLikeTweet = asyncHandler(async (req, res) => {
  const { tweetId } = req.params;

  if (!tweetId) {
    throw new ApiError(400, "Id is missing");
  }
  if (!mongoose.Types.ObjectId.isValid(tweetId)) {
    throw new ApiError(400, "Invalid Id");
  }

  const existedTweet = await Like.findById(tweetId);
  if (!existedTweet) {
    throw new ApiError(404, "Comment Not Found");
  }

  const alreadyLiked = await Like.findOne({
    likedBy: req.user._id,
    tweet: tweetId,
  });

  if (alreadyLiked) {
    await Like.findByIdAndDelete(alreadyLiked._id);

    return res
      .status(200)
      .json(new ApiResponse(200, {}, "Tweet Disliked Successfully"));
  }

  const likedTweet = await Like.create({
    likedBy: req.user._id,
    tweet: tweetId,
  });

  return res
    .status(201)
    .json(new ApiResponse(201, likedTweet, "Tweet Liked Successfully"));
});
