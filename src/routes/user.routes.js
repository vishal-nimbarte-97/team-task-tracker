const express = require("express");
const router = express.Router();

const userController = require("../controllers/user.controller");
const authMiddleware = require("../middlewares/auth.middleware");
const authorizeRole = require("../middlewares/role.middleware");

// ADMIN ONLY - create user
router.post("/create", authMiddleware, authorizeRole(["ADMIN"]), userController.createUser);

// ADMIN + MANAGER - list users
router.get("/get-user-list", authMiddleware, authorizeRole(["ADMIN", "MANAGER"]), userController.getUsers);

// ADMIN ONLY - get user by id
router.get("/get-user/:id", authMiddleware, authorizeRole(["ADMIN"]), userController.getUserById);

// ADMIN ONLY - update user
router.put("/update-user/:id", authMiddleware, authorizeRole(["ADMIN"]), userController.updateUser);

module.exports = router;