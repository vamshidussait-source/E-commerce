"use client";

import Link from "next/link";
import { useAppSelector } from "@/store/hooks";
import { selectUser, selectIsAuthenticated } from "@/store/slices/userSlice";

export default function ProfilePage() {
  const user = useAppSelector(selectUser);
  const isAuthenticated = useAppSelector(selectIsAuthenticated);

  if (!isAuthenticated || !user) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-4xl border border-zinc-200 bg-white p-10 text-center shadow-xl dark:border-zinc-800 dark:bg-zinc-950">
          <h1 className="text-3xl font-semibold text-zinc-900 dark:text-zinc-100">
            Profile
          </h1>
          <p className="mt-4 text-sm text-zinc-600 dark:text-zinc-400">
            You need to log in to view your profile.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Link
              href="/login"
              className="rounded-full bg-zinc-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-zinc-800 dark:bg-amber-400 dark:text-zinc-950 dark:hover:bg-amber-300"
            >
              Login
            </Link>
            <Link
              href="/signup"
              className="rounded-full border border-zinc-200 px-6 py-3 text-sm font-semibold text-zinc-900 transition hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-100 dark:hover:bg-zinc-900"
            >
              Signup
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
        <aside className="rounded-4xl border border-zinc-200 bg-white p-8 shadow-xl dark:border-zinc-800 dark:bg-zinc-950">
          <div className="flex items-center gap-4">
            <img
              src={user.avatarUrl}
              alt={user.name}
              className="h-16 w-16 rounded-3xl object-cover"
            />
            <div>
              <p className="text-lg font-semibold text-zinc-950 dark:text-zinc-100">
                {user.name}
              </p>
              <p className="text-sm text-zinc-500 dark:text-zinc-400">
                {user.email}
              </p>
            </div>
          </div>
          <div className="mt-8 space-y-3 text-sm text-zinc-600 dark:text-zinc-400">
            <p>Phone: {user.phone}</p>
            <p>Address: {user.address}</p>
          </div>
          <div className="mt-10 space-y-3">
            <Link
              href="/orders"
              className="block rounded-3xl bg-amber-400 px-5 py-3 text-center text-sm font-semibold text-zinc-950 transition hover:bg-amber-300"
            >
              View Orders
            </Link>
            <Link
              href="/settings"
              className="block rounded-3xl border border-zinc-200 px-5 py-3 text-center text-sm font-semibold text-zinc-900 transition hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-100 dark:hover:bg-zinc-900"
            >
              Account Settings
            </Link>
          </div>
        </aside>

        <main className="space-y-8">
          <div className="rounded-4xl border border-zinc-200 bg-white p-8 shadow-xl dark:border-zinc-800 dark:bg-zinc-950">
            <h2 className="text-2xl font-semibold text-zinc-950 dark:text-zinc-100">
              Welcome back, {user.name.split(" ")[0]}
            </h2>
            <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400">
              Manage your orders, delivery address, and account preferences from
              one place.
            </p>
          </div>

          <section className="rounded-4xl border border-zinc-200 bg-white p-8 shadow-xl dark:border-zinc-800 dark:bg-zinc-950">
            <h3 className="text-xl font-semibold text-zinc-950 dark:text-zinc-100">
              Saved Profile
            </h3>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl bg-zinc-50 p-6 dark:bg-zinc-900">
                <p className="text-sm text-zinc-500">Name</p>
                <p className="mt-2 text-base font-medium text-zinc-950 dark:text-zinc-100">
                  {user.name}
                </p>
              </div>
              <div className="rounded-3xl bg-zinc-50 p-6 dark:bg-zinc-900">
                <p className="text-sm text-zinc-500">Email</p>
                <p className="mt-2 text-base font-medium text-zinc-950 dark:text-zinc-100">
                  {user.email}
                </p>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
