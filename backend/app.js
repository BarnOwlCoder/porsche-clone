import express from "express";
import morgan from "morgan";
import cors from "cors";
import { fileURLToPath } from "url";
import path from "path";

import authRouter from "./src/Modules/Auth/auth.js";
import errorHandler from "./src/Middleware/errorHandler.mjs";
import userRouter from "./src/Modules/User/user.mjs";
import modelRouter from "./src/Modules/Car/car.mjs";
import sliderRouter from "./src/Modules/Slider/slider.mjs";

const app = express();

const __filename = fileURLToPath(import.meta.url);
export const __dirname = path.dirname(__filename);

// ------------------------------------------- middleware
app.use(express.json());
app.use(morgan("dev"));
app.use(
    cors({
        origin: "http://localhost:5173",
        methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
        credentials: true,
    }),
);

// ------------------------------------------- routes
app.use("/api/auth", authRouter);
app.use("/api/users", userRouter);
app.use("/api/models", modelRouter);
app.use("/api/sliders",sliderRouter)
// ------------------------------------------- error handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Not Found Page!",
    });
});
app.use(errorHandler);

export default app;
