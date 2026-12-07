import { v2 as cloudinary } from "cloudinary";
import ENV_CONFIG from "./env.config.js";


console.log("ENV_CONFIG.CLOUDINARY_CLOUD_NAME", ENV_CONFIG.CLOUDINARY_CLOUD_NAME);
console.log("ENV_CONFIG.CLOUDINARY_API_KEY", ENV_CONFIG.CLOUDINARY_API_KEY);
console.log("ENV_CONFIG.CLOUDINARY_API_SECRET", ENV_CONFIG.CLOUDINARY_API_SECRET);

cloudinary.config({
  cloud_name: ENV_CONFIG.CLOUDINARY_CLOUD_NAME,
  api_key: ENV_CONFIG.CLOUDINARY_API_KEY,
  api_secret: ENV_CONFIG.CLOUDINARY_API_SECRET,
});

export default cloudinary;