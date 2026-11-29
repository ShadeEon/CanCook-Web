import { Link, useLocation } from "react-router";
import type { Recipe } from "../../api/recipes.ts";
import { ChefHat, Clock, Star } from "lucide-react";

export default function RecipeCard({ recipe }: { recipe: Recipe }) {
  const { pathname, search } = useLocation();

  return (
    <Link
      to={`/recipes/${recipe.id}`}
      // Remembers the search and page so "Back" can return to them
      state={{ from: pathname + search }}
      className="group overflow-hidden rounded-2xl border border-stone-200 bg-white transition hover:-translate-y-1 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-orange-600"
    >
      <div className="aspect-4/3 overflow-hidden bg-stone-100">
        <img
          src={recipe.image}
          alt={recipe.name}
          loading="lazy"
          className="size-full object-cover transition duration-300 group-hover:scale-105"
        />
      </div>
      <div className="space-y-2 p-4">
        <p className="text-xs font-semibold tracking-wide text-orange-700 uppercase">
          {recipe.cuisine}
        </p>
        <h3 className="text-lg font-semibold">{recipe.name}</h3>
        <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-stone-600">
          <span className="flex items-center gap-1.5">
            <Star
              aria-hidden="true"
              className="size-4 fill-amber-400 text-amber-400"
            />
            <span className="sr-only">Rating</span>
            {recipe.rating.toFixed(1)}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock aria-hidden="true" className="size-4" />
            {recipe.prepTimeMinutes + recipe.cookTimeMinutes} min
          </span>
          <span className="flex items-center gap-1.5">
            <ChefHat aria-hidden="true" className="size-4" />
            {recipe.difficulty}
          </span>
        </p>
      </div>
    </Link>
  );
}
