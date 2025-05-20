"use client";

import { useCallback, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { useAppDispatch } from "@/store/hooks";
import {
  setSearchQuery,
  setCategory,
  setSortBy,
  setOrder,
  setPage,
  fetchProducts,
} from "@/store/slices/productsSlice";
import { useProductsListing } from "@/hooks/useProductsListing";
import SearchBar from "@/components/SearchBar";
import CategoryFilter from "@/components/CategoryFilter";
import SortSelect from "@/components/SortSelect";
import ProductGrid from "@/components/ProductGrid";
import Pagination from "@/components/Pagination";
import EmptyState from "@/components/EmptyState";
import ErrorState from "@/components/ErrorState";
import { ProductGridSkeleton } from "@/components/SkeletonLoader";
import type { SortField, SortOrder } from "@/types/product";

import type { Category } from "@/types/category";

interface ProductsPageClientProps {
  categories: Category[];
}

/**
 * Client-side products listing with search, filter, sort, and pagination.
 * Separated from the server page to keep API/category fetch on the server.
 */
export default function ProductsPageClient({ categories }: ProductsPageClientProps) {
  const dispatch = useAppDispatch();
  const searchParams = useSearchParams();
  const {
    items,
    total,
    searchQuery,
    category,
    sortBy,
    order,
    status,
    error,
    currentPage,
    totalPages,
  } = useProductsListing();

  // Apply category and search from URL on mount
  useEffect(() => {
    const urlCategory = searchParams.get("category") ?? "";
    const urlQuery = searchParams.get("q") ?? "";
    if (urlCategory) {
      dispatch(setCategory(urlCategory));
    }
    if (urlQuery) {
      dispatch(setSearchQuery(urlQuery));
    }
  }, [dispatch, searchParams]);

  const handleSearch = useCallback(
    (value: string) => dispatch(setSearchQuery(value)),
    [dispatch]
  );

  const handleCategory = useCallback(
    (value: string) => dispatch(setCategory(value)),
    [dispatch]
  );

  const handleSortBy = useCallback(
    (value: SortField) => dispatch(setSortBy(value)),
    [dispatch]
  );

  const handleOrder = useCallback(
    (value: SortOrder) => dispatch(setOrder(value)),
    [dispatch]
  );

  const handlePageChange = useCallback(
    (page: number) => {
      dispatch(setPage(page));
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    [dispatch]
  );

  const handleRetry = useCallback(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <SearchBar value={searchQuery} onChange={handleSearch} className="lg:max-w-md" />
        <SortSelect
          sortBy={sortBy}
          order={order}
          onSortByChange={handleSortBy}
          onOrderChange={handleOrder}
        />
      </div>

      <CategoryFilter
        categories={categories}
        selected={category}
        onChange={handleCategory}
      />

      <p className="text-sm text-zinc-500">
        {status === "loading" ? "Loading..." : `${total} products found`}
      </p>

      {status === "loading" && <ProductGridSkeleton count={8} />}

      {status === "failed" && error && (
        <ErrorState message={error} onRetry={handleRetry} />
      )}

      {status === "succeeded" && items.length === 0 && (
        <EmptyState
          title="No products found"
          description="Try adjusting your search or filter criteria to find what you're looking for."
        />
      )}

      {status === "succeeded" && items.length > 0 && (
        <>
          <ProductGrid products={items} />
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </>
      )}
    </div>
  );
}
