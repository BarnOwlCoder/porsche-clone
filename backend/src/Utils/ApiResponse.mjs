class ApiResponse {
    static called(data, message = "success", success = true) {
        return {
            success,
            message,
            data,
        };
    }

    static created(data, message = "Document/s Created successfully", success = true) {
        return {
            success,
            message,
            data,
        };
    }

    static remove(message = "Document remove successfully", success = true) {
        return {
            success,
            message,
        };
    }
}

export default ApiResponse;
