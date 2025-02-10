import { fetchApi } from "./api";
import type { Category } from "@/types/category";

/** Fetch all product categories from DummyJSON */
export async function getCategories(init?: RequestInit): Promise<Category[]> {
  return fetchApi<Category[]>(
    "/products/categories",
    init ?? { next: { revalidate: 3600 } }
  );
}

/** Human-readable label — uses API name when available, otherwise formats slug */
export function formatCategoryLabel(category: string): string {
  return category
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

/** Extract slug strings for filtering against the products API */
export function getCategorySlugs(categories: Category[]): string[] {
  return categories.map((cat) => cat.slug);
}

/** Find display name for a category slug */
export function getCategoryName(
  categories: Category[],
  slug: string
): string {
  const match = categories.find((cat) => cat.slug === slug);
  return match?.name ?? formatCategoryLabel(slug);
}
