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
        <div className="mb-8">
          <h1 className="text-4xl font-black bg-gradient-to-r from-zinc-900 to-zinc-700 dark:from-white dark:to-zinc-300 bg-clip-text text-transparent">
            🛒 Shopping Cart
          </h1>
          <div className="mt-2 h-1 w-20 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full" />
        </div>
        <EmptyState
          title="Your cart is empty"
          description="Looks like you haven't added any products yet. Start shopping to fill your cart!"
          icon={
            <svg
              className="mx-auto h-16 w-16 text-amber-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
              />
            </svg>
          }
        />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-12">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-4xl font-black bg-gradient-to-r from-zinc-900 to-zinc-700 dark:from-white dark:to-zinc-300 bg-clip-text text-transparent">
              🛒 Your Shopping Bag
            </h1>
            <p className="mt-2 text-zinc-600 dark:text-zinc-400">
              {items.length} {items.length === 1 ? "item" : "items"} ready to
              checkout
            </p>
          </div>
          <button
            type="button"
            onClick={handleClearCart}
            className="rounded-full px-6 py-2 text-sm font-semibold text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/10 transition border border-red-200 dark:border-red-900/30"
          >
            Clear Cart
          </button>
        </div>
        <div className="mt-3 h-1 w-20 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full" />
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Items */}
        <div className="space-y-4 lg:col-span-2">
          <div className="rounded-2xl border border-zinc-200/50 bg-white dark:border-zinc-800/50 dark:bg-zinc-950/50 p-6">
            <h2 className="text-lg font-bold text-zinc-900 dark:text-white mb-6 flex items-center gap-2">
              📦 Items ({items.length})
            </h2>
            <div className="space-y-4">
              {items.map((item) => (
                <CartItem key={item.product.id} item={item} />
              ))}
            </div>
          </div>
        </div>

        {/* Order Summary */}
        <div className="h-fit">
          <div className="relative group">
            {/* Gradient border effect */}
            <div className="absolute -inset-1 bg-gradient-to-r from-amber-400 to-orange-400 rounded-2xl opacity-0 group-hover:opacity-20 blur transition duration-500" />

            <div className="relative rounded-2xl border border-amber-200 bg-gradient-to-br from-amber-50 to-orange-50 dark:border-amber-900/30 dark:from-amber-950/30 dark:to-orange-950/30 p-8 shadow-lg dark:shadow-xl">
              <h2 className="text-xl font-black text-zinc-900 dark:text-white">
                💳 Order Summary
              </h2>

              <dl className="mt-6 space-y-4">
                <div className="flex justify-between items-center">
                  <dt className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">
                    Subtotal
                  </dt>
                  <dd className="text-lg font-bold text-zinc-900 dark:text-white">
                    {formatPrice(subtotal)}
                  </dd>
                </div>
                <div className="flex justify-between items-center">
                  <dt className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">
                    Shipping
                  </dt>
                  <dd className="text-lg font-bold text-green-600 dark:text-green-400">
                    + {formatPrice(SHIPPING_COST)}
                  </dd>
                </div>
                <div className="flex justify-between items-center">
                  <dt className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">
                    Tax (8%)
                  </dt>
                  <dd className="text-lg font-bold text-zinc-900 dark:text-white">
                    + {formatPrice(tax)}
                  </dd>
                </div>
                <div className="border-t-2 border-amber-200 dark:border-amber-900/50 pt-4">
                  <div className="flex justify-between items-center">
                    <dt className="text-base font-black text-zinc-900 dark:text-white">
                      Total
                    </dt>
                    <dd className="text-3xl font-black bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
                      {formatPrice(total)}
                    </dd>
                  </div>
                </div>
              </dl>

              <Link
                href="/checkout"
                className="mt-8 flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 py-4 text-sm font-bold text-white transition hover:shadow-lg hover:shadow-amber-300 active:scale-95 dark:hover:shadow-orange-900"
              >
                <span>✨</span> Proceed to Checkout
              </Link>

              <Link
                href="/products"
                className="mt-4 block text-center text-sm font-semibold text-amber-700 hover:text-amber-800 dark:text-amber-300 dark:hover:text-amber-200 transition"
              >
                ← Continue Shopping
              </Link>

              {/* Security badges */}
              <div className="mt-6 pt-6 border-t border-amber-200 dark:border-amber-900/50 space-y-3">
                <div className="flex items-center gap-2 text-xs text-zinc-600 dark:text-zinc-400">
                  <span>🔒</span> Secure checkout
                </div>
                <div className="flex items-center gap-2 text-xs text-zinc-600 dark:text-zinc-400">
                  <span>💳</span> Multiple payment options
                </div>
                <div className="flex items-center gap-2 text-xs text-zinc-600 dark:text-zinc-400">
                  <span>🚚</span> Fast delivery
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
