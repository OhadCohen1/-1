import { BookCard } from "@/components/Card";
import { booksData } from "@/data/BOOK";
import { FlatList } from "react-native";

export default function BooksScreen() {
  return (
    <FlatList
      data={booksData}
      keyExtractor={(book) => book.id}
      renderItem={({ item }) => <BookCard book={item} />}
    />
  );
}
