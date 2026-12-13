import nodemailer from "nodemailer";
import ENV_CONFIG from './env.config.js';

//* transporter configuration
const transporter = nodemailer.createTransport({
  host: ENV_CONFIG.SMTP_HOST,
  port: ENV_CONFIG.SMTP_PORT,
  secure: ENV_CONFIG.SMTP_PORT === 465, // true for 465, false for other ports
  auth: {
    user: ENV_CONFIG.SMTP_USER,
    pass: ENV_CONFIG.SMTP_PASS, // generated ethereal password
  },
});

export const verifySMTPConnection = async () => {
  try {
    await transporter.verify();
    console.log("SMTP connection verified successfully.");
  } catch (error) {
    console.error("Error verifying SMTP connection:", error);
  }
}

export default transporter;