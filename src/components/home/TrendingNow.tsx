import type { Product } from "@/types/product";
import ProductCard from "@/components/ProductCard";

interface TrendingNowProps {
  products: Product[];
}

export default function TrendingNow({ products }: TrendingNowProps) {
  return (
    <section className="py-20">
      <div className="mb-12">
        <div className="flex flex-col gap-4">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.3em] text-amber-600 dark:text-amber-400">
              🔥 Trending Right Now
            </p>
            <h2 className="mt-4 text-4xl font-black bg-gradient-to-r from-zinc-900 to-zinc-700 dark:from-white dark:to-zinc-300 bg-clip-text text-transparent">
              Fashion Moments in Motion
            </h2>
          </div>
          <p className="max-w-2xl text-lg text-zinc-600 dark:text-zinc-400">
            Discover the most coveted pieces everyone is wearing. Trending
            styles handpicked for maximum impact.
          </p>
        </div>
        <div className="mt-4 h-1 w-20 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full" />
      </div>

      <div className="-mx-4 overflow-x-auto pb-6 sm:-mx-6">
        <div className="flex gap-6 px-4 sm:px-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="min-w-[320px] snap-center shrink-0"
            >
              <ProductCard product={product} className="h-full" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
