import { IImage } from "../types/global.types.js";
import mongoose, { Document } from "mongoose";
import ImageSchema from "./image.model.js";
//* name, price, description, cover_image, stock, discount, images, brand, category, is_new_arrival, is_featured

interface IProductDocument extends Document {
    name: string;
    price: number;
    description: string;
    cover_image: IImage;
    stock: number;
    discount?: number;
    images: IImage[];
    brand: mongoose.Types.ObjectId;
    category: mongoose.Types.ObjectId;
    is_new_arrival?: boolean;
    is_featured?: boolean;
}

//* product schema */
const productSchema = new mongoose.Schema<IProductDocument>({
    name: {
        type: String,
        required: [true, "Name is required"],
        // unique: [true, "Name must be unique"],
        trim: true,
    },
    price: {
        type: Number,
        required: [true, "Price is required"],
        min: [0, "Price must be greater than or equal to 0"],
        default: 0,
    },
    description: {
        type: String,
        required: [true, "Description is required"],
        minLength: [5, "Description must be at least 5 characters"],
        trim: true,
    },
    cover_image: {
        type: ImageSchema,
        required: [true, "Cover image is required"],
    },
    stock: {
        type: Number,
        required: [true, "Stock is required"],
        min: [0, "Stock must be greater than or equal to 0"],
        default: 0,
    },
    discount: {
        type: Number,
        min: [0, "Discount must be greater than or equal to 0"],
    },
    images: {
        type: [ImageSchema],
        default: [],
    },
    brand: {
        type: mongoose.Types.ObjectId,
        ref: "Brand", // Reference to the Brand model
        required: [true, "Brand is required"],
    },
    category: {
        type: mongoose.Types.ObjectId,
        ref: "Category",   // Reference to the Category model
        required: [true, "Category is required"],
    },
    is_new_arrival: {
        type: Boolean,
        default: true,
    },
    is_featured: {
        type: Boolean,
        default: false,
    },
},
{
    timestamps: true,
    
});

//* product model */
const Product = mongoose.model<IProductDocument>("Product", productSchema);

export default Product;