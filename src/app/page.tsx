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
  title: "ShopVerse — Discover Products You'll Love",
  description:
    "Shop a premium fashion collection with fast shipping and easy returns.",
};

export default async function HomePage() {
  const [featuredProducts, categories] = await Promise.all([
    getFeaturedProducts(9),
    getCategories(),
  ]);

  const heroCategories = categories.slice(0, 4);
  const trendingProducts = featuredProducts.slice(0, 5);
  const featuredCollectionProducts = featuredProducts.slice(5, 9);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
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
