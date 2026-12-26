import type { LibraryItem } from "./LibraryItem";

export class Book implements LibraryItem {
    private static nextId = 1;
    readonly id: number;
    private _isBorrowed = false;
    private _year: number;

    constructor(
        public title: string,
        public author: string,
        year: number,
        public isbn?: string
    ) {
        this.id = Book.nextId++;
        this._year = 1450;
        this.year = year;
    }

    get year(): number {
        return this._year;
    }

    set year(value: number) {
        const currentYear = new Date().getFullYear();
        if (!Number.isInteger(value) || value < 1450 || value > currentYear) {
            throw new Error(`Publication year must be between 1450 and ${currentYear}.`);
        }
        this._year = value;
    }

    get isAvailable(): boolean {
        return !this._isBorrowed;
    }

    markBorrowed(): void {
        if (this._isBorrowed) throw new Error(`"${this.title}" is already borrowed.`);
        this._isBorrowed = true;
    }

    markReturned(): void {
        if (!this._isBorrowed) throw new Error(`"${this.title}" is not borrowed.`);
        this._isBorrowed = false;
    }

    describe(): string {
        return `${this.title} by ${this.author} (${this.year})`;
    }

    static getTotalBooks(): number {
        return Book.nextId - 1;
    }
}
