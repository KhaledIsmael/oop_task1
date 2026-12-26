"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PartTimeEmployee = void 0;
const Employee_1 = require("./Employee");
const EmployeeType_1 = require("./EmployeeType");
class PartTimeEmployee extends Employee_1.Employee {
    hoursWorked;
    hourlyRate;
    constructor(id, name, department, hoursWorked, hourlyRate) {
        super(id, name, department);
        this.hoursWorked = hoursWorked;
        this.hourlyRate = hourlyRate;
    }
    calculatePay() {
        const regularHours = Math.min(this.hoursWorked, 120);
        const overtimeHours = Math.max(this.hoursWorked - 120, 0);
        return regularHours * this.hourlyRate + overtimeHours * this.hourlyRate * 1.5;
    }
    getType() {
        return EmployeeType_1.EmployeeType.PartTime;
    }
}
exports.PartTimeEmployee = PartTimeEmployee;
