use MyPayroll;

-- Insert Users
INSERT INTO Users (Name, Email, PasswordHash, Role) VALUES
('Alice Johnson', 'alice@example.com', 'password_1', 'Admin'),
('Bob Smith', 'bob@example.com', 'password_2', 'HR'),
('Charlie Brown', 'charlie@example.com', 'password_3', 'Employee'),
('David Lee', 'david@example.com', 'password_4', 'Employee');

-- Insert Payroll Base
INSERT INTO PayrollBase (UserID, BasicSalary, HRA, DA, OtherAllowance) VALUES
(1, 60000, 20000, 10000, 5000),
(2, 50000, 15000, 8000, 4000),
(3, 30000, 10000, 5000, 2000),
(4, 25000, 8000, 4000, 1500);

-- Insert Leave Records
INSERT INTO LeaveRecords (UserID, LeaveType, LeaveDays, MonthYear) VALUES
(3, 'Casual', 2, 'Sep-2025'),
(3, 'Sick', 1, 'Sep-2025'),
(4, 'LOP', 3, 'Sep-2025');

-- Insert Salary Adjustments
INSERT INTO SalaryAdjustments (UserID, AdjustmentType, Amount, MonthYear, Remarks) VALUES
(1, 'Bonus', 10000, 'Sep-2025', 'Performance bonus'),
(2, 'Deduction', 2000, 'Sep-2025', 'Late arrivals'),
(3, 'Bonus', 3000, 'Sep-2025', 'Project completion'),
(4, 'Deduction', 1000, 'Sep-2025', 'Leave without pay');

-- Insert Payroll Runs
INSERT INTO PayrollRuns (UserID, MonthYear, GrossSalary, PF, ESI, TDS, NetSalary) VALUES
(1, 'Sep-2025', 95000, 7200, 2000, 5000, 80800),
(2, 'Sep-2025', 77000, 6000, 1800, 4000, 65200),
(3, 'Sep-2025', 47000, 3600, 1200, 2000, 40200),
(4, 'Sep-2025', 39500, 3000, 1000, 1500, 34000);

-- Insert Payslips
INSERT INTO Payslips (PayrollRunID, FilePath) VALUES
(1, '/payslips/alice_sep2025.pdf'),
(2, '/payslips/bob_sep2025.pdf'),
(3, '/payslips/charlie_sep2025.pdf'),
(4, '/payslips/david_sep2025.pdf');

-- Insert Compliance Rules
INSERT INTO ComplianceRules (Name, Value, Description, EffectiveFrom) VALUES
('pf_employee_rate', 0.12, 'Employee PF contribution rate', '2025-01-01'),
('pf_employer_rate', 0.12, 'Employer PF contribution rate', '2025-01-01'),
('esi_rate', 0.0075, 'Employee ESI contribution rate', '2025-01-01'),
('tds_threshold', 250000.00, 'Annual income threshold for TDS', '2025-04-01'),
('bonus_cap', 20000.00, 'Maximum annual bonus limit', '2025-01-01');
