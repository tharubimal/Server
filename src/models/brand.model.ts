//* name, logo, description
import mongoose, {  Document } from "mongoose";
import { IImage } from "../types/global.types.js";
import ImageSchema from "./image.model.js";

//* brand interface 
export interface IBrandDocument extends Document {
    name: string;
    logo: IImage;
    description: string;
}

const brandSchema = new mongoose.Schema<IBrandDocument>({
    name: {
        type: String,
        required:[true, "Name is required"],
        unique: [true, "Name must be unique"],
        trim: true,
    },

    logo: {
        type: ImageSchema,
        required: [true, "Logo is  required"],
    },

    description: {
        type: String,
        required: [true, "Description is  required"],
        trim: true,
    },
}, 
{ 
    timestamps: true 
});

//* brand model */
const Brand = mongoose.model<IBrandDocument>("Brand", brandSchema);

export default Brand;