  import { Request, Response } from "express";
  import Category from "../models/category.model.js";
  import {asyncHandler} from "../utils/asyncHandler.util.js";
  import { deleteFileFromCloud, uploadFileToCloud } from "../utils/cloudinary.util.js";
  import { sendSuccessResponse } from "../utils/sendSuccessRes.util.js";
  import CustomError from "../utils/customError.util.js";

  const upload_folder = "/category"; // Specify the folder path in Cloudinary

  //! getAll
  export const getAll = asyncHandler(
    async (req: Request, res: Response) => {
      const categories = await Category.find();

      // res.status(200).json({
      //   message: "Categories fetched successfully",
      //   status: "success",
      //   data: categories,
      // });

      //* send success response with categories
      sendSuccessResponse( res, {
        message: "Categories fetched successfully",
        statusCode: 200,
        data: categories,
      });
    },
  );

  //! getById
  export const getById = asyncHandler(
    async (req: Request, res: Response) => {
      const category = await Category.findById(req.params.id);

      if (!category) {
        res.status(404);
        throw new Error("Category not found");
      }

      sendSuccessResponse(
        res, {
          message: "Category fetched successfully",
          statusCode: 200,
          data: category,
        }
      );
    },
  );

  //! create
  export const create = asyncHandler(
    async (req: Request, res: Response) => {
      const {name, description} = req.body;
      const file = req.file;

      if(!file) {
        throw new CustomError("Image is required", 400);
      }
      const category = new Category({ name, description });

      //* upload image to cloudinary
      const {path, public_id} = await uploadFileToCloud(file, upload_folder);

      category.image = {
        path,
        public_id,
      };

      //* save category to database
      await category.save();

      sendSuccessResponse( res, {
        message: "Category created successfully",
        statusCode: 200,
        data: category,
      });
    },
  );

  //! update
  export const update = asyncHandler(
    async (req: Request, res: Response) => {
      const { name, description } = req.body;
      const file = req.file;

      const category = await Category.findById(req.params.id);

      if (!category) {
        throw new CustomError("Category not found",404);
      }

      if (name) {
        category.name = name;
      }

      if (description) {
        category.description = description;
      }

      if (file) {
        //* upload image to cloudinary
        const { path, public_id } = await uploadFileToCloud(file, upload_folder);

        //* assign new image to category
        category.image = {
          path,
          public_id,
        };

        //* delete old image from cloudinary
        await deleteFileFromCloud(category.image.public_id);
      }

      //* save category to database
      await category.save();


      //* send success response with updated category
      sendSuccessResponse( res, {
        message: "Category updated successfully",
        statusCode: 200,
        data: category,
      });
    }
  );

  //! delete
  export const remove = asyncHandler(
    async (req: Request, res: Response) => {
      const category = await Category.findById(req.params.id);

      if (!category) {
        // res.status(404);
        throw new CustomError("Category not found",404);
      }

      //* delete image from cloudinary
      await deleteFileFromCloud(category.image.public_id);

      //* delete category from database
      await category.deleteOne();

      sendSuccessResponse( res, {
        message: "Category deleted successfully",
        statusCode: 200,
        data: category,
      });
    },
  );

