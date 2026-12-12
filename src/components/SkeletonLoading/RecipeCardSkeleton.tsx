import Skeleton from "./Skeleton.tsx";

export default function RecipeCardSkeleton() {
  return (
    <div>
      <Skeleton className="aspect-4/3 rounded-xl" />
      <Skeleton className="mt-3 h-4 w-20 rounded" />
      <Skeleton className="mt-2 h-6 w-3/4 rounded" />
      <Skeleton className="mt-3 h-4 w-1/2 rounded" />
    </div>
  );
}
