import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
import ApiResponse from "../utils/ApiResponse.js";
import { Playlist } from "../model/playlist.model.js";
import mongoose from "mongoose";
import { Video } from "../model/video.model.js";

const createPlaylist = asyncHandler(async (req, res) => {
  const { name, description } = req.body;

  if ([name, description].some((fields) => fields?.trim() === "")) {
    throw new ApiError(400, "All Fields Are Required");
  }

  const createdPlaylist = await Playlist.create({
    name: name,
    description: description,
    videos: [],
    owner: req.user._id,
  });

  return res
    .status(201)
    .json(
      new ApiResponse(201, createPlaylist, "Playlist Created Successfully"),
    );
});

const addVideoToPlayList = asyncHandler(async (req, res) => {
  const { playlistId, videoId } = req.params;

  if (!mongoose.Types.ObjectId.isValid(playlistId)) {
    throw new ApiError(400, "Invalid Playlist ID Invalid");
  }
  if (!mongoose.Types.ObjectId.isValid(videoId)) {
    throw new ApiError(400, "Invalid video ID Invalid");
  }

  const existedVideo = await Video.findById(videoId);
  if (!existedVideo) {
    throw new ApiError(404, "Video Not Found");
  }
  const updatedPlaylist = await Playlist.findByIdAndUpdate(
    playlistId,
    {
      $push: {
        videos: [videoId],
      },
    },
    {
      new: true,
    },
  );

  if (!updatedPlaylist) {
    throw new ApiError(404, "Playlist Not Found");
  }

  return res
    .status(200)
    .json(new ApiResponse(200, updatedPlaylist, "Video Added Successfully"));
});

const getPlaylistById = asyncHandler(async (req, res) => {
  const { playlistId } = req.params;

  if (!mongoose.Types.ObjectId.isValid(playlistId)) {
    throw new ApiError(400, "Invalid Playlist Id");
  }
  const existedPlaylist = await Playlist.findById(playlistId);

  if (!existedPlaylist) {
    throw new ApiError(404, "Playlist Not Found!");
  }

  return res
    .status(200)
    .json(
      new ApiResponse(200, existedPlaylist, "Playlist Fetched Successfully"),
    );
});

const getUserPlaylists = asyncHandler(async (req, res) => {
  const { userId } = req.params;
  const userPlaylists = await Playlist.find({
    owner: userId,
  });

  if (!userPlaylists) {
    throw new ApiError(404, "Playlists Not Found");
  }
  return res
    .status(200)
    .json(new ApiResponse(200, userPlaylists, "User Playlists Fetched"));
});

const removeVideoFromPlaylist = asyncHandler(async (req, res) => {
  const { playlistId, videoId } = req.params;

  if (!mongoose.Types.ObjectId.isValid(playlistId)) {
    throw new ApiError(400, "Invalid Playlist ID");
  }
  if (!mongoose.Types.ObjectId.isValid(videoId)) {
    throw new ApiError(400, "Invalid Video ID");
  }

  const updatedPlaylist = await Playlist.findByIdAndUpdate(playlistId, {
    $pull: { videos: videoId },
  });

  return res
    .status(200)
    .json(new ApiResponse(200, updatedPlaylist, "Video Deleted From Playlist"));
});

const deletePlaylist = asyncHandler(async (req, res) => {
  const { playlistId } = req.params;

  if (!mongoose.Types.ObjectId.isValid(playlistId)) {
    throw new ApiError(400, "Invalid Playlist Id");
  }

  const existedPlaylist = await Playlist.findByIdAndDelete(playlistId);

  if (!existedPlaylist) {
    throw new ApiError(404, "Playlist Not Found");
  }

  return res
    .status(200)
    .json(new ApiResponse(200, {}, "Playlist Deleted Successfully"));
});

const updatePlaylist = asyncHandler(async (req, res) => {
  const { playlistId } = req.params;
  const { newTitle, newDescription } = req.body;

  if (!mongoose.Types.ObjectId.isValid(playlistId)) {
    throw new ApiError(400, "Invalid Playlist ID");
  }

  if ([newTitle, newDescription].some((fields) => fields?.trim() == "")) {
    throw new ApiError(400, "All Fields Are Required");
  }

  const updatedPlaylist = await Playlist.findByIdAndUpdate(
    playlistId,
    {
      $set: {
        name: newTitle,
        description: newDescription,
      },
    },
    {
      new: true,
    },
  );

  return res
    .status(200)
    .json(
      new ApiResponse(200, updatedPlaylist, "Playlist Updated Successfully"),
    );
});

export {
  createPlaylist,
  addVideoToPlayList,
  getPlaylistById,
  getUserPlaylists,
  removeVideoFromPlaylist,
  deletePlaylist,
  updatePlaylist,
};
