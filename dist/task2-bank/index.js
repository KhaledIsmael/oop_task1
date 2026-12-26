"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const Bank_1 = require("./models/Bank");
const SavingsAccount_1 = require("./models/SavingsAccount");
const CurrentAccount_1 = require("./models/CurrentAccount");
const InsufficientFundsError_1 = require("./errors/InsufficientFundsError");
const InvalidAmountError_1 = require("./errors/InvalidAmountError");
const bank = new Bank_1.Bank();
const sara = bank.openAccount(new SavingsAccount_1.SavingsAccount("Sara", 10000, "1234", 0.01));
const omar = bank.openAccount(new CurrentAccount_1.CurrentAccount("Omar", 2000, "5678", 5000));
console.log(`Sara account: ${sara.accountNumber}`);
console.log(`Omar account: ${omar.accountNumber}`);
try {
    bank.transfer(sara.accountNumber, omar.accountNumber, 1500);
    console.log("Transferred 1500 EGP from Sara to Omar.");
    omar.withdraw(6000);
    console.log(`Omar balance after withdrawal: ${omar.currentBalance} EGP`);
    sara.withdraw(20000);
}
catch (error) {
    if (error instanceof InsufficientFundsError_1.InsufficientFundsError) {
        console.log(`Insufficient funds. ${error.message}`);
    }
    else if (error instanceof InvalidAmountError_1.InvalidAmountError) {
        console.log(`Invalid amount. ${error.message}`);
    }
    else if (error instanceof Error) {
        console.log(`Bank error: ${error.message}`);
    }
}
const interest = sara.addMonthlyInterest();
console.log(`Sara monthly interest: ${interest.toFixed(2)} EGP`);
console.log(`Sara balance: ${sara.currentBalance.toFixed(2)} EGP`);
console.log(`Bank total deposits: ${bank.getTotalDeposits().toFixed(2)} EGP`);
console.log("Sara transaction history:");
sara.history.forEach((entry) => console.log(`- ${entry}`));
