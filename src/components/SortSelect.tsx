"use client";

import { memo } from "react";
import type { SortField, SortOrder } from "@/types/product";
import { cn } from "@/utils/cn";

interface SortSelectProps {
  sortBy: SortField;
  order: SortOrder;
  onSortByChange: (value: SortField) => void;
  onOrderChange: (value: SortOrder) => void;
  className?: string;
}

function SortSelect({
  sortBy,
  order,
  onSortByChange,
  onOrderChange,
  className,
}: SortSelectProps) {
  return (
    <div className={cn("flex flex-wrap items-center gap-3", className)}>
      <label className="flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400">
        Sort by
        <select
          value={sortBy}
          onChange={(e) => onSortByChange(e.target.value as SortField)}
          className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 focus:outline-none focus:ring-2 focus:ring-zinc-200 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
        >
          <option value="title">Title</option>
          <option value="price">Price</option>
          <option value="rating">Rating</option>
        </select>
      </label>

      <label className="flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400">
        Order
        <select
          value={order}
          onChange={(e) => onOrderChange(e.target.value as SortOrder)}
          className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 focus:outline-none focus:ring-2 focus:ring-zinc-200 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
        >
          <option value="asc">Ascending</option>
          <option value="desc">Descending</option>
        </select>
      </label>
    </div>
  );
}

export default memo(SortSelect);
