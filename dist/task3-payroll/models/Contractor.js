"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Contractor = void 0;
const Employee_1 = require("./Employee");
const EmployeeType_1 = require("./EmployeeType");
class Contractor extends Employee_1.Employee {
    projectFee;
    constructor(id, name, department, projectFee) {
        super(id, name, department);
        this.projectFee = projectFee;
    }
    calculatePay() {
        return this.projectFee;
    }
    getType() {
        return EmployeeType_1.EmployeeType.Contractor;
    }
    toReport() {
        return `${super.toReport()} (external)`;
    }
}
exports.Contractor = Contractor;
