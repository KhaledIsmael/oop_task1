"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CurrentAccount = void 0;
const BankAccount_1 = require("./BankAccount");
const InsufficientFundsError_1 = require("../errors/InsufficientFundsError");
const InvalidAmountError_1 = require("../errors/InvalidAmountError");
class CurrentAccount extends BankAccount_1.BankAccount {
    overdraftLimit;
    constructor(owner, initialBalance, pin, overdraftLimit) {
        super(owner, initialBalance, pin);
        this.overdraftLimit = overdraftLimit;
        if (overdraftLimit < 0)
            throw new InvalidAmountError_1.InvalidAmountError("Overdraft limit cannot be negative.");
    }
    withdraw(amount) {
        this.validateAmount(amount);
        const available = this.currentBalance + this.overdraftLimit;
        if (amount > available)
            throw new InsufficientFundsError_1.InsufficientFundsError(amount, available);
        this.balance -= amount;
        this.log(`Withdrawal: -${amount} EGP (overdraft permitted)`);
    }
}
exports.CurrentAccount = CurrentAccount;
