import Link from "next/link";
import Image from "next/image";
import type { Product } from "@/types/product";
import ProductCard from "@/components/ProductCard";

interface FeaturedCollectionProps {
  products: Product[];
}

const bannerImage =
  "https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=1600&q=80";

export default function FeaturedCollection({
  products,
}: FeaturedCollectionProps) {
  const gridProducts = products.slice(0, 4);

  return (
    <section className="py-10">
      <div className="mb-6 text-center">
        <h2 className="text-xl font-black uppercase tracking-wide text-[#1a1a1a] sm:text-2xl">
          Super Brands Sale
        </h2>
        <p className="mt-2 text-sm text-[#666]">
          Premium picks from top brands at unbeatable prices
        </p>
      </div>

      {/* Full-width promo banner */}
      <Link
        href="/products"
        className="group relative mb-8 block overflow-hidden rounded-sm"
      >
        <div className="relative aspect-[21/7] min-h-[140px]">
          <Image
            src={bannerImage}
            alt="Super Brands Sale"
            fill
            sizes="100vw"
            className="object-cover transition duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent" />
          <div className="absolute inset-0 flex flex-col justify-center px-8 sm:px-12">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-white/80">
              Limited Time
            </p>
            <h3 className="mt-2 text-2xl font-black text-white sm:text-4xl">
              MIN. 50% OFF*
            </h3>
            <p className="mt-2 max-w-md text-sm text-white/90">
              Tommy Hilfiger, Gap & more premium brands
            </p>
            <span className="mt-4 inline-flex w-fit rounded-full bg-white px-6 py-2.5 text-xs font-bold uppercase tracking-widest text-[#1a1a1a] transition group-hover:bg-[#f5f5f5]">
              Shop Now
            </span>
          </div>
        </div>
      </Link>

      {/* Product grid */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {gridProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
