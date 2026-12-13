import app from "./app.js";
import http from "http";
import connectDatabase from "./config/db.config.js";
import ENV_CONFIG from "./config/env.config.js";
import { verifySMTPConnection } from "./config/nodemailer.config.js";
import { sendEmail } from "./utils/nodemailer.util.js";

const PORT = ENV_CONFIG.PORT ?? 8000;
const DB_URI = ENV_CONFIG.DB_URI;

//* http server
const server = http.createServer(app);

//* connect database
connectDatabase(DB_URI);

//* listening for requests
server.listen(PORT, () => {
    verifySMTPConnection();
    sendEmail({
        to: "bimalchaudhary314@gmail.com",
        subject: "Test Email",
        html: `
        <div>
            <h1 style="color: blue; font-size: 24px; "> Hello</h1>
            <p style="color: green; font-size: 16px; "> from TEAM_19 E-COMMERCE</p>
        </div>
        `
    });
    console.log(`server is up & running at http://localhost:${PORT}`);
});
