const Batch = require("../models/Batch");

// Create Batch
exports.createBatch = async (req, res) => {
  try {
    const { course, calendar, batchName, trainerName, capacity, status } =
      req.body;

    const batch = await Batch.create({
      course,
      calendar,
      batchName,
      trainerName,
      capacity,
      status,
    });

    res.status(201).json({
      message: "Batch created successfully",
      batch,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error creating batch",
      error: error.message,
    });
  }
};

// Get All Batches
exports.getBatches = async (req, res) => {
  try {
    const batches = await Batch.find()
      .populate("course", "title code category")
      .populate("calendar", "startDate endDate sessionTime mode status")
      .sort({ createdAt: -1 });

    res.status(200).json(batches);
  } catch (error) {
    res.status(500).json({
      message: "Error fetching batches",
      error: error.message,
    });
  }
};

// Get Single Batch
exports.getBatchById = async (req, res) => {
  try {
    const batch = await Batch.findById(req.params.id)
      .populate("course", "title code category")
      .populate("calendar", "startDate endDate sessionTime mode status");

    if (!batch) {
      return res.status(404).json({ message: "Batch not found" });
    }

    res.status(200).json(batch);
  } catch (error) {
    res.status(500).json({
      message: "Error fetching batch",
      error: error.message,
    });
  }
};

// Update Batch
exports.updateBatch = async (req, res) => {
  try {
    const batch = await Batch.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!batch) {
      return res.status(404).json({ message: "Batch not found" });
    }

    res.status(200).json({
      message: "Batch updated successfully",
      batch,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error updating batch",
      error: error.message,
    });
  }
};

// Cancel Batch
exports.cancelBatch = async (req, res) => {
  try {
    const batch = await Batch.findByIdAndUpdate(
      req.params.id,
      { status: "cancelled" },
      { new: true }
    );

    if (!batch) {
      return res.status(404).json({ message: "Batch not found" });
    }

    res.status(200).json({
      message: "Batch cancelled successfully",
      batch,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error cancelling batch",
      error: error.message,
    });
  }
};