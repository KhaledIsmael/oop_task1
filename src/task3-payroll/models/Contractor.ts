import { Employee } from "./Employee";
import { EmployeeType } from "./EmployeeType";
import { Department } from "./Department";

export class Contractor extends Employee {
    constructor(id: number, name: string, department: Department, public projectFee: number) {
        super(id, name, department);
    }

    override calculatePay(): number {
        return this.projectFee;
    }

    override getType(): EmployeeType {
        return EmployeeType.Contractor;
    }

    override toReport(): string {
        return `${super.toReport()} (external)`;
    }
}
