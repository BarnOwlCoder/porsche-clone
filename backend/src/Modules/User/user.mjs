import { Router } from "express";
import { getAll, getOne, remove, update } from "./userCn.mjs";

const userRouter = Router();

userRouter.route("/").get(getAll);
userRouter.route("/:id").get(getOne).patch(update).delete(remove);

export default userRouter
