import express from "express";
import { login, register } from "../controllers/auth.controller.js";
import { changePassword } from "../controllers/auth.controller.js";
import { getProfile } from "../controllers/auth.controller.js";
import { forgotPassword } from "../controllers/auth.controller.js";
import multerUpload from "../middlewares/multer.middleware.js"; // Import the multerUpload function from the middleware
import authenticate from "../middlewares/authenticate.middleware.js";
import { Role } from "../types/enum.types.js";
import { validator } from "../middlewares/validator.middleware.js";
import { loginSchema } from "../validators/auth.validator.js"; // Import the loginSchema from the validator file

//* Call the multerUpload function to get the upload instance
const upload = multerUpload(); // Call the multerUpload function to get the upload instance

//* Create a new router instance
const router = express.Router();

//* login
router.post("/login",validator(loginSchema), login);

//* register
router.post("/register",upload.single("profile_image"), register);


//* get profile
router.get("/profile/:id", getProfile);

//* change password
router.put("/change-password",authenticate([Role.ADMIN, Role.USER]), changePassword);

//* forgot password
router.post("/forgot-password", forgotPassword);

export default router;
