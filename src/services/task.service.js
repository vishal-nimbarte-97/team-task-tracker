const redisClient = require("../config/redis");
const repo = require("../repositories/task.repository");
const ApiError = require("../utils/ApiError");

// allowed transitions
const transitions = {
    TODO: ["IN_PROGRESS", "BLOCKED"],
    IN_PROGRESS: ["IN_REVIEW", "BLOCKED"],
    IN_REVIEW: ["DONE", "BLOCKED"],
    BLOCKED: ["TODO"],
    DONE: [],
};

const createTask = async (body, user) => {
    return await repo.create({
        organization_id: user.organization_id,
        project_id: body.project_id,
        title: body.title,
        description: body.description,
        priority: body.priority,
        due_date: body.due_date,
        assignee_id: body.assignee_id,
        created_by: user.userId,
    });
};

const getTasks = async (query, currentUser) => {

    const cacheKey = `tasks:${currentUser.userId}:${JSON.stringify(query)}`;

    // Check cache
    const cachedData = await redisClient.get(cacheKey);
    console.log("Checking cache with key:", cacheKey);
    console.log("Cached data:", cachedData);

    if (cachedData) {
        console.log("CACHE HIT");
        return JSON.parse(cachedData);
    }

    console.log("CACHE MISS");

    const tasks = await taskRepo.findAll(
        currentUser.organization_id,
        query
    );

    await redisClient.setEx(
        cacheKey,
        300,
        tasks
    );

    return tasks;
};


const updateStatus = async (taskId, newStatus, user) => {
    const task = await repo.findById(taskId);

    if (!task) {
        throw new ApiError(404, "TASK_NOT_FOUND", "Task not found");
    }

    // RBAC RULE
    if (user.role === "MEMBER" && task.assignee_id !== user.userId) {
        throw new ApiError(403, "FORBIDDEN", "Not your task");
    }

    // transition rule
    if (!transitions[task.status].includes(newStatus)) {
        throw new ApiError(
            400,
            "INVALID_TRANSITION",
            "Invalid status transition"
        );
    }

    return await repo.updateStatus(taskId, newStatus);
};

module.exports = { createTask, getTasks, updateStatus };