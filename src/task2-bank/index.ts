import { Bank } from "./models/Bank";
import { SavingsAccount } from "./models/SavingsAccount";
import { CurrentAccount } from "./models/CurrentAccount";
import { InsufficientFundsError } from "./errors/InsufficientFundsError";
import { InvalidAmountError } from "./errors/InvalidAmountError";

const bank = new Bank();
const sara = bank.openAccount(new SavingsAccount("Sara", 10000, "1234", 0.01));
const omar = bank.openAccount(new CurrentAccount("Omar", 2000, "5678", 5000));

console.log(`Sara account: ${sara.accountNumber}`);
console.log(`Omar account: ${omar.accountNumber}`);

try {
    bank.transfer(sara.accountNumber, omar.accountNumber, 1500);
    console.log("Transferred 1500 EGP from Sara to Omar.");
    omar.withdraw(6000);
    console.log(`Omar balance after withdrawal: ${omar.currentBalance} EGP`);
    sara.withdraw(20000);
} catch (error) {
    if (error instanceof InsufficientFundsError) {
        console.log(`Insufficient funds. ${error.message}`);
    } else if (error instanceof InvalidAmountError) {
        console.log(`Invalid amount. ${error.message}`);
    } else if (error instanceof Error) {
        console.log(`Bank error: ${error.message}`);
    }
}

const interest = sara.addMonthlyInterest();
console.log(`Sara monthly interest: ${interest.toFixed(2)} EGP`);
console.log(`Sara balance: ${sara.currentBalance.toFixed(2)} EGP`);
console.log(`Bank total deposits: ${bank.getTotalDeposits().toFixed(2)} EGP`);
console.log("Sara transaction history:");
sara.history.forEach((entry) => console.log(`- ${entry}`));
