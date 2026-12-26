"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SavingsAccount = void 0;
const BankAccount_1 = require("./BankAccount");
const InvalidAmountError_1 = require("../errors/InvalidAmountError");
class SavingsAccount extends BankAccount_1.BankAccount {
    interestRate;
    withdrawalsThisMonth = 0;
    constructor(owner, initialBalance, pin, interestRate) {
        super(owner, initialBalance, pin);
        this.interestRate = interestRate;
        if (interestRate < 0)
            throw new InvalidAmountError_1.InvalidAmountError("Interest rate cannot be negative.");
    }
    addMonthlyInterest() {
        const interest = this.currentBalance * this.interestRate;
        if (interest > 0) {
            this.deposit(interest);
            this.log(`Monthly interest: +${interest.toFixed(2)} EGP`);
        }
        this.withdrawalsThisMonth = 0;
        return interest;
    }
    withdraw(amount) {
        if (this.withdrawalsThisMonth >= 3) {
            throw new Error("Savings accounts allow a maximum of 3 withdrawals per month.");
        }
        super.withdraw(amount);
        this.withdrawalsThisMonth++;
    }
}
exports.SavingsAccount = SavingsAccount;
