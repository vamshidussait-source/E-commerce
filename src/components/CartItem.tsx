"use client";

import { memo, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import type { CartItem as CartItemType } from "@/types/cart";
import { formatPrice, getDiscountedPrice } from "@/utils/currency";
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
  const unitPrice = getDiscountedPrice(
    product.price,
    product.discountPercentage,
  );
  const lineTotal = unitPrice * quantity;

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
    <div className="flex gap-4 border border-[#eee] bg-white p-4">
      <Link
        href={`/products/${product.id}`}
        className="relative h-28 w-24 shrink-0 overflow-hidden bg-[#f5f5f5]"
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
            className="text-sm font-medium text-[#1a1a1a] hover:text-[#496379]"
          >
            {product.title}
          </Link>
          <p className="mt-1 text-xs text-[#666]">
            {formatPrice(unitPrice)} each
          </p>
          {product.discountPercentage > 0 && (
            <p className="text-[10px] font-semibold text-[#008526]">
              {Math.round(product.discountPercentage)}% off applied
            </p>
          )}
        </div>

        <div className="mt-3 flex items-center gap-4 sm:mt-0">
          <div className="flex items-center border border-[#ddd]">
            <button
              type="button"
              onClick={handleDecrease}
              className="px-3 py-1.5 text-[#666] hover:bg-[#f5f5f5]"
              aria-label="Decrease quantity"
            >
              −
            </button>
            <span className="min-w-[2rem] border-x border-[#ddd] py-1.5 text-center text-sm font-medium">
              {quantity}
            </span>
            <button
              type="button"
              onClick={handleIncrease}
              disabled={quantity >= product.stock}
              className="px-3 py-1.5 text-[#666] hover:bg-[#f5f5f5] disabled:opacity-40"
              aria-label="Increase quantity"
            >
              +
            </button>
          </div>

          <span className="min-w-[5rem] text-right text-sm font-bold text-[#1a1a1a]">
            {formatPrice(lineTotal)}
          </span>

          <button
            type="button"
            onClick={handleRemove}
            className="text-[#999] transition hover:text-[#d32f2f]"
            aria-label="Remove from cart"
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}

export default memo(CartItem);
