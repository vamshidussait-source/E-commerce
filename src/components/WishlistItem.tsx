"use client";

import { memo, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/types/product";
import { formatPrice } from "@/utils/currency";
import RatingStars from "./RatingStars";
import { useAppDispatch } from "@/store/hooks";
import { removeFromWishlist } from "@/store/slices/wishlistSlice";
import { addToCart } from "@/store/slices/cartSlice";

interface WishlistItemProps {
  product: Product;
}

function WishlistItem({ product }: WishlistItemProps) {
  const dispatch = useAppDispatch();

  const handleRemove = useCallback(() => {
    dispatch(removeFromWishlist(product.id));
  }, [dispatch, product.id]);

  const handleAddToCart = useCallback(() => {
    dispatch(addToCart(product));
  }, [dispatch, product]);

  return (
    <div className="flex gap-4 rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
      <Link
        href={`/products/${product.id}`}
        className="relative h-24 w-24 shrink-0 overflow-hidden rounded-lg bg-zinc-100 dark:bg-zinc-800"
      >
        <Image
          src={product.thumbnail}
          alt={product.title}
          fill
          sizes="96px"
          className="object-cover"
        />
      </Link>

      <div className="flex flex-1 flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Link
            href={`/products/${product.id}`}
            className="font-medium text-zinc-900 hover:underline dark:text-zinc-100"
          >
            {product.title}
          </Link>
          <p className="mt-1 text-sm capitalize text-zinc-500">{product.category}</p>
          <div className="mt-1">
            <RatingStars rating={product.rating} />
          </div>
          <p className="mt-2 font-semibold text-zinc-900 dark:text-zinc-100">
            {formatPrice(product.price)}
          </p>
        </div>

        <div className="mt-3 flex items-center gap-2 sm:mt-0">
          <button
            type="button"
            onClick={handleAddToCart}
            className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
          >
            Add to Cart
          </button>
          <button
            type="button"
            onClick={handleRemove}
            className="rounded-lg border border-zinc-200 px-4 py-2 text-sm font-medium text-zinc-600 transition hover:border-red-300 hover:text-red-500 dark:border-zinc-700 dark:text-zinc-400"
          >
            Remove
          </button>
        </div>
      </div>
    </div>
  );
}

export default memo(WishlistItem);
