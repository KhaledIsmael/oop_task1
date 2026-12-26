"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InsufficientFundsError = void 0;
class InsufficientFundsError extends Error {
    requested;
    available;
    constructor(requested, available) {
        super(`Insufficient funds: requested ${requested} EGP, available ${available} EGP.`);
        this.requested = requested;
        this.available = available;
        this.name = "InsufficientFundsError";
    }
}
exports.InsufficientFundsError = InsufficientFundsError;
