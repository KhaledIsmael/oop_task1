"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Payroll = void 0;
class Payroll {
    employees;
    constructor(employees) {
        this.employees = employees;
    }
    totalPayroll() {
        return this.employees.reduce((total, employee) => total + employee.calculatePay(), 0);
    }
    payrollByDepartment() {
        const totals = new Map();
        for (const employee of this.employees) {
            totals.set(employee.department, (totals.get(employee.department) ?? 0) + employee.calculatePay());
        }
        return totals;
    }
    highestPaid() {
        return this.employees.reduce((highest, current) => !highest || current.calculatePay() > highest.calculatePay() ? current : highest, undefined);
    }
}
exports.Payroll = Payroll;
