//* name, image, description
import mongoose, {  Document } from "mongoose";

//* category interface
export interface ICategoryDocument extends Document {
    name: string;
    image?: string;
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
        type: String,
        required: [false, "Image is not required"],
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

//* category model */
const Category = mongoose.model<ICategoryDocument>("Category", categorySchema);

export default Category;