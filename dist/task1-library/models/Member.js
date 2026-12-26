"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Member = void 0;
class Member {
    memberId;
    name;
    static MAX_BOOKS = 3;
    borrowed = [];
    constructor(memberId, name) {
        this.memberId = memberId;
        this.name = name;
    }
    get borrowedCount() {
        return this.borrowed.length;
    }
    borrowBook(book) {
        if (this.borrowed.length >= Member.MAX_BOOKS) {
            throw new Error(`A member can borrow at most ${Member.MAX_BOOKS} books.`);
        }
        if (!book.isAvailable)
            throw new Error(`"${book.title}" is not available.`);
        book.markBorrowed();
        this.borrowed.push(book);
    }
    returnBook(bookId) {
        const index = this.borrowed.findIndex((book) => book.id === bookId);
        if (index === -1)
            throw new Error("This member has not borrowed that book.");
        const book = this.borrowed[index];
        if (!book)
            throw new Error("Borrowed book could not be found.");
        book.markReturned();
        this.borrowed.splice(index, 1);
    }
}
exports.Member = Member;
