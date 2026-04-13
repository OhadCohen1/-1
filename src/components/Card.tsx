import type { Book } from "@/TYPES/BOOK";
import { Image, StyleSheet, Text, View } from "react-native";

type BookCardProps = {
  book: Book;
};

export function BookCard({ book }: BookCardProps) {
  return (
    <View style={styles.card}>
      <Image
        source={book.coverImage}
        style={styles.coverImage}
        resizeMode="cover"
      />

      <Text style={styles.title}>{book.title}</Text>

      <Text style={styles.genre}>{book.genre}</Text>

      <Text style={styles.metaText}>מחבר: {book.author}</Text>

      <Text style={styles.metaText}>שנת פרסום: {book.year}</Text>

      <Text
        style={[
          styles.stockText,
          book.inStock ? styles.inStock : styles.outOfStock,
        ]}
      >
        {book.inStock ? "זמין במלאי" : "לא זמין במלאי"}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 14,
    backgroundColor: "#FFFFFF",
    marginBottom: 16,
  },
  coverImage: {
    height: 150,
    marginBottom: 10,
    backgroundColor: "#E5E7EB",
  },
  title: {
    fontWeight: "700",
    fontSize: 20,
    textAlign: "right",
    marginBottom: 6,
  },
  genre: {
    fontSize: 14,
    color: "#6B7280",
    textAlign: "right",
    marginBottom: 6,
  },
  metaText: {
    textAlign: "right",
    fontSize: 15,
    marginBottom: 4,
  },
  stockText: {
    textAlign: "right",
    fontWeight: "700",
    marginTop: 4,
    fontSize: 15,
  },
  inStock: {
    color: "#1B7F3B",
  },
  outOfStock: {
    color: "#B33A3A",
  },
});
