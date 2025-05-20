"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";

const slides = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1483985988355-763728ad1771?auto=format&fit=crop&w=1400&q=80",
    title: "Street to Statement",
    brands: "HIGHLANDER · TOKYO TALKIES",
    discount: "MIN. 75% OFF*",
    href: "/products?category=womens-dresses",
  },
  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1519741494307-30ab21417c53?auto=format&fit=crop&w=1400&q=80",
    title: "Wardrobe Upgrade",
    brands: "PUMA · ADIDAS · NIKE",
    discount: "MIN. 50% OFF*",
    href: "/products?category=mens-shoes",
  },
  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1400&q=80",
    title: "Beauty Essentials",
    brands: "LOREAL · MAYBELLINE",
    discount: "UPTO 40% OFF*",
    href: "/products?category=beauty",
  },
  {
    id: 4,
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1400&q=80",
    title: "Home & Living",
    brands: "CURATED COLLECTIONS",
    discount: "MIN. 60% OFF*",
    href: "/products?category=home-decoration",
  },
];

export default function HeroSection() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  const next = useCallback(
    () => setCurrent((prev) => (prev + 1) % slides.length),
    [],
  );

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [paused, next]);

  const slide = slides[current];

  return (
    <section className="relative bg-white">
      <div className="mx-auto max-w-7xl px-4 pt-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-sm">
          <div className="grid min-h-[320px] md:min-h-[400px] lg:grid-cols-2">
            {/* Image side */}
            <div className="relative h-64 lg:h-auto">
              <Image
                src={slide.image}
                alt={slide.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            {/* Promo text side */}
            <div className="flex flex-col justify-center bg-[#f8f4f0] px-8 py-10 lg:px-12">
              <p className="font-serif text-2xl italic text-[#1a1a1a] sm:text-3xl">
                {slide.title}
              </p>
              <div className="mt-4 inline-block bg-[#333] px-4 py-2">
                <p className="text-xs font-bold tracking-[0.2em] text-white sm:text-sm">
                  {slide.brands}
                </p>
              </div>
              <p className="mt-6 text-3xl font-black text-[#1a1a1a] sm:text-4xl">
                {slide.discount}
              </p>
              <Link
                href={slide.href}
                className="mt-8 inline-flex w-fit rounded-full bg-[#1a1a1a] px-8 py-3 text-xs font-bold uppercase tracking-widest text-white transition hover:bg-[#333]"
              >
                Shop Now
              </Link>
            </div>
          </div>

          {/* Carousel controls */}
          <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2">
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              className="mr-2 text-white/80 hover:text-white"
              aria-label={paused ? "Play carousel" : "Pause carousel"}
            >
              {paused ? (
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              ) : (
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
                </svg>
              )}
            </button>
            {slides.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setCurrent(i)}
                className={`h-1.5 rounded-full transition-all ${
                  i === current ? "w-6 bg-[#1a1a1a]" : "w-3 bg-[#ccc]"
                }`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => setCurrent((prev) => (prev - 1 + slides.length) % slides.length)}
            className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-white/80 p-2 shadow hover:bg-white"
            aria-label="Previous slide"
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            type="button"
            onClick={next}
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-white/80 p-2 shadow hover:bg-white"
            aria-label="Next slide"
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
