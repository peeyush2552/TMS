const express = require("express");
const router = express.Router();
const { verifyAdmin, verifyToken } = require("../middleware/authMiddleware");

const {
  createUser,
  getUsers,
  getEmployeesByManager,
  updateUser,
  deleteUser,
} = require("../controllers/userController");

// Admin only routes
router.post("/", verifyAdmin, createUser);
router.get("/", verifyAdmin, getUsers);
router.put("/:id", verifyAdmin, updateUser);
router.delete("/:id", verifyAdmin, deleteUser);

// Manager can access their employees
router.get("/manager/:managerId/employees", verifyToken, getEmployeesByManager);

module.exports = router;