import express from "express";
//* express app instance
const app = express();
//* using middlewares
app.use(express.json({ limit: "10mb" }));
//* ping route
app.get("/", (req, res) => {
    res.status(200).json({
        message: "server is up & running",
        status: "success",
        data: null
    });
});
//* using routes
//* fallback route handling
//* error handling
export default app;
//# sourceMappingURL=app.js.map