import { Request, Response, NextFunction } from "express";
import User from "../models/user.model.js";

//* get all users
export const getAllUsers = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const users = await User.find();

    return res.status(200).json({
      message: "Users fetched successfully",
      status: "success",
      data: users,
    });
  } catch (error) {
    next(error);
  }
};

//* get user by id
export const getUserById = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.params;

    const user = await User.findById(id);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
        status: "error",
        data: null,
      });
    }

    return res.status(200).json({
      message: "User fetched successfully",
      status: "success",
      data: user,
    });
  } catch (error) {
    next(error);
  }
};

//* suspend account
export const suspendAccount = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.params;

    const user = await User.findByIdAndUpdate(
      id,
      { status: "suspended" },
      { new: true },
    );

    if (!user) {
      return res.status(404).json({
        message: "User not found",
        status: "error",
        data: null,
      });
    }

    return res.status(200).json({
      message: "Account suspended successfully",
      status: "success",
      data: user,
    });
  } catch (error) {
    next(error);
  }
};
