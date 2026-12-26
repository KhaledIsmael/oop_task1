import { BankAccount } from "./BankAccount";
import { InvalidAmountError } from "../errors/InvalidAmountError";

export class Bank {
    private readonly accounts: BankAccount[] = [];

    openAccount<T extends BankAccount>(account: T): T {
        if (this.accounts.some((item) => item.accountNumber === account.accountNumber)) {
            throw new Error("Account is already registered.");
        }
        this.accounts.push(account);
        return account;
    }

    transfer(fromAccountNumber: string, toAccountNumber: string, amount: number): void {
        if (!Number.isFinite(amount) || amount <= 0) throw new InvalidAmountError();
        const from = this.findAccount(fromAccountNumber);
        const to = this.findAccount(toAccountNumber);
        if (from === to) throw new Error("Cannot transfer to the same account.");
        from.withdraw(amount);
        try {
            to.deposit(amount);
        } catch (error) {
            from.deposit(amount);
            throw error;
        }
    }

    getTotalDeposits(): number {
        return this.accounts.reduce((total, account) => total + account.currentBalance, 0);
    }

    private findAccount(accountNumber: string): BankAccount {
        const account = this.accounts.find((item) => item.accountNumber === accountNumber);
        if (!account) throw new Error(`Account ${accountNumber} was not found.`);
        return account;
    }
}
