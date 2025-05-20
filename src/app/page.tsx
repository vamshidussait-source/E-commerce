import type { Metadata } from "next";
import HeroSection from "@/components/home/HeroSection";
import TrustBar from "@/components/home/TrustBar";
import CategoriesSection from "@/components/home/CategoriesSection";
import TrendingNow from "@/components/home/TrendingNow";
import FeaturedCollection from "@/components/home/FeaturedCollection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import InstagramGallery from "@/components/home/InstagramGallery";
import { getFeaturedProducts } from "@/services/products";
import { getCategories } from "@/services/categories";

export const metadata: Metadata = {
  title: "Online Shopping Sale — 50-90% OFF | WeShop",
  description:
    "Shop the latest fashion trends. Discover clothing, footwear, beauty & more at unbeatable prices.",
};

export default async function HomePage() {
  const [featuredProducts, categories] = await Promise.all([
    getFeaturedProducts(9),
    getCategories(),
  ]);

  const heroCategories = categories.slice(0, 6);
  const trendingProducts = featuredProducts.slice(0, 8);
  const featuredCollectionProducts = featuredProducts.slice(0, 4);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 bg-white">
      <HeroSection />
      <TrustBar />
      <CategoriesSection categories={heroCategories} />
      <TrendingNow products={trendingProducts} />
      <FeaturedCollection products={featuredCollectionProducts} />
      <TestimonialsSection />
      <InstagramGallery />
    </div>
  );
}
