//* name, logo, description
import mongoose, {  Document } from "mongoose";

//* brand interface 
export interface IBrandDocument extends Document {
    name: string;
    logo?: string;
    description?: string;
}

const brandSchema = new mongoose.Schema<IBrandDocument>({
    name: {
        type: String,
        required:[true, "Name is required"],
        unique: [true, "Name must be unique"],
        trim: true,
    },

    logo: {
        type: String,
        required: [false, "Logo is not required"],
    },

    description: {
        type: String,
        required: [false, "Description is not required"],
        trim: true,
    },
}, 
{ 
    timestamps: true 
});

//* brand model */
const Brand = mongoose.model<IBrandDocument>("Brand", brandSchema);

export default Brand;