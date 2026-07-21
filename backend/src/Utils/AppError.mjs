class AppError extends Error {
    constructor(message, statusCode, error = null) {
        super(message);

        this.statusCode = statusCode;
        this.error = error;

        // 1. Flag this as a predicted, operational error
        this.isOperational = true;

        // 2. Clean up the stack trace for easier debugging in development
        Error.captureStackTrace(this, this.constructor);
    }

    static notFound(message = "Not Found Page", error = null) {
        return new AppError(message, 404, error);
    }

    static badRequest(message = "Bad Request", error = null) {
        return new AppError(message, 400, error);
    }

    static unauthorized(message = "Unauthorized", error = null) {
        return new AppError(message, 401, error);
    }

    static forbidden(message = "Forbidden", error = null) {
        return new AppError(message, 403, error);
    }

    static conflict(message = "Conflict", error = null) {
        return new AppError(message, 409, error);
    }

    static internal(message = "Internal Server Error", error = null) {
        // Internal errors usually aren't operational, but keeping it for consistency
        const err = new AppError(message, 500, error);
        err.isOperational = false;
        return err;
    }
}

export default AppError;
