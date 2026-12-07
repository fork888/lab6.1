import { Product } from "../models/Product";

export type ProductSortOption = "price" | "name";

export function sortProducts(
  products: Product[],
  sortBy: ProductSortOption,
): Product[] {
  const sortedProducts = [...products];

  if (sortBy === "price") {
    return sortedProducts.sort((first, second) => first.price - second.price);
  }

  return sortedProducts.sort((first, second) =>
    first.name.localeCompare(second.name),
  );
}
