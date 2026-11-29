import { useQuery } from "@tanstack/react-query";
import { ArrowRight, Clock, Search, Star } from "lucide-react";
import type { SubmitEvent } from "react";
import { Link, useNavigate } from "react-router";
import { allRecipesQuery } from "../api/recipes.ts";
import ErrorMessage from "../components/ErrorMessage.tsx";
import Newsletter from "../components/Newsletter.tsx";
import RecipeGrid, {
  RecipeGridSkeleton,
} from "../components/Recipe/RecipeGrid.tsx";
import Skeleton from "../components/SkeletonLoading/Skeleton.tsx";
import Testimonials from "../components/Testimonials.tsx";
import { shuffle } from "../lib/shuffle.ts";
import EasySteps from "../components/EasySteps.tsx";

// Created once per page load, so a refresh gives new picks
const randomSeed = Math.floor(Math.random() * 2147483646) + 1;

const quickSearches = [
  "Pizza",
  "Chicken",
  "Salad",
  "Pasta",
  "Dessert",
  "Salad",
  "Vegetarian",
];

function SectionHeader({ title }: { title: string }) {
  return (
    <div className="mb-8 flex items-end justify-between gap-4">
      <h2 className="text-3xl font-bold tracking-tight">{title}</h2>
      <Link
        to="/recipes"
        className="inline-flex items-center gap-2 rounded-full border border-stone-200 bg-white px-4 py-2 text-sm font-medium hover:border-orange-300 hover:text-orange-700"
      >
        View all
        <ArrowRight aria-hidden="true" className="size-4" />
      </Link>
    </div>
  );
}

export default function HomePage() {
  const navigate = useNavigate();
  const { data, isPending, isError, refetch } = useQuery(allRecipesQuery);

  const byRating = [...(data?.recipes ?? [])].sort(
    (a, b) => b.rating - a.rating,
  );
  const topRated = byRating.slice(0, 3);
  // Random picks skip the top rated, so no recipe appears twice
  const [featured, ...recommended] = shuffle(
    byRating.slice(3),
    randomSeed,
  ).slice(0, 4);

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const q = String(new FormData(event.currentTarget).get("q") ?? "").trim();
    navigate(q ? `/recipes?${new URLSearchParams({ q })}` : "/recipes");
  }

  return (
    <div className="space-y-20">
      {/* Hero */}
      <section className="grid items-center gap-10 py-4 lg:grid-cols-2 lg:py-12">
        <div>
          <h1 className="text-5xl leading-[1.05] font-extrabold tracking-tighter text-balance sm:text-6xl lg:text-7xl">
            What are you cooking tonight?
          </h1>
          <p className="mt-6 max-w-md text-lg text-stone-600">
            Search recipes from around the world and cook them step by step.
          </p>

          <form
            role="search"
            onSubmit={handleSubmit}
            className="mt-8 flex max-w-lg items-center gap-2 rounded-full border border-stone-200 bg-white p-2 pl-5 shadow-xl shadow-orange-900/5 focus-within:border-orange-500"
          >
            <Search
              aria-hidden="true"
              className="size-5 shrink-0 text-stone-400"
            />
            <input
              type="search"
              name="q"
              placeholder="Try “biryani”"
              aria-label="Search recipes"
              className="w-full min-w-0 bg-transparent py-2 outline-none"
            />
            <button
              type="submit"
              className="rounded-full bg-orange-600 px-6 py-3 text-sm font-semibold text-white hover:bg-orange-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600"
            >
              Search
            </button>
          </form>

          <ul
            aria-label="Popular searches"
            className="mt-5 flex flex-wrap gap-2"
          >
            {quickSearches.map((term) => (
              <li key={term}>
                <Link
                  to={`/recipes?q=${term}`}
                  className="block rounded-full bg-stone-200/60 px-4 py-1.5 text-sm font-medium text-stone-700 hover:bg-orange-100 hover:text-orange-800"
                >
                  {term}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {isPending && (
          <Skeleton className="aspect-square w-full rounded-[2.5rem]" />
        )}
        {featured && (
          <Link
            to={`/recipes/${featured.id}`}
            state={{ from: "/" }}
            className="group relative block aspect-square overflow-hidden rounded-[2.5rem] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-600"
          >
            <img
              src={featured.image}
              alt=""
              className="size-full object-cover transition duration-500 group-hover:scale-105 motion-reduce:transition-none"
            />
            <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-4 rounded-3xl bg-white/90 p-5 backdrop-blur">
              <div>
                <p className="text-lg font-bold">{featured.name}</p>
                <p className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-stone-600">
                  <span className="flex items-center gap-1.5">
                    <Star
                      aria-hidden="true"
                      className="size-4 fill-amber-400 text-amber-400"
                    />
                    {featured.rating.toFixed(1)} rating
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock aria-hidden="true" className="size-4" />
                    {featured.prepTimeMinutes + featured.cookTimeMinutes} min
                  </span>
                </p>
              </div>
              <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-stone-900 text-white transition group-hover:bg-orange-600">
                <ArrowRight aria-hidden="true" className="size-5" />
              </span>
            </div>
          </Link>
        )}
      </section>

      {/* Features */}
      <EasySteps />

      {/* Recommended and top rated */}
      {isError ? (
        <ErrorMessage
          message="Couldn't load recipes."
          onRetry={() => refetch()}
        />
      ) : (
        <>
          <section>
            <SectionHeader title="Recommended recipes" />
            {isPending ? (
              <RecipeGridSkeleton count={3} />
            ) : (
              <RecipeGrid recipes={recommended} />
            )}
          </section>

          <section>
            <SectionHeader title="Top-rated recipes" />
            {isPending ? (
              <RecipeGridSkeleton count={3} />
            ) : (
              <RecipeGrid recipes={topRated} />
            )}
          </section>
        </>
      )}

      <Testimonials />
      <Newsletter />
    </div>
  );
}
