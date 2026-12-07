import { Request, Response } from "express";
import Category from "../models/category.model.js";
import {asyncHandler} from "../utils/asyncHandler.util.js";
import { uploadFileToCloud } from "../utils/cloudinary.util.js";

//! getAll
export const getAllCategories = asyncHandler(
  async (req: Request, res: Response) => {
    const categories = await Category.find();

    res.status(200).json({
      message: "Categories fetched successfully",
      status: "success",
      data: categories,
    });
  },
);

//! getById
export const getCategoryById = asyncHandler(
  async (req: Request, res: Response) => {
    const category = await Category.findById(req.params.id);

    if (!category) {
      res.status(404);
      throw new Error("Category not found");
    }

    res.status(200).json({
      message: "Category fetched successfully",
      status: "success",
      data: category,
    });
  },
);

//! create
export const createCategory = asyncHandler(
  async (req: Request, res: Response) => {
    const category = await Category.create(req.body);

    res.status(201).json({
      message: "Category created successfully",
      status: "success",
      data: category,
    });
  },
);

//! update
export const updateCategory = asyncHandler(
  async (req: Request, res: Response) => {
    const category = await Category.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!category) {
      res.status(404);
      throw new Error("Category not found");
    }

    res.status(200).json({
      message: "Category updated successfully",
      status: "success",
      data: category,
    });
  },
);

//! delete
export const deleteCategory = asyncHandler(
  async (req: Request, res: Response) => {
    const category = await Category.findByIdAndDelete(req.params.id);

    if (!category) {
      res.status(404);
      throw new Error("Category not found");
    }

    res.status(200).json({
      message: "Category deleted successfully",
      status: "success",
      data: category,
    });
  },
);

//* upload image
export const uploadCategoryImage = asyncHandler(async (req: Request, res: Response) => {
  if (!req.file) {
    res.status(400);
    throw new Error("No file uploaded");
  }

  const { public_id, path } = await uploadFileToCloud(req.file);

  const category = await Category.findByIdAndUpdate(req.params.id, { image: path }, { new: true });

  if (!category) {
    res.status(404);
    throw new Error("Category not found");
  }

  res.status(200).json({
    message: "Category image uploaded successfully",
    status: "success",
    data: category,
  });
});
