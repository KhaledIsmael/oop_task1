import { BankAccount } from "./BankAccount";
import { InvalidAmountError } from "../errors/InvalidAmountError";

export class SavingsAccount extends BankAccount {
    private withdrawalsThisMonth = 0;

    constructor(owner: string, initialBalance: number, pin: string, public readonly interestRate: number) {
        super(owner, initialBalance, pin);
        if (interestRate < 0) throw new InvalidAmountError("Interest rate cannot be negative.");
    }

    addMonthlyInterest(): number {
        const interest = this.currentBalance * this.interestRate;
        if (interest > 0) {
            this.deposit(interest);
            this.log(`Monthly interest: +${interest.toFixed(2)} EGP`);
        }
        this.withdrawalsThisMonth = 0;
        return interest;
    }

    override withdraw(amount: number): void {
        if (this.withdrawalsThisMonth >= 3) {
            throw new Error("Savings accounts allow a maximum of 3 withdrawals per month.");
        }
        super.withdraw(amount);
        this.withdrawalsThisMonth++;
    }
}
