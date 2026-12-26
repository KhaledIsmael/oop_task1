export class InsufficientFundsError extends Error {
    constructor(
        public readonly requested: number,
        public readonly available: number
    ) {
        super(`Insufficient funds: requested ${requested} EGP, available ${available} EGP.`);
        this.name = "InsufficientFundsError";
    }
}
