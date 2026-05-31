const ApiError = require("../utils/ApiError");
const HTTP_STATUS = require("../constants/httpStatus");

const errorHandler = (err, req, res, next) => {
    console.error("Error :", err);

    // If it's our custom error
    if (err.statusCode && err.code) {
        return res.status(err.statusCode).json({
            responseCode: err.code,
            message: err.message,
            data: null,
        });
    }

    // fallback unknown error
    return res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({
        responseCode: "INTERNAL_SERVER_ERROR",
        message: "Something went wrong",
        data: null,
    });
};

module.exports = errorHandler;