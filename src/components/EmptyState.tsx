import Link from "next/link";
import { cn } from "@/utils/cn";

interface EmptyStateProps {
  title: string;
  description: string;
  actionLabel?: string;
  actionHref?: string;
  icon?: React.ReactNode;
  className?: string;
}

/** Consistent empty state for cart, wishlist, and search results */
export default function EmptyState({
  title,
  description,
  actionLabel = "Browse Products",
  actionHref = "/products",
  icon,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center rounded-2xl border border-dashed border-zinc-300 bg-zinc-50 px-6 py-16 text-center dark:border-zinc-700 dark:bg-zinc-900/50",
        className
      )}
    >
      {icon && (
        <div className="mb-4 text-zinc-400 dark:text-zinc-500">{icon}</div>
      )}
      <h3 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">
        {title}
      </h3>
      <p className="mt-2 max-w-md text-zinc-600 dark:text-zinc-400">
        {description}
      </p>
      {actionHref && (
        <Link
          href={actionHref}
          className="mt-6 inline-flex items-center rounded-lg bg-zinc-900 px-6 py-2.5 text-sm font-medium text-white transition hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
        >
          {actionLabel}
        </Link>
      )}
    </div>
  );
}
