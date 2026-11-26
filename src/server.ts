import app from "./app.js";
import http from "http";
import connectDatabase from "./config/db.config.js";

const PORT = 8000;
const DB_URL = "mongodb://localhost:27017/team_19_project";

//* http server
const server = http.createServer(app);

//* connect database
connectDatabase(DB_URL);

//* listening for requests
server.listen(PORT, () => {
    console.log(`server is up & running at http://localhost:${PORT}`);
});
