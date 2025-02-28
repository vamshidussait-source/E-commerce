import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { fetchProducts } from "@/store/slices/productsSlice";

/**
 * Encapsulates products listing logic — dispatches fetch when filters change.
 * Keeps page components thin and focused on layout.
 */
export function useProductsListing() {
  const dispatch = useAppDispatch();
  const productsState = useAppSelector((state) => state.products);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [
    dispatch,
    productsState.searchQuery,
    productsState.category,
    productsState.sortBy,
    productsState.order,
    productsState.skip,
    productsState.limit,
  ]);

  const currentPage = Math.floor(productsState.skip / productsState.limit);
  const totalPages = Math.ceil(productsState.total / productsState.limit);

  return {
    ...productsState,
    currentPage,
    totalPages,
  };
}
