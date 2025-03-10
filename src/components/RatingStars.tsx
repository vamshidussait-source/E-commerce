import { cn } from "@/utils/cn";

interface RatingStarsProps {
  rating: number;
  max?: number;
  size?: "sm" | "md";
  showValue?: boolean;
}

/** Accessible star rating display */
export default function RatingStars({
  rating,
  max = 5,
  size = "sm",
  showValue = true,
}: RatingStarsProps) {
  const sizeClass = size === "sm" ? "h-4 w-4" : "h-5 w-5";

  return (
    <div className="flex items-center gap-1" aria-label={`Rating: ${rating} out of ${max}`}>
      {Array.from({ length: max }).map((_, index) => {
        const filled = rating >= index + 1;
        const partial = !filled && rating > index;
        return (
          <svg
            key={index}
            className={cn(
              sizeClass,
              filled || partial ? "text-amber-400" : "text-zinc-300 dark:text-zinc-600"
            )}
            fill="currentColor"
            viewBox="0 0 20 20"
            aria-hidden="true"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        );
      })}
      {showValue && (
        <span className="ml-1 text-sm text-zinc-600 dark:text-zinc-400">
          {rating.toFixed(1)}
        </span>
      )}
    </div>
  );
}
