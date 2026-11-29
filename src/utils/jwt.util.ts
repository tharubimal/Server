import jwt from "jsonwebtoken";
import mongoose from "mongoose";
import { Role } from "../models/user.model.js";

interface IJwtPayload {
    _id: mongoose.Types.ObjectId;
    email: string;
    role: Role;
    full_name: string;
}

//* Generate JWT token
export const generateJwtToken = (payload: IJwtPayload) => {
    const token = jwt.sign(payload, "ajsdhxhgdfb%^&*^%$#@!@#$%^&*()_+{}|:<>?~`", {
        expiresIn: "7d",
    });
    return token;
}

//* Verify JWT token
