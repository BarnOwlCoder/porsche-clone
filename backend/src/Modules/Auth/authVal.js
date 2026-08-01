import { body, validationResult } from "express-validator";
import AppError from "../../Utils/AppError.mjs";

// Reusable middleware to check for validation errors
const validate = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        // Grab the first error message and throw your custom AppError
        const errorMessage = errors.array()[0].msg;
        return next(AppError.badRequest(errorMessage));
    }
    next();
};

export const registerValidator = [
    body("email").trim().notEmpty().withMessage("Email is required.").isEmail().withMessage("Please provide a valid email address."),

    body("password")
        .notEmpty()
        .withMessage("Password is required.")
        .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&^#()_\-+=])[A-Za-z\d@$!%*?&^#()_\-+=]{8,}$/)
        .withMessage("Invalid Password. It must contain upper and lowercase letters, numbers, and special characters."),

    body("firstName").trim().notEmpty().withMessage("First name is required."),
    body("lastName").trim().notEmpty().withMessage("Last name is required."),

    validate, // Run the check at the end
];

export const loginValidator = [
    body("email").trim().notEmpty().withMessage("Email is required."),
    body("password").notEmpty().withMessage("Password is required."),
    validate,
];
