import type { Book } from "@/TYPES/BOOK";

export const booksData: Book[] = [
  {
    id: "b1",
    title: "The Alchemist",
    author: "Paulo Coelho",
    year: 1988,
    genre: "Fiction",
    inStock: true,
    coverImage: {
      uri: "https://covers.openlibrary.org/b/isbn/0061122416-L.jpg",
    },
  },
  {
    id: "b2",
    title: "Sapiens",
    author: "Yuval Noah Harari",
    year: 2011,
    genre: "History",
    inStock: true,
    coverImage: {
      uri: "https://covers.openlibrary.org/b/isbn/0062316095-L.jpg",
    },
  },
  {
    id: "b3",
    title: "The Trial",
    author: "Franz Kafka",
    year: 1925,
    genre: "Drama",
    inStock: false,
    coverImage: {
      uri: "https://covers.openlibrary.org/b/isbn/0805210407-L.jpg",
    },
  },
  {
    id: "b4",
    title: "A Brief History of Time",
    author: "Stephen Hawking",
    year: 1988,
    genre: "Science",
    inStock: true,
    coverImage: {
      uri: "https://covers.openlibrary.org/b/isbn/0553380168-L.jpg",
    },
  },
  {
    id: "b5",
    title: "The Hobbit",
    author: "J.R.R. Tolkien",
    year: 1937,
    genre: "Fantasy",
    inStock: true,
    coverImage: {
      uri: "https://covers.openlibrary.org/b/isbn/054792822X-L.jpg",
    },
  },
  {
    id: "b6",
    title: "1984",
    author: "George Orwell",
    year: 1949,
    genre: "Fiction",
    inStock: false,
    coverImage: {
      uri: "https://covers.openlibrary.org/b/isbn/0451524934-L.jpg",
    },
  },
];
