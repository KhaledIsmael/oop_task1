import { Department } from "../models/Department";
import { Employee } from "../models/Employee";

export class Payroll {
    constructor(private readonly employees: Employee[]) {}

    totalPayroll(): number {
        return this.employees.reduce((total, employee) => total + employee.calculatePay(), 0);
    }

    payrollByDepartment(): Map<Department, number> {
        const totals = new Map<Department, number>();
        for (const employee of this.employees) {
            totals.set(
                employee.department,
                (totals.get(employee.department) ?? 0) + employee.calculatePay()
            );
        }
        return totals;
    }

    highestPaid(): Employee | undefined {
        return this.employees.reduce<Employee | undefined>(
            (highest, current) =>
                !highest || current.calculatePay() > highest.calculatePay() ? current : highest,
            undefined
        );
    }
}
