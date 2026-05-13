import { Star } from 'lucide-react';

interface StarRatingProps {
  rating: number;
  max?: number;
  size?: "sm" | "md" | "lg";
  showValue?: boolean;
}

export default function StarRating({
  rating,
  max = 5,
  size = "sm",
  showValue = false,
}: StarRatingProps) {
  const sizeClass =
    size === "sm" ? "w-3.5 h-3.5" : size === "md" ? "w-4 h-4" : "w-5 h-5";

  return (
    <div className="flex items-center gap-1">
      <div className="flex items-center gap-0.5">
        {Array.from({ length: max }).map((_, i) => {
          const filled = i < Math.floor(rating);
          const partial = !filled && i < rating;
          const widthPct = filled ? "100%" : partial ? (rating % 1) * 100 + "%" : "0%";
          return (
            <div key={i} className="relative">
              <Star className={sizeClass + " text-gray-200 fill-gray-200"} />
              {(filled || partial) && (
                <div
                  className="absolute inset-0 overflow-hidden"
                  style={{ width: widthPct }}
                >
                  <Star className={sizeClass + " text-amber-400 fill-amber-400"} />
                </div>
              )}
            </div>
          );
        })}
      </div>
      {showValue && (
        <span className="text-sm font-medium text-gray-700 ml-1">{rating.toFixed(1)}</span>
      )}
    </div>
  );
}
