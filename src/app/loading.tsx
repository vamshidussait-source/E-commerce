import { ProductGridSkeleton } from "@/components/SkeletonLoader";

export default function Loading() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8 animate-pulse space-y-3">
        <div className="h-8 w-48 rounded-lg bg-zinc-200 dark:bg-zinc-800" />
        <div className="h-4 w-72 rounded-lg bg-zinc-200 dark:bg-zinc-800" />
      </div>
      <ProductGridSkeleton count={8} />
    </div>
  );
}
