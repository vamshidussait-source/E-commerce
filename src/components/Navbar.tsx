"use client";

import { useState, useCallback, memo, FormEvent } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAppSelector } from "@/store/hooks";
import { selectCartItemCount } from "@/store/slices/cartSlice";
import { selectWishlistCount } from "@/store/slices/wishlistSlice";
import { selectIsAuthenticated } from "@/store/slices/userSlice";
import { cn } from "@/utils/cn";

const categoryLinks = [
  { href: "/products?category=mens-shoes", label: "MEN" },
  { href: "/products?category=womens-dresses", label: "WOMEN" },
  { href: "/products?category=smartphones", label: "KIDS" },
  { href: "/products?category=beauty", label: "BEAUTY" },
  { href: "/products?category=home-decoration", label: "HOME & KITCHEN" },
];

function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const cartCount = useAppSelector(selectCartItemCount);
  const wishlistCount = useAppSelector(selectWishlistCount);
  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSearch = useCallback(
    (e: FormEvent) => {
      e.preventDefault();
      const q = searchQuery.trim();
      if (q) {
        router.push(`/products?q=${encodeURIComponent(q)}`);
      } else {
        router.push("/products");
      }
      setMobileOpen(false);
    },
    [router, searchQuery],
  );

  const closeMobile = useCallback(() => setMobileOpen(false), []);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-[0_1px_4px_rgba(0,0,0,0.08)]">
      {/* Utility bar */}
      <div className="hidden border-b border-[#eee] sm:block">
        <div className="mx-auto flex max-w-7xl items-center justify-end gap-6 px-4 py-2 text-[11px] font-medium tracking-wide text-[#666] sm:px-6 lg:px-8">
          {isAuthenticated ? (
            <Link href="/profile" className="hover:text-[#1a1a1a]">
              Hi, Account
            </Link>
          ) : (
            <Link href="/login" className="hover:text-[#1a1a1a]">
              Sign In / Join WeShop
            </Link>
          )}
          <Link href="/orders" className="hover:text-[#1a1a1a]">
            Customer Care
          </Link>
          <Link
            href="/products?category=fragrances"
            className="rounded bg-[#1a1a1a] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white hover:bg-[#333]"
          >
            Visit WeShopLUXE
          </Link>
        </div>
      </div>

      {/* Logo row */}
      <div className="border-b border-[#eee] py-4">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            onClick={closeMobile}
            className="mx-auto block w-fit text-center"
          >
            <span className="text-3xl font-black tracking-[0.15em] text-[#496379] sm:text-4xl">
              WeShop
            </span>
            <span className="block text-xs font-bold uppercase tracking-widest text-[#666]">
              Online Fashion Shopping
            </span>
          </Link>
        </div>
      </div>

      {/* Main nav row */}
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 py-3">
          {/* Mobile menu toggle */}
          <button
            type="button"
            className="rounded p-1.5 text-[#1a1a1a] hover:bg-[#f5f5f5] lg:hidden"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            <svg
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {mobileOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>

          {/* Category links — desktop */}
          <ul className="hidden items-center gap-6 lg:flex">
            {categoryLinks.map(({ href, label }) => (
              <li key={label}>
                <Link
                  href={href}
                  className="group flex items-center gap-1 text-[13px] font-bold tracking-wide text-[#1a1a1a] hover:text-[#496379]"
                >
                  {label}
                  <svg
                    className="h-3 w-3 opacity-50 transition group-hover:opacity-100"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </Link>
              </li>
            ))}
          </ul>

          {/* Search + icons */}
          <div className="flex flex-1 items-center justify-end gap-3 sm:gap-4">
            <form
              onSubmit={handleSearch}
              className="relative hidden sm:block sm:max-w-xs lg:max-w-sm flex-1 lg:flex-none"
            >
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search WeShop"
                className="w-full rounded-full border border-[#ddd] bg-white py-2 pl-4 pr-10 text-sm text-[#1a1a1a] placeholder:text-[#999] focus:border-[#496379] focus:outline-none"
                aria-label="Search WeShop"
              />
              <button
                type="submit"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#666] hover:text-[#1a1a1a]"
                aria-label="Search"
              >
                <svg
                  className="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </button>
            </form>

            <Link
              href="/wishlist"
              className="relative flex h-9 w-9 items-center justify-center rounded-full border border-[#ddd] text-[#1a1a1a] hover:border-[#496379] hover:text-[#496379]"
              aria-label="Wishlist"
            >
              <svg
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                />
              </svg>
              {wishlistCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#496379] text-[10px] font-bold text-white">
                  {wishlistCount > 9 ? "9+" : wishlistCount}
                </span>
              )}
            </Link>

            <Link
              href="/cart"
              className="relative flex h-9 w-9 items-center justify-center rounded-full border border-[#ddd] text-[#1a1a1a] hover:border-[#496379] hover:text-[#496379]"
              aria-label="Cart"
            >
              <svg
                className="h-4 w-4"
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
              {cartCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#496379] text-[10px] font-bold text-white">
                  {cartCount > 9 ? "9+" : cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </nav>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="border-t border-[#eee] bg-white px-4 py-4 lg:hidden">
          <form onSubmit={handleSearch} className="relative mb-4">
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search WeShop"
              className="w-full rounded-full border border-[#ddd] py-2.5 pl-4 pr-10 text-sm focus:border-[#496379] focus:outline-none"
            />
            <button
              type="submit"
              className="absolute right-3 top-1/2 -translate-y-1/2"
              aria-label="Search"
            >
              <svg
                className="h-4 w-4 text-[#666]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </button>
          </form>

          <ul className="space-y-1">
            {categoryLinks.map(({ href, label }) => (
              <li key={label}>
                <Link
                  href={href}
                  onClick={closeMobile}
                  className="block rounded px-3 py-2.5 text-sm font-bold tracking-wide text-[#1a1a1a] hover:bg-[#f5f5f5]"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-4 border-t border-[#eee] pt-4 space-y-1">
            {isAuthenticated ? (
              <>
                <Link
                  href="/profile"
                  onClick={closeMobile}
                  className={cn(
                    "block px-3 py-2 text-sm hover:bg-[#f5f5f5]",
                    pathname === "/profile" && "font-semibold",
                  )}
                >
                  My Account
                </Link>
                <Link
                  href="/orders"
                  onClick={closeMobile}
                  className="block px-3 py-2 text-sm hover:bg-[#f5f5f5]"
                >
                  Orders
                </Link>
                <Link
                  href="/logout"
                  onClick={closeMobile}
                  className="block px-3 py-2 text-sm text-red-600 hover:bg-red-50"
                >
                  Logout
                </Link>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  onClick={closeMobile}
                  className="block px-3 py-2 text-sm hover:bg-[#f5f5f5]"
                >
                  Sign In / Join WeShop
                </Link>
                <Link
                  href="/signup"
                  onClick={closeMobile}
                  className="block px-3 py-2 text-sm font-semibold hover:bg-[#f5f5f5]"
                >
                  Create Account
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

export default memo(Navbar);
