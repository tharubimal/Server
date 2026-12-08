import {Router} from "express";
import { getAll, getById, create } from "../controllers/product.controller.js";


const router = Router();

// Get all products
router.get("/", getAll);

// Get product by ID
router.get("/:id", getById);

// Create a new product
router.post("/", create);