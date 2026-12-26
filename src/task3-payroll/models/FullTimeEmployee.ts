import { Employee } from "./Employee";
import { EmployeeType } from "./EmployeeType";
import { Department } from "./Department";

export class FullTimeEmployee extends Employee {
    constructor(id: number, name: string, department: Department, public monthlySalary: number, public bonus: number) {
        super(id, name, department);
    }

    override calculatePay(): number {
        const gross = this.monthlySalary + this.bonus;
        return gross * 0.9;
    }

    override getType(): EmployeeType {
        return EmployeeType.FullTime;
    }
}
