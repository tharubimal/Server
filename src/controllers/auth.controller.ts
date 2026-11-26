import { Request, Response, NextFunction } from "express";
import User from "../models/user.model.js";
import CustomError from "../utils/customError.util.js";
import { hashPassword } from "../utils/bcrypt.util.js";

//* create account
export const register = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { full_name, email, password, phone } = req.body;

    if(!password) {
      // const error:any = new Error("Password is required");
      // error.status = "Failed";
      // error.statusCode = 400;
      throw new CustomError("Password is required", 400);
    }

    if(!email) {
      // const error:any = new Error("Email is required");
      // error.status = "Failed";
      // error.statusCode = 400;
      // throw error;
      throw new CustomError("Email is required", 400);
    }

    if(!full_name) {
      //res.stautus(400).json({
    //   message: "Full name is required",
    //   status: "error",
    //   data: null,
    // })
      // const error:any = new Error("Full name is required");
      // error.status = "Failed";
      // error.statusCode = 400;
      // throw error;
      throw new CustomError("Full name is required", 400);
    }

    // Check required fields
    // if (!full_name || !email || !password) {
    //   return res.status(400).json({
    //     message: "Full name, email and password are required",
    //     status: "Failed",
    //     data: null,
    //     success: false,
    //   });
    // }

    // // Check if user already exists
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(409).json({
        message: "user already exists",
        status: "Failed",
        data: null,
        success: false,
      });
    }

    //* Create new user
    const user = await User.create({
      full_name,
      email,
      password,
      phone,
    });

    const hash = await hashPassword(password);

    user.password = hash;

   res.status(201).json({
      message: "Account created successfully",
      status: "success",
      data: user,
      success: true,
    });
  } catch (error: any) {
    next(error);
  }
};

//* login
export const login = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { email, password } = req.body;

    if(!password) {
      // const error:any = new Error("Password is required");
      // error.status = "Failed";
      // error.statusCode = 400;
      // throw error;
      throw new CustomError("Password is required", 400);
    }

    if(!email) {
      // const error:any = new Error("Email is required");
      // error.status = "Failed";
      // error.statusCode = 400;
      // throw error;
      throw new CustomError("Email is required", 400);
    }

    //* find user by email
    const user = await User.findOne({ email });

    // Check required fields
    // if (!email || !password) { 
    //   return res.status(400).json({
    //     message: "Email and password are required",
    //     status: "error",
    //     data: null,
    //   });
    // }

    if (!user) {
      // const error:any = new Error("credentials does not match");
      // error.status = "Failed";
      // error.statusCode = 404;
      // throw error;
      throw new CustomError("credentials does not match", 404);
    }

    //* Compare passwords
    const isPasswordMatched = user.password === password;

    if(!isPasswordMatched) {
      // const error:any = new Error("credentials does not match");
      // error.status = "Fail";
      // error.statusCode = 401;
      // throw error;
      throw new CustomError("credentials does not match", 401);
    }
    // todo: hashing


    // todo: generate jwt token

    //* send success response
    return res.status(201).json({
      message: "Login successful",
      status: "success",
      data: user,
      success: true,
    });
  } catch (error: any) {
    next(error);
  }
};

//* change password

//* forgot password
