import { NextFunction, Request, Response } from "express";
import { Role } from "../models/user.model.js";


const authenticate = (roles?: Role[]) => {
    return (req: Request, res: Response, next: NextFunction) => {
        try {
            
        } catch (error) {
            next(error);
        }
    }
}

export default authenticate;