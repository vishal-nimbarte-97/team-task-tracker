const bcrypt = require("bcrypt");
const userRepo = require("../repositories/auth.repository");
const { generateToken } = require("../utils/jwt");
const ApiError = require("../utils/apiError");
const HTTP_STATUS = require("../constants/httpStatus");
const RESPONSE_CODES = require("../constants/responseCodes");

const login = async (data) => {
    const { email, password } = data;

    const user = await userRepo.findByEmail(email);

    if (!user) {
        throw new ApiError(
            HTTP_STATUS.UNAUTHORIZED,
            RESPONSE_CODES.INVALID_CREDENTIALS,
            "Invalid credentials"
        );
    }

    const isMatch = await bcrypt.compare(password, user.password_hash);

    if (!isMatch) {
        throw new ApiError(
            HTTP_STATUS.UNAUTHORIZED,
            RESPONSE_CODES.INVALID_CREDENTIALS,
            "Invalid credentials"
        );
    }

    const token = generateToken(user);

    return {
        user: {
            id: user.id,
            full_name: user.full_name,
            email: user.email,
            role: user.role,
        },
        token,
    };
};

module.exports = { login };