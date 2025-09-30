// routes/reportRoutes.js
const express = require("express");
const router = express.Router();
const reportController = require("../controllers/reportController");
const { authenticateJWT, authorizeRoles } = require("../middleware/auth");

// Protected: Admin & HR only
router.get("/compliance", authenticateJWT, authorizeRoles("Admin","HR"), reportController.getComplianceReport);
router.get("/compliance/csv", authenticateJWT, authorizeRoles("Admin","HR"), reportController.exportComplianceCsv);

module.exports = router;
