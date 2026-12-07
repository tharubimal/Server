import { Request, Response } from "express";
import Brand from "../models/brand.model.js";
import { asyncHandler } from "../utils/asyncHandler.util.js";
import { uploadFileToCloud } from "../utils/cloudinary.util.js";
import { sendSuccessResponse } from "../utils/sendSuccessRes.util.js";
import CustomError from "../utils/customError.util.js";

//! getAll
export const getAll = asyncHandler(
  async (req: Request, res: Response) => {
    const brands = await Brand.find();

    // res.status(200).json({
    //   message: "Brands fetched successfully",
    //   status: "success",
    //   data: brands,
    // });
    

    //* send success response with brands
    sendSuccessResponse( res, {
      message: "Brands fetched successfully",
      statusCode: 200,
      data: brands,
    });

  },
);

//! getById
export const getById = asyncHandler(
  async (req: Request, res: Response) => {
    const brand = await Brand.findById(req.params.id);

    if (!brand) {
      // res.status(404);
      throw new CustomError("Brand not found", 404);
    }

    // res.status(200).json({
    //   message: "Brand fetched successfully",
    //   status: "success",
    //   data: brand,
    // });

    //* send success response with brand
    sendSuccessResponse(
      res, {
        message: "Brand fetched successfully",
        statusCode: 200,
        data: brand,
      }
    );
  },
);

//! create
export const create = asyncHandler(async (req: Request, res: Response) => {
  const { name, description } = req.body;

  const brand = await Brand.create({
    name,
    description,
  });

  sendSuccessResponse(res, {
    message: "Brand created successfully",
    statusCode: 201,
    data: brand,
  });
});

//! update
export const update = asyncHandler(async (req: Request, res: Response) => {
  const brand = await Brand.findById(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  if (!brand) {
    res.status(404);
    throw new Error("Brand not found");
  }

  res.status(200).json({
    message: "Brand updated successfully",
    status: "success",
    data: brand,
  });
});

//! delete
export const remove = asyncHandler(async (req: Request, res: Response) => {
  const brand = await Brand.findByIdAndDelete(req.params.id);

  if (!brand) {
    res.status(404);
    throw new Error("Brand not found");
  }

  res.status(200).json({
    message: "Brand deleted successfully",
    status: "success",
    data: brand,
  });
});

//* upload image for brand
export const uploadBrandImage = asyncHandler(async (req: Request, res: Response) => {
  if (!req.file) {
    res.status(400);
    throw new Error("No file uploaded");
  }

  const { public_id, path } = await uploadFileToCloud(req.file);

  const brand = await Brand.findByIdAndUpdate(req.params.id, { image: path }, { new: true });

  if (!brand) {
    res.status(404);
    throw new Error("Brand not found");
  }

  res.status(200).json({
    message: "Brand image uploaded successfully",
    status: "success",
    data: brand,
  });
});
