import { Router } from "express";
import { create, getAll, getOne, remove, update } from "./productCn.mjs";

const modelRouter = Router();
modelRouter.route("/").get(getAll).post(create);
modelRouter.route("/:model").get(getOne).patch(update).delete(remove);

export default modelRouter;
