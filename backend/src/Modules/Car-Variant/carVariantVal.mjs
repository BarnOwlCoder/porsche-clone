import { body, param, query, validationResult } from "express-validator";

// Middleware to catch and return validation errors
export const validateRequest = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({
            status: "fail",
            message: "Validation failed",
            errors: errors.array(),
        });
    }
    next();
};

// Validator for getting a single variant
export const getOneValidator = [param("id").isMongoId().withMessage("Valid variant ID is required.")];

// Validator for creating a variant
export const createValidator = [
    query("modelId").isMongoId().withMessage("Valid modelId query parameter is required."),
    body("name").trim().notEmpty().withMessage("Name is required."),
    body("slug").trim().notEmpty().withMessage("Slug is required.").toLowerCase(),
    body("year").isInt().withMessage("Year must be a valid number."),
    body("price").isFloat({ min: 0 }).withMessage("Price must be a number greater than or equal to 0."),
    body("currency").optional().isString(),
    body("engine").optional().isString(),
    body("horsepower").optional().isNumeric(),
    body("transmission").optional().isIn(["Manual", "Automatic", "PDK"]).withMessage("Invalid transmission type."),
    body("drivetrain").optional().isIn(["RWD", "AWD"]).withMessage("Invalid drivetrain type."),
    body("acceleration").optional().isNumeric(),
    body("topSpeed").optional().isNumeric(),
    body("images").optional().isArray().withMessage("Images must be an array of strings."),
    body("stock").optional().isInt({ min: 0 }).withMessage("Stock must be a positive integer."),
    body("isAvailable").optional().isBoolean(),
];

// Validator for updating a variant
export const updateValidator = [
    param("id").isMongoId().withMessage("Valid variant ID is required."),
    query("slug").optional().isString().withMessage("Slug query parameter should be a string."),

    // All body fields are optional on update, but must be valid if provided
    body("name").optional().trim().notEmpty().withMessage("Name cannot be empty."),
    body("slug").optional().trim().notEmpty().toLowerCase(),
    body("year").optional().isInt(),
    body("price").optional().isFloat({ min: 0 }),
    body("currency").optional().isString(),
    body("engine").optional().isString(),
    body("horsepower").optional().isNumeric(),
    body("transmission").optional().isIn(["Manual", "Automatic", "PDK"]),
    body("drivetrain").optional().isIn(["RWD", "AWD"]),
    body("acceleration").optional().isNumeric(),
    body("topSpeed").optional().isNumeric(),
    body("images").optional().isArray(),
    body("stock").optional().isInt({ min: 0 }),
    body("isAvailable").optional().isBoolean(),
];

// Validator for removing a variant
export const removeValidator = [
    param("id").isMongoId().withMessage("Valid variant ID is required."),
    query("slug").optional().isString().withMessage("Slug query parameter is required to remove image assets."),
];
