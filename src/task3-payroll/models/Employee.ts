import { Department } from "./Department";
import { EmployeeType } from "./EmployeeType";
import type { Entity } from "./Entity";
import type { Payable } from "./Payable";
import type { Printable } from "./Printable";

export abstract class Employee implements Entity, Payable, Printable {
    constructor(
        public readonly id: number,
        public name: string,
        public department: Department
    ) {}

    abstract calculatePay(): number;
    abstract getType(): EmployeeType;

    toReport(): string {
        return `ID: ${this.id} | ${this.name} | ${this.department} | ${this.getType()} | Pay: ${this.calculatePay().toFixed(2)} EGP`;
    }

    static create(
        type: EmployeeType,
        id: number,
        name: string,
        department: Department,
        amount: number,
        extra = 0
    ): Employee {
        switch (type) {
            case EmployeeType.FullTime: {
                const FullTime = require("./FullTimeEmployee").FullTimeEmployee as new (
                    id: number, name: string, department: Department, salary: number, bonus: number
                ) => Employee;
                return new FullTime(id, name, department, amount, extra);
            }
            case EmployeeType.PartTime: {
                const PartTime = require("./PartTimeEmployee").PartTimeEmployee as new (
                    id: number, name: string, department: Department, hours: number, rate: number
                ) => Employee;
                return new PartTime(id, name, department, amount, extra);
            }
            case EmployeeType.Contractor: {
                const ExternalContractor = require("./Contractor").Contractor as new (
                    id: number, name: string, department: Department, fee: number
                ) => Employee;
                return new ExternalContractor(id, name, department, amount);
            }
        }
    }
}
