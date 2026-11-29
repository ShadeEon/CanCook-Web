import type { Recipe } from '../../api/recipes.ts'
import RecipeCard from './RecipeCard.tsx'
import RecipeCardSkeleton from '../SkeletonLoading/RecipeCardSkeleton.tsx'

const gridClass = 'grid gap-6 sm:grid-cols-2 lg:grid-cols-3'

export default function RecipeGrid({ recipes }: { recipes: Recipe[] }) {
  return (
    <div className={gridClass}>
      {recipes.map((recipe) => (
        <RecipeCard key={recipe.id} recipe={recipe} />
      ))}
    </div>
  )
}

export function RecipeGridSkeleton({ count }: { count: number }) {
  return (
    <div className={gridClass} role="status">
      <span className="sr-only">Loading recipes</span>
      {Array.from({ length: count }, (_, index) => (
        <RecipeCardSkeleton key={index} />
      ))}
    </div>
  )
}