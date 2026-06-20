const CourseCalendar = require("../models/CourseCalendar");

// Create Calendar Schedule
const createCalendar = async (req, res) => {
  try {
    const {
      course,
      startDate,
      endDate,
      sessionTime,
      mode,
      location,
      meetingLink,
      status,
    } = req.body;

    if (!course || !startDate || !endDate || !sessionTime || !mode) {
      return res.status(400).json({
        message: "Required fields are missing",
      });
    }

    // Validate start date is not in the past
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const selectedStartDate = new Date(startDate);
    selectedStartDate.setHours(0, 0, 0, 0);

    if (selectedStartDate < today) {
      return res.status(400).json({
        message: "Start date cannot be in the past",
      });
    }

    // Validate end date is after start date
    if (new Date(startDate) > new Date(endDate)) {
      return res.status(400).json({
        message: "End date must be after start date",
      });
    }

    const calendar = await CourseCalendar.create({
      course,
      startDate,
      endDate,
      sessionTime,
      mode,
      location,
      meetingLink,
      status,
    });

    res.status(201).json({
      message: "Course calendar created successfully",
      calendar,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

// Get All Calendar Schedules
const getCalendars = async (req, res) => {
  try {
    const calendars = await CourseCalendar.find()
      .populate("course", "title code category")
      .sort({ createdAt: -1 });

    res.status(200).json({
      calendars,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

// Update Calendar Schedule
const updateCalendar = async (req, res) => {
  try {
    const {
      course,
      startDate,
      endDate,
      sessionTime,
      mode,
      location,
      meetingLink,
      status,
    } = req.body;

    if (!course || !startDate || !endDate || !sessionTime || !mode) {
      return res.status(400).json({
        message: "Required fields are missing",
      });
    }

    // Validate end date is after start date
    if (new Date(startDate) > new Date(endDate)) {
      return res.status(400).json({
        message: "End date must be after start date",
      });
    }

    const calendar = await CourseCalendar.findByIdAndUpdate(
      req.params.id,
      {
        course,
        startDate,
        endDate,
        sessionTime,
        mode,
        location,
        meetingLink,
        status,
      },
      {
        new: true,
        runValidators: true,
      }
    ).populate("course", "title code category");

    if (!calendar) {
      return res.status(404).json({
        message: "Calendar schedule not found",
      });
    }

    res.status(200).json({
      message: "Calendar schedule updated successfully",
      calendar,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

// Cancel Calendar Schedule
const deleteCalendar = async (req, res) => {
  try {
    const calendar = await CourseCalendar.findById(req.params.id);

    if (!calendar) {
      return res.status(404).json({
        message: "Calendar schedule not found",
      });
    }

    calendar.status =
      calendar.status === "cancelled"
        ? "upcoming"
        : "cancelled";

    await calendar.save();

    res.status(200).json({
      message:
        calendar.status === "cancelled"
          ? "Calendar schedule cancelled successfully"
          : "Calendar schedule reactivated successfully",
      calendar,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

module.exports = {
  createCalendar,
  getCalendars,
  updateCalendar,
  deleteCalendar,
};