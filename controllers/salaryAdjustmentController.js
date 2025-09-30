const Adjustment = require("../models/salaryAdjustmentModel");

// ✅ Create Adjustment
const createAdjustment = async (req, res) => {
  try {
    const { UserID, AdjustmentType, Amount, MonthYear, Remarks } = req.body;

    if (!UserID || !AdjustmentType || !Amount || !MonthYear) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const adjustmentId = await Adjustment.create({ UserID, AdjustmentType, Amount, MonthYear, Remarks });
    res.status(201).json({ message: "Salary adjustment created", AdjustmentID: adjustmentId });
  } catch (err) {
    console.error("❌ Error creating adjustment:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// ✅ Get All Adjustments
const getAllAdjustments = async (req, res) => {
  try {
    const adjustments = await Adjustment.getAll();
    res.json(adjustments);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// ✅ Get User Adjustments
const getUserAdjustments = async (req, res) => {
  try {
    const adjustments = await Adjustment.getByUserId(req.params.userId);
    res.json(adjustments);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// ✅ Update Adjustment
const updateAdjustment = async (req, res) => {
  try {
    const { AdjustmentID } = req.params;
    const { AdjustmentType, Amount, MonthYear, Remarks } = req.body;

    if (!AdjustmentType || !Amount || !MonthYear) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const updated = await Adjustment.update(AdjustmentID, { AdjustmentType, Amount, MonthYear, Remarks });
    if (updated) {
      res.json({ message: "Adjustment updated" });
    } else {
      res.status(404).json({ message: "Adjustment not found" });
    }
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// ✅ Delete Adjustment
const deleteAdjustment = async (req, res) => {
  try {
    const { AdjustmentID } = req.params;
    const deleted = await Adjustment.remove(AdjustmentID);

    if (deleted) {
      res.json({ message: "Adjustment deleted" });
    } else {
      res.status(404).json({ message: "Adjustment not found" });
    }
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = { createAdjustment, getAllAdjustments, getUserAdjustments, updateAdjustment, deleteAdjustment };
