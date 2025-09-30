const express = require("express");
const router = express.Router();
const payslipController = require("../controllers/payslipController");
const { authenticateJWT, authorizeRoles } = require("../middleware/auth");

//  Generate payslip (HR/Admin only)
router.post(
  "/generate",
  authenticateJWT,
  authorizeRoles("Admin", "HR"),
  payslipController.generate
);

// Fetch logged-in user's payslips (Employee/HR/Admin)
router.get(
  "/my",
  authenticateJWT,
  payslipController.getByUser
);

//  Download a payslip by ID
router.get(
  "/download/:id",
  authenticateJWT,
  payslipController.download
);

module.exports = router;

