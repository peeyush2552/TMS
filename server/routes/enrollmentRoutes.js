const express = require("express");
const router = express.Router();
const { verifyToken, verifyManager, verifyEmployee } = require("../middleware/authMiddleware");

const {
  createEnrollment,
  getEmployeeEnrollments,
  getManagerPendingApprovals,
  getManagerEnrollments,
  approveEnrollment,
  rejectEnrollment,
} = require("../controllers/enrollmentController");

// Employee routes
router.post("/", verifyToken, createEnrollment);
router.get("/employee/:employeeId", verifyToken, getEmployeeEnrollments);

// Manager routes
router.get("/manager/:managerId/pending", verifyManager, getManagerPendingApprovals);
router.get("/manager/:managerId", verifyManager, getManagerEnrollments);
router.patch("/:id/approve", verifyManager, approveEnrollment);
router.patch("/:id/reject", verifyManager, rejectEnrollment);

module.exports = router;
