"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Library = void 0;
class Library {
    books = [];
    members = [];
    addBook(book) {
        if (this.books.some((item) => item.id === book.id)) {
            throw new Error("This book is already registered.");
        }
        this.books.push(book);
    }
    addMember(member) {
        if (this.members.some((item) => item.memberId === member.memberId)) {
            throw new Error("A member with this ID already exists.");
        }
        this.members.push(member);
    }
    borrowBook(memberId, bookId) {
        const member = this.members.find((item) => item.memberId === memberId);
        const book = this.books.find((item) => item.id === bookId);
        if (!member)
            throw new Error("Member not found.");
        if (!book)
            throw new Error("Book not found.");
        member.borrowBook(book);
    }
    returnBook(memberId, bookId) {
        const member = this.members.find((item) => item.memberId === memberId);
        if (!member)
            throw new Error("Member not found.");
        member.returnBook(bookId);
    }
    listAvailable() {
        return this.books.filter((book) => book.isAvailable);
    }
}
exports.Library = Library;
