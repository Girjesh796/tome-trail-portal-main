export interface Book {
  id: string;
  title: string;
  author?: string;
  genre: string;
  available: number;
  total: number;
}

export const booksData: Book[] = [
  {
    id: "1",
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    genre: "Classic Fiction",
    available: 3,
    total: 5,
  },
  {
    id: "2",
    title: "To Kill a Mockingbird",
    author: "Harper Lee",
    genre: "Classic Fiction",
    available: 2,
    total: 4,
  },
  {
    id: "3",
    title: "1984",
    author: "George Orwell",
    genre: "Dystopian",
    available: 4,
    total: 6,
  },
  {
    id: "4",
    title: "Pride and Prejudice",
    author: "Jane Austen",
    genre: "Romance",
    available: 5,
    total: 5,
  },
  {
    id: "5",
    title: "The Catcher in the Rye",
    author: "J.D. Salinger",
    genre: "Coming of Age",
    available: 1,
    total: 3,
  },
  {
    id: "6",
    title: "Brave New World",
    author: "Aldous Huxley",
    genre: "Science Fiction",
    available: 3,
    total: 4,
  },
  {
    id: "7",
    title: "The Hobbit",
    author: "J.R.R. Tolkien",
    genre: "Fantasy",
    available: 2,
    total: 5,
  },
  {
    id: "8",
    title: "Animal Farm",
    author: "George Orwell",
    genre: "Political Satire",
    available: 6,
    total: 6,
  },
  {
    id: "9",
    title: "Lord of the Flies",
    author: "William Golding",
    genre: "Allegorical",
    available: 0,
    total: 3,
  },
  {
    id: "10",
    title: "Introduction to Database Systems",
    author: "C.J. Date",
    genre: "Computer Science",
    available: 5,
    total: 10,
  },
  {
    id: "11",
    title: "Clean Code",
    author: "Robert C. Martin",
    genre: "Programming",
    available: 3,
    total: 8,
  },
  {
    id: "12",
    title: "Design Patterns",
    author: "Gang of Four",
    genre: "Software Engineering",
    available: 0,
    total: 6,
  },
];
