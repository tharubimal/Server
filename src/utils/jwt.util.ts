import jwt from "jsonwebtoken";
import mongoose from "mongoose";
import { Role } from "../models/user.model.js";
import ENV_CONFIG from "../config/env.config.js";

interface IJwtPayload {
    _id: mongoose.Types.ObjectId;
    email: string;
    role: Role;
    full_name: string;
}

//* Generate JWT token
export const generateJwtToken = (payload: IJwtPayload) => {
    const token = jwt.sign(payload, ENV_CONFIG.JWT_SECRET, {
        expiresIn: ENV_CONFIG.JWT_EXPIRES_IN as any,
    });
    return token;
}

//* Verify JWT token
