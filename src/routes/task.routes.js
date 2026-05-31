const router = require("express").Router();
const auth = require("../middlewares/auth.middleware");
const authorizeRole = require("../middlewares/role.middleware");
const controller = require("../controllers/task.controller");

router.post("/create", auth, authorizeRole(["ADMIN", "MANAGER"]), controller.createTask);

router.get("/list", auth, authorizeRole(["ADMIN", "MANAGER", "MEMBER"]), controller.getTasks);

router.patch("/:id/status", auth, controller.updateTaskStatus);

module.exports = router;