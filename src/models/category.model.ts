//* name, image, description
import mongoose, {  Document } from "mongoose";
import { IImage } from "../types/global.types.js";

//* category interface
export interface ICategoryDocument extends Document {
    name: string;
    image?: IImage;
    description?: string;
}

const categorySchema = new mongoose.Schema<ICategoryDocument>({
    name: {
        type: String,
        required:[true, "Name is required"],
        unique: [true, "Name must be unique"],
        trim: true,
    },
    image: {
        type: {
            path: {
                type: String,
                required: true,
            },
            public_id: {
                type: String,
                required: true,
            },
        },
        required: [false, "Image is required"],
        _id: false,
    },
    description: {
        type: String,
        required: [true, "Description is  required"],
        minLength: [50, "Description must be at least 50 characters"],
        trim: true,
    },
}, 
{ 
    timestamps: true 
});

//* category model */
const Category = mongoose.model<ICategoryDocument>("Category", categorySchema);

export default Category;