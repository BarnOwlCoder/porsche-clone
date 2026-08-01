import { body, param, validationResult } from "express-validator";
import AppError from "../../Utils/AppError.mjs";

// Middleware to check for validation errors and pass them to your global error handler
export const validateRequest = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        const errorMessages = errors
            .array()
            .map((err) => err.msg)
            .join(", ");
        // Assuming your AppError constructor takes (message, statusCode)
        return next(AppError.badRequest ? AppError.badRequest(errorMessages) : new AppError(errorMessages, 400));
    }
    next();
};

// Validation rules for creating a car
export const validateCreateCar = [
    body("model").trim().notEmpty().withMessage("Model name is required.").isString().withMessage("Model must be a string."),

    body("slug").trim().notEmpty().withMessage("Slug is required.").isString().withMessage("Slug must be a string.").toLowerCase(),

    body("variantId").optional().isArray().withMessage("VariantId must be an array of IDs."),
    body("variantId.*").optional().isMongoId().withMessage("One or more variant IDs are invalid."),

    body("description").optional().isString().withMessage("Description must be a string."),

    body("thumbnail").optional().isString().withMessage("Thumbnail must be a valid string path/URL."),

    body("gallery").optional().isArray().withMessage("Gallery must be an array of strings."),
    body("gallery.*").optional().isString().withMessage("Gallery items must be strings."),

    body("isActive").optional().isBoolean().withMessage("isActive must be a boolean."),

    body("order").optional().isNumeric().withMessage("Order must be a number."),
];

// Validation rules for updating a car (makes required fields optional)
export const validateUpdateCar = [
    body("model").optional().trim().isString(),
    body("slug").optional().trim().isString().toLowerCase(),
    body("variantId").optional().isArray(),
    body("variantId.*").optional().isMongoId(),
    body("description").optional().isString(),
    body("thumbnail").optional().isString(),
    body("gallery").optional().isArray(),
    body("gallery.*").optional().isString(),
    body("isActive").optional().isBoolean(),
    body("order").optional().isNumeric(),
];

// Validation for the ID parameter in the URL
export const validateIdParam = [param("id").isMongoId().withMessage("Invalid car ID format in URL.")];
