import { Router } from "express";

import {
  getAll,
  getById,
  create,
  update,
  remove,
} from "../controllers/brand.controller.js";

import authenticate from "../middlewares/authenticate.middleware.js";
import { Role } from "../types/enum.types.js";
import multerUpload from "../middlewares/multer.middleware.js";

const router = Router();
const upload = multerUpload();

// Get all brands
router.get("/", getAll);

// Get brand by ID
router.get("/:id", getById);

// Create brand (Admin only)
router.post("/", authenticate([Role.ADMIN]), upload.single("image"), create);

// Update brand (Admin only)
router.put("/:id", authenticate([Role.ADMIN]), upload.single("image"), update);

// Delete brand (Admin only)
router.delete("/:id", authenticate([Role.ADMIN]), remove);

export default router;
