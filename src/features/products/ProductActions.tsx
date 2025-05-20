"use client";

import type { Product } from "@/types/product";
import { formatPrice, getDiscountedPrice } from "@/utils/currency";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { addToCart } from "@/store/slices/cartSlice";
import {
  toggleWishlist,
  selectIsInWishlist,
} from "@/store/slices/wishlistSlice";
import { cn } from "@/utils/cn";

interface ProductActionsProps {
  product: Product;
}

export default function ProductActions({ product }: ProductActionsProps) {
  const dispatch = useAppDispatch();
  const isInWishlist = useAppSelector(selectIsInWishlist(product.id));

  const discountedPrice = getDiscountedPrice(
    product.price,
    product.discountPercentage,
  );

  const inStock = product.stock > 0;

  return (
    <div className="space-y-6">
      <div>
        {product.discountPercentage > 0 && (
          <span className="mr-2 bg-[#008526] px-2 py-1 text-xs font-bold text-white">
            {Math.round(product.discountPercentage)}% OFF
          </span>
        )}
        <div className="mt-3 flex items-baseline gap-3">
          <span className="text-3xl font-black text-[#1a1a1a]">
            {formatPrice(discountedPrice)}
          </span>
          {product.discountPercentage > 0 && (
            <>
              <span className="text-lg text-[#999] line-through">
                {formatPrice(product.price)}
              </span>
              <span className="text-sm font-semibold text-[#008526]">
                Save {Math.round(product.discountPercentage)}%
              </span>
            </>
          )}
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => dispatch(addToCart(product))}
          disabled={!inStock}
          className="flex-1 rounded-full bg-[#1a1a1a] px-8 py-3.5 text-xs font-bold uppercase tracking-widest text-white transition hover:bg-[#333] disabled:cursor-not-allowed disabled:opacity-50 sm:flex-none"
        >
          {inStock ? "Add to Bag" : "Out of Stock"}
        </button>
        <button
          type="button"
          onClick={() => dispatch(toggleWishlist(product))}
          className={cn(
            "rounded-full border px-6 py-3.5 text-xs font-bold uppercase tracking-wider transition",
            isInWishlist
              ? "border-[#496379] bg-[#496379]/10 text-[#496379]"
              : "border-[#ddd] text-[#666] hover:border-[#1a1a1a] hover:text-[#1a1a1a]",
          )}
        >
          {isInWishlist ? "Wishlisted" : "Wishlist"}
        </button>
      </div>
    </div>
  );
}
