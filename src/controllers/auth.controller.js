const HTTP_STATUS = require("../constants/httpStatus");
const authService = require("../services/auth.service");

const login = async (req, res, next) => {
    try {

        const result = await authService.login(req.body);

        return res.status(HTTP_STATUS.OK).json({
            responseCode: "LOGIN_SUCCESS",
            message: "Login successful",
            data: result,
        });

    } catch (err) {
        next(err);
    }
};

module.exports = { login };