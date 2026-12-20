import { useQuery } from "@tanstack/react-query";
import { ChevronDown, Search, SearchX } from "lucide-react";
import type { SubmitEvent } from "react";
import { useSearchParams } from "react-router";
import { PAGE_SIZE, allRecipesQuery } from "../api/recipes.ts";
import type { Recipe } from "../api/recipes.ts";
import ErrorMessage from "../components/ErrorMessage.tsx";
import RecipeGrid, {
  RecipeGridSkeleton,
} from "../components/Recipe/RecipeGrid.tsx";
import { totalTime } from "../lib/recipe.ts";

const sorters: Record<string, (a: Recipe, b: Recipe) => number> = {
  rating: (a, b) => b.rating - a.rating,
  quick: (a, b) => totalTime(a) - totalTime(b),
  name: (a, b) => a.name.localeCompare(b.name),
};

const sortOptions = [
  { value: "", label: "Recommended" },
  { value: "rating", label: "Top rated" },
  { value: "quick", label: "Quickest" },
  { value: "name", label: "A to Z" },
];

const chipClass = (active: boolean) =>
  `rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
    active
      ? "border-stone-900 bg-stone-900 text-white"
      : "border-stone-300 bg-white text-stone-700 hover:border-stone-900"
  }`;

const selectClass =
  "cursor-pointer appearance-none rounded-full border border-stone-300 bg-white py-2 pr-9 pl-4 text-sm outline-none focus:border-orange-600 focus:ring-2 focus:ring-orange-600/20";

function SelectArrow() {
  return (
    <ChevronDown
      aria-hidden="true"
      className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-stone-500"
    />
  );
}

const buttonClass =
  "rounded-full border border-stone-300 bg-white px-5 py-2 text-sm font-medium hover:bg-stone-100 disabled:cursor-not-allowed disabled:opacity-40";

export default function RecipesPage() {
  // Everything lives in the URL, so views survive refresh and can be shared
  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get("q") ?? "";
  const meal = searchParams.get("meal") ?? "";
  const cuisine = searchParams.get("cuisine") ?? "";
  const sortParam = searchParams.get("sort") ?? "";
  const requestedPage = Math.max(
    1,
    Math.floor(Number(searchParams.get("page")) || 1),
  );

  const { data, isPending, isError, refetch } = useQuery(allRecipesQuery);
  const all = data?.recipes ?? [];

  const mealNames = [...new Set(all.flatMap((r) => r.mealType))].sort();
  const cuisines = [...new Set(all.map((r) => r.cuisine))].sort();

  const term = search.toLowerCase();
  const filtered = all.filter(
    (recipe) =>
      (!meal ||
        recipe.mealType.some((m) => m.toLowerCase() === meal.toLowerCase())) &&
      (!cuisine || recipe.cuisine.toLowerCase() === cuisine.toLowerCase()) &&
      (!term ||
        [
          recipe.name,
          recipe.cuisine,
          ...recipe.tags,
          ...recipe.ingredients,
        ].some((text) => text.toLowerCase().includes(term))),
  );

  const sorter = Object.hasOwn(sorters, sortParam)
    ? sorters[sortParam]
    : undefined;
  const sorted = sorter ? [...filtered].sort(sorter) : filtered;

  const totalPages = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE));
  const page = Math.min(requestedPage, totalPages);
  const visible = sorted.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const hasFilters = Boolean(search || meal || cuisine || sortParam);
  const title = meal
    ? `${meal} recipes`
    : search
      ? `Results for “${search}”`
      : "All recipes";

  function update(changes: Record<string, string | null>) {
    const next = new URLSearchParams(searchParams);
    for (const [key, value] of Object.entries(changes)) {
      if (value) next.set(key, value);
      else next.delete(key);
    }
    // Any filter change goes back to page 1
    if (!("page" in changes)) next.delete("page");
    setSearchParams(next);
  }

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const q = String(new FormData(event.currentTarget).get("q") ?? "").trim();
    update({ q: q || null });
  }

  return (
    <div className="space-y-8">
      <header className="border-b-2 border-stone-900 pb-6">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          {title}
        </h1>
        {data && (
          <p className="mt-2 text-stone-600" aria-live="polite">
            {sorted.length} {sorted.length === 1 ? "recipe" : "recipes"}
          </p>
        )}
      </header>

      <div className="space-y-4">
        {/* The key resets the input when the URL search changes */}
        <form
          key={search}
          onSubmit={handleSubmit}
          role="search"
          className="flex max-w-xl gap-2"
        >
          <div className="flex flex-1 items-center gap-2 rounded-full border border-stone-300 bg-white px-4 focus-within:border-orange-600">
            <Search
              aria-hidden="true"
              className="size-4 shrink-0 text-stone-500"
            />
            <input
              type="search"
              name="q"
              defaultValue={search}
              placeholder="Search by dish or ingredient"
              aria-label="Search by dish or ingredient"
              className="w-full min-w-0 bg-transparent py-2 outline-none"
            />
          </div>
          <button
            type="submit"
            className="rounded-full bg-orange-600 px-6 py-2 text-sm font-semibold text-white hover:bg-orange-700"
          >
            Search
          </button>
        </form>

        <div role="group" aria-label="Meal" className="flex flex-wrap gap-2">
          <button
            type="button"
            aria-pressed={!meal}
            onClick={() => update({ meal: null })}
            className={chipClass(!meal)}
          >
            All meals
          </button>
          {mealNames.map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={name.toLowerCase() === meal.toLowerCase()}
              onClick={() => update({ meal: name })}
              className={chipClass(name.toLowerCase() === meal.toLowerCase())}
            >
              {name}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <label className="sr-only" htmlFor="cuisine">
            Cuisine
          </label>
          <div className="relative">
            <select
              id="cuisine"
              value={cuisine}
              onChange={(event) =>
                update({ cuisine: event.target.value || null })
              }
              className={selectClass}
            >
              <option value="">All cuisines</option>
              {cuisines.map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </select>
            <SelectArrow />
          </div>

          <label className="sr-only" htmlFor="sort">
            Sort by
          </label>
          <div className="relative">
            <select
              id="sort"
              value={sorter ? sortParam : ""}
              onChange={(event) => update({ sort: event.target.value || null })}
              className={selectClass}
            >
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <SelectArrow />
          </div>

          {hasFilters && (
            <button
              type="button"
              onClick={() => setSearchParams({})}
              className="text-sm font-semibold text-orange-700 hover:underline"
            >
              Clear filters
            </button>
          )}
        </div>
      </div>

      {isPending ? (
        <RecipeGridSkeleton count={PAGE_SIZE} />
      ) : isError ? (
        <ErrorMessage
          message="Couldn't load recipes."
          onRetry={() => refetch()}
        />
      ) : visible.length === 0 ? (
        <div className="py-16 text-center">
          <SearchX
            aria-hidden="true"
            className="mx-auto size-12 text-stone-400"
          />
          <h2 className="mt-4 text-2xl font-bold">No recipes match</h2>
          <p className="mt-2 text-stone-600">
            Try a different search or clear your filters.
          </p>
          <button
            type="button"
            onClick={() => setSearchParams({})}
            className="mt-6 rounded-full bg-orange-600 px-6 py-2 font-semibold text-white hover:bg-orange-700"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <RecipeGrid recipes={visible} />
      )}

      {totalPages > 1 && (
        <nav
          aria-label="Pagination"
          className="flex items-center justify-center gap-4"
        >
          <button
            type="button"
            className={buttonClass}
            disabled={page <= 1}
            onClick={() => update({ page: String(page - 1) })}
          >
            Previous
          </button>
          <span className="text-sm text-stone-600">
            Page {page} of {totalPages}
          </span>
          <button
            type="button"
            className={buttonClass}
            disabled={page >= totalPages}
            onClick={() => update({ page: String(page + 1) })}
          >
            Next
          </button>
        </nav>
      )}
    </div>
  );
}
