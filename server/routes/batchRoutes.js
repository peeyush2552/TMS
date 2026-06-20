const express = require("express");
const router = express.Router();
const { verifyAdmin, verifyToken } = require("../middleware/authMiddleware");

const {
  createBatch,
  getBatches,
  getBatchById,
  updateBatch,
  cancelBatch,
} = require("../controllers/batchController");

// All users can view batches
router.get("/", verifyToken, getBatches);
router.get("/:id", verifyToken, getBatchById);

// Admin only routes
router.post("/", verifyAdmin, createBatch);
router.put("/:id", verifyAdmin, updateBatch);
router.patch("/:id/cancel", verifyAdmin, cancelBatch);

module.exports = router;