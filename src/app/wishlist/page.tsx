"use client";

import { useAppSelector } from "@/store/hooks";
import WishlistItem from "@/components/WishlistItem";
import EmptyState from "@/components/EmptyState";

export default function WishlistPage() {
  const items = useAppSelector((state) => state.wishlist.items);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="mb-8 text-2xl font-black uppercase tracking-wide text-[#1a1a1a]">
        Wishlist
        {items.length > 0 && (
          <span className="ml-2 text-base font-normal text-[#666]">
            ({items.length} {items.length === 1 ? "item" : "items"})
          </span>
        )}
      </h1>

      {items.length === 0 ? (
        <EmptyState
          title="Your wishlist is empty"
          description="Save products you love by clicking the heart icon on any product card."
          actionLabel="Discover Products"
          icon={
            <svg className="mx-auto h-16 w-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          }
        />
      ) : (
        <div className="space-y-4">
          {items.map((product) => (
            <WishlistItem key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
