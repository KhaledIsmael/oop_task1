"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BankAccount = void 0;
const InvalidAmountError_1 = require("../errors/InvalidAmountError");
const InsufficientFundsError_1 = require("../errors/InsufficientFundsError");
class BankAccount {
    owner;
    static nextAccountNumber = 1001;
    accountNumber;
    balance;
    #pin;
    transactions = [];
    constructor(owner, initialBalance, pin) {
        this.owner = owner;
        if (initialBalance < 0)
            throw new InvalidAmountError_1.InvalidAmountError("Initial balance cannot be negative.");
        if (!/^\d{4}$/.test(pin))
            throw new Error("PIN must contain exactly 4 digits.");
        this.accountNumber = `EG-${BankAccount.nextAccountNumber++}`;
        this.balance = initialBalance;
        this.#pin = pin;
        this.log(`Account opened with ${initialBalance} EGP`);
    }
    get currentBalance() {
        return this.balance;
    }
    get history() {
        return [...this.transactions];
    }
    verifyPin(pin) {
        return this.#pin === pin;
    }
    deposit(amount) {
        this.validateAmount(amount);
        this.balance += amount;
        this.log(`Deposit: +${amount} EGP`);
    }
    withdraw(amount) {
        this.validateAmount(amount);
        if (amount > this.balance)
            throw new InsufficientFundsError_1.InsufficientFundsError(amount, this.balance);
        this.balance -= amount;
        this.log(`Withdrawal: -${amount} EGP`);
    }
    validateAmount(amount) {
        if (!Number.isFinite(amount) || amount <= 0)
            throw new InvalidAmountError_1.InvalidAmountError();
    }
    log(message) {
        this.transactions.push(`${new Date().toISOString()} - ${message}`);
    }
}
exports.BankAccount = BankAccount;
