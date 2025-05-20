import Link from "next/link";
import type { Product } from "@/types/product";
import ProductCard from "@/components/ProductCard";

interface TrendingNowProps {
  products: Product[];
}

export default function TrendingNow({ products }: TrendingNowProps) {
  return (
    <section className="py-10">
      <div className="mb-6 flex items-end justify-between">
        <h2 className="text-xl font-black uppercase tracking-wide text-[#1a1a1a] sm:text-2xl">
          Trending Now
        </h2>
        <Link
          href="/products"
          className="text-xs font-bold uppercase tracking-wider text-[#496379] hover:underline"
        >
          View All →
        </Link>
      </div>

      <div className="-mx-4 overflow-x-auto WeShop-scroll pb-4 sm:-mx-6">
        <div className="flex gap-4 px-4 sm:px-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="w-[200px] shrink-0 snap-start sm:w-[220px]"
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
