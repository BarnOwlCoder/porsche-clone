import { Router } from "express";
import { login, register } from "./authCn.js";
import { registerValidator, loginValidator } from "./authValidator.js";

const authRouter = Router();

// The validator runs first. If it passes, it moves to 'register'
authRouter.route("/register").post(registerValidator, register);
authRouter.route("/login").post(loginValidator, login);

export default authRouter;
