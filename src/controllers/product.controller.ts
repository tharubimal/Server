import { Request, Response } from "express";
import Product from "../models/product.model.js";
import { asyncHandler } from "../utils/asyncHandler.util.js";
import { sendSuccessResponse } from "../utils/sendSuccessRes.util.js";
import CustomError from "../utils/customError.util.js";
import { IImage } from "../types/global.types.js";
import { uploadFileToCloud } from "../utils/cloudinary.util.js";

const upload_folder = "products"; // Define the upload folder for products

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

        const {cover_image, images} = req.files as {
            cover_image: Express.Multer.File[];
            images: Express.Multer.File[];
        };

    const { 
        name, 
        description,
        stock,
        brand, 
        category,
        is_new_arrival, 
        is_featured
    } = req.body;

    if(!name) throw new CustomError(" name is required", 400);
    if(!description) throw new CustomError(" description is required", 400);
    if(!stock) throw new CustomError(" stock is required", 400);
    if(!brand) throw new CustomError(" brand is required", 400);
    if(!category) throw new CustomError(" category is required", 400);


    if (!cover_image[0]) throw new CustomError("Cover image is required", 400);
    if(images.length <= 2)
        throw new CustomError("At least 3 images are required", 400);


    const product = new Product({
        name,
        description,
        stock,
        brand,
        category,
        is_new_arrival,
        is_featured
    });

    //* upload cover image
    const cover = await uploadFileToCloud(cover_image[0], upload_folder);
    product.cover_image = cover;

    //* upload images
    const image_promises = images.map((file) => 
        uploadFileToCloud(file, upload_folder),
);

    //* allSettled
    const settled_promise = await Promise.allSettled(image_promises);
    const image_url: IImage[] = settled_promise.filter((res) => res.status = "fulfilled")
        .filter((res) => (res.status = "fulfilled"))
        .map((img: any)=> img.value);

    product.images = image_url;

    //* Save the product to the database
    await product.save();


    sendSuccessResponse(res, {
        message: "Product created successfully",
        statusCode: 201,
        data: product,
    });
});

//* update

//* delete
