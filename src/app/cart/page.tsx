"use client";

import Link from "next/link";
import { useAppSelector } from "@/store/hooks";
import {
  selectCartSubtotal,
  selectCartTax,
  selectCartTotal,
  clearCart,
} from "@/store/slices/cartSlice";
import { useAppDispatch } from "@/store/hooks";
import CartItem from "@/components/CartItem";
import EmptyState from "@/components/EmptyState";
import { formatPrice, SHIPPING_COST } from "@/utils/currency";
import { useCallback } from "react";

export default function CartPage() {
  const dispatch = useAppDispatch();
  const items = useAppSelector((state) => state.cart.items);
  const subtotal = useAppSelector(selectCartSubtotal);
  const tax = useAppSelector(selectCartTax);
  const total = useAppSelector(selectCartTotal);

  const handleClearCart = useCallback(() => {
    dispatch(clearCart());
  }, [dispatch]);

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <h1 className="text-2xl font-black uppercase tracking-wide text-[#1a1a1a]">
          Shopping Bag
        </h1>
        <div className="mt-8">
          <EmptyState
            title="Your bag is empty"
            description="Looks like you haven't added anything yet. Explore our latest collections and find something you love."
            icon={
              <svg
                className="mx-auto h-16 w-16 text-[#ccc]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                />
              </svg>
            }
          />
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-black uppercase tracking-wide text-[#1a1a1a]">
            Shopping Bag
          </h1>
          <p className="mt-1 text-sm text-[#666]">
            {items.length} {items.length === 1 ? "item" : "items"}
          </p>
        </div>
        <button
          type="button"
          onClick={handleClearCart}
          className="text-xs font-bold uppercase tracking-wider text-[#d32f2f] hover:underline"
        >
          Clear Bag
        </button>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          {items.map((item) => (
            <CartItem key={item.product.id} item={item} />
          ))}
        </div>

        <div className="h-fit">
          <div className="border border-[#eee] bg-[#fafafa] p-6">
            <h2 className="text-sm font-black uppercase tracking-wider text-[#1a1a1a]">
              Order Summary
            </h2>

            <dl className="mt-5 space-y-3">
              <div className="flex justify-between text-sm">
                <dt className="text-[#666]">Bag Total</dt>
                <dd className="font-semibold text-[#1a1a1a]">
                  {formatPrice(subtotal)}
                </dd>
              </div>
              <div className="flex justify-between text-sm">
                <dt className="text-[#666]">Delivery</dt>
                <dd className="font-semibold text-[#008526]">
                  {formatPrice(SHIPPING_COST)}
                </dd>
              </div>
              <div className="flex justify-between text-sm">
                <dt className="text-[#666]">Tax (8%)</dt>
                <dd className="font-semibold text-[#1a1a1a]">
                  {formatPrice(tax)}
                </dd>
              </div>
              <div className="border-t border-[#eee] pt-3">
                <div className="flex justify-between">
                  <dt className="text-sm font-black uppercase text-[#1a1a1a]">
                    Total
                  </dt>
                  <dd className="text-xl font-black text-[#1a1a1a]">
                    {formatPrice(total)}
                  </dd>
                </div>
              </div>
            </dl>

            <Link
              href="/checkout"
              className="mt-6 flex w-full items-center justify-center rounded-full bg-[#1a1a1a] py-3.5 text-xs font-bold uppercase tracking-widest text-white transition hover:bg-[#333]"
            >
              Proceed to Checkout
            </Link>

            <Link
              href="/products"
              className="mt-4 block text-center text-xs font-bold uppercase tracking-wider text-[#496379] hover:underline"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
