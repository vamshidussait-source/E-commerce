import { cn } from "@/utils/cn";

interface ErrorStateProps {
  message: string;
  onRetry?: () => void;
  className?: string;
}

/** Displays API or runtime errors with optional retry */
export default function ErrorState({
  message,
  onRetry,
  className,
}: ErrorStateProps) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-red-200 bg-red-50 px-6 py-10 text-center dark:border-red-900 dark:bg-red-950/30",
        className
      )}
      role="alert"
    >
      <p className="text-lg font-medium text-red-800 dark:text-red-200">
        Something went wrong
      </p>
      <p className="mt-2 text-sm text-red-600 dark:text-red-300">{message}</p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-4 rounded-lg bg-red-600 px-5 py-2 text-sm font-medium text-white transition hover:bg-red-700"
        >
          Try Again
        </button>
      )}
    </div>
  );
}
