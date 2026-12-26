import { Book } from "./Book";
import { Member } from "./Member";

export class Library {
    private readonly books: Book[] = [];
    private readonly members: Member[] = [];

    addBook(book: Book): void {
        if (this.books.some((item) => item.id === book.id)) {
            throw new Error("This book is already registered.");
        }
        this.books.push(book);
    }

    addMember(member: Member): void {
        if (this.members.some((item) => item.memberId === member.memberId)) {
            throw new Error("A member with this ID already exists.");
        }
        this.members.push(member);
    }

    borrowBook(memberId: number, bookId: number): void {
        const member = this.members.find((item) => item.memberId === memberId);
        const book = this.books.find((item) => item.id === bookId);
        if (!member) throw new Error("Member not found.");
        if (!book) throw new Error("Book not found.");
        member.borrowBook(book);
    }

    returnBook(memberId: number, bookId: number): void {
        const member = this.members.find((item) => item.memberId === memberId);
        if (!member) throw new Error("Member not found.");
        member.returnBook(bookId);
    }

    listAvailable(): Book[] {
        return this.books.filter((book) => book.isAvailable);
    }
}
