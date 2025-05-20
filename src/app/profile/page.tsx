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
        <div className="rounded-4xl border border-slate-200 bg-white p-10 text-center shadow-xl">
          <h1 className="text-3xl font-semibold text-slate-950">Profile</h1>
          <p className="mt-4 text-sm text-slate-600">
            You need to log in to view your profile.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Link
              href="/login"
              className="rounded-full bg-sky-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-sky-700"
            >
              Login
            </Link>
            <Link
              href="/signup"
              className="rounded-full border border-slate-200 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-100"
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
        <aside className="rounded-4xl border border-slate-200 bg-white p-8 shadow-xl">
          <div className="flex items-center gap-4">
            <img
              src={user.avatarUrl}
              alt={user.name}
              className="h-16 w-16 rounded-3xl object-cover"
            />
            <div>
              <p className="text-lg font-semibold text-slate-950">
                {user.name}
              </p>
              <p className="text-sm text-slate-500">{user.email}</p>
            </div>
          </div>
          <div className="mt-8 space-y-3 text-sm text-slate-600">
            <p>Phone: {user.phone}</p>
            <p>Address: {user.address}</p>
          </div>
          <div className="mt-10 space-y-3">
            <Link
              href="/orders"
              className="block rounded-3xl bg-sky-600 px-5 py-3 text-center text-sm font-semibold text-white transition hover:bg-sky-700"
            >
              View Orders
            </Link>
            <Link
              href="/settings"
              className="block rounded-3xl border border-slate-200 px-5 py-3 text-center text-sm font-semibold text-slate-950 transition hover:bg-slate-100"
            >
              Account Settings
            </Link>
          </div>
        </aside>

        <main className="space-y-8">
          <div className="rounded-4xl border border-slate-200 bg-white p-8 shadow-xl">
            <h2 className="text-2xl font-semibold text-slate-950">
              Welcome back, {user.name.split(" ")[0]}
            </h2>
            <p className="mt-3 text-sm text-slate-600">
              Manage your orders, delivery address, and account preferences from
              one place.
            </p>
          </div>

          <section className="rounded-4xl border border-slate-200 bg-white p-8 shadow-xl">
            <h3 className="text-xl font-semibold text-slate-950">
              Saved Profile
            </h3>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl bg-slate-50 p-6">
                <p className="text-sm text-slate-500">Name</p>
                <p className="mt-2 text-base font-medium text-slate-950">
                  {user.name}
                </p>
              </div>
              <div className="rounded-3xl bg-slate-50 p-6">
                <p className="text-sm text-slate-500">Email</p>
                <p className="mt-2 text-base font-medium text-slate-950">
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
