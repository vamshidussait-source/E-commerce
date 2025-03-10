import Link from "next/link";
import type { Product } from "@/types/product";
import ProductCard from "@/components/ProductCard";

interface FeaturedCollectionProps {
  products: Product[];
}

const bannerImage =
  "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1600&q=80";

export default function FeaturedCollection({
  products,
}: FeaturedCollectionProps) {
  const [heroProduct, ...supportProducts] = products;

  return (
    <section className="py-20">
      <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr]">
        {/* Hero Banner */}
        <Link
          href={`/products/${heroProduct.id}`}
          className="group relative overflow-hidden rounded-3xl bg-cover bg-center p-12 text-white shadow-2xl hover:shadow-[0_50px_100px_-30px_rgba(0,0,0,0.5)] transition duration-500"
          style={{ backgroundImage: `url(${bannerImage})` }}
        >
          {/* Multiple gradient layers for depth */}
          <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/40 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent opacity-0 group-hover:opacity-100 transition duration-500" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(251,191,36,0.1),_transparent_50%)]" />

          <div className="relative flex h-full flex-col justify-between min-h-[500px]">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-white/20 backdrop-blur-sm px-4 py-2 text-xs uppercase tracking-[0.25em] font-bold text-amber-200 border border-white/20">
                ✨ Featured Collection
              </div>
            </div>

            <div className="space-y-8 mt-auto">
              <h2 className="text-5xl sm:text-6xl font-black leading-tight">
                Modern Elegance for Every Occasion
              </h2>
              <p className="max-w-xl text-lg text-white/90 leading-relaxed">
                Discover timeless pieces with modern silhouettes. Crafted for
                those who value style, quality, and sophistication.
              </p>
              <div className="flex items-center gap-4 group/btn">
                <span className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-400 to-orange-400 px-6 py-3 text-sm font-bold text-white transition duration-300 group-hover/btn:shadow-lg group-hover/btn:shadow-amber-400 cursor-pointer">
                  <span>👗</span> Explore Collection
                  <span className="transition group-hover/btn:translate-x-1">
                    →
                  </span>
                </span>
              </div>
            </div>
          </div>
        </Link>

        {/* Supporting Products */}
        <div className="grid gap-8">
          {supportProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              className="h-full"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
