"use client";

import { memo } from "react";
import { cn } from "@/utils/cn";
import type { Category } from "@/types/category";

interface CategoryFilterProps {
  categories: Category[];
  selected: string;
  onChange: (category: string) => void;
  className?: string;
}

function CategoryFilter({
  categories,
  selected,
  onChange,
  className,
}: CategoryFilterProps) {
  return (
    <div className={cn("flex flex-wrap gap-2", className)}>
      <button
        type="button"
        onClick={() => onChange("")}
        className={cn(
          "rounded-full px-4 py-1.5 text-sm font-medium transition",
          selected === ""
            ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
            : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
        )}
      >
        All
      </button>
      {categories.map((category) => (
        <button
          key={category.slug}
          type="button"
          onClick={() => onChange(category.slug)}
          className={cn(
            "rounded-full px-4 py-1.5 text-sm font-medium transition",
            selected === category.slug
              ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
              : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
          )}
        >
          {category.name}
        </button>
      ))}
    </div>
  );
}

export default memo(CategoryFilter);
