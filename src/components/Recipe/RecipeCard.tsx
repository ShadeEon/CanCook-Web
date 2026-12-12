import { Clock, Star } from "lucide-react";
import { Link, useLocation } from "react-router";
import type { Recipe } from "../../api/recipes.ts";
import { totalTime } from "../../lib/recipe.ts";

export function RecipeMeta({ recipe }: { recipe: Recipe }) {
  return (
    <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-stone-600">
      <span className="flex items-center gap-1">
        <Star
          aria-hidden="true"
          className="size-4 fill-amber-400 text-amber-400"
        />
        <span className="font-semibold text-stone-900">
          {recipe.rating.toFixed(1)}
        </span>
        <span className="sr-only">rating from</span>({recipe.reviewCount})
        <span className="sr-only">reviews</span>
      </span>
      <span className="flex items-center gap-1">
        <Clock aria-hidden="true" className="size-4" />
        {totalTime(recipe)} min
      </span>
    </p>
  );
}

export default function RecipeCard({ recipe }: { recipe: Recipe }) {
  const { pathname, search } = useLocation();

  return (
    <Link
      to={`/recipes/${recipe.id}`}
      // Remembers the search and page so the breadcrumb can return to them
      state={{ from: pathname + search }}
      className="group block"
    >
      <div className="aspect-4/3 overflow-hidden rounded-xl bg-stone-100">
        <img
          src={recipe.image}
          alt=""
          loading="lazy"
          className="size-full object-cover transition duration-300 group-hover:scale-105 motion-reduce:transition-none"
        />
      </div>
      <p className="mt-3 text-sm font-semibold text-orange-700">
        {recipe.cuisine}
      </p>
      <h3 className="mt-0.5 text-xl leading-snug font-bold group-hover:underline">
        {recipe.name}
      </h3>
      <div className="mt-2">
        <RecipeMeta recipe={recipe} />
      </div>
    </Link>
  );
}
