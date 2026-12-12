import { useQuery } from "@tanstack/react-query";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { allRecipesQuery } from "../api/recipes.ts";
import EasySteps from "../components/EasySteps.tsx";
import ErrorMessage from "../components/ErrorMessage.tsx";
import Newsletter from "../components/Newsletter.tsx";
import { RecipeMeta } from "../components/Recipe/RecipeCard.tsx";
import RecipeGrid, {
  RecipeGridSkeleton,
} from "../components/Recipe/RecipeGrid.tsx";
import Skeleton from "../components/SkeletonLoading/Skeleton.tsx";
import Testimonials from "../components/Testimonials.tsx";
import { shuffle } from "../lib/shuffle.ts";
import { totalTime } from "../lib/recipe.ts";

// Created once per page load, so a refresh gives new picks
const randomSeed = Math.floor(Math.random() * 2147483646) + 1;

const mealOrder = [
  "Breakfast",
  "Lunch",
  "Dinner",
  "Snack",
  "Dessert",
  "Appetizer",
  "Side Dish",
  "Beverage",
];
const mealRank = (meal: string) => {
  const index = mealOrder.indexOf(meal);
  return index === -1 ? mealOrder.length : index;
};

function SectionHeader({ title }: { title: string }) {
  return (
    <div className="mb-8 flex items-end justify-between gap-4 border-b-2 border-stone-900 pb-3">
      <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{title}</h2>
      <Link
        to="/recipes"
        className="flex shrink-0 items-center gap-1 text-sm font-semibold text-orange-700 hover:underline"
      >
        View all
        <ArrowRight aria-hidden="true" className="size-4" />
      </Link>
    </div>
  );
}

export default function HomePage() {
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
  const quick = byRating
    .filter((recipe) => recipe.id !== featured?.id && totalTime(recipe) <= 30)
    .slice(0, 4);
  const meals = [...new Set(byRating.flatMap((recipe) => recipe.mealType))]
    .sort((a, b) => mealRank(a) - mealRank(b))
    .map((name) => ({
      name,
      image: byRating.find((recipe) => recipe.mealType.includes(name))!.image,
    }));

  return (
    <div className="space-y-16">
      <section aria-labelledby="hero-title">
        <h1
          id="hero-title"
          className="max-w-2xl text-4xl leading-tight font-bold tracking-tight text-balance sm:text-6xl"
        >
          What are you cooking tonight?
        </h1>
        <p className="mt-4 max-w-xl text-lg text-stone-600">
          Recipes from around the world, with ingredients and step-by-step
          instructions.
        </p>

        <div className="mt-10 grid gap-10 lg:grid-cols-3">
          {isPending && (
            <div className="lg:col-span-2">
              <Skeleton className="aspect-16/10 rounded-xl" />
            </div>
          )}
          {featured && (
            <Link
              to={`/recipes/${featured.id}`}
              state={{ from: "/" }}
              className="group block lg:col-span-2"
            >
              <div className="aspect-16/10 overflow-hidden rounded-xl bg-stone-100">
                <img
                  src={featured.image}
                  alt=""
                  className="size-full object-cover transition duration-500 group-hover:scale-105 motion-reduce:transition-none"
                />
              </div>
              <p className="mt-4 text-sm font-semibold text-orange-700">
                Featured · {featured.cuisine}
              </p>
              <h2 className="mt-1 text-3xl font-bold tracking-tight group-hover:underline sm:text-4xl">
                {featured.name}
              </h2>
              <p className="mt-2 text-stone-600">
                Made with{" "}
                {featured.ingredients.slice(0, 3).join(", ").toLowerCase()} and
                more.
              </p>
              <div className="mt-3">
                <RecipeMeta recipe={featured} />
              </div>
            </Link>
          )}

          {quick.length > 0 && (
            <aside aria-labelledby="quick-title">
              <h2
                id="quick-title"
                className="border-b-2 border-stone-900 pb-2 text-xl font-bold"
              >
                Ready in 30 minutes
              </h2>
              <ul className="divide-y divide-stone-200">
                {quick.map((recipe) => (
                  <li key={recipe.id}>
                    <Link
                      to={`/recipes/${recipe.id}`}
                      state={{ from: "/" }}
                      className="group flex gap-4 py-4"
                    >
                      <img
                        src={recipe.image}
                        alt=""
                        loading="lazy"
                        className="size-24 shrink-0 rounded-lg object-cover"
                      />
                      <div className="space-y-1">
                        <h3 className="leading-snug font-bold group-hover:underline">
                          {recipe.name}
                        </h3>
                        <RecipeMeta recipe={recipe} />
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </aside>
          )}
        </div>
      </section>

      <EasySteps />

      <section aria-labelledby="meals-title">
        <h2
          id="meals-title"
          className="mb-8 border-b-2 border-stone-900 pb-3 text-2xl font-bold tracking-tight sm:text-3xl"
        >
          Browse by meal
        </h2>
        <ul className="flex gap-6 overflow-x-auto pb-2">
          {isPending
            ? Array.from({ length: 6 }, (_, index) => (
                <li key={index} className="shrink-0">
                  <Skeleton className="size-28 rounded-full" />
                </li>
              ))
            : meals.map((meal) => (
                <li key={meal.name} className="shrink-0">
                  <Link
                    to={`/recipes?${new URLSearchParams({ meal: meal.name })}`}
                    className="group flex w-28 flex-col items-center gap-3 text-center"
                  >
                    <img
                      src={meal.image}
                      alt=""
                      loading="lazy"
                      className="size-28 rounded-full object-cover transition group-hover:scale-105 motion-reduce:transition-none"
                    />
                    <span className="font-semibold group-hover:text-orange-700">
                      {meal.name}
                    </span>
                  </Link>
                </li>
              ))}
        </ul>
      </section>

      {isError ? (
        <ErrorMessage
          message="Couldn't load recipes."
          onRetry={() => refetch()}
        />
      ) : (
        <>
          <section>
            <SectionHeader title="Recommended for you" />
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
