import { Request, Response } from "express";
import Brand from "../models/brand.model.js";
import { asyncHandler } from "../utils/asyncHandler.util.js";
import {
  uploadFileToCloud,
  deleteFileFromCloud,
} from "../utils/cloudinary.util.js";
import { sendSuccessResponse } from "../utils/sendSuccessRes.util.js";
import CustomError from "../utils/customError.util.js";

const upload_folder = "/brand";

//! getAll
export const getAll = asyncHandler(async (req: Request, res: Response) => {
  const brands = await Brand.find();

  sendSuccessResponse(res, {
    message: "Brands fetched successfully",
    statusCode: 200,
    data: brands,
  });
});

//! getById
export const getById = asyncHandler(async (req: Request, res: Response) => {
  const brand = await Brand.findById(req.params.id);

  if (!brand) {
    throw new CustomError("Brand not found", 404);
  }

  sendSuccessResponse(res, {
    message: "Brand fetched successfully",
    statusCode: 200,
    data: brand,
  });
});

//! create
export const create = asyncHandler(async (req: Request, res: Response) => {
  const { name, description } = req.body;
  const file = req.file;

  if (!file) {
    throw new CustomError("Brand image is required", 400);
  }

  const { path, public_id } = await uploadFileToCloud(file, upload_folder);

  const brand = await Brand.create({
    name,
    description,
    logo: {
      path,
      public_id,
    },
  });

  sendSuccessResponse(res, {
    message: "Brand created successfully",
    statusCode: 201,
    data: brand,
  });
});

//! update

export const update = asyncHandler(async (req: Request, res: Response) => {
  const { name, description } = req.body;
  const file = req.file;

  if (!file) {
    throw new CustomError("Brand image is required", 400);
  }

  const brand = await Brand.findById(req.params.id);

  if (!brand) {
    throw new CustomError("Brand not found", 404);
  }

  const oldPublicId = brand.logo.public_id;

  if (name) brand.name = name;
  if (description) brand.description = description;

  const { path, public_id } = await uploadFileToCloud(file, upload_folder);

  brand.logo = {
    path,
    public_id,
  };

  await brand.save();

  await deleteFileFromCloud(oldPublicId);

  sendSuccessResponse(res, {
    message: "Brand updated successfully",
    statusCode: 200,
    data: brand,
  });
});

//! delete
export const remove = asyncHandler(async (req: Request, res: Response) => {
  const brand = await Brand.findById(req.params.id);

  if (!brand) {
    throw new CustomError("Brand not found", 404);
  }

  //* delete brand logo from cloudinary
    await deleteFileFromCloud(brand.logo.public_id);
  

  await brand.deleteOne();

  sendSuccessResponse(res, {
    message: "Brand deleted successfully",
    statusCode: 200,
    data: brand,
  });
});
