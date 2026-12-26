"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Bank = void 0;
const InvalidAmountError_1 = require("../errors/InvalidAmountError");
class Bank {
    accounts = [];
    openAccount(account) {
        if (this.accounts.some((item) => item.accountNumber === account.accountNumber)) {
            throw new Error("Account is already registered.");
        }
        this.accounts.push(account);
        return account;
    }
    transfer(fromAccountNumber, toAccountNumber, amount) {
        if (!Number.isFinite(amount) || amount <= 0)
            throw new InvalidAmountError_1.InvalidAmountError();
        const from = this.findAccount(fromAccountNumber);
        const to = this.findAccount(toAccountNumber);
        if (from === to)
            throw new Error("Cannot transfer to the same account.");
        from.withdraw(amount);
        try {
            to.deposit(amount);
        }
        catch (error) {
            from.deposit(amount);
            throw error;
        }
    }
    getTotalDeposits() {
        return this.accounts.reduce((total, account) => total + account.currentBalance, 0);
    }
    findAccount(accountNumber) {
        const account = this.accounts.find((item) => item.accountNumber === accountNumber);
        if (!account)
            throw new Error(`Account ${accountNumber} was not found.`);
        return account;
    }
}
exports.Bank = Bank;
