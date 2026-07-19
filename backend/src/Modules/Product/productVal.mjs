import { body, validationResult } from "express-validator";
import AppError from "../../Utils/AppError.mjs";

// 1. Define the validation rules
export const createProductValidator = [
    body("name").trim().notEmpty().withMessage("Product name is required.").isString().withMessage("Product name must be a string."),

    body("model").trim().notEmpty().withMessage("Model is required.").isString().withMessage("Model must be a string."),

    body("slug").trim().notEmpty().withMessage("Slug is required.").isString().withMessage("Slug must be a string.").toLowerCase(),
    // Note: Uniqueness is checked by the database, not express-validator
    // You can add a custom validator here to check the DB if you prefer to catch it early

    body("shortDescription").notEmpty().withMessage("Short description is required.").isString().withMessage("Short description must be a string."),

    body("description").notEmpty().withMessage("Description is required.").isString().withMessage("Description must be a string."),

    body("categoryId")
        .isArray({ min: 1 })
        .withMessage("categoryId must be an array with at least one item.")
        .custom((value) => value.every((id) => id.match(/^[0-9a-fA-F]{24}$/)))
        .withMessage("One or more categoryIds are not valid Mongo ObjectIds."),

    body("thumbnail").notEmpty().withMessage("Thumbnail is required.").isString().withMessage("Thumbnail must be a valid string path/URL."),

    body("gallery").optional().isArray().withMessage("Gallery must be an array of strings."),
    body("gallery.*").optional().isString().withMessage("Each gallery item must be a string."),

    body("tags").optional().isArray().withMessage("Tags must be an array of strings."),
    body("tags.*").optional().isString().withMessage("Each tag must be a string.").toLowerCase(),

    body("specifications").optional().isObject().withMessage("Specifications must be an object (Map)."),

    body("variantOptions").optional().isObject().withMessage("Variant options must be an object."),
    body("variantOptions.color").optional().isArray().withMessage("Color variants must be an array."),
    body("variantOptions.storage").optional().isArray().withMessage("Storage variants must be an array."),
    body("variantOptions.size").optional().isArray().withMessage("Size variants must be an array."),
    body("variantOptions.material").optional().isArray().withMessage("Material variants must be an array."),

    body("isPublished").optional().isBoolean().withMessage("isPublished must be a boolean.").toBoolean(), // Sanitize: converts "true" or "false" strings to actual booleans

    body("isFeatured").optional().isBoolean().withMessage("isFeatured must be a boolean.").toBoolean(),

    body("seo").optional().isObject().withMessage("SEO must be an object."),
    body("seo.title").optional().isString().withMessage("SEO title must be a string."),
    body("seo.description").optional().isString().withMessage("SEO description must be a string."),
    body("seo.keywords").optional().isArray().withMessage("SEO keywords must be an array."),
];

// 2. Middleware to catch the errors and pass them to your global error handler
export const validateRequest = (req, res, next) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        // Extract the first error message to send to the client
        const errorMessage = errors.array()[0].msg;

        // Pass to your existing AppError handler
        return next(AppError.badRequest(errorMessage));
    }

    next();
};
