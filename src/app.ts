import express from "express";
import authRoutes from "./routes/auth.routes.js";
import { errorHandler } from "./middlewares/errorHandler.middleware.js";

//? npm i --save-dev @types/package-name
//? npm i -D @types/package-name
//* express app instance
const app = express();

//* using middlewares
app.use(express.json({limit:"10mb"}));

//* ping route
app.get("/", (req, res) => {
    res.status(200).json({
        message: "server is up & running",
        status: "success",
        data: null
    })
})

//* using routes
app.use("/api/v1/auth", authRoutes);

//* fallback route handling
app.use((req, _ ,next) => {
    const message = `Can not ${req.method} on ${req.path}`;
    const error: any = new Error(message);
    error.statusCOde = 404;
    error.status = "Failed";
    error.success = false;

    next(error);
})
//* error handling
app.use(errorHandler);

export default app;