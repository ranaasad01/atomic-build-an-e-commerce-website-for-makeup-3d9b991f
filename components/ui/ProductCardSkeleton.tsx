export default function ProductCardSkeleton() {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm">
      <div className="aspect-square shimmer-bg" />
      <div className="p-4 space-y-3">
        <div className="h-3 shimmer-bg rounded w-1/3" />
        <div className="h-4 shimmer-bg rounded w-3/4" />
        <div className="h-3 shimmer-bg rounded w-1/2" />
        <div className="flex justify-between items-center mt-2">
          <div className="h-5 shimmer-bg rounded w-1/4" />
          <div className="h-8 shimmer-bg rounded-full w-1/3" />
        </div>
      </div>
    </div>
  );
}

export function SkeletonGrid({ count = 8 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </div>
  );
}
