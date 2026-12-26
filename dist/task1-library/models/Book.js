"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Book = void 0;
class Book {
    title;
    author;
    isbn;
    static nextId = 1;
    id;
    _isBorrowed = false;
    _year;
    constructor(title, author, year, isbn) {
        this.title = title;
        this.author = author;
        this.isbn = isbn;
        this.id = Book.nextId++;
        this._year = 1450;
        this.year = year;
    }
    get year() {
        return this._year;
    }
    set year(value) {
        const currentYear = new Date().getFullYear();
        if (!Number.isInteger(value) || value < 1450 || value > currentYear) {
            throw new Error(`Publication year must be between 1450 and ${currentYear}.`);
        }
        this._year = value;
    }
    get isAvailable() {
        return !this._isBorrowed;
    }
    markBorrowed() {
        if (this._isBorrowed)
            throw new Error(`"${this.title}" is already borrowed.`);
        this._isBorrowed = true;
    }
    markReturned() {
        if (!this._isBorrowed)
            throw new Error(`"${this.title}" is not borrowed.`);
        this._isBorrowed = false;
    }
    describe() {
        return `${this.title} by ${this.author} (${this.year})`;
    }
    static getTotalBooks() {
        return Book.nextId - 1;
    }
}
exports.Book = Book;
