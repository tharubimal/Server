// mongoose model for user
// full_name , email, password, phone, profile_image
import mongoose, {Document} from "mongoose";
import { Role } from "../types/enum.types.js";
import { IImage } from "../types/global.types.js";

//* user interface
interface IUserDocument extends Document {
  full_name: string;
  email: string;
  password: string;
  phone?: string;
  profile_image?: IImage;
  role: Role;
}

//* user schema */
const userSchema = new mongoose.Schema<IUserDocument>({
    full_name: {
        type: String,
        required: [true, "Full name is required"],
        minlength: [3, "Full name must be at least 3 characters"],
        maxlength: [50, "cannot exceed 50 characters"],
        trim: true,
    },
    email: {
        type: String,
        required: [true, "Email is required"],
        unique: [true, "Email already exists"],
        trim: true,
        lowercase: true,
    },
    password: {
        type: String,
        required: [true, "Password is required"],
    },
    profile_image: {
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
        default: null,
        _id: false, // Prevent Mongoose from creating an _id for the nested object
    },
    role: {
        type: String,
        enum: Object.values(Role),
        default: Role.USER,  // Set default role to USER
    },

    phone: String,
    
},
 {
    timestamps: true,
});

// const userSchema = new Schema({
//     full_name: {
//         type: String,
//         required: true,
//     },
//     email: {
//         type: String,
//         required: true,
//         unique: true,
//         lowercase: true,
//     },
//     password: {
//         type: String,
//         required: true,
//         minlength: 6,
//     },
//     phone: {
//         type: String,
//     },
//     profile_image: {
//         type: String,
//         default: "",
//     },
// },
// {
//     timestamps: true,
// });

//* user schema */
const User = mongoose.model<IUserDocument>("User", userSchema);

export default User;
