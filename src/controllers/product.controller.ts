import { Request, Response } from "express";
import Product from "../models/product.model.js";
import { asyncHandler } from "../utils/asyncHandler.util.js";
import { sendSuccessResponse } from "../utils/sendSuccessRes.util.js";
import CustomError from "../utils/customError.util.js";

//* getAll
export const getAll = asyncHandler(async (req: Request, res: Response) => {
    const products = await Product.find();

    sendSuccessResponse(res, {
        message: "Products fetched successfully",
        statusCode: 200,
        data: products,
    });
});

//* getById
export const getById = asyncHandler(async (req: Request, res: Response) => {
    const product = await Product.findById(req.params.id);

    if (!product) {
        throw new CustomError("Product not found", 404);
    }

    sendSuccessResponse(res, {
        message: "Product fetched successfully",
        statusCode: 200,
        data: product,
    });
});

//* create
export const create = asyncHandler(async (req: Request, res: Response) => {
    const { name, description, price, category } = req.body;
    const file = req.file;

    if(!file){
        throw new CustomError("Product image is required", 400);
    }

    const product = await Product.create({
        name,
        description,
        price,
    });

    sendSuccessResponse(res, {
        message: "Product created successfully",
        statusCode: 201,
        data: product,
    });
});


