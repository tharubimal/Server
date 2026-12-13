//* send Email using nodemailer

import { SendMailOptions } from "nodemailer/lib/mailer/mail-message.js"
import transporter from "../config/nodemailer.config.js";
import ENV_CONFIG from "../config/env.config.js";

interface IMailOptions {
    to: string | string[];
    subject: string;
    html: string;
    cc?: string | string[];
    bcc?: string | string[];
    attachments?: any[];
}
export const sendEmail = async (options: IMailOptions) => {
    try {
        const {html, subject, to, cc, bcc, attachments} = options;
        const mailOptions: SendMailOptions = {
            from: `"TEAM_19 E-COMMERCE" <${ENV_CONFIG.SMTP_USER}>`, // sender address
            to, // list of receivers
            subject, // Subject line
            html,
        };

        if (cc) {
            mailOptions.cc = cc;
        }

        if (bcc) {
            mailOptions.bcc = bcc;
        }

        if (attachments) {
            mailOptions.attachments = attachments;
        }

    await transporter.sendMail(mailOptions);
    console.log("Email sent successfully.");
} catch (error) {
    console.error("Error sending email:", error);
 } 
};