import { memo } from "react";
import type { Product } from "@/types/product";
import ProductCard from "./ProductCard";
import { cn } from "@/utils/cn";

interface ProductGridProps {
  products: Product[];
  className?: string;
}

/** Responsive product grid — memoized to avoid re-renders when parent updates */
function ProductGrid({ products, className }: ProductGridProps) {
  return (
    <div
      className={cn(
        "grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
        className
      )}
    >
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

export default memo(ProductGrid);
