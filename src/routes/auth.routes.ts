import express from "express";
import { login, register } from "../controllers/auth.controller.js";
import { changePassword } from "../controllers/auth.controller.js";
import { getProfile } from "../controllers/auth.controller.js";
import { forgotPassword } from "../controllers/auth.controller.js";

const router = express.Router();

//* login
router.post("/login", login);

//* register
router.post("/register", register);

//* get profile
router.get("/profile/:id", getProfile);

//* change password
router.put("/change-password", changePassword);

//* forgot password
router.post("/forgot-password", forgotPassword);

export default router;

