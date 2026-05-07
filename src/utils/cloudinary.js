import { v2 as cloudinary } from "cloudinary";
import fs from "fs";



cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});


const uploadOnCloudinary = async (fileLocalPath) => {
  try {
    if (fileLocalPath) {
      const response = await cloudinary.uploader.upload(fileLocalPath, {
        resource_type: "auto",
      });
      console.log(
        "The File Has Been Uploaded Successfully! URL: ",
        response.secure_url,
      );

      fs.unlink(fileLocalPath, (err) => {
        if (err) console.log("Failed to delete local file:", err);
      });
      return response;
    }
  } catch (error) {
    if (fileLocalPath) {
      fs.unlinkSync(fileLocalPath);
    }
    console.log("File Uploading Failed! ERROR:: ", error);
    return null;
  }
};

export { uploadOnCloudinary };
