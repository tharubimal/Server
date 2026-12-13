//* send Email using nodemailer

import { SendMailOptions } from "nodemailer/lib/mailer/mail-message.js"
import transporter from "../config/nodemailer.config.js";
import ENV_CONFIG from "../config/env.config.js";

export const sendEmail = async () => {
    try {
        const mailOptions: SendMailOptions = {
            from: `"TEAM_19 E-COMMERCE" <${ENV_CONFIG.SMTP_USER}>`, // sender address
            to: "bimalchaudhary314@gmail.com",
            subject: "Testing nodemailer service",
            text: "Hello, this is a test email sent using nodemailer.",
    };
    await transporter.sendMail(mailOptions);
    console.log("Email sent successfully.");
} catch (error) {
    console.error("Error sending email:", error);
 } 
};