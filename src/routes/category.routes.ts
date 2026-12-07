import { Router } from "express";
import multer from "multer";

import {
  getAll,
  getById,
  create,
  update,
  remove,
} from "../controllers/category.controller.js";
import authenticate from "../middlewares/authenticate.middleware.js";
import { Role } from "../types/enum.types.js";

const router = Router();
const upload = multer({ dest: "uploads/" });

//! getAll
router.get("/", getAll);

//! getById
router.get("/:id", getById);

//! create
router.post("/", authenticate([Role.ADMIN]), upload.single("image"), create);

//! update
router.put("/:id", authenticate([Role.ADMIN]), upload.single("image"), update);

//! delete
router.delete("/:id", authenticate([Role.ADMIN]), remove);

export default router;
