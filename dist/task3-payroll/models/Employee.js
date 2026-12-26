"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Employee = void 0;
const EmployeeType_1 = require("./EmployeeType");
class Employee {
    id;
    name;
    department;
    constructor(id, name, department) {
        this.id = id;
        this.name = name;
        this.department = department;
    }
    toReport() {
        return `ID: ${this.id} | ${this.name} | ${this.department} | ${this.getType()} | Pay: ${this.calculatePay().toFixed(2)} EGP`;
    }
    static create(type, id, name, department, amount, extra = 0) {
        switch (type) {
            case EmployeeType_1.EmployeeType.FullTime: {
                const FullTime = require("./FullTimeEmployee").FullTimeEmployee;
                return new FullTime(id, name, department, amount, extra);
            }
            case EmployeeType_1.EmployeeType.PartTime: {
                const PartTime = require("./PartTimeEmployee").PartTimeEmployee;
                return new PartTime(id, name, department, amount, extra);
            }
            case EmployeeType_1.EmployeeType.Contractor: {
                const ExternalContractor = require("./Contractor").Contractor;
                return new ExternalContractor(id, name, department, amount);
            }
        }
    }
}
exports.Employee = Employee;
