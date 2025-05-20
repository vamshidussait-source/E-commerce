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
          "rounded-full border px-4 py-1.5 text-xs font-bold uppercase tracking-wide transition",
          selected === ""
            ? "border-[#1a1a1a] bg-[#1a1a1a] text-white"
            : "border-[#ddd] bg-white text-[#666] hover:border-[#1a1a1a] hover:text-[#1a1a1a]",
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
            "rounded-full border px-4 py-1.5 text-xs font-bold uppercase tracking-wide transition",
            selected === category.slug
              ? "border-[#1a1a1a] bg-[#1a1a1a] text-white"
              : "border-[#ddd] bg-white text-[#666] hover:border-[#1a1a1a] hover:text-[#1a1a1a]",
          )}
        >
          {category.name}
        </button>
      ))}
    </div>
  );
}

export default memo(CategoryFilter);
