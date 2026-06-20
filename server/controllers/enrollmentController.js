const Enrollment = require("../models/Enrollment");
const Batch = require("../models/Batch");
const User = require("../models/User");

// Create Enrollment Request
exports.createEnrollment = async (req, res) => {
  try {
    const { employeeId, batchId } = req.body;

    // Check if batch exists and is open
    const batch = await Batch.findById(batchId);
    if (!batch) {
      return res.status(404).json({ message: "Batch not found" });
    }

    if (batch.status !== "open") {
      return res.status(400).json({ message: "Batch is not open for enrollment" });
    }

    // Check if batch is full
    if (batch.enrolledCount >= batch.capacity) {
      return res.status(400).json({ message: "Batch is full" });
    }

    // Get employee details
    const employee = await User.findById(employeeId);
    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }

    if (!employee.assignedManager) {
      return res.status(400).json({ message: "Employee has no assigned manager" });
    }

    // Check if already enrolled
    const existingEnrollment = await Enrollment.findOne({
      employee: employeeId,
      batch: batchId,
      status: { $in: ["pending", "approved"] },
    });

    if (existingEnrollment) {
      return res.status(400).json({ 
        message: "You have already requested or enrolled in this batch" 
      });
    }

    // Create enrollment request
    const enrollment = await Enrollment.create({
      employee: employeeId,
      batch: batchId,
      manager: employee.assignedManager,
      status: "pending",
    });

    const populatedEnrollment = await Enrollment.findById(enrollment._id)
      .populate("employee", "name email employeeId")
      .populate({
        path: "batch",
        populate: {
          path: "course calendar",
          select: "title code startDate endDate sessionTime mode",
        },
      })
      .populate("manager", "name email");

    res.status(201).json({
      message: "Enrollment request submitted successfully",
      enrollment: populatedEnrollment,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error creating enrollment request",
      error: error.message,
    });
  }
};

// Get Employee's Enrollments
exports.getEmployeeEnrollments = async (req, res) => {
  try {
    const enrollments = await Enrollment.find({ employee: req.params.employeeId })
      .populate("employee", "name email employeeId")
      .populate({
        path: "batch",
        populate: {
          path: "course calendar",
          select: "title code category startDate endDate sessionTime mode status",
        },
      })
      .populate("manager", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({ enrollments });
  } catch (error) {
    res.status(500).json({
      message: "Error fetching enrollments",
      error: error.message,
    });
  }
};

// Get Manager's Pending Approvals
exports.getManagerPendingApprovals = async (req, res) => {
  try {
    const enrollments = await Enrollment.find({
      manager: req.params.managerId,
      status: "pending",
    })
      .populate("employee", "name email employeeId department")
      .populate({
        path: "batch",
        populate: {
          path: "course calendar",
          select: "title code category startDate endDate sessionTime mode",
        },
      })
      .sort({ createdAt: -1 });

    res.status(200).json({ enrollments });
  } catch (error) {
    res.status(500).json({
      message: "Error fetching pending approvals",
      error: error.message,
    });
  }
};

// Get All Manager's Enrollments (for history)
exports.getManagerEnrollments = async (req, res) => {
  try {
    const enrollments = await Enrollment.find({ manager: req.params.managerId })
      .populate("employee", "name email employeeId department")
      .populate({
        path: "batch",
        populate: {
          path: "course calendar",
          select: "title code category startDate endDate sessionTime mode status",
        },
      })
      .sort({ createdAt: -1 });

    res.status(200).json({ enrollments });
  } catch (error) {
    res.status(500).json({
      message: "Error fetching enrollments",
      error: error.message,
    });
  }
};

// Approve Enrollment
exports.approveEnrollment = async (req, res) => {
  try {
    const { comments } = req.body;

    const enrollment = await Enrollment.findById(req.params.id);
    if (!enrollment) {
      return res.status(404).json({ message: "Enrollment not found" });
    }

    if (enrollment.status !== "pending") {
      return res.status(400).json({ 
        message: "Enrollment has already been processed" 
      });
    }

    // Check batch availability
    const batch = await Batch.findById(enrollment.batch);
    if (batch.enrolledCount >= batch.capacity) {
      return res.status(400).json({ message: "Batch is now full" });
    }

    // Update enrollment
    enrollment.status = "approved";
    enrollment.approvedAt = Date.now();
    enrollment.comments = comments || "";
    await enrollment.save();

    // Increment batch enrolled count
    batch.enrolledCount += 1;
    if (batch.enrolledCount >= batch.capacity) {
      batch.status = "closed";
    }
    await batch.save();

    const populatedEnrollment = await Enrollment.findById(enrollment._id)
      .populate("employee", "name email employeeId")
      .populate({
        path: "batch",
        populate: {
          path: "course calendar",
        },
      })
      .populate("manager", "name email");

    res.status(200).json({
      message: "Enrollment approved successfully",
      enrollment: populatedEnrollment,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error approving enrollment",
      error: error.message,
    });
  }
};

// Reject Enrollment
exports.rejectEnrollment = async (req, res) => {
  try {
    const { comments } = req.body;

    const enrollment = await Enrollment.findById(req.params.id);
    if (!enrollment) {
      return res.status(404).json({ message: "Enrollment not found" });
    }

    if (enrollment.status !== "pending") {
      return res.status(400).json({ 
        message: "Enrollment has already been processed" 
      });
    }

    enrollment.status = "rejected";
    enrollment.rejectedAt = Date.now();
    enrollment.comments = comments || "";
    await enrollment.save();

    const populatedEnrollment = await Enrollment.findById(enrollment._id)
      .populate("employee", "name email employeeId")
      .populate({
        path: "batch",
        populate: {
          path: "course calendar",
        },
      })
      .populate("manager", "name email");

    res.status(200).json({
      message: "Enrollment rejected",
      enrollment: populatedEnrollment,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error rejecting enrollment",
      error: error.message,
    });
  }
};
