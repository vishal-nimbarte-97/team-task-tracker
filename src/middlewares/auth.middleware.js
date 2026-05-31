const jwt = require("jsonwebtoken");
const HTTP_STATUS = require("../constants/httpStatus");
const RESPONSE_CODES = require("../constants/responseCodes");

const authMiddleware = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        // 1. Check header exists
        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(HTTP_STATUS.UNAUTHORIZED).json({
                responseCode: RESPONSE_CODES.UNAUTHORIZED,
                message: "No token provided",
                data: null,
            });
        }

        // 2. Extract token
        const token = authHeader.split(" ")[1];

        // 3. Verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // 4. Attach user to request
        req.user = {
            userId: decoded.userId,
            role: decoded.role,
            organization_id: decoded.organization_id,
        };

        next();
    } catch (err) {
        console.error("AUTH ERROR:", err.message);

        // Token expired
        if (err.name === "TokenExpiredError") {
            return res.status(HTTP_STATUS.UNAUTHORIZED).json({
                responseCode: RESPONSE_CODES.TOKEN_EXPIRED,
                message: "Token expired",
                data: null,
            });
        }

        // Invalid token
        if (err.name === "JsonWebTokenError") {
            return res.status(HTTP_STATUS.UNAUTHORIZED).json({
                responseCode: RESPONSE_CODES.UNAUTHORIZED,
                message: "Invalid token",
                data: null,
            });
        }

        // fallback
        return res.status(HTTP_STATUS.UNAUTHORIZED).json({
            responseCode: RESPONSE_CODES.UNAUTHORIZED,
            message: "Unauthorized access",
            data: null,
        });
    }
};

module.exports = authMiddleware;