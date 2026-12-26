import { Book } from "./Book";

export class Member {
    static readonly MAX_BOOKS = 3;
    private readonly borrowed: Book[] = [];

    constructor(
        public readonly memberId: number,
        public name: string
    ) {}

    get borrowedCount(): number {
        return this.borrowed.length;
    }

    borrowBook(book: Book): void {
        if (this.borrowed.length >= Member.MAX_BOOKS) {
            throw new Error(`A member can borrow at most ${Member.MAX_BOOKS} books.`);
        }
        if (!book.isAvailable) throw new Error(`"${book.title}" is not available.`);
        book.markBorrowed();
        this.borrowed.push(book);
    }

    returnBook(bookId: number): void {
        const index = this.borrowed.findIndex((book) => book.id === bookId);
        if (index === -1) throw new Error("This member has not borrowed that book.");
        const book = this.borrowed[index];
        if (!book) throw new Error("Borrowed book could not be found.");
        book.markReturned();
        this.borrowed.splice(index, 1);
    }
}
