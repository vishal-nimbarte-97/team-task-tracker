const service = require("../services/task.service");
const HTTP_STATUS = require("../constants/httpStatus");

const createTask = async (req, res, next) => {
    try {
        const data = await service.createTask(req.body, req.user);

        res.status(HTTP_STATUS.CREATED).json({
            responseCode: "TASK_CREATED",
            message: "Task created",
            data,
        });
    } catch (err) {
        next(err);
    }
};

const getTasks = async (req, res, next) => {
    try {
        const data = await service.getTasks(req.query, req.user);

        res.status(HTTP_STATUS.OK).json({
            responseCode: "TASK_FETCHED",
            message: "Tasks fetched",
            data,
        });
    } catch (err) {
        next(err);
    }
};

const updateTaskStatus = async (req, res, next) => {
    try {
        const data = await service.updateStatus(
            req.params.id,
            req.body.status,
            req.user
        );

        res.status(HTTP_STATUS.OK).json({
            responseCode: "TASK_UPDATED",
            message: "Task status updated",
            data,
        });
    } catch (err) {
        next(err);
    }
};

module.exports = { createTask, getTasks, updateTaskStatus };