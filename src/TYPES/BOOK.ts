import type { ImageSourcePropType } from "react-native";

export type Book = {
  id: string;
  title: string;
  author: string;
  year: number;
  genre: "Fiction" | "Drama" | "Science" | "History" | "Fantasy";
  inStock: boolean;
  coverImage: ImageSourcePropType;
};
