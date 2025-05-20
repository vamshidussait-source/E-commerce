import Link from "next/link";
import Image from "next/image";
import type { Category } from "@/types/category";

interface CategoriesSectionProps {
  categories: Category[];
}

const categoryImages: Record<string, string> = {
  "womens-dresses":
    "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=600&q=80",
  "mens-shoes":
    "https://images.unsplash.com/photo-1519741494307-30ab21417c53?auto=format&fit=crop&w=600&q=80",
  beauty:
    "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80",
  "home-decoration":
    "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=600&q=80",
  fragrances:
    "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=600&q=80",
  furniture:
    "https://images.unsplash.com/photo-1555041469-a586c12e8bf2?auto=format&fit=crop&w=600&q=80",
};

const categoryDiscounts: Record<string, string> = {
  "womens-dresses": "Min 60%",
  "mens-shoes": "Min 40%",
  beauty: "Upto 50%",
  "home-decoration": "Min 65%",
  fragrances: "Min 30%",
  furniture: "Min 55%",
};

export default function CategoriesSection({
  categories,
}: CategoriesSectionProps) {
  const displayCategories = categories.slice(0, 6);

  return (
    <section className="py-10">
      <div className="mb-8 text-center">
        <h2 className="text-xl font-black uppercase tracking-wide text-[#1a1a1a] sm:text-2xl">
          Fashion&apos;s Headliners
        </h2>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {displayCategories.map((category) => {
          const imageUrl =
            categoryImages[category.slug] ??
            "https://images.unsplash.com/photo-1521334884684-d80222895322?auto=format&fit=crop&w=600&q=80";
          const discount =
            categoryDiscounts[category.slug] ?? "Min 50%";

          return (
            <Link
              key={category.slug}
              href={`/products?category=${encodeURIComponent(category.slug)}`}
              className="group overflow-hidden rounded-sm border border-[#eee] bg-white transition hover:shadow-md"
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-[#f5f5f5]">
                <Image
                  src={imageUrl}
                  alt={category.name}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-3 text-center">
                <p className="text-xs font-bold uppercase tracking-wide text-[#1a1a1a] line-clamp-1">
                  {category.name}
                </p>
                <p className="mt-1 text-[11px] font-semibold text-[#496379]">
                  {discount}
                </p>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
