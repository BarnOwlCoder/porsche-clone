import express from "express";
import * as carVariantController from "./carVariantController.mjs"; // Adjust path if needed
import { 
    validateRequest, 
    getOneValidator, 
    createValidator, 
    updateValidator, 
    removeValidator 
} from "./carVariantValidator.mjs";

const router = express.Router();

// Routes for /api/variants (or whatever base path you mount this to)
router
    .route("/")
    .get(carVariantController.getAll)
    .post(
        createValidator, 
        validateRequest, 
        carVariantController.create
    );

// Routes for /api/variants/:id
router
    .route("/:id")
    .get(
        getOneValidator, 
        validateRequest, 
        carVariantController.getOne
    )
    .patch(
        updateValidator, 
        validateRequest, 
        carVariantController.update
    )
    .delete(
        removeValidator, 
        validateRequest, 
        carVariantController.remove
    );

export default router;