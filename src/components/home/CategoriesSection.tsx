import Link from "next/link";
import type { Category } from "@/types/category";

interface CategoriesSectionProps {
  categories: Category[];
}

const categoryImages: Record<string, string> = {
  "womens-dresses":
    "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1200&q=80",
  "mens-shoes":
    "https://images.unsplash.com/photo-1519741494307-30ab21417c53?auto=format&fit=crop&w=1200&q=80",
  laptops:
    "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1200&q=80",
  "home-decoration":
    "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80",
};

const categoryPhrases: Record<string, string> = {
  "womens-dresses": "Evening edits",
  "mens-shoes": "Step up your style",
  laptops: "Work smarter",
  "home-decoration": "Curated interiors",
};

/** Premium category hero cards with lifestyle imagery */
export default function CategoriesSection({
  categories,
}: CategoriesSectionProps) {
  const displayCategories = categories.slice(0, 4);

  const categoryEmojis: Record<string, string> = {
    "womens-dresses": "👗",
    "mens-shoes": "👞",
    laptops: "💻",
    "home-decoration": "🏠",
  };

  return (
    <section className="py-20">
      <div className="mb-12 text-center">
        <p className="text-sm font-black uppercase tracking-[0.3em] text-amber-600 dark:text-amber-400">
          🛍️ Shop by Category
        </p>
        <h2 className="mt-4 text-4xl font-black bg-gradient-to-r from-zinc-900 to-zinc-700 dark:from-white dark:to-zinc-300 bg-clip-text text-transparent">
          Explore Curated Collections
        </h2>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {displayCategories.map((category) => {
          const imageUrl =
            categoryImages[category.slug] ??
            "https://images.unsplash.com/photo-1521334884684-d80222895322?auto=format&fit=crop&w=1200&q=80";
          const emoji = categoryEmojis[category.slug] ?? "✨";

          return (
            <Link
              key={category.slug}
              href={`/products?category=${encodeURIComponent(category.slug)}`}
              className="group relative overflow-hidden rounded-2xl text-white shadow-xl transition duration-500 hover:-translate-y-2 hover:shadow-2xl"
              style={{
                backgroundImage: `url(${imageUrl})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              {/* Gradient overlays */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/80 opacity-0 group-hover:opacity-100 transition duration-500" />

              {/* Content */}
              <div className="relative flex h-80 flex-col justify-end p-8">
                <div className="text-4xl mb-3 transform group-hover:scale-110 transition duration-300">
                  {emoji}
                </div>
                <p className="text-xs uppercase tracking-[0.2em] font-bold text-amber-300/90">
                  {categoryPhrases[category.slug] ?? "New arrivals"}
                </p>
                <h3 className="mt-3 text-3xl font-black leading-tight">
                  {category.name}
                </h3>
                <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-white/20 backdrop-blur-sm px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-white transition group-hover:bg-white/30 group-hover:gap-3">
                  <span>Shop</span>
                  <span className="transition group-hover:translate-x-1">
                    →
                  </span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
