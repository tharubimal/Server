import { Request, Response, NextFunction } from "express";
import User from "../models/user.model.js";
import CustomError from "../utils/customError.util.js";
import { comparePassword, hashPassword } from "../utils/bcrypt.util.js";
import { generateJwtToken } from "../utils/jwt.util.js";
import { sendSuccessResponse } from "../utils/sendSuccessRes.util.js";
import { generateResetToken } from "../utils/generateResetToken.util.js";
import ENV_CONFIG from "../config/env.config.js";
import { asyncHandler } from "../utils/asyncHandler.util.js";
import { uploadFileToCloud } from "../utils/cloudinary.util.js";

const folder = "/profile_image"; // Specify the folder path in Cloudinary

//* create account
export const register = asyncHandler (async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
    const { full_name, email, password, phone } = req.body;
    const file = req.file as Express.Multer.File; // Type assertion to specify the type of req.file
    console.log(file);

    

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


    //* Hash password
    const hash = await hashPassword(password);

    user.password = hash;


    // * Upload profile image to Cloudinary
    if (file) {
      const { public_id, path } = await uploadFileToCloud(file, folder);
      user.profile_image = {
        path, 
        public_id
      };                               // Save the Cloudinary image URL to the user document
    }

    //* save user to database
    await user.save();

    const { password: __, ...userData } = user.toObject();

    //* send success response
  //  res.status(201).json({
  //     message: "Account created successfully",
  //     status: "success",
  //     data: userData,
  //     success: true,
  //   });

  //* send success response using utility function */
  sendSuccessResponse(res, {
    message: "Account created successfully",
    statusCode: 201,
    data: userData,
  });
  });

//* login
export const login = asyncHandler (async (
  req: Request,
  res: Response
) => {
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
    // const isPasswordMatched = user.password === password;
    const isPasswordMatched = await comparePassword(password, user.password);

    if(!isPasswordMatched) {
      // const error:any = new Error("credentials does not match");
      // error.status = "Fail";
      // error.statusCode = 401;
      // throw error;
      throw new CustomError("credentials does not match", 401);
    }


    //* generate jwt token
    const access_token = generateJwtToken({
      _id: user._id,
      email: user.email,
      full_name: user.full_name,
      role: user.role,
    });


    //* remove password from user object
    const {password:__, ...userData} = user.toObject();

    //* set cookie
    res.cookie("access_token", access_token, {
      httpOnly: ENV_CONFIG.NODE_ENV !== "development", // Set to true in production
      secure: ENV_CONFIG.NODE_ENV !== "development", // Set to true in production
      sameSite: ENV_CONFIG.NODE_ENV === "development" ? "lax" : "none", // Set to "none" in production
      maxAge: Number(ENV_CONFIG.COOKIE_EXPIRES_IN) * 24 * 60 * 60 * 1000, // 7 days
    })

    //* send success response
    sendSuccessResponse(res, {
      statusCode: 201,
      message: "Login successful",
      data: {
        user: userData,
        access_token,
      },
    });

    // .json({
    //   message: "Login successful",
    //   status: "success",
    //   data: {
    //     user: userData,
    //     access_token,
    //   },
    //   success: true,
    // });
  });

//* change password
export const changePassword = asyncHandler(async (req: Request, res: Response) => {

    const { old_password, new_password } = req.body;

    const {email, _id} = req.user;  // from authentication middleware => req.user = {}

    if(!email) {
      throw new CustomError("Email ios required", 400);
    }

    if(!old_password){
      throw new CustomError("Old password is required", 400);
    }

    if(!new_password){
      throw new CustomError("New password is required", 400);
    }

    //* find user by email
    const user = await User.findOne ({ email, _id});

    if(!user) {
      throw new CustomError("Account not found", 404);
    }

    //* compare old password with the new password
    const isPasswordMatched = await comparePassword(old_password, user.password);

    if(!isPasswordMatched){
      throw new CustomError("Old password is incorrect", 400);
    }

    //* hash new password
    const hash = await hashPassword(new_password);

    user.password = hash;

    //* save user to database
    await user.save();

    // res.status(201).json({
    //   message: "Password changed successfully",
    //   status: "success",
    //   data: null,
    //   success: true,
    // });
    sendSuccessResponse(res, {
      statusCode: 201,
      message: "Password changed successfully",
      data: null,
    });

  }); 

//* get profile
export const getProfile = asyncHandler(async (req: Request, res: Response) => {
  
    const { id} = req.params;

    //* find user by id
    const user = await User.findById(id).select("-password");

    if(!user) {
      throw new CustomError("Account not found", 404);
    }

    // res.status(200).json({
    //   message: "Profile fetched successfully",
    //   status: "success",
    //   data: null,
    //   success: true,
    // });

    sendSuccessResponse(res, {
      statusCode: 200,
      message: "Profile fetched successfully",
      data: user,
    });

});

//* forgot password
export const forgotPassword = asyncHandler(async (req: Request, res: Response) => {
    const { email } = req.body;

    if(!email) {
      throw new CustomError("Email is required", 400);
    }

    //* find user by email
    const user = await User.findOne ({ email});

    if(!user) {
      throw new CustomError("Account not found", 404);
    }

    //* generate reset token
    const resetToken = generateResetToken({ email });

    //* save reset token to database
    user.set("resetToken", resetToken);
    await user.save();

    // res.status(200).json({
    //   message: "Password reset link sent successfully",
    //   status: "success",
    //   data: null,
    //   success: true,
    // });

    sendSuccessResponse(res, {
      statusCode: 200,
      message: "Password reset link sent successfully",
      data: null,
    });
});