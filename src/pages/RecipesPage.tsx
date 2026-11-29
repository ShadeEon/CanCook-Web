import { useQuery } from "@tanstack/react-query";
import type { SubmitEvent } from "react";
import { useSearchParams } from "react-router";
import { PAGE_SIZE, recipeListQuery } from "../api/recipes.ts";
import ErrorMessage from "../components/ErrorMessage.tsx";
import RecipeGrid, {
  RecipeGridSkeleton,
} from "../components/Recipe/RecipeGrid.tsx";
import { Search } from "lucide-react";

const buttonClass =
  "rounded-full border border-stone-300 bg-white px-5 py-2 text-sm font-medium hover:bg-stone-100 disabled:cursor-not-allowed disabled:opacity-40";

export default function RecipesPage() {
  // Search and page live in the URL, so they survive refresh and can be shared
  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get("q") ?? "";
  const page = Math.max(1, Math.floor(Number(searchParams.get("page")) || 1));

  const { data, isPending, isError, isPlaceholderData, refetch } = useQuery(
    recipeListQuery(search, page),
  );
  const totalPages = data ? Math.max(1, Math.ceil(data.total / PAGE_SIZE)) : 1;

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const q = String(new FormData(event.currentTarget).get("q") ?? "").trim();
    setSearchParams(q ? { q } : {});
  }

  function goToPage(nextPage: number) {
    setSearchParams({
      ...(search && { q: search }),
      page: String(nextPage),
    });
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-3xl font-bold">Recipes</h1>
        {/* The key resets the input when the URL search changes */}
        <form
          key={search}
          onSubmit={handleSubmit}
          role="search"
          className="flex gap-2"
        >
          <input
            type="search"
            name="q"
            defaultValue={search}
            placeholder="Search recipes…"
            aria-label="Search recipes"
            className="w-full min-w-0 rounded-full border border-stone-300 bg-white px-4 py-2 outline-none focus:border-orange-500 sm:w-72"
          />
          <button
            type="submit"
            className="flex items-center gap-1 rounded-full bg-orange-600 px-5 py-2 text-sm font-medium text-white hover:bg-orange-700"
          >
            <Search aria-hidden="true" className="font-bold size-5" />
            Search
          </button>
        </form>
      </div>

      {isPending ? (
        <RecipeGridSkeleton count={6} />
      ) : isError ? (
        <ErrorMessage
          message="Couldn't load recipes."
          onRetry={() => refetch()}
        />
      ) : data.recipes.length === 0 ? (
        <p className="py-16 text-center text-stone-600">
          No recipes found{search && ` for “${search}”`}.
        </p>
      ) : (
        <div className={isPlaceholderData ? "opacity-60" : undefined}>
          <RecipeGrid recipes={data.recipes} />
        </div>
      )}

      {data && totalPages > 1 && (
        <nav
          aria-label="Pagination"
          className="flex items-center justify-center gap-4"
        >
          <button
            type="button"
            className={buttonClass}
            disabled={page <= 1}
            onClick={() => goToPage(page - 1)}
          >
            Previous
          </button>
          <span className="text-sm text-stone-600">
            Page {page} of {totalPages}
          </span>
          <button
            type="button"
            className={buttonClass}
            disabled={isPlaceholderData || page >= totalPages}
            onClick={() => goToPage(page + 1)}
          >
            Next
          </button>
        </nav>
      )}
    </div>
  );
}
