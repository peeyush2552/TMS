const express = require("express");
const { verifyAdmin, verifyToken } = require("../middleware/authMiddleware");
const {
  createCourse,
  getCourses,
  updateCourse,
  deleteCourse,
} = require("../controllers/courseController");

const router = express.Router();

// All users can view courses
router.get("/", verifyToken, getCourses);

// Admin only routes
router.post("/", verifyAdmin, createCourse);
router.put("/:id", verifyAdmin, updateCourse);
router.delete("/:id", verifyAdmin, deleteCourse);

module.exports = router;