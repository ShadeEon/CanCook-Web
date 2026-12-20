import { useQuery } from "@tanstack/react-query";
import {
  ArrowRight,
  Check,
  ListChecks,
  Printer,
  Search,
  ShoppingBasket,
  UtensilsCrossed,
} from "lucide-react";
import { Link } from "react-router";
import { allRecipesQuery } from "../api/recipes.ts";
import PageHeader from "../components/PageHeader.tsx";
import Skeleton from "../components/SkeletonLoading/Skeleton.tsx";

// A cta without "to" opens the recipe shown in that row's photo
const services = [
  {
    icon: UtensilsCrossed,
    title: "Recipe collection",
    text: "Browse every recipe with photos, ratings, cuisine and difficulty.",
    points: [
      "Filter by meal and cuisine",
      "Sort by rating or cooking time",
      "Page through the full collection",
    ],
    to: "/recipes",
    cta: "Browse recipes",
  },
  {
    icon: Search,
    title: "Recipe search",
    text: "Look up a dish by name or by an ingredient you already have.",
    points: [
      "Search dishes, cuisines and tags",
      "Find recipes by ingredient",
      "Share a search by copying the link",
    ],
    to: "/recipes?q=chicken",
    cta: "Try a search",
  },
  {
    icon: ShoppingBasket,
    title: "Ingredient checklist",
    text: "Tick off ingredients as you gather them on any recipe page.",
    points: [
      "Ticked items are crossed out",
      "The list stays in view while you read the steps on large screens",
    ],
    cta: "Try it on a recipe",
  },
  {
    icon: ListChecks,
    title: "Step-by-step method",
    text: "Follow numbered instructions with prep and cook times up front.",
    points: [
      "Prep, cook and total time at a glance",
      "Servings and calories per serving",
    ],
    cta: "Start cooking",
  },
  {
    icon: Printer,
    title: "Print any recipe",
    text: "Print a clean copy for the kitchen, or save it as a PDF.",
    points: [
      "Ingredients come with boxes to tick off by hand",
      "The saved PDF is named after the recipe",
      "Menus and extras are left out",
    ],
    cta: "Open a recipe to print",
  },
];

export default function ServicesPage() {
  const { data, isPending } = useQuery(allRecipesQuery);

  // Each row gets its own top-rated recipe photo
  const photos = [...(data?.recipes ?? [])]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, services.length);

  return (
    <div className="space-y-16">
      <PageHeader
        title="What we offer"
        description="Everything you need to pick a recipe, cook it and print it."
      />

      <ul className="space-y-16 lg:space-y-24">
        {services.map(({ icon: Icon, title, text, points, to, cta }, index) => {
          const photo = photos[index];

          return (
            <li
              key={title}
              className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14"
            >
              <div className={index % 2 === 1 ? "lg:order-2" : undefined}>
                {isPending ? (
                  <Skeleton className="aspect-4/3 rounded-xl" />
                ) : photo ? (
                  <img
                    src={photo.image}
                    alt=""
                    loading="lazy"
                    className="aspect-4/3 w-full rounded-xl object-cover"
                  />
                ) : (
                  <div className="flex aspect-4/3 items-center justify-center rounded-xl bg-orange-100 text-orange-300">
                    <Icon aria-hidden="true" className="size-16" />
                  </div>
                )}
              </div>

              <div>
                <span className="flex size-12 items-center justify-center rounded-xl bg-orange-100 text-orange-700">
                  <Icon aria-hidden="true" className="size-6" />
                </span>
                <h2 className="mt-4 text-3xl font-bold tracking-tight">
                  {title}
                </h2>
                <p className="mt-2 text-lg text-stone-600">{text}</p>

                <ul className="mt-5 space-y-2">
                  {points.map((point) => (
                    <li key={point} className="flex items-start gap-2">
                      <Check
                        aria-hidden="true"
                        className="mt-0.5 size-5 shrink-0 text-orange-600"
                      />
                      {point}
                    </li>
                  ))}
                </ul>

                {(to ?? photo) && (
                  <Link
                    to={to ?? `/recipes/${photo!.id}`}
                    className="mt-6 inline-flex items-center gap-2 rounded-full bg-orange-600 px-6 py-3 font-semibold text-white hover:bg-orange-700"
                  >
                    {cta}
                    <ArrowRight aria-hidden="true" className="size-4" />
                  </Link>
                )}
              </div>
            </li>
          );
        })}
      </ul>

      <section className="rounded-2xl bg-orange-700 px-6 py-14 text-center text-white">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Pick a recipe and start cooking
        </h2>
        <p className="mx-auto mt-3 max-w-md text-orange-50">
          The checklist, step-by-step method and print option are on every
          recipe.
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
