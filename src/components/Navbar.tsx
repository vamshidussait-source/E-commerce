"use client";

import { useState, useCallback, memo } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAppSelector } from "@/store/hooks";
import { selectCartItemCount } from "@/store/slices/cartSlice";
import { selectWishlistCount } from "@/store/slices/wishlistSlice";
import { selectIsAuthenticated } from "@/store/slices/userSlice";
import { cn } from "@/utils/cn";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/cart", label: "Cart" },
  { href: "/wishlist", label: "Wishlist" },
];

function Navbar() {
  const pathname = usePathname();
  const cartCount = useAppSelector(selectCartItemCount);
  const wishlistCount = useAppSelector(selectWishlistCount);
  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  const [mobileOpen, setMobileOpen] = useState(false);

  const toggleMobile = useCallback(() => setMobileOpen((prev) => !prev), []);
  const closeMobile = useCallback(() => setMobileOpen(false), []);

  const getBadge = (href: string) => {
    if (href === "/cart" && cartCount > 0) return cartCount;
    if (href === "/wishlist" && wishlistCount > 0) return wishlistCount;
    return 0;
  };

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200/30 bg-gradient-to-r from-white to-zinc-50 backdrop-blur-xl shadow-sm dark:border-zinc-800/50 dark:from-zinc-950 dark:to-zinc-900/50 dark:shadow-lg">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group relative flex items-center gap-2"
          onClick={closeMobile}
        >
          <div className="bg-gradient-to-br from-amber-400 to-amber-600 p-2 rounded-lg shadow-lg">
            <svg
              className="h-5 w-5 text-white"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.821l.07.5h.6l.07-.5A1 1 0 0110.153 2H12a1 1 0 011 1v2H2V3z" />
              <path
                fillRule="evenodd"
                d="M2 5h16v10a2 2 0 01-2 2H4a2 2 0 01-2-2V5zm3.5 5a1.5 1.5 0 100-3 1.5 1.5 0 000 3zm9-1a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z"
              />
            </svg>
          </div>
          <div>
            <span className="text-lg font-bold bg-gradient-to-r from-zinc-900 to-zinc-700 bg-clip-text text-transparent dark:from-white dark:to-zinc-300">
              Shop
            </span>
            <span className="text-lg font-bold text-amber-500 dark:text-amber-400">
              Verse
            </span>
          </div>
        </Link>

        {/* Desktop nav */}
        <ul className="hidden items-center gap-2 md:flex">
          {navLinks.map(({ href, label }) => {
            const badge = getBadge(href);
            const isActive = pathname === href;

            return (
              <li key={href}>
                <Link
                  href={href}
                  className={cn(
                    "relative group rounded-full px-4 py-2 text-sm font-semibold transition-all duration-300 flex items-center gap-2",
                    isActive
                      ? "bg-gradient-to-r from-amber-400 to-amber-500 text-white shadow-lg shadow-amber-200 dark:shadow-amber-900"
                      : "text-zinc-700 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800/50",
                  )}
                >
                  {label === "Cart" && "🛒"}
                  {label === "Wishlist" && "❤️"}
                  {label === "Products" && "🏪"}
                  {label === "Home" && "🏠"}
                  {label}
                  {badge > 0 && (
                    <span className="ml-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs font-bold text-white animate-pulse">
                      {badge > 99 ? "99+" : badge}
                    </span>
                  )}
                </Link>
              </li>
            );
          })}
          {isAuthenticated ? (
            <>
              <li>
                <Link
                  href="/profile"
                  className={cn(
                    "relative group rounded-full px-4 py-2 text-sm font-semibold transition-all duration-300 flex items-center gap-2",
                    pathname === "/profile"
                      ? "bg-gradient-to-r from-amber-400 to-amber-500 text-white shadow-lg shadow-amber-200 dark:shadow-amber-900"
                      : "text-zinc-700 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800/50",
                  )}
                >
                  👤 Profile
                </Link>
              </li>
              <li>
                <Link
                  href="/orders"
                  className={cn(
                    "relative group rounded-full px-4 py-2 text-sm font-semibold transition-all duration-300 flex items-center gap-2",
                    pathname === "/orders"
                      ? "bg-gradient-to-r from-amber-400 to-amber-500 text-white shadow-lg shadow-amber-200 dark:shadow-amber-900"
                      : "text-zinc-700 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800/50",
                  )}
                >
                  📦 Orders
                </Link>
              </li>
              <li>
                <Link
                  href="/settings"
                  className={cn(
                    "relative group rounded-full px-4 py-2 text-sm font-semibold transition-all duration-300 flex items-center gap-2",
                    pathname === "/settings"
                      ? "bg-gradient-to-r from-amber-400 to-amber-500 text-white shadow-lg shadow-amber-200 dark:shadow-amber-900"
                      : "text-zinc-700 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800/50",
                  )}
                >
                  ⚙️ Settings
                </Link>
              </li>
              <li>
                <Link
                  href="/logout"
                  className="relative group rounded-full px-4 py-2 text-sm font-semibold transition-all duration-300 text-zinc-700 hover:text-red-600 dark:text-zinc-300 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/10 flex items-center gap-2"
                >
                  🚪 Logout
                </Link>
              </li>
            </>
          ) : (
            <>
              <li className="hidden sm:block h-6 border-r border-zinc-200 dark:border-zinc-700" />
              <li>
                <Link
                  href="/login"
                  className={cn(
                    "relative group rounded-full px-4 py-2 text-sm font-semibold transition-all duration-300 flex items-center gap-2",
                    pathname === "/login"
                      ? "bg-gradient-to-r from-blue-400 to-blue-500 text-white shadow-lg shadow-blue-200 dark:shadow-blue-900"
                      : "text-zinc-700 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white hover:bg-blue-50 dark:hover:bg-blue-900/10",
                  )}
                >
                  🔑 Login
                </Link>
              </li>
              <li>
                <Link
                  href="/signup"
                  className="bg-gradient-to-r from-emerald-400 to-emerald-500 rounded-full px-4 py-2 text-sm font-semibold text-white transition-all duration-300 hover:shadow-lg hover:shadow-emerald-200 dark:shadow-emerald-900 flex items-center gap-2"
                >
                  ✨ Sign Up
                </Link>
              </li>
            </>
          )}
        </ul>

        {/* Mobile menu button */}
        <button
          type="button"
          className="rounded-lg p-2 text-zinc-700 hover:bg-zinc-100 md:hidden dark:text-zinc-300 dark:hover:bg-zinc-800 transition-colors duration-200"
          onClick={toggleMobile}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? (
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          ) : (
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          )}
        </button>
      </nav>

      {/* Mobile nav drawer */}
      {mobileOpen && (
        <div className="border-t border-zinc-200/30 bg-gradient-to-b from-zinc-50 to-white px-4 py-4 md:hidden dark:border-zinc-800/50 dark:from-zinc-900 dark:to-zinc-950">
          <ul className="flex flex-col gap-2">
            {navLinks.map(({ href, label }) => {
              const badge = getBadge(href);
              const isActive = pathname === href;

              return (
                <li key={href}>
                  <Link
                    href={href}
                    onClick={closeMobile}
                    className={cn(
                      "flex items-center justify-between rounded-lg px-4 py-3 text-sm font-semibold transition-all duration-300",
                      isActive
                        ? "bg-gradient-to-r from-amber-400 to-amber-500 text-white shadow-md"
                        : "text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800/50",
                    )}
                  >
                    <span className="flex items-center gap-2">{label}</span>
                    {badge > 0 && (
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs font-bold text-white">
                        {badge}
                      </span>
                    )}
                  </Link>
                </li>
              );
            })}
            {isAuthenticated ? (
              <>
                <li className="border-t border-zinc-200 dark:border-zinc-800 pt-2 mt-2" />
                <li>
                  <Link
                    href="/profile"
                    onClick={closeMobile}
                    className={cn(
                      "flex items-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold transition-all duration-300",
                      pathname === "/profile"
                        ? "bg-gradient-to-r from-amber-400 to-amber-500 text-white"
                        : "text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800/50",
                    )}
                  >
                    👤 Profile
                  </Link>
                </li>
                <li>
                  <Link
                    href="/orders"
                    onClick={closeMobile}
                    className={cn(
                      "flex items-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold transition-all duration-300",
                      pathname === "/orders"
                        ? "bg-gradient-to-r from-amber-400 to-amber-500 text-white"
                        : "text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800/50",
                    )}
                  >
                    📦 Orders
                  </Link>
                </li>
                <li>
                  <Link
                    href="/settings"
                    onClick={closeMobile}
                    className={cn(
                      "flex items-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold transition-all duration-300",
                      pathname === "/settings"
                        ? "bg-gradient-to-r from-amber-400 to-amber-500 text-white"
                        : "text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800/50",
                    )}
                  >
                    ⚙️ Settings
                  </Link>
                </li>
                <li>
                  <Link
                    href="/logout"
                    onClick={closeMobile}
                    className="flex items-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold transition-all duration-300 text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/10"
                  >
                    🚪 Logout
                  </Link>
                </li>
              </>
            ) : (
              <>
                <li className="border-t border-zinc-200 dark:border-zinc-800 pt-2 mt-2" />
                <li>
                  <Link
                    href="/login"
                    onClick={closeMobile}
                    className={cn(
                      "flex items-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold transition-all duration-300",
                      pathname === "/login"
                        ? "bg-gradient-to-r from-blue-400 to-blue-500 text-white"
                        : "text-zinc-700 hover:bg-blue-50 dark:text-zinc-300 dark:hover:bg-blue-900/10",
                    )}
                  >
                    🔑 Login
                  </Link>
                </li>
                <li>
                  <Link
                    href="/signup"
                    onClick={closeMobile}
                    className="flex items-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold text-white bg-gradient-to-r from-emerald-400 to-emerald-500 transition-all duration-300 hover:shadow-lg"
                  >
                    ✨ Sign Up
                  </Link>
                </li>
              </>
            )}
          </ul>
        </div>
      )}
    </header>
  );
}

export default memo(Navbar);
