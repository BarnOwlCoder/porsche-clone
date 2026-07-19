import express from "express";
import morgan from "morgan";
import cors from "cors";
import { fileURLToPath } from "url";
import path from "path";

import authRouter from "./src/Modules/Auth/auth.js";
import errorHandler from "./src/Middleware/errorHandler.mjs";
import userRouter from "./src/Modules/User/user.mjs";
import modelRouter from "./src/Modules/Product/product.mjs";
const app = express();

const __filename = fileURLToPath(import.meta.url);
export const __dirname = path.dirname(__filename);
// ------------------------------------------- middleware
app.use(express.json());
app.use(morgan("dev"));
app.use(
    cors({
        origin: "http://localhost:5173",
        methods: ["GET", "POST", "PUT", "DELETE"],
        credentials: true,
    }),
);

// ------------------------------------------- routes
app.use("/api/auth", authRouter);
app.use("/api/user", userRouter);
app.use("/api/model", modelRouter);

// ------------------------------------------- error handler
app.use(errorHandler);
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Not Found Page!",
    });
});

export default app;
