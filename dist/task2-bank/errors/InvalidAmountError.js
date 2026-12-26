"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InvalidAmountError = void 0;
class InvalidAmountError extends Error {
    constructor(message = "Amount must be greater than zero.") {
        super(message);
        this.name = "InvalidAmountError";
    }
}
exports.InvalidAmountError = InvalidAmountError;
