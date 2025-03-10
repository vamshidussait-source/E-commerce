"use client";

import { memo, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/types/product";
import { formatPrice, getDiscountedPrice } from "@/utils/currency";
import { cn } from "@/utils/cn";
import RatingStars from "./RatingStars";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { addToCart } from "@/store/slices/cartSlice";
import {
  toggleWishlist,
  selectIsInWishlist,
} from "@/store/slices/wishlistSlice";

interface ProductCardProps {
  product: Product;
  className?: string;
}

function ProductCard({ product, className }: ProductCardProps) {
  const dispatch = useAppDispatch();
  const isInWishlist = useAppSelector(selectIsInWishlist(product.id));

  const discountedPrice = getDiscountedPrice(
    product.price,
    product.discountPercentage,
  );

  const handleAddToCart = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault();
      dispatch(addToCart(product));
    },
    [dispatch, product],
  );

  const handleToggleWishlist = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault();
      dispatch(toggleWishlist(product));
    },
    [dispatch, product],
  );

  return (
    <article
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-2xl border border-zinc-200/50 bg-white shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl hover:border-amber-200 dark:border-zinc-800/50 dark:bg-zinc-900 dark:hover:border-amber-600",
        className,
      )}
    >
      <Link
        href={`/products/${product.id}`}
        className="relative aspect-square overflow-hidden bg-gradient-to-br from-zinc-100 to-zinc-200 dark:from-zinc-800 dark:to-zinc-900"
      >
        <Image
          src={product.thumbnail}
          alt={product.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition duration-500 group-hover:scale-125"
          loading="lazy"
        />

        {/* Top left badge */}
        {product.discountPercentage > 0 && (
          <div className="absolute left-3 top-3 rounded-full bg-gradient-to-r from-red-500 to-red-600 px-3 py-1 text-xs font-bold text-white shadow-lg">
            🔥 {Math.round(product.discountPercentage)}% OFF
          </div>
        )}

        {/* Wishlist button */}
        <button
          type="button"
          onClick={handleToggleWishlist}
          className="absolute right-3 top-3 rounded-full bg-white/95 backdrop-blur-sm p-2 shadow-lg transition hover:bg-white hover:scale-110 dark:bg-zinc-900/95 hover:shadow-2xl"
          aria-label={isInWishlist ? "Remove from wishlist" : "Add to wishlist"}
        >
          <svg
            className={cn(
              "h-6 w-6 transition duration-300",
              isInWishlist ? "fill-red-500 text-red-500" : "text-zinc-400",
            )}
            fill={isInWishlist ? "currentColor" : "none"}
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
            />
          </svg>
        </button>

        {/* Gradient overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition duration-300" />
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <Link href={`/products/${product.id}`} className="group/link">
          <h3 className="line-clamp-2 text-base font-bold text-zinc-950 group-hover/link:text-amber-600 transition dark:text-zinc-100 dark:group-hover/link:text-amber-400">
            {product.title}
          </h3>
        </Link>

        {/* Category */}
        <div className="mt-2">
          <span className="inline-block rounded-full bg-gradient-to-r from-amber-100 to-orange-100 px-3 py-1 text-xs font-semibold text-amber-700 dark:from-amber-900/30 dark:to-orange-900/30 dark:text-amber-300 uppercase tracking-wider">
            {product.category}
          </span>
        </div>

        {/* Rating */}
        <div className="mt-3">
          <RatingStars rating={product.rating} size="sm" />
          <span className="ml-2 text-xs text-zinc-500 dark:text-zinc-400">
            ({Math.round(product.rating * 100) / 100}★)
          </span>
        </div>

        {/* Pricing section */}
        <div className="mt-auto flex flex-col gap-3 pt-5">
          <div className="flex items-baseline gap-2">
            <p className="text-2xl font-black bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
              {formatPrice(discountedPrice)}
            </p>
            {product.discountPercentage > 0 && (
              <span className="text-sm text-zinc-500 line-through dark:text-zinc-400">
                {formatPrice(product.price)}
              </span>
            )}
          </div>

          {/* Add to cart button */}
          <button
            type="button"
            onClick={handleAddToCart}
            className="w-full rounded-full bg-gradient-to-r from-amber-500 to-orange-500 px-4 py-3 text-sm font-bold text-white transition duration-300 hover:shadow-lg hover:shadow-amber-400 active:scale-95 dark:hover:shadow-orange-600 flex items-center justify-center gap-2"
          >
            <span>🛒</span> Add to Bag
          </button>
        </div>
      </div>
    </article>
  );
}

export default memo(ProductCard);
