"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const Department_1 = require("./models/Department");
const EmployeeType_1 = require("./models/EmployeeType");
const Employee_1 = require("./models/Employee");
const Repository_1 = require("./repositories/Repository");
const Payroll_1 = require("./services/Payroll");
const employees = new Repository_1.Repository();
employees.add(Employee_1.Employee.create(EmployeeType_1.EmployeeType.FullTime, 1, "Mona", Department_1.Department.Engineering, 18000, 2000));
employees.add(Employee_1.Employee.create(EmployeeType_1.EmployeeType.FullTime, 2, "Ali", Department_1.Department.HR, 14000, 1000));
employees.add(Employee_1.Employee.create(EmployeeType_1.EmployeeType.PartTime, 3, "Nour", Department_1.Department.Sales, 130, 120));
employees.add(Employee_1.Employee.create(EmployeeType_1.EmployeeType.PartTime, 4, "Youssef", Department_1.Department.Operations, 90, 150));
employees.add(Employee_1.Employee.create(EmployeeType_1.EmployeeType.Contractor, 5, "Salma", Department_1.Department.Engineering, 25000));
employees.add(Employee_1.Employee.create(EmployeeType_1.EmployeeType.Contractor, 6, "Omar", Department_1.Department.Sales, 18000));
const allEmployees = employees.getAll();
console.log("EMPLOYEE REPORTS");
for (const employee of allEmployees) {
    console.log(employee.toReport());
}
const payroll = new Payroll_1.Payroll(allEmployees);
console.log("\nPAYROLL SUMMARY");
console.log(`Total payroll: ${payroll.totalPayroll().toFixed(2)} EGP`);
console.log("Payroll by department:");
for (const [department, total] of payroll.payrollByDepartment()) {
    console.log(`- ${department}: ${total.toFixed(2)} EGP`);
}
const highestPaid = payroll.highestPaid();
if (highestPaid) {
    console.log(`Highest paid: ${highestPaid.name} (${highestPaid.calculatePay().toFixed(2)} EGP)`);
}
console.log(`Find employee ID 3: ${employees.find(3)?.name ?? "Not found"}`);
console.log(`Find Sales employee: ${employees.find((employee) => employee.department === Department_1.Department.Sales)?.name ?? "Not found"}`);
