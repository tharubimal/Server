import app from "./app.js";
import http from "http";
import connectDatabase from "./config/db.config.js";
import ENV_CONFIG from "./config/env.config.js";
import { verifySMTPConnection } from "./config/nodemailer.config.js";

const PORT = ENV_CONFIG.PORT ?? 8000;
const DB_URI = ENV_CONFIG.DB_URI;

//* http server
const server = http.createServer(app);

//* connect database
connectDatabase(DB_URI);

//* listening for requests
server.listen(PORT, () => {
    verifySMTPConnection();
    console.log(`server is up & running at http://localhost:${PORT}`);
});
