"use client";

import { memo, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/types/product";
import { formatPrice, getDiscountedPrice } from "@/utils/currency";
import { cn } from "@/utils/cn";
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

  const brandName = product.category
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");

  return (
    <article
      className={cn(
        "group relative flex flex-col bg-white",
        className,
      )}
    >
      <Link
        href={`/products/${product.id}`}
        className="relative aspect-[3/4] overflow-hidden bg-[#f5f5f5]"
      >
        <Image
          src={product.thumbnail}
          alt={product.title}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 220px"
          className="object-cover transition duration-500 group-hover:scale-105"
          loading="lazy"
        />

        {product.discountPercentage > 0 && (
          <div className="absolute left-0 top-3 bg-[#008526] px-2 py-0.5 text-[10px] font-bold text-white">
            {Math.round(product.discountPercentage)}% OFF
          </div>
        )}

        <button
          type="button"
          onClick={handleToggleWishlist}
          className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 shadow-sm transition hover:bg-white"
          aria-label={isInWishlist ? "Remove from wishlist" : "Add to wishlist"}
        >
          <svg
            className={cn(
              "h-4 w-4",
              isInWishlist ? "fill-[#496379] text-[#496379]" : "text-[#999]",
            )}
            fill={isInWishlist ? "currentColor" : "none"}
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
            />
          </svg>
        </button>
      </Link>

      <div className="flex flex-1 flex-col pt-3">
        <Link href={`/products/${product.id}`}>
          <p className="text-[11px] font-bold uppercase tracking-wide text-[#666]">
            {brandName}
          </p>
          <h3 className="mt-1 line-clamp-2 text-xs font-medium leading-snug text-[#1a1a1a] group-hover:text-[#496379]">
            {product.title}
          </h3>
        </Link>

        <div className="mt-2 flex items-baseline gap-2">
          <p className="text-sm font-bold text-[#1a1a1a]">
            {formatPrice(discountedPrice)}
          </p>
          {product.discountPercentage > 0 && (
            <>
              <span className="text-xs text-[#999] line-through">
                {formatPrice(product.price)}
              </span>
              <span className="text-[10px] font-semibold text-[#008526]">
                ({Math.round(product.discountPercentage)}% off)
              </span>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={handleAddToCart}
          className="mt-3 w-full rounded-full border border-[#1a1a1a] py-2 text-[11px] font-bold uppercase tracking-wider text-[#1a1a1a] opacity-0 transition group-hover:opacity-100 hover:bg-[#1a1a1a] hover:text-white"
        >
          Add to Bag
        </button>
      </div>
    </article>
  );
}

export default memo(ProductCard);
