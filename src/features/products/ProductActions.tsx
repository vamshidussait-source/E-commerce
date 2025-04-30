"use client";

import type { Product } from "@/types/product";
import { formatPrice, getDiscountedPrice } from "@/utils/currency";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { addToCart } from "@/store/slices/cartSlice";
import { toggleWishlist, selectIsInWishlist } from "@/store/slices/wishlistSlice";
import { cn } from "@/utils/cn";

interface ProductActionsProps {
  product: Product;
}

/** Client-only actions for the product detail page */
export default function ProductActions({ product }: ProductActionsProps) {
  const dispatch = useAppDispatch();
  const isInWishlist = useAppSelector(selectIsInWishlist(product.id));

  const discountedPrice = getDiscountedPrice(
    product.price,
    product.discountPercentage
  );

  const inStock = product.stock > 0;

  return (
    <div className="space-y-6">
      <div>
        {product.discountPercentage > 0 && (
          <span className="mr-2 rounded-full bg-red-100 px-3 py-1 text-sm font-semibold text-red-600 dark:bg-red-900/30 dark:text-red-400">
            {Math.round(product.discountPercentage)}% OFF
          </span>
        )}
        <div className="mt-2 flex items-baseline gap-3">
          <span className="text-3xl font-bold text-zinc-900 dark:text-zinc-100">
            {formatPrice(discountedPrice)}
          </span>
          {product.discountPercentage > 0 && (
            <span className="text-lg text-zinc-400 line-through">
              {formatPrice(product.price)}
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => dispatch(addToCart(product))}
          disabled={!inStock}
          className="flex-1 rounded-xl bg-zinc-900 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-zinc-700 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300 sm:flex-none"
        >
          {inStock ? "Add to Cart" : "Out of Stock"}
        </button>
        <button
          type="button"
          onClick={() => dispatch(toggleWishlist(product))}
          className={cn(
            "rounded-xl border px-6 py-3.5 text-sm font-semibold transition",
            isInWishlist
              ? "border-red-300 bg-red-50 text-red-600 dark:border-red-800 dark:bg-red-950/30 dark:text-red-400"
              : "border-zinc-300 text-zinc-700 hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
          )}
        >
          {isInWishlist ? "In Wishlist" : "Add to Wishlist"}
        </button>
      </div>
    </div>
  );
}
