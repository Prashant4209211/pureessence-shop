import { cn } from "@/lib/utils";
import { Star } from "lucide-react";

interface StarRatingProps {
  rating: number;
  max?: number;
  size?: "sm" | "md" | "lg";
  showCount?: boolean;
  count?: number;
  className?: string;
}

const sizeMap = {
  sm: "h-3 w-3",
  md: "h-4 w-4",
  lg: "h-5 w-5",
};

const STAR_LABELS = ["one", "two", "three", "four", "five"];

export function StarRating({
  rating,
  max = 5,
  size = "md",
  showCount = false,
  count,
  className,
}: StarRatingProps) {
  const starSize = sizeMap[size];
  const stars = STAR_LABELS.slice(0, max);
  return (
    <div className={cn("flex items-center gap-0.5", className)}>
      {stars.map((label, position) => {
        const filled = position + 1 <= Math.round(rating);
        return (
          <Star
            key={label}
            aria-hidden="true"
            className={cn(
              starSize,
              filled
                ? "fill-[oklch(var(--accent))] text-[oklch(var(--accent))]"
                : "fill-transparent text-muted-foreground/40",
            )}
          />
        );
      })}
      <span className="sr-only">
        {rating} out of {max} stars
      </span>
      {showCount && count !== undefined && (
        <span className="ml-1 text-xs text-muted-foreground">({count})</span>
      )}
    </div>
  );
}
