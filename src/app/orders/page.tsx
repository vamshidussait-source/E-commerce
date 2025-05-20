"use client";

import Link from "next/link";
import { useAppSelector } from "@/store/hooks";
import { selectOrders } from "@/store/slices/ordersSlice";
import { selectUser, selectIsAuthenticated } from "@/store/slices/userSlice";

const statusConfig = {
  Processing: {
    color: "from-sky-500 to-sky-600",
    icon: "📦",
    bg: "bg-sky-50",
  },
  Shipped: {
    color: "from-amber-500 to-amber-600",
    icon: "🚚",
    bg: "bg-amber-50",
  },
  Delivered: {
    color: "from-emerald-500 to-emerald-600",
    icon: "✓",
    bg: "bg-emerald-50",
  },
  Cancelled: {
    color: "from-red-500 to-red-600",
    icon: "✕",
    bg: "bg-red-50",
  },
};

export default function OrdersPage() {
  const user = useAppSelector(selectUser);
  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  const orders = useAppSelector(selectOrders);
  const userOrders = user
    ? orders.filter((order) => order.userId === user.id)
    : [];

  if (!isAuthenticated || !user) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-slate-50 to-slate-100 p-12 text-center shadow-2xl">
          <div className="mb-6 text-5xl">📋</div>
          <h1 className="text-4xl font-bold text-slate-950">Order History</h1>
          <p className="mt-4 text-lg text-slate-600">
            Sign in to view and track your orders
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link
              href="/login"
              className="rounded-full bg-sky-600 px-8 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-sky-700"
            >
              Sign In
            </Link>
            <Link
              href="/signup"
              className="rounded-full border-2 border-slate-300 px-8 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100"
            >
              Create Account
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-slate-950">Your Orders</h1>
        <p className="mt-3 text-lg text-slate-600">
          Track and manage all your purchases in one place
        </p>
        <div className="mt-6 h-1 w-20 rounded-full bg-sky-300" />
      </div>

      <div className="space-y-6">
        {userOrders.length === 0 ? (
          <div className="rounded-3xl border-2 border-dashed border-slate-300 bg-slate-50 px-8 py-16 text-center">
            <div className="text-6xl mb-4">🛍️</div>
            <h2 className="text-2xl font-semibold text-slate-950">
              No orders yet
            </h2>
            <p className="mt-2 text-slate-600">
              Start shopping to see your orders appear here
            </p>
            <Link
              href="/products"
              className="mt-6 inline-block rounded-full bg-sky-600 px-8 py-3 text-sm font-semibold text-white transition hover:bg-sky-700 shadow-lg"
            >
              Browse Products
            </Link>
          </div>
        ) : (
          userOrders.map((order, index) => {
            const status = order.status as keyof typeof statusConfig;
            const config = statusConfig[status] || statusConfig.Processing;

            return (
              <div
                key={order.id}
                className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg transition hover:shadow-2xl hover:-translate-y-1"
              >
                {/* Gradient accent on top */}
                <div className={`h-1 bg-gradient-to-r ${config.color}`} />

                <div className="p-8">
                  <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                    {/* Left: Order ID & Date */}
                    <div className="flex-1">
                      <p className="text-xs uppercase tracking-widest text-amber-600 dark:text-amber-400 font-bold">
                        Order {index + 1}
                      </p>
                      <h3 className="mt-2 text-2xl font-bold text-zinc-950 dark:text-zinc-100">
                        {order.id}
                      </h3>
                      <p className="mt-3 flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400">
                        <span>📅</span>
                        {new Date(order.date).toLocaleDateString("en-US", {
                          weekday: "long",
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </p>
                      <p className="mt-2 flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400">
                        <span>📦</span>
                        {order.items} {order.items === 1 ? "item" : "items"}
                      </p>
                    </div>

                    {/* Middle: Status Badge */}
                    <div className="flex-shrink-0 lg:text-center">
                      <div
                        className={`inline-flex items-center gap-2 rounded-full px-6 py-3 ${config.bg} border border-current border-opacity-20`}
                      >
                        <span className="text-2xl">{config.icon}</span>
                        <span
                          className={`font-semibold text-sm ${status === "Delivered" ? "text-emerald-700" : status === "Shipped" ? "text-amber-700" : status === "Processing" ? "text-sky-700" : "text-red-700"}`}
                        >
                          {status}
                        </span>
                      </div>
                    </div>

                    {/* Right: Total */}
                    <div className="flex-shrink-0 text-right">
                      <p className="text-xs uppercase tracking-wider text-zinc-600 dark:text-zinc-400 font-bold">
                        Total Amount
                      </p>
                      <p className="mt-2 text-3xl font-bold bg-gradient-to-r from-amber-600 to-emerald-600 bg-clip-text text-transparent">
                        ${order.total.toFixed(2)}
                      </p>
                    </div>
                  </div>

                  {/* Bottom Action */}
                  <div className="mt-8 flex items-center justify-between border-t border-slate-200 pt-6">
                    <p className="text-xs text-slate-500">
                      Order ID: {order.id}
                    </p>
                    <button className="rounded-lg bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-slate-200">
                      View Details →
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
