import type {
  Product,
  ProductQueryParams,
  ProductsResponse,
} from "@/types/product";
import { fetchApi } from "./api";

const serverFetchOptions: RequestInit = { next: { revalidate: 60 } };

function buildQueryString(params: ProductQueryParams): string {
  const searchParams = new URLSearchParams();

  if (params.limit !== undefined) searchParams.set("limit", String(params.limit));
  if (params.skip !== undefined) searchParams.set("skip", String(params.skip));
  if (params.sortBy) searchParams.set("sortBy", params.sortBy);
  if (params.order) searchParams.set("order", params.order);

  const query = searchParams.toString();
  return query ? `?${query}` : "";
}

/** Fetch paginated products with optional sorting */
export async function getProducts(
  params: ProductQueryParams = {},
  init?: RequestInit
): Promise<ProductsResponse> {
  return fetchApi<ProductsResponse>(
    `/products${buildQueryString(params)}`,
    init ?? serverFetchOptions
  );
}

/** Fetch a single product by ID */
export async function getProductById(id: number, init?: RequestInit): Promise<Product> {
  return fetchApi<Product>(`/products/${id}`, init ?? serverFetchOptions);
}

/** Search products by query string */
export async function searchProducts(
  query: string,
  params: Omit<ProductQueryParams, "q"> = {},
  init?: RequestInit
): Promise<ProductsResponse> {
  const searchParams = new URLSearchParams();
  searchParams.set("q", query);

  if (params.limit !== undefined) searchParams.set("limit", String(params.limit));
  if (params.skip !== undefined) searchParams.set("skip", String(params.skip));
  if (params.sortBy) searchParams.set("sortBy", params.sortBy);
  if (params.order) searchParams.set("order", params.order);

  return fetchApi<ProductsResponse>(
    `/products/search?${searchParams.toString()}`,
    init
  );
}

/** Fetch products filtered by category */
export async function getProductsByCategory(
  category: string,
  params: Omit<ProductQueryParams, "category"> = {},
  init?: RequestInit
): Promise<ProductsResponse> {
  return fetchApi<ProductsResponse>(
    `/products/category/${encodeURIComponent(category)}${buildQueryString(params)}`,
    init
  );
}

/** Fetch featured products for the home page */
export async function getFeaturedProducts(limit = 8): Promise<Product[]> {
  const response = await getProducts({ limit, skip: 0, sortBy: "rating", order: "desc" });
  return response.products;
}
