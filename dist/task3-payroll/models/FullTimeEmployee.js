"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FullTimeEmployee = void 0;
const Employee_1 = require("./Employee");
const EmployeeType_1 = require("./EmployeeType");
class FullTimeEmployee extends Employee_1.Employee {
    monthlySalary;
    bonus;
    constructor(id, name, department, monthlySalary, bonus) {
        super(id, name, department);
        this.monthlySalary = monthlySalary;
        this.bonus = bonus;
    }
    calculatePay() {
        const gross = this.monthlySalary + this.bonus;
        return gross * 0.9;
    }
    getType() {
        return EmployeeType_1.EmployeeType.FullTime;
    }
}
exports.FullTimeEmployee = FullTimeEmployee;
