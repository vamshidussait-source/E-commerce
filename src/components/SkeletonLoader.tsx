import { cn } from "@/utils/cn";

interface SkeletonLoaderProps {
  className?: string;
  count?: number;
}

/** Reusable pulse skeleton for loading states */
export default function SkeletonLoader({
  className,
  count = 1,
}: SkeletonLoaderProps) {
  return (
    <>
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className={cn("animate-pulse rounded-lg bg-zinc-200 dark:bg-zinc-800", className)}
          aria-hidden="true"
        />
      ))}
    </>
  );
}

export function ProductCardSkeleton() {
  return (
    <div className="flex flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
      <SkeletonLoader className="aspect-square w-full rounded-none" />
      <div className="space-y-3 p-4">
        <SkeletonLoader className="h-4 w-3/4" />
        <SkeletonLoader className="h-4 w-1/2" />
        <SkeletonLoader className="h-6 w-1/3" />
      </div>
    </div>
  );
}

export function ProductGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {Array.from({ length: count }).map((_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </div>
  );
}
