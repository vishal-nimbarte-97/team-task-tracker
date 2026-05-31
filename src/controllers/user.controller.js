const userService = require("../services/user.service");
const HTTP_STATUS = require("../constants/httpStatus");

const createUser = async (req, res, next) => {
    try {
        const result = await userService.createUser(req.body, req.user);

        res.status(HTTP_STATUS.CREATED).json({
            responseCode: "USER_CREATED",
            message: "User created successfully",
            data: result,
        });
    } catch (err) {
        next(err);
    }
};

const getUsers = async (req, res, next) => {
    try {
        const result = await userService.getUsers(req.user);

        res.status(HTTP_STATUS.OK).json({
            responseCode: "USER_FETCHED",
            message: "Users fetched successfully",
            data: result,
        });
    } catch (err) {
        next(err);
    }
};

const getUserById = async (req, res, next) => {
    try {
        const result = await userService.getUserById(req.params.id, req.user);

        res.status(HTTP_STATUS.OK).json({
            responseCode: "USER_FETCHED",
            message: "User fetched successfully",
            data: result,
        });
    } catch (err) {
        next(err);
    }
};

const updateUser = async (req, res, next) => {
    try {
        const result = await userService.updateUser(
            req.params.id,
            req.body,
            req.user
        );

        res.status(HTTP_STATUS.OK).json({
            responseCode: "USER_UPDATED",
            message: "User updated successfully",
            data: result,
        });
    } catch (err) {
        next(err);
    }
};

module.exports = {
    createUser,
    getUsers,
    getUserById,
    updateUser,
};