const service = require("../services/project.service");
const HTTP_STATUS = require("../constants/httpStatus");

const createProject = async (req, res, next) => {
    try {
        const data = await service.createProject(req.body, req.user);

        res.status(HTTP_STATUS.CREATED).json({
            responseCode: "PROJECT_CREATED",
            message: "Project created successfully",
            data,
        });
    } catch (err) {
        next(err);
    }
};

const getProjects = async (req, res, next) => {
    try {
        const data = await service.getProjects(req.user);

        res.status(HTTP_STATUS.OK).json({
            responseCode: "PROJECT_FETCHED",
            message: "Projects fetched successfully",
            data,
        });
    } catch (err) {
        next(err);
    }
};

module.exports = { createProject, getProjects };