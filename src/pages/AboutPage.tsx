import { useQuery } from "@tanstack/react-query";
import { ArrowRight, BookOpen, Heart, Search } from "lucide-react";
import { Link } from "react-router";
import { allRecipesQuery } from "../api/recipes.ts";
import Skeleton from "../components/SkeletonLoading/Skeleton.tsx";
import { totalTime } from "../lib/recipe.ts";

const values = [
  {
    icon: BookOpen,
    title: "Clear recipes",
    text: "Ingredients up front and numbered steps, so nothing is a surprise.",
  },
  {
    icon: Search,
    title: "Easy to find",
    text: "Search by dish or ingredient, or browse by meal and cuisine.",
  },
  {
    icon: Heart,
    title: "Made for home cooks",
    text: "Cooking time, servings and calories help you plan before you start.",
  },
];

export default function AboutPage() {
  const { data, isPending } = useQuery(allRecipesQuery);
  const recipes = data?.recipes ?? [];

  // Real numbers from the recipe data
  const cuisineCounts = new Map<string, number>();
  for (const recipe of recipes) {
    cuisineCounts.set(
      recipe.cuisine,
      (cuisineCounts.get(recipe.cuisine) ?? 0) + 1,
    );
  }
  const cuisines = [...cuisineCounts].sort((a, b) => b[1] - a[1]);
  const mealTypes = new Set(recipes.flatMap((recipe) => recipe.mealType));
  const quickCount = recipes.filter((r) => totalTime(r) <= 30).length;

  const stats = [
    { label: "Recipes", value: recipes.length },
    { label: "Cuisines", value: cuisines.length },
    { label: "Meal types", value: mealTypes.size },
    { label: "Ready in 30 minutes or less", value: quickCount },
  ];

  const mosaic = [...recipes].sort((a, b) => b.rating - a.rating).slice(0, 4);

  return (
    <div className="space-y-20">
      <section
        aria-labelledby="about-title"
        className="grid items-center gap-12 lg:grid-cols-2"
      >
        <div>
          <h1
            id="about-title"
            className="text-5xl leading-[1.05] font-bold tracking-tight text-balance sm:text-6xl"
          >
            Cook something good tonight.
          </h1>
          <p className="mt-6 max-w-lg text-lg text-stone-600">
            CanCook is a recipe site for people who would rather cook than
            scroll. Every recipe shows what you need, how long it takes and what
            to do next.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/recipes"
              className="inline-flex items-center gap-2 rounded-full bg-orange-600 px-6 py-3 font-semibold text-white hover:bg-orange-700"
            >
              Browse recipes
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
            <Link
              to="/contact"
              className="rounded-full border border-stone-300 px-6 py-3 font-semibold hover:bg-stone-100"
            >
              Contact us
            </Link>
          </div>
        </div>

        {/* Photos of our top-rated recipes, the second column sits lower */}
        <div className="grid grid-cols-2 gap-4">
          {isPending
            ? [0, 1, 2, 3].map((index) => (
                <Skeleton
                  key={index}
                  className={`rounded-xl ${index % 2 === 0 ? "aspect-3/4" : "mt-8 aspect-square"}`}
                />
              ))
            : mosaic.map((recipe, index) => (
                <Link
                  key={recipe.id}
                  to={`/recipes/${recipe.id}`}
                  aria-label={recipe.name}
                  className={`group block overflow-hidden rounded-xl bg-stone-100 ${
                    index % 2 === 0 ? "aspect-3/4" : "mt-8 aspect-square"
                  }`}
                >
                  <img
                    src={recipe.image}
                    alt=""
                    className="size-full object-cover transition duration-500 group-hover:scale-105 motion-reduce:transition-none"
                  />
                </Link>
              ))}
        </div>
      </section>

      <section aria-label="CanCook in numbers">
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-stone-200 bg-stone-200 sm:grid-cols-4">
          {stats.map(({ label, value }) => (
            <div key={label} className="flex flex-col-reverse bg-white p-6">
              <dt className="mt-1 text-sm text-stone-600">{label}</dt>
              <dd className="font-display text-4xl font-bold text-orange-600">
                {isPending ? <Skeleton className="h-10 w-12 rounded" /> : value}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="values-title">
        <h2
          id="values-title"
          className="mb-8 border-b-2 border-stone-900 pb-3 text-2xl font-bold tracking-tight sm:text-3xl"
        >
          What we care about
        </h2>
        <ul className="grid gap-6 md:grid-cols-3">
          {values.map(({ icon: Icon, title, text }) => (
            <li
              key={title}
              className="rounded-xl border border-stone-200 bg-white p-6"
            >
              <span className="flex size-12 items-center justify-center rounded-xl bg-orange-100 text-orange-700">
                <Icon aria-hidden="true" className="size-6" />
              </span>
              <h3 className="mt-4 text-xl font-bold">{title}</h3>
              <p className="mt-1 text-stone-600">{text}</p>
            </li>
          ))}
        </ul>
      </section>

      {cuisines.length > 0 && (
        <section aria-labelledby="cuisines-title">
          <h2
            id="cuisines-title"
            className="mb-2 border-b-2 border-stone-900 pb-3 text-2xl font-bold tracking-tight sm:text-3xl"
          >
            Cuisines we cook
          </h2>
          <p className="mb-6 text-stone-600">Pick one to see its recipes.</p>
          <ul className="flex flex-wrap gap-3">
            {cuisines.map(([name, count]) => (
              <li key={name}>
                <Link
                  to={`/recipes?${new URLSearchParams({ cuisine: name })}`}
                  className="inline-flex items-center gap-2 rounded-full border border-stone-300 px-4 py-2 font-medium hover:border-orange-600 hover:text-orange-700"
                >
                  {name}
                  <span className="rounded-full bg-stone-100 px-2 py-0.5 text-xs text-stone-600">
                    {count}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section aria-label="About the recipe data" className="max-w-2xl">
        <p className="border-l-4 border-orange-600 pl-5 text-lg text-stone-600">
          Recipe data comes from the DummyJSON sample API, so the dishes are
          sample content for now.
        </p>
      </section>

      <section className="rounded-2xl bg-orange-700 px-6 py-14 text-center text-white">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Ready to cook?
        </h2>
        <p className="mx-auto mt-3 max-w-md text-orange-50">
          Pick a recipe, tick off the ingredients and follow along.
        </p>
        <Link
          to="/recipes"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-8 py-3 font-semibold text-orange-800 hover:bg-orange-50"
        >
          Browse recipes
          <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      </section>
    </div>
  );
}
