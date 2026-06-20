const express = require("express");
const { verifyAdmin, verifyToken } = require("../middleware/authMiddleware");
const {
  createCalendar,
  getCalendars,
  updateCalendar,
  deleteCalendar,
} = require("../controllers/calendarController");

const router = express.Router();

// All users can view calendars
router.get("/", verifyToken, getCalendars);

// Admin only routes
router.post("/", verifyAdmin, createCalendar);
router.put("/:id", verifyAdmin, updateCalendar);
router.delete("/:id", verifyAdmin, deleteCalendar);

module.exports = router;