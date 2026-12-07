import { Router } from "express";

import {
  getAllCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory,
} from "../controllers/category.controller.js";

const router = Router();

//! getAll
router.get("/", getAllCategories);

//! getById
router.get("/:id", getCategoryById);

//! create
router.post("/", createCategory);

//! update
router.put("/:id", updateCategory);

//! delete
router.delete("/:id", deleteCategory);

export default router;
