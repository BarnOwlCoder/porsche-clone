import { Router } from "express";
import { create, getAll, getOne, remove, update } from "./carCn.mjs";
import { validateCreateCar, validateUpdateCar, validateIdParam, validateRequest } from "./carVal.mjs";

const modelRouter = Router();

// Apply create validation
modelRouter.route("/").get(getAll).post(validateCreateCar, validateRequest, create);

// Apply ID validation and update validation
// Note: Changed /:model to /:id to match req.params.id in your controllers
modelRouter
    .route("/:id")
    .get(validateIdParam, validateRequest, getOne)
    .patch(validateIdParam, validateUpdateCar, validateRequest, update)
    .delete(validateIdParam, validateRequest, remove);

export default modelRouter;
