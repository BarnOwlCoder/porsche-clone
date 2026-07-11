class AppError extends Error {
    constructor(message, statusCode, error = null) {
        super(message);

        this.statusCode = statusCode;
        this.error = error;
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
        return new AppError(message, 500, error);
    }
}

export default AppError;
