import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
import { uploadOnCloudinary } from "../utils/cloudinary.js";
import ApiResponse from "../utils/ApiResponse.js";
import { Video } from "../model/video.model.js";
import mongoose from "mongoose";
import { v2 as cloudinary } from "cloudinary";

const publishAVideo = asyncHandler(async (req, res) => {
  const { title, description } = req.body;

  if (!title || !description) {
    throw new ApiError(400, "All fields are required");
  }

  const videoLocalPath = req.files?.video[0].path;
  const thumbnailLocalPath = req.files?.thumbnail[0].path;

  if (!videoLocalPath) {
    throw new ApiError(400, "Video is missing");
  }
  if (!thumbnailLocalPath) {
    throw new ApiError(400, "Thumbnail is missing");
  }

  const video = await uploadOnCloudinary(videoLocalPath);
  const thumbnail = await uploadOnCloudinary(thumbnailLocalPath);

  if (!video) {
    throw new ApiError(500, "Video Not Uploaded Successfully");
  }
  if (!thumbnail) {
    throw new ApiError(500, "thumbnail Not Uploaded Successfully");
  }
 

  const uploadedVideo = await Video.create({
    title,
    description,
    thumbnail: thumbnail.secure_url,
    owner: req.user?._id,
    videoFile: video.secure_url,
    duration: video.duration,
    cloudinaryPublicId: video.public_id,
    views: 0,
    isPublised: true,
  });

  return res
    .status(200)
    .json(new ApiResponse(200, uploadedVideo, "Video Uploaded Successfully"));
});

const getVideoById = asyncHandler(async (req, res) => {
  const { videoId } = req.params;

  if (!mongoose.Types.ObjectId.isValid(videoId)) {
    throw new ApiError(400, "Invalid Video ID");
  }

  const uploadedVideo = await Video.findById(videoId);

  if (!uploadedVideo) {
    throw new ApiError(404, "Video Not Found!");
  }

  return res
    .status(200)
    .json(new ApiResponse(200, uploadedVideo, "Video Fetched Successfully"));
});

const updateVideo = asyncHandler(async (req, res) => {
  const { videoId } = req.params;
  const { title, description } = req.body;

  if (!videoId) {
    throw new ApiError(404, "Video not found!");
  } else if (!mongoose.Types.ObjectId.isValid(videoId)) {
    throw new ApiError(400, "Invalid Video ID");
  } else if ([title, description].some((fields) => fields === "")) {
    throw new ApiError(400, "Title and description are required");
  }

  const thumbnailLocalPath = req.file?.path;
  const thumbnail = await uploadOnCloudinary(thumbnailLocalPath);

  const updatedVideo = await Video.findByIdAndUpdate(
    videoId,
    {
      $set: {
        title: title,
        description: description,
        thumbnail: thumbnail.url,
      },
    },
    {
      new: true,
    },
  );

  return res
    .status(200)
    .json(new ApiResponse(200, updatedVideo, "Video Updated Successfully"));
});

const deleteVideo = asyncHandler(async (req, res) => {
  const { videoId } = req.params;

  if (!videoId) {
    throw new ApiError(404, "Id is missing");
  } else if (!mongoose.Types.ObjectId.isValid(videoId)) {
    throw new ApiError(400, "Invalid Video Id");
  }

  const uploadedVideo = await Video.findById(videoId);



  await cloudinary.uploader.destroy(uploadedVideo.cloudinaryPublicId);

  await Video.findByIdAndDelete(uploadedVideo._id);

  return res
    .status(200)
    .json(new ApiResponse(200, {}, "Video Deleted Successfully!"));
});

const togglePublishStatus = asyncHandler(async (req, res) => {
  const { videoId } = req.params;

  if (!videoId) {
    throw new ApiError(400, "Video ID is missing");
  } else if (!mongoose.Types.ObjectId.isValid(videoId)) {
    throw new ApiError(400, "Invalid Video Id");
  }
  const video = await Video.findById(videoId);

  const uploadedVideo = await Video.findByIdAndUpdate(
    videoId,
    {
      $set: {
        isPublished: !video.isPublished,
      },
    },
    {
      new: true,
    },
  );

  return res
    .status(200)
    .json(
      new ApiResponse(
        200,
        { uploadedVideo },
        "IsPublished State Changed Sucessfully!",
      ),
    );
});

export {
  publishAVideo,
  getVideoById,
  updateVideo,
  deleteVideo,
  togglePublishStatus,
};
