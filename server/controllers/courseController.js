const Course = require("../models/Course");

// Create Course
const createCourse = async (req, res) => {
  try {
    const { title, code, description, category, durationHours } = req.body;

    if (!title || !code || !description || !category || !durationHours) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    const existingCourse = await Course.findOne({ code });

    if (existingCourse) {
      return res.status(400).json({
        message: "Course code already exists",
      });
    }

    const course = await Course.create({
      title,
      code,
      description,
      category,
      durationHours,
    });

    res.status(201).json({
      message: "Course created successfully",
      course,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

// Get All Courses
const getCourses = async (req, res) => {
  try {
    const courses = await Course.find().sort({ createdAt: -1 });

    res.status(200).json({
      courses,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

// Update Course
const updateCourse = async (req, res) => {
  try {
    const { title, code, description, category, durationHours } = req.body;

    if (!title || !code || !description || !category || !durationHours) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    const existingCourse = await Course.findOne({
      code,
      _id: { $ne: req.params.id },
    });

    if (existingCourse) {
      return res.status(400).json({
        message: "Course code already exists",
      });
    }

    const course = await Course.findByIdAndUpdate(
      req.params.id,
      {
        title,
        code,
        description,
        category,
        durationHours,
      },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!course) {
      return res.status(404).json({
        message: "Course not found",
      });
    }

    res.status(200).json({
      message: "Course updated successfully",
      course,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

// Soft Delete / Activate Course
const deleteCourse = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);

    if (!course) {
      return res.status(404).json({
        message: "Course not found",
      });
    }

    course.isActive = !course.isActive;
    await course.save();

    res.status(200).json({
      message: course.isActive
        ? "Course activated successfully"
        : "Course deactivated successfully",
      course,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

module.exports = {
  createCourse,
  getCourses,
  updateCourse,
  deleteCourse,
};