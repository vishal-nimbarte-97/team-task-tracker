const HTTP_STATUS = require("../constants/httpStatus");
const RESPONSE_CODES = require("../constants/responseCodes");

/**
 * RBAC Middleware
 * Usage: authorizeRole(["ADMIN", "MANAGER"])
 */
const authorizeRole = (allowedRoles = []) => {
    return (req, res, next) => {
        try {
            const user = req.user;

            // safety check
            if (!user) {
                return res.status(HTTP_STATUS.UNAUTHORIZED).json({
                    responseCode: RESPONSE_CODES.UNAUTHORIZED,
                    message: "Unauthorized access",
                    data: null,
                });
            }

            // check role
            if (!allowedRoles.includes(user.role)) {
                return res.status(HTTP_STATUS.FORBIDDEN).json({
                    responseCode: RESPONSE_CODES.FORBIDDEN,
                    message: "Access denied: insufficient permissions",
                    data: null,
                });
            }

            next();
        } catch (err) {
            console.error("ROLE MIDDLEWARE ERROR:", err);

            return res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({
                responseCode: "INTERNAL_SERVER_ERROR",
                message: "Role authorization failed",
                data: null,
            });
        }
    };
};

module.exports = authorizeRole;