import { Department } from "./models/Department";
import { EmployeeType } from "./models/EmployeeType";
import { Employee } from "./models/Employee";
import { Repository } from "./repositories/Repository";
import { Payroll } from "./services/Payroll";

const employees = new Repository<Employee>();

employees.add(Employee.create(EmployeeType.FullTime, 1, "Mona", Department.Engineering, 18000, 2000));
employees.add(Employee.create(EmployeeType.FullTime, 2, "Ali", Department.HR, 14000, 1000));
employees.add(Employee.create(EmployeeType.PartTime, 3, "Nour", Department.Sales, 130, 120));
employees.add(Employee.create(EmployeeType.PartTime, 4, "Youssef", Department.Operations, 90, 150));
employees.add(Employee.create(EmployeeType.Contractor, 5, "Salma", Department.Engineering, 25000));
employees.add(Employee.create(EmployeeType.Contractor, 6, "Omar", Department.Sales, 18000));

const allEmployees = employees.getAll();
console.log("EMPLOYEE REPORTS");
for (const employee of allEmployees) {
    console.log(employee.toReport());
}

const payroll = new Payroll(allEmployees);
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
console.log(`Find Sales employee: ${employees.find((employee) => employee.department === Department.Sales)?.name ?? "Not found"}`);
