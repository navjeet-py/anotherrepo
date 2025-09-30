const db = require("../config/db");

// Insert payroll run record
const createPayrollRun = async (data) => {
  const { UserID, MonthYear, GrossSalary, PF, ESI, TDS, NetSalary } = data;

  const [result] = await db.execute(
    `INSERT INTO PayrollRuns (UserID, MonthYear, GrossSalary, PF, ESI, TDS, NetSalary)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [UserID, MonthYear, GrossSalary, PF, ESI, TDS, NetSalary]
  );

  return result.insertId;
};

// Fetch all payroll runs
const getAllPayrollRuns = async () => {
  const [rows] = await db.execute(
    `SELECT * FROM PayrollRuns ORDER BY CreatedAt DESC`
  );
  return rows;
};

// Fetch payroll runs for a specific user
const getPayrollRunsByUser = async (userId) => {
  const [rows] = await db.execute(
    `SELECT * FROM PayrollRuns WHERE UserID = ? ORDER BY CreatedAt DESC`,
    [userId]
  );
  return rows;
};

module.exports = { createPayrollRun, getAllPayrollRuns, getPayrollRunsByUser };
