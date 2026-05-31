const router = require("express").Router();
const auth = require("../middlewares/auth.middleware");
const authorizeRole = require("../middlewares/role.middleware");
const controller = require("../controllers/project.controller");

router.post("/create", auth, authorizeRole(["ADMIN", "MANAGER"]), controller.createProject);

router.get("/get-projects", auth, authorizeRole(["ADMIN", "MANAGER", "MEMBER"]), controller.getProjects);

module.exports = router;