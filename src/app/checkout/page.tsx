"use client";

import Link from "next/link";
import { useState } from "react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { addOrder } from "@/store/slices/ordersSlice";
import {
  clearCart,
  selectCartItems,
  selectCartItemCount,
  selectCartSubtotal,
  selectCartTax,
  selectCartTotal,
} from "@/store/slices/cartSlice";
import { selectIsAuthenticated, selectUser } from "@/store/slices/userSlice";
import { formatPrice, SHIPPING_COST } from "@/utils/currency";

export default function CheckoutPage() {
  const dispatch = useAppDispatch();
  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  const user = useAppSelector(selectUser);
  const subtotal = useAppSelector(selectCartSubtotal);
  const tax = useAppSelector(selectCartTax);
  const total = useAppSelector(selectCartTotal);
  const itemCount = useAppSelector(selectCartItemCount);
  const cartItems = useAppSelector(selectCartItems);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [lastOrderId, setLastOrderId] = useState<string | null>(null);

  if (orderPlaced && lastOrderId) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8 min-h-screen flex items-center justify-center">
        <div className="w-full">
          {/* Success Animation */}
          <div className="mb-8 text-center">
            <div className="text-6xl mb-4 animate-bounce">🎉</div>
          </div>

          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-emerald-400 via-green-400 to-emerald-400 rounded-3xl opacity-20 group-hover:opacity-40 blur-xl transition duration-500" />

            <div className="relative rounded-3xl border-2 border-emerald-200 bg-gradient-to-br from-emerald-50 to-green-50 dark:border-emerald-900/30 dark:from-emerald-950/30 dark:to-green-950/30 p-12 shadow-2xl">
              <div className="text-center">
                <h2 className="text-4xl font-black text-emerald-900 dark:text-emerald-100 mb-2">
                  Order Placed Successfully! ✓
                </h2>
                <p className="text-lg text-emerald-700 dark:text-emerald-300 mb-6">
                  Thank you for your purchase
                </p>

                <div className="bg-white dark:bg-zinc-950 rounded-2xl p-8 mb-8 shadow-md">
                  <div className="flex flex-col items-center gap-4">
                    <div>
                      <p className="text-sm text-zinc-600 dark:text-zinc-400 uppercase tracking-widest font-bold">
                        Your Order ID
                      </p>
                      <p className="text-3xl font-black text-emerald-600 dark:text-emerald-400 mt-2">
                        {lastOrderId}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 pt-6 border-t border-zinc-200 dark:border-zinc-800 space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-zinc-600 dark:text-zinc-400">
                        Items
                      </span>
                      <span className="font-semibold text-zinc-900 dark:text-white">
                        {itemCount}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-zinc-600 dark:text-zinc-400">
                        Subtotal
                      </span>
                      <span className="font-semibold text-zinc-900 dark:text-white">
                        {formatPrice(subtotal)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-zinc-600 dark:text-zinc-400">
                        Shipping
                      </span>
                      <span className="font-semibold text-zinc-900 dark:text-white">
                        {formatPrice(SHIPPING_COST)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-zinc-600 dark:text-zinc-400">
                        Tax (8%)
                      </span>
                      <span className="font-semibold text-zinc-900 dark:text-white">
                        {formatPrice(tax)}
                      </span>
                    </div>
                    <div className="flex justify-between border-t border-zinc-200 dark:border-zinc-800 pt-3">
                      <span className="font-black text-zinc-900 dark:text-white">
                        Total
                      </span>
                      <span className="text-2xl font-black bg-gradient-to-r from-emerald-600 to-green-600 bg-clip-text text-transparent">
                        {formatPrice(total)}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <p className="text-sm text-emerald-700 dark:text-emerald-300">
                    Your cart has been cleared and your order has been saved to
                    your order history.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Link
                      href="/products"
                      className="flex-1 rounded-full bg-gradient-to-r from-emerald-500 to-green-500 px-6 py-3 text-sm font-bold text-white transition hover:shadow-lg hover:shadow-emerald-300 active:scale-95"
                    >
                      Continue Shopping
                    </Link>
                    <Link
                      href="/orders"
                      className="flex-1 rounded-full border-2 border-emerald-500 bg-white dark:bg-zinc-950 px-6 py-3 text-sm font-bold text-emerald-600 dark:text-emerald-400 transition hover:bg-emerald-50 dark:hover:bg-emerald-900/10"
                    >
                      View Orders
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-12">
        <h1 className="text-4xl font-black bg-gradient-to-r from-zinc-900 to-zinc-700 dark:from-white dark:to-zinc-300 bg-clip-text text-transparent">
          💳 Checkout
        </h1>
        <div className="mt-2 h-1 w-20 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full" />
        <p className="mt-4 text-zinc-600 dark:text-zinc-400">
          {isAuthenticated
            ? "✓ You're authenticated. Review and place your order."
            : "⚠️ Please log in or sign up to complete your purchase."}
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          {/* Shipping Section */}
          <div className="rounded-2xl border border-zinc-200/50 bg-white dark:border-zinc-800/50 dark:bg-zinc-950/50 p-8">
            <h2 className="text-xl font-bold text-zinc-900 dark:text-white flex items-center gap-2">
              📮 Shipping Information
            </h2>
            <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400">
              Enter your address and payment details on the next screen after
              confirmation.
            </p>
            <div className="mt-6 p-4 rounded-lg bg-blue-50 dark:bg-blue-900/10 border border-blue-200 dark:border-blue-900/30">
              <p className="text-sm text-blue-700 dark:text-blue-300">
                💡 Standard shipping will be applied to your order with an
                estimated delivery time of 3-5 business days.
              </p>
            </div>
          </div>

          {/* Items Section */}
          <div className="rounded-2xl border border-zinc-200/50 bg-white dark:border-zinc-800/50 dark:bg-zinc-950/50 p-8">
            <h2 className="text-xl font-bold text-zinc-900 dark:text-white flex items-center gap-2">
              📦 Order Items ({itemCount})
            </h2>
            <div className="mt-6 space-y-4">
              {cartItems.map((item) => (
                <div
                  key={item.product.id}
                  className="flex items-center gap-4 pb-4 border-b border-zinc-200 dark:border-zinc-800 last:border-0"
                >
                  <div className="w-16 h-16 rounded-lg overflow-hidden bg-zinc-100 dark:bg-zinc-800 flex-shrink-0">
                    <img
                      src={item.product.thumbnail}
                      alt={item.product.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-zinc-900 dark:text-white">
                      {item.product.title}
                    </p>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400">
                      Quantity: {item.quantity}
                    </p>
                  </div>
                  <p className="font-bold text-zinc-900 dark:text-white">
                    {formatPrice(item.product.price * item.quantity)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Order Summary Sidebar */}
        <div>
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-amber-400 to-orange-400 rounded-2xl opacity-0 group-hover:opacity-20 blur transition duration-500" />

            <div className="relative rounded-2xl border border-amber-200 bg-gradient-to-br from-amber-50 to-orange-50 dark:border-amber-900/30 dark:from-amber-950/30 dark:to-orange-950/30 p-8 shadow-lg">
              <h2 className="text-xl font-black text-zinc-900 dark:text-white">
                💰 Order Total
              </h2>

              <dl className="mt-8 space-y-4">
                <div className="flex justify-between">
                  <dt className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">
                    Subtotal
                  </dt>
                  <dd className="font-bold text-zinc-900 dark:text-white">
                    {formatPrice(subtotal)}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">
                    Shipping
                  </dt>
                  <dd className="font-bold text-green-600 dark:text-green-400">
                    +{formatPrice(SHIPPING_COST)}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">
                    Tax (8%)
                  </dt>
                  <dd className="font-bold text-zinc-900 dark:text-white">
                    +{formatPrice(tax)}
                  </dd>
                </div>
                <div className="border-t-2 border-amber-200 dark:border-amber-900/50 pt-4">
                  <div className="flex justify-between items-center">
                    <dt className="font-black text-zinc-900 dark:text-white">
                      Total
                    </dt>
                    <dd className="text-3xl font-black bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
                      {formatPrice(total)}
                    </dd>
                  </div>
                </div>
              </dl>

              {isAuthenticated ? (
                <div className="mt-6 p-4 rounded-lg bg-emerald-50 dark:bg-emerald-900/10 border border-emerald-200 dark:border-emerald-900/30">
                  <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-300 flex items-center gap-2">
                    <span>✓</span> You're ready to place your order
                  </p>
                </div>
              ) : (
                <div className="mt-6 p-4 rounded-lg bg-yellow-50 dark:bg-yellow-900/10 border border-yellow-200 dark:border-yellow-900/30">
                  <p className="text-sm text-yellow-700 dark:text-yellow-300">
                    Please{" "}
                    <Link href="/login" className="font-bold underline">
                      login
                    </Link>{" "}
                    or{" "}
                    <Link href="/signup" className="font-bold underline">
                      sign up
                    </Link>{" "}
                    to place your order.
                  </p>
                </div>
              )}

              <button
                type="button"
                disabled={!isAuthenticated || itemCount === 0}
                className="w-full mt-6 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 disabled:from-zinc-400 disabled:to-zinc-400 px-6 py-4 text-sm font-bold text-white transition hover:shadow-lg hover:shadow-amber-300 active:scale-95 disabled:cursor-not-allowed disabled:shadow-none"
                onClick={() => {
                  const orderId = `ORD-${Date.now().toString().slice(-6)}`;
                  dispatch(
                    addOrder({
                      id: orderId,
                      userId: user?.id ?? "guest",
                      date: new Date().toISOString().slice(0, 10),
                      status: "Processing",
                      total,
                      items: itemCount,
                      lineItems: cartItems,
                    }),
                  );
                  dispatch(clearCart());
                  setLastOrderId(orderId);
                  setOrderPlaced(true);
                }}
              >
                🚀 Place Order Now
              </button>

              <Link
                href="/cart"
                className="w-full mt-4 block text-center rounded-full border-2 border-amber-500 px-6 py-3 text-sm font-bold text-amber-600 dark:text-amber-400 transition hover:bg-amber-50 dark:hover:bg-amber-900/10"
              >
                ← Return to Cart
              </Link>

              {/* Security badges */}
              <div className="mt-6 pt-6 border-t border-amber-200 dark:border-amber-900/50 space-y-3 text-xs text-zinc-600 dark:text-zinc-400">
                <div className="flex items-center gap-2">
                  <span>🔒</span> Secure SSL Checkout
                </div>
                <div className="flex items-center gap-2">
                  <span>💳</span> Multiple Payment Methods
                </div>
                <div className="flex items-center gap-2">
                  <span>🛡️</span> Buyer Protection
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
