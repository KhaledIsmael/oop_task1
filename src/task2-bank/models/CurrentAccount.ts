import { BankAccount } from "./BankAccount";
import { InsufficientFundsError } from "../errors/InsufficientFundsError";
import { InvalidAmountError } from "../errors/InvalidAmountError";

export class CurrentAccount extends BankAccount {
    constructor(owner: string, initialBalance: number, pin: string, public readonly overdraftLimit: number) {
        super(owner, initialBalance, pin);
        if (overdraftLimit < 0) throw new InvalidAmountError("Overdraft limit cannot be negative.");
    }

    override withdraw(amount: number): void {
        this.validateAmount(amount);
        const available = this.currentBalance + this.overdraftLimit;
        if (amount > available) throw new InsufficientFundsError(amount, available);
        this.balance -= amount;
        this.log(`Withdrawal: -${amount} EGP (overdraft permitted)`);
    }
}
