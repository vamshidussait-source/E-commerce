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

export default function EmptyState({
  title,
  description,
  actionLabel = "Start Shopping",
  actionHref = "/products",
  icon,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center border border-dashed border-[#ddd] bg-[#fafafa] px-6 py-16 text-center",
        className,
      )}
    >
      {icon && <div className="mb-4 text-[#999]">{icon}</div>}
      <h3 className="text-lg font-bold text-[#1a1a1a]">{title}</h3>
      <p className="mt-2 max-w-md text-sm text-[#666]">{description}</p>
      {actionHref && (
        <Link
          href={actionHref}
          className="mt-6 inline-flex items-center rounded-full bg-[#1a1a1a] px-8 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#333]"
        >
          {actionLabel}
        </Link>
      )}
    </div>
  );
}
