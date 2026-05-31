const userRepo = require("../repositories/user.repository");
const bcrypt = require("bcrypt");
const ApiError = require("../utils/ApiError");
const HTTP_STATUS = require("../constants/httpStatus");
const RESPONSE_CODES = require("../constants/responseCodes");

const createUser = async (data, currentUser) => {
    const { full_name, email, password, role } = data;

    const existing = await userRepo.findByEmail(email);
    if (existing) {
        throw new ApiError(
            HTTP_STATUS.CONFLICT,
            "USER_ALREADY_EXISTS",
            "User already exists"
        );
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await userRepo.create({
        organization_id: currentUser.organization_id,
        full_name,
        email,
        password_hash: hashedPassword,
        role,
    });

    return user;
};

const getUsers = async (currentUser) => {
    return await userRepo.findByOrg(currentUser.organization_id);
};

const getUserById = async (id, currentUser) => {
    const user = await userRepo.findById(id, currentUser.organization_id);

    if (!user) {
        throw new ApiError(
            HTTP_STATUS.NOT_FOUND,
            RESPONSE_CODES.USER_NOT_FOUND,
            "User not found"
        );
    }

    return user;
};

const updateUser = async (id, data, currentUser) => {
    const user = await userRepo.findById(id, currentUser.organization_id);

    if (!user) {
        throw new ApiError(
            HTTP_STATUS.NOT_FOUND,
            RESPONSE_CODES.USER_NOT_FOUND,
            "User not found"
        );
    }

    return await userRepo.update(id, data);
};

module.exports = {
    createUser,
    getUsers,
    getUserById,
    updateUser,
};