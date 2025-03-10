"use client";

import { memo, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import type { CartItem as CartItemType } from "@/types/cart";
import { formatPrice } from "@/utils/currency";
import { useAppDispatch } from "@/store/hooks";
import {
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
} from "@/store/slices/cartSlice";

interface CartItemProps {
  item: CartItemType;
}

function CartItem({ item }: CartItemProps) {
  const dispatch = useAppDispatch();
  const { product, quantity } = item;
  const lineTotal = product.price * quantity;

  const handleRemove = useCallback(() => {
    dispatch(removeFromCart(product.id));
  }, [dispatch, product.id]);

  const handleIncrease = useCallback(() => {
    dispatch(increaseQuantity(product.id));
  }, [dispatch, product.id]);

  const handleDecrease = useCallback(() => {
    dispatch(decreaseQuantity(product.id));
  }, [dispatch, product.id]);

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
          <p className="mt-1 text-sm text-zinc-500">{formatPrice(product.price)} each</p>
        </div>

        <div className="mt-3 flex items-center gap-4 sm:mt-0">
          <div className="flex items-center rounded-lg border border-zinc-200 dark:border-zinc-700">
            <button
              type="button"
              onClick={handleDecrease}
              className="px-3 py-1.5 text-zinc-600 hover:bg-zinc-50 dark:text-zinc-400 dark:hover:bg-zinc-800"
              aria-label="Decrease quantity"
            >
              −
            </button>
            <span className="min-w-[2rem] text-center text-sm font-medium">{quantity}</span>
            <button
              type="button"
              onClick={handleIncrease}
              disabled={quantity >= product.stock}
              className="px-3 py-1.5 text-zinc-600 hover:bg-zinc-50 disabled:opacity-40 dark:text-zinc-400 dark:hover:bg-zinc-800"
              aria-label="Increase quantity"
            >
              +
            </button>
          </div>

          <span className="min-w-[5rem] text-right font-semibold text-zinc-900 dark:text-zinc-100">
            {formatPrice(lineTotal)}
          </span>

          <button
            type="button"
            onClick={handleRemove}
            className="text-zinc-400 transition hover:text-red-500"
            aria-label="Remove from cart"
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}

export default memo(CartItem);
