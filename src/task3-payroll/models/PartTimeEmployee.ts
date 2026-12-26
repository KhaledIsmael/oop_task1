import { Employee } from "./Employee";
import { EmployeeType } from "./EmployeeType";
import { Department } from "./Department";

export class PartTimeEmployee extends Employee {
    constructor(id: number, name: string, department: Department, public hoursWorked: number, public hourlyRate: number) {
        super(id, name, department);
    }

    override calculatePay(): number {
        const regularHours = Math.min(this.hoursWorked, 120);
        const overtimeHours = Math.max(this.hoursWorked - 120, 0);
        return regularHours * this.hourlyRate + overtimeHours * this.hourlyRate * 1.5;
    }

    override getType(): EmployeeType {
        return EmployeeType.PartTime;
    }
}
