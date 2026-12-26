import { InvalidAmountError } from "../errors/InvalidAmountError";
import { InsufficientFundsError } from "../errors/InsufficientFundsError";

export class BankAccount {
    private static nextAccountNumber = 1001;
    readonly accountNumber: string;
    protected balance: number;
    #pin: string;
    private readonly transactions: string[] = [];

    constructor(
        public readonly owner: string,
        initialBalance: number,
        pin: string
    ) {
        if (initialBalance < 0) throw new InvalidAmountError("Initial balance cannot be negative.");
        if (!/^\d{4}$/.test(pin)) throw new Error("PIN must contain exactly 4 digits.");
        this.accountNumber = `EG-${BankAccount.nextAccountNumber++}`;
        this.balance = initialBalance;
        this.#pin = pin;
        this.log(`Account opened with ${initialBalance} EGP`);
    }

    get currentBalance(): number {
        return this.balance;
    }

    get history(): readonly string[] {
        return [...this.transactions];
    }

    verifyPin(pin: string): boolean {
        return this.#pin === pin;
    }

    deposit(amount: number): void {
        this.validateAmount(amount);
        this.balance += amount;
        this.log(`Deposit: +${amount} EGP`);
    }

    withdraw(amount: number): void {
        this.validateAmount(amount);
        if (amount > this.balance) throw new InsufficientFundsError(amount, this.balance);
        this.balance -= amount;
        this.log(`Withdrawal: -${amount} EGP`);
    }

    protected validateAmount(amount: number): void {
        if (!Number.isFinite(amount) || amount <= 0) throw new InvalidAmountError();
    }

    protected log(message: string): void {
        this.transactions.push(`${new Date().toISOString()} - ${message}`);
    }
}
