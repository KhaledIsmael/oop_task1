import { Book } from "./models/Book";
import { Member } from "./models/Member";
import { Library } from "./models/Library";

const library = new Library();
const books = [
    new Book("Clean Code", "Robert Martin", 2008),
    new Book("The Pragmatic Programmer", "Andrew Hunt", 1999),
    new Book("Eloquent JavaScript", "Marijn Haverbeke", 2018),
    new Book("Atomic Habits", "James Clear", 2018)
];
books.forEach((book) => library.addBook(book));

const ahmed = new Member(1, "Ahmed");
const sara = new Member(2, "Sara");
library.addMember(ahmed);
library.addMember(sara);

console.log(books[0]?.describe());
try {
    library.borrowBook(ahmed.memberId, books[0]!.id);
    library.borrowBook(ahmed.memberId, books[1]!.id);
    library.borrowBook(ahmed.memberId, books[2]!.id);
    library.borrowBook(ahmed.memberId, books[3]!.id);
} catch (error) {
    if (error instanceof Error) console.log(`Error: ${error.message}`);
}

library.returnBook(ahmed.memberId, books[1]!.id);
console.log(`Ahmed borrowed: ${ahmed.borrowedCount}`);
console.log(`Available books: ${library.listAvailable().length}`);
console.log(`Total books created: ${Book.getTotalBooks()}`);
