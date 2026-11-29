import Skeleton from "./Skeleton.tsx";

export default function RecipeDetailSkeleton() {
  return (
    <div role="status" className="space-y-12">
      <span className="sr-only">Loading recipe</span>
      <Skeleton className="h-10 w-40 rounded-full" />

      <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
        <Skeleton className="aspect-square w-full rounded-[2.5rem]" />
        <div className="space-y-6">
          <Skeleton className="h-5 w-40 rounded" />
          <Skeleton className="h-12 w-4/5 rounded" />
          <Skeleton className="h-6 w-2/3 rounded" />
          <div className="grid grid-cols-2 gap-3">
            {Array.from({ length: 4 }, (_, index) => (
              <Skeleton key={index} className="h-20 rounded-2xl" />
            ))}
          </div>
          <div className="flex gap-2">
            <Skeleton className="h-7 w-20 rounded-full" />
            <Skeleton className="h-7 w-24 rounded-full" />
          </div>
        </div>
      </div>

      <div className="grid items-start gap-8 lg:grid-cols-3 lg:gap-12">
        <Skeleton className="h-96 rounded-3xl" />
        <div className="space-y-6 lg:col-span-2">
          <Skeleton className="h-8 w-48 rounded" />
          {Array.from({ length: 5 }, (_, index) => (
            <div key={index} className="flex gap-4">
              <Skeleton className="size-10 shrink-0 rounded-full" />
              <Skeleton className="h-14 flex-1 rounded-2xl" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
