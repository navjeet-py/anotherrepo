const PayrollBase = require("../models/payrollBaseModel");
const SalaryAdjustment = require("../models/salaryAdjustmentModel");
const Leave = require("../models/leaveModel");
const PayrollRun = require("../models/payrollRunModel");

// Trigger payroll run
const runPayroll = async (req, res) => {
  try {
    const { UserID, MonthYear } = req.body;

    // 1. Get base salary
    const base = await PayrollBase.getByUserId(UserID);
    if (!base) return res.status(404).json({ message: "Payroll base not found" });
    

    let grossSalary = base.BasicSalary + base.HRA + base.DA + base.OtherAllowance;

    // 2. Subtract leave without pay (LOP)
    const leaves = await Leave.getByUserIdAndMonth(UserID, MonthYear);
    const lop = leaves
      .filter((l) => l.LeaveType === "LOP")
      .reduce((sum, l) => sum + l.LeaveDays, 0);

    const dailySalary = grossSalary / 30;
    grossSalary -= lop * dailySalary;

    // 3. Apply salary adjustments
    const adjustments = await SalaryAdjustment.getByUserIdAndMonth(UserID, MonthYear);
    adjustments.forEach((adj) => {
      if (adj.AdjustmentType === "Bonus") grossSalary += adj.Amount;
      else if (adj.AdjustmentType === "Deduction") grossSalary -= adj.Amount;
    });

    // 4. Calculate deductions
    const PF = +(grossSalary * 0.12).toFixed(2);
    const ESI = +(grossSalary * 0.0075).toFixed(2);
    const TDS = +(grossSalary * 0.1).toFixed(2);

    const netSalary = grossSalary - PF - ESI - TDS;

    // 5. Save payroll run
    const payrollRunId = await PayrollRun.createPayrollRun({
      UserID,
      MonthYear,
      GrossSalary: grossSalary,
      PF,
      ESI,
      TDS,
      NetSalary: netSalary,
    });

    res.status(201).json({
      message: "Payroll run completed",
      PayrollRunID: payrollRunId,
      UserID,
      MonthYear,
      GrossSalary: grossSalary,
      PF,
      ESI,
      TDS,
      NetSalary: netSalary,
    });
  } catch (err) {
    console.error("Error running payroll:", err);
    res.status(500).json({ error: "Server error" });
  }
};

// View all payroll runs
const getAll = async (req, res) => {
  try {
    const runs = await PayrollRun.getAllPayrollRuns();
    res.json(runs);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};

// View payroll runs for a user
const getByUser = async (req, res) => {
  try {
    const runs = await PayrollRun.getPayrollRunsByUser(req.params.userId);
    res.json(runs);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};

module.exports = { runPayroll, getAll, getByUser };
