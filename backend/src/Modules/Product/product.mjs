import { Router } from "express";
import { create, getAll, getOne, remove, update } from "./productCn.mjs";

const productRouter = Router();
productRouter.route("/").get(getAll).post(create);
productRouter.route("/:id").get(getOne).patch(update).delete(remove);

export default productRouter