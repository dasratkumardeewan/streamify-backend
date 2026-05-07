import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
import ApiResponse from "../utils/ApiResponse.js";
import { Tweet } from "../model/Tweet.model.js";
import mongoose from "mongoose";

const createTweet = asyncHandler(async (req, res) => {
  const { content } = req.body;

  if (!content || content?.trim() === "") {
    throw new ApiError(400, "Content is missing");
  }

  if (!req.user._id) {
    throw new ApiError(403, "Unauthorized Request");
  }

  const createdTweet = await Tweet.create({
    content,
    owner: req.user._id,
  });

  return res
    .status(201)
    .json(
      new ApiResponse(201, createdTweet, "Tweet has created successfully!"),
    );
});

const updateTweet = asyncHandler(async (req, res) => {
  const { tweetId } = req.params;
  const { newContent } = req.body;

  if (!tweetId) {
    throw new ApiError(400, "TweetId is missing");
  } else if (!mongoose.Types.ObjectId.isValid(tweetId)) {
    throw new ApiError(400, "Invalid Id");
  }

  if (!newContent || newContent?.trim() === "") {
    throw new ApiError(400, "Content is missing");
  }

  const existedTweet = await Tweet.findById(tweetId);
  

  if (existedTweet.owner.toString() !== req.user._id.toString()) {
    throw new ApiError(403, "Unauthorized Request");
  }
  existedTweet.content = newContent;
  await existedTweet.save({ validateBeforeSave: false });

  return res
    .status(200)
    .json(new ApiResponse(200, existedTweet, "Update Successfully"));
});

const deleteTweet = asyncHandler(async (req, res) => {
  const { tweetId } = req.params;

  if (!tweetId) {
    throw new ApiError(400, "Id is missing");
  }

  if (!mongoose.Types.ObjectId.isValid(tweetId)) {
    throw new ApiError(400, "Invalid Id");
  }

  

  const existedTweet = await Tweet.findById(tweetId);

  if (!existedTweet) {
    throw new ApiError(404, "Tweet Not Found");
  }



  if (existedTweet.owner.toString() !== req.user._id.toString()) {
    throw new ApiError(400, "Unauthorized Request");
  }

  await existedTweet.deleteOne();

  return res
    .status(200)
    .json(new ApiResponse(200, "Tweet Has been Deleted successfully"));
});

export { createTweet, updateTweet,deleteTweet };
