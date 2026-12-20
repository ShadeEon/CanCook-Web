import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import {
  ArrowDown,
  ChefHat,
  ChevronRight,
  Clock,
  Flame,
  ListChecks,
  Printer,
  ShoppingBasket,
  Star,
  Timer,
  Users,
} from "lucide-react";
import { Link, useLocation, useParams } from "react-router";
import {
  ApiError,
  allRecipesQuery,
  recipeDetailQuery,
} from "../api/recipes.ts";
import ErrorMessage from "../components/ErrorMessage.tsx";
import RecipeDetailSkeleton from "../components/SkeletonLoading/RecipeDetailSkeleton.tsx";
import RecipeGrid from "../components/Recipe/RecipeGrid.tsx";
import { totalTime } from "../lib/recipe.ts";
import NotFoundPage from "./NotFoundPage.tsx";
import PrintableRecipe from "../components/Recipe/PrintableRecipe.tsx";

const tagClass =
  "rounded-full border border-stone-300 px-3 py-1 text-sm text-stone-700 hover:border-stone-900";

const search = (params: Record<string, string>) =>
  `/recipes?${new URLSearchParams(params)}`;

const difficultyStyles: Record<string, string> = {
  easy: "bg-green-100 text-green-800",
  medium: "bg-amber-100 text-amber-900",
  hard: "bg-red-100 text-red-800",
};

export default function RecipeDetailPage() {
  const { recipeId = "" } = useParams();
  const location = useLocation();
  const from = (location.state as { from?: string } | null)?.from;
  const recipesLink = from?.startsWith("/recipes") ? from : "/recipes";
  const [showPrintHint, setShowPrintHint] = useState(false);

  const {
    data: recipe,
    isPending,
    error,
    refetch,
  } = useQuery(recipeDetailQuery(recipeId));
  const { data: allData } = useQuery(allRecipesQuery);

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

  const related = (allData?.recipes ?? [])
    .filter((r) => r.id !== recipe.id && r.cuisine === recipe.cuisine)
    .slice(0, 3);

  const facts = [
    { icon: Timer, label: "Prep", value: `${recipe.prepTimeMinutes} min` },
    { icon: Clock, label: "Cook", value: `${recipe.cookTimeMinutes} min` },
    { icon: Clock, label: "Total", value: `${totalTime(recipe)} min` },
    { icon: Users, label: "Servings", value: recipe.servings },
    { icon: Flame, label: "Calories", value: recipe.caloriesPerServing },
  ];

  const handlePrint = () => {
    if (typeof window.print !== "function") {
      setShowPrintHint(true);
      return;
    }

    // Browsers suggest the page title as the PDF file name
    const previousTitle = document.title;
    document.title = recipe.name;

    // Restore the title once printing finishes or is cancelled
    window.addEventListener(
      "afterprint",
      () => {
        document.title = previousTitle;
      },
      { once: true },
    );

    try {
      window.print();
    } catch {
      document.title = previousTitle;
    }

    // On iPads the print sheet can be easy to miss, so show a hint
    const isApple =
      /iPad|iPhone|iPod/.test(navigator.userAgent) ||
      (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
    if (isApple) setShowPrintHint(true);
  };

  return (
    <>
      <article className="space-y-12 print:hidden">
        <nav aria-label="Breadcrumb" className="print:hidden">
          <ol className="flex flex-wrap items-center gap-1 text-sm text-stone-500">
            <li>
              <Link to="/" className="hover:text-orange-700 hover:underline">
                Home
              </Link>
            </li>
            <ChevronRight aria-hidden="true" className="size-4" />
            <li>
              <Link
                to={recipesLink}
                className="hover:text-orange-700 hover:underline"
              >
                Recipes
              </Link>
            </li>
            <ChevronRight aria-hidden="true" className="size-4" />
            <li aria-current="page" className="text-stone-900">
              {recipe.name}
            </li>
          </ol>
        </nav>

        <header className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="space-y-5">
            <h1 className="text-4xl leading-tight font-bold tracking-tight text-balance sm:text-5xl">
              {recipe.name}
            </h1>

            <div className="flex items-center gap-2">
              <Star
                aria-hidden="true"
                className="size-5 fill-amber-400 text-amber-400"
              />
              <span className="font-semibold">{recipe.rating.toFixed(1)}</span>
              <span className="text-stone-600">
                from {recipe.reviewCount} reviews
              </span>
            </div>

            <ul aria-label="Categories" className="flex flex-wrap gap-2">
              <li
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-semibold ${
                  difficultyStyles[recipe.difficulty.toLowerCase()] ??
                  "bg-stone-100 text-stone-700"
                }`}
              >
                <ChefHat aria-hidden="true" className="size-4" />
                <span className="sr-only">Difficulty:</span>
                {recipe.difficulty}
              </li>
              <li>
                <Link
                  to={search({ cuisine: recipe.cuisine })}
                  className={tagClass}
                >
                  {recipe.cuisine}
                </Link>
              </li>
              {recipe.mealType.map((meal) => (
                <li key={meal}>
                  <Link to={search({ meal })} className={tagClass}>
                    {meal}
                  </Link>
                </li>
              ))}
              {recipe.tags.map((tag) => (
                <li key={tag}>
                  <Link to={search({ q: tag })} className={tagClass}>
                    {tag}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="print:hidden">
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="#recipe"
                  className="inline-flex min-h-12 touch-manipulation items-center gap-2 rounded-full bg-orange-600 px-6 py-3 font-semibold text-white hover:bg-orange-700"
                >
                  Jump to recipe
                  <ArrowDown aria-hidden="true" className="size-4" />
                </a>
                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex min-h-12 touch-manipulation items-center gap-2 rounded-full border border-stone-300 px-6 py-3 font-semibold hover:bg-stone-100"
                >
                  <Printer aria-hidden="true" className="size-4" />
                  Print
                </button>
              </div>
              {showPrintHint && (
                <p role="status" className="mt-3 text-sm text-stone-600">
                  Nothing opened? In Safari, tap the Share button, then choose
                  Print. In other browsers, use their menu to print.
                </p>
              )}
            </div>
          </div>

          <img
            src={recipe.image}
            alt={recipe.name}
            className="aspect-4/3 w-full rounded-xl object-cover"
          />
        </header>

        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-stone-200 bg-stone-200 sm:grid-cols-5">
          {facts.map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex items-center gap-3 bg-white p-4">
              <Icon
                aria-hidden="true"
                className="size-6 shrink-0 text-orange-600"
              />
              <div>
                <dt className="text-xs text-stone-500">{label}</dt>
                <dd className="font-bold">{value}</dd>
              </div>
            </div>
          ))}
        </dl>

        <div
          id="recipe"
          className="grid scroll-mt-32 items-start gap-10 lg:grid-cols-3 lg:gap-12"
        >
          {/* Stays in view on large screens while you read the steps */}
          <section className="rounded-xl border border-stone-200 p-6 lg:sticky lg:top-40">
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
              <ListChecks
                aria-hidden="true"
                className="size-6 text-orange-600"
              />
              Instructions
            </h2>
            <ol className="mt-4 divide-y divide-stone-200">
              {recipe.instructions.map((step, index) => (
                <li key={index} className="flex gap-5 py-5">
                  <span
                    aria-hidden="true"
                    className="font-display w-8 shrink-0 text-4xl leading-none font-bold text-orange-600"
                  >
                    {index + 1}
                  </span>
                  <p className="text-lg leading-relaxed">
                    <span className="sr-only">Step {index + 1}: </span>
                    {step}
                  </p>
                </li>
              ))}
            </ol>
          </section>
        </div>

        {related.length > 0 && (
          <section aria-labelledby="related-title" className="print:hidden">
            <h2
              id="related-title"
              className="mb-8 border-b-2 border-stone-900 pb-3 text-2xl font-bold tracking-tight sm:text-3xl"
            >
              More {recipe.cuisine} recipes
            </h2>
            <RecipeGrid recipes={related} />
          </section>
        )}
      </article>

      <PrintableRecipe recipe={recipe} />
    </>
  );
}
