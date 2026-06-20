const mongoose = require("mongoose");

const courseCalendarSchema = new mongoose.Schema(
  {
    course: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Course",
      required: true,
    },

    startDate: {
      type: Date,
      required: true,
    },

    endDate: {
      type: Date,
      required: true,
    },

    sessionTime: {
      type: String,
      required: true,
      trim: true,
    },

    mode: {
      type: String,
      required: true,
      enum: ["online", "offline"],
    },

    location: {
      type: String,
      trim: true,
    },

    meetingLink: {
      type: String,
      trim: true,
    },

    status: {
      type: String,
      enum: ["upcoming", "ongoing", "completed", "cancelled"],
      default: "upcoming",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("CourseCalendar", courseCalendarSchema);