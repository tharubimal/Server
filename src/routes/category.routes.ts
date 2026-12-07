import { Router } from "express";

import {
  getAll,
  getById,
  createCategory,
  updateCategory,
  deleteCategory,
} from "../controllers/category.controller.js";

const router = Router();

//! getAll
router.get("/", getAll);

//! getById
router.get("/:id", getById);

//! create
router.post("/", createCategory);

//! update
router.put("/:id", updateCategory);

//! delete
router.delete("/:id", deleteCategory);

export default router;
