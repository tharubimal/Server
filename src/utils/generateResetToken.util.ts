//* Generate a reset token for password reset
import jwt from "jsonwebtoken";

export const generateResetToken = (payload: { email: string }) => {
    const token = jwt.sign(payload, "ajsdhxhgdfb%^&*^%$#@!@#$%^&*()_+{}|:<>?~`", {
        expiresIn: "1h",
    });
    return token;
}