const errorHandler = (err, req, res, next) => {
    return res.status(err.statusCode || 500).json({
        success: false,
        message: err.message,
        error: process.env.NODE_ENV === "development" ? err.error : undefined,
    });
};

export default errorHandler;
