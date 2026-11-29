import Skeleton from './Skeleton.tsx'

export default function RecipeCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white">
      <Skeleton className="aspect-4/3" />
      <div className="space-y-2 p-4">
        <Skeleton className="h-4 w-20 rounded" />
        <Skeleton className="h-7 w-3/4 rounded" />
        <Skeleton className="h-5 w-1/2 rounded" />
      </div>
    </div>
  )
}