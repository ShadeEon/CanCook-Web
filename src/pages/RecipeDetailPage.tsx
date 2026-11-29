import { useQuery } from "@tanstack/react-query";
import {
  ArrowLeft,
  ChefHat,
  Clock,
  Flame,
  Globe,
  ListChecks,
  ShoppingBasket,
  Star,
  Tag,
  Timer,
  Users,
  Utensils,
} from "lucide-react";
import { Link, useLocation, useParams } from "react-router";
import { ApiError, recipeDetailQuery } from "../api/recipes.ts";
import ErrorMessage from "../components/ErrorMessage.tsx";
import RecipeDetailSkeleton from "../components/SkeletonLoading/RecipeDetailSkeleton.tsx";
import NotFoundPage from "./NotFoundPage.tsx";

export default function RecipeDetailPage() {
  const { recipeId = "" } = useParams();
  const location = useLocation();
  const backTo =
    (location.state as { from?: string } | null)?.from ?? "/recipes";
  const {
    data: recipe,
    isPending,
    error,
    refetch,
  } = useQuery(recipeDetailQuery(recipeId));

  if (isPending) {
    return <RecipeDetailSkeleton />;
  }

  if (error) {
    // The API answers 404 for unknown ids and 400 for malformed ones
    if (error instanceof ApiError && [400, 404].includes(error.status)) {
      return <NotFoundPage />;
    }
    return (
      <ErrorMessage
        message="Couldn't load this recipe."
        onRetry={() => refetch()}
      />
    );
  }

  const details = [
    { icon: Globe, label: "Cuisine", value: recipe.cuisine },
    { icon: ChefHat, label: "Difficulty", value: recipe.difficulty },
    { icon: Utensils, label: "Meal", value: recipe.mealType.join(", ") },
  ];

  const stats = [
    { icon: Timer, label: "Prep", value: `${recipe.prepTimeMinutes} min` },
    { icon: Clock, label: "Cook", value: `${recipe.cookTimeMinutes} min` },
    { icon: Users, label: "Servings", value: recipe.servings },
    {
      icon: Flame,
      label: "Calories per serving",
      value: recipe.caloriesPerServing,
    },
  ];

  return (
    <article className="space-y-4">
      <Link
        to={backTo}
        className="inline-flex items-center gap-2 rounded-full border border-stone-200 bg-white px-4 py-2 text-sm font-medium hover:border-orange-300 hover:text-orange-700"
      >
        <ArrowLeft aria-hidden="true" className="size-4" />
        {backTo === "/" ? "Back to home" : "Back to recipes"}
      </Link>

      <header className="grid items-center gap-8 lg:grid-cols-2 lg:gap-8">
        <img
          src={recipe.image}
          alt={recipe.name}
          className="aspect-square w-full rounded-[2.5rem] object-cover shadow-xl shadow-orange-900/10"
        />

        <div className="space-y-6">
          <h1 className="text-4xl font-extrabold tracking-tighter text-balance sm:text-5xl">
            {recipe.name}
          </h1>

          <div className="flex items-center gap-2 text-sm">
            <Star
              aria-hidden="true"
              className="size-5 fill-amber-400 text-amber-400"
            />
            <span className="font-semibold">{recipe.rating.toFixed(1)}</span>
            <span className="text-stone-500">
              from {recipe.reviewCount} reviews
            </span>
          </div>

          <ul className="flex flex-wrap gap-x-6 gap-y-3">
            {details.map(({ icon: Icon, label, value }) => (
              <li key={label} className="flex items-center gap-2">
                <Icon aria-hidden="true" className="size-5 text-orange-600" />
                <span className="sr-only">{label}:</span>
                {value}
              </li>
            ))}
          </ul>

          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-stone-200 bg-stone-200">
            {stats.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-center gap-3 bg-white p-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-orange-100 text-orange-700">
                  <Icon aria-hidden="true" className="size-5" />
                </span>
                <div>
                  <dt className="text-xs text-stone-500">{label}</dt>
                  <dd className="text-lg font-bold">{value}</dd>
                </div>
              </div>
            ))}
          </dl>

          <ul aria-label="Tags" className="flex flex-wrap gap-2">
            {recipe.tags.map((tag) => (
              <li
                key={tag}
                className="flex items-center gap-1.5 rounded-full bg-stone-200/60 px-3 py-1 text-sm text-stone-700"
              >
                <Tag aria-hidden="true" className="size-3.5" />
                {tag}
              </li>
            ))}
          </ul>
        </div>
      </header>

      <div className="grid items-start gap-8 lg:grid-cols-3 lg:gap-12">
        {/* Stays in view on large screens while you read the steps */}
        <section className="rounded-3xl border border-stone-200 bg-white p-6 lg:sticky lg:top-24">
          <h2 className="flex items-center gap-3 text-2xl font-bold tracking-tight">
            <ShoppingBasket
              aria-hidden="true"
              className="size-6 text-orange-600"
            />
            Ingredients
          </h2>
          <p className="mt-1 text-sm text-stone-500">
            Tick off what you have ready.
          </p>
          <ul className="mt-4 divide-y divide-stone-100">
            {recipe.ingredients.map((ingredient, index) => (
              <li key={`${recipe.id}-${index}`}>
                <label className="flex cursor-pointer items-start gap-3 py-3">
                  <input
                    type="checkbox"
                    className="peer mt-1 size-4 shrink-0 accent-orange-600"
                  />
                  <span className="peer-checked:text-stone-400 peer-checked:line-through">
                    {ingredient}
                  </span>
                </label>
              </li>
            ))}
          </ul>
        </section>

        <section className="lg:col-span-2">
          <h2 className="flex items-center gap-3 text-2xl font-bold tracking-tight">
            <ListChecks aria-hidden="true" className="size-6 text-orange-600" />
            Instructions
          </h2>
          <ol className="mt-6">
            {recipe.instructions.map((step, index) => (
              <li key={index} className="group relative flex gap-4 pb-6">
                {/* Line connecting this step to the next */}
                <span
                  aria-hidden="true"
                  className="absolute top-10 bottom-0 left-5 w-px bg-orange-200 group-last:hidden"
                />
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-orange-600 font-semibold text-white">
                  {index + 1}
                </span>
                <p className="flex-1 rounded-2xl border border-stone-200 bg-white p-4 leading-relaxed">
                  {step}
                </p>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </article>
  );
}
