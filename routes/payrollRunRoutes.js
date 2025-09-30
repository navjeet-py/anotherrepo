const express = require("express");
const router = express.Router();
const PayrollRunController = require("../controllers/payrollRunController");
const { authenticateJWT, authorizeRoles } = require("../middleware/auth");

// Run payroll (HR/Admin only)
router.post(
  "/",
  authenticateJWT,
  authorizeRoles("HR", "Admin"),
  PayrollRunController.runPayroll
);

// Get all payroll runs (Admin only)
router.get(
  "/",
  authenticateJWT,
  authorizeRoles("Admin"),
  PayrollRunController.getAll
);

// Get payroll runs by user (HR/Admin)
router.get(
  "/:userId",
  authenticateJWT,
  authorizeRoles("HR", "Admin"),
  PayrollRunController.getByUser
);

module.exports = router;
