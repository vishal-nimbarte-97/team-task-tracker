const repo = require("../repositories/project.repository");
const ApiError = require("../utils/ApiError");

const createProject = async (body, user) => {
    return await repo.create({
        organization_id: user.organization_id,
        name: body.name,
        description: body.description,
        created_by: user.userId,
    });
};

const getProjects = async (user) => {
    return await repo.findByOrg(user.organization_id);
};

module.exports = { createProject, getProjects };