import { Suspense } from "react";
import type { Metadata } from "next";
import ProductsPageClient from "@/features/products/ProductsPageClient";
import { getCategories } from "@/services/categories";
import { ProductGridSkeleton } from "@/components/SkeletonLoader";

export const metadata: Metadata = {
  title: "Products — ShopVerse",
  description: "Browse our full catalog of products with search, filters, and sorting.",
};

export default async function ProductsPage() {
  const categories = await getCategories();

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100">
          All Products
        </h1>
        <p className="mt-2 text-zinc-600 dark:text-zinc-400">
          Search, filter, and sort through our entire collection
        </p>
      </div>

      <Suspense fallback={<ProductGridSkeleton count={8} />}>
        <ProductsPageClient categories={categories} />
      </Suspense>
    </div>
  );
}
