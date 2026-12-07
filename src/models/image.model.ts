import mongoose, { Document } from "mongoose";
import { IImage } from "../types/global.types.js";

const ImageSchema = new mongoose.Schema<IImage>({
  path: {
    type: String,
    required: true,
  },
  public_id: {
    type: String,
    required: true,
  },
});

export default ImageSchema;