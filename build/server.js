import app from "./app.js";
import http from "http";
const PORT = 8000;
//* http server
const server = http.createServer(app);
//* listening for requests
server.listen(PORT, () => {
    console.log(`server is up & running at http://localhost:${PORT}`);
});
//# sourceMappingURL=server.js.map