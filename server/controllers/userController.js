const bcrypt = require("bcryptjs");
const User = require("../models/User");

const createUser = async (req, res) => {
  try {
    const { name, email, role, department, assignedManager } =
      req.body;

    if (!name || !email || !role) {
      return res.status(400).json({
        success: false,
        message: "Name, email and role are required",
      });
    }

    if (role !== "manager" && role !== "employee") {
      return res.status(400).json({
        success: false,
        message: "Role must be manager or employee",
      });
    }

    if (role === "employee" && !assignedManager) {
      return res.status(400).json({
        success: false,
        message: "Please assign a manager to employee",
      });
    }

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "User already exists with this email",
      });
    }

    const hashedPassword = await bcrypt.hash("Welcome@123", 10);

    const lastUser = await User.findOne({
      employeeId: { $regex: /^EMP\d+$/ },
    }).sort({ createdAt: -1 });

    let employeeId = "EMP001";

    if (lastUser && lastUser.employeeId) {
      const lastNumber = parseInt(lastUser.employeeId.replace("EMP", ""));
      const newNumber = lastNumber + 1;
      employeeId = "EMP" + String(newNumber).padStart(3, "0");
    }

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role,
      employeeId,
      department,
      assignedManager: role === "employee" ? assignedManager || null : null,
    });

    res.status(201).json({
      success: true,
      message: "User created successfully",
      defaultPassword: "Welcome@123",
      user,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};

const getUsers = async (req, res) => {
  try {
    const users = await User.find()
      .select("-password")
      .populate("assignedManager", "name email role");

    res.status(200).json({
      success: true,
      count: users.length,
      users,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};

const getEmployeesByManager = async (req, res) => {
  try {
    const managerId = req.params.managerId;

    const employees = await User.find({
      role: "employee",
      assignedManager: managerId,
    })
      .select("-password")
      .populate("assignedManager", "name email role");

    res.status(200).json({
      success: true,
      count: employees.length,
      employees,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};

const updateUser = async (req, res) => {
  try {
    const { name, email, role, department, assignedManager, isActive } =
      req.body;

    if (!name || !email || !role) {
      return res.status(400).json({
        success: false,
        message: "Name, email and role are required",
      });
    }

    if (role !== "manager" && role !== "employee") {
      return res.status(400).json({
        success: false,
        message: "Role must be manager or employee",
      });
    }

    if (role === "employee" && !assignedManager) {
      return res.status(400).json({
        success: false,
        message: "Please assign a manager to employee",
      });
    }

    const existingEmail = await User.findOne({
      email,
      _id: { $ne: req.params.id },
    });

    if (existingEmail) {
      return res.status(400).json({
        success: false,
        message: "Another user already exists with this email",
      });
    }

    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      {
        name,
        email,
        role,
        department,
        assignedManager: role === "employee" ? assignedManager || null : null,
        isActive,
      },
      {
        new: true,
        runValidators: true,
      }
    ).select("-password");

    if (!updatedUser) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "User updated successfully",
      user: updatedUser,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};

const deleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    user.isActive = !user.isActive;
    await user.save();

    res.status(200).json({
      success: true,
      message: user.isActive
        ? "User activated successfully"
        : "User deactivated successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};

module.exports = {
  createUser,
  getUsers,
  getEmployeesByManager,
  updateUser,
  deleteUser,
};