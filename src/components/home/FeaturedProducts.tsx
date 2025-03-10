import Link from "next/link";
import type { Product } from "@/types/product";
import ProductGrid from "@/components/ProductGrid";

interface FeaturedProductsProps {
  products: Product[];
}

/** Server-rendered featured products section for the home page */
export default function FeaturedProducts({ products }: FeaturedProductsProps) {
  return (
    <section className="py-20">
      <div className="mb-12">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <h2 className="text-4xl font-black bg-gradient-to-r from-zinc-900 to-zinc-700 dark:from-white dark:to-zinc-300 bg-clip-text text-transparent">
              ⭐ Featured Products
            </h2>
            <p className="mt-3 text-lg text-zinc-600 dark:text-zinc-400">
              Handpicked best-sellers and customer favorites
            </p>
          </div>
          <Link
            href="/products"
            className="hidden sm:inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 px-6 py-3 text-sm font-bold text-white transition hover:shadow-lg hover:shadow-amber-300"
          >
            View All <span>→</span>
          </Link>
        </div>
        <div className="mt-4 h-1 w-20 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full" />
      </div>
      <ProductGrid products={products} />
      <div className="mt-12 text-center sm:hidden">
        <Link
          href="/products"
          className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 px-6 py-3 text-sm font-bold text-white transition hover:shadow-lg"
        >
          View All Products <span>→</span>
        </Link>
      </div>
    </section>
  );
}
