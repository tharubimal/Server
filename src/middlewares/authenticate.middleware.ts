import { NextFunction, Request, Response } from "express";
import CustomError from "../utils/customError.util.js";
import { verifyToken } from "../utils/jwt.util.js";
import { Role } from "../types/enum.types.js";

const authenticate = (roles?: Role[]) => {
    return (req: Request, res: Response, next: NextFunction) => {
        try {
            // console.log(req.headers);
            console.log(req.cookies);
            const access_token = req.cookies.access_token;

            if(!access_token) {
                throw new CustomError("Unauthorized , token required", 401);
            }
            console.log(access_token.split("."));
            if (access_token.split(".").length !== 3) {
                throw new CustomError("Unauthorized , invalid token", 401);
            }

            //* verify access token
            const decoded_data = verifyToken(access_token);
            console.log(decoded_data);

            //* decode the token and check if the user has the required role
            if(!decoded_data) {
                throw new CustomError("Unauthorized , invalid token", 401);
            }

            //* check user role permission
            if (roles && roles.length > 0 && !roles.includes(decoded_data.role)) {
                throw new CustomError("Unauthorized , you don't have permission to access this resource", 403);
            }
            
            req.user = {
              _id: decoded_data._id,
              email: decoded_data.email,
              role: decoded_data.role,
              full_name: decoded_data.full_name,
            };
            
            next();
        } catch (error) {
            next(error);
        }
    }
}

export default authenticate;