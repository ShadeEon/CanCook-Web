import { BookOpen, ChefHat, Heart, Search } from "lucide-react";
import { Link } from "react-router";
import PageHeader from "../components/PageHeader.tsx";

const values = [
  {
    icon: BookOpen,
    title: "Clear recipes",
    text: "Ingredients up front and numbered steps, so nothing is a surprise.",
  },
  {
    icon: Search,
    title: "Easy to find",
    text: "Search by name and browse the full collection page by page.",
  },
  {
    icon: Heart,
    title: "Made for home cooks",
    text: "Cooking time, servings and calories help you plan before you start.",
  },
];

export default function AboutPage() {
  return (
    <div className="space-y-20">
      <PageHeader
        title="About us"
        description="CanCook helps you find a dish and cook it, one step at a time."
      />

      <section className="mx-auto max-w-2xl space-y-4 text-lg text-stone-600">
        <h2 className="flex items-center gap-3 text-3xl font-bold tracking-tight text-stone-900">
          <ChefHat aria-hidden="true" className="size-7 text-orange-600" />
          Our story
        </h2>
        <p>
          CanCook is a recipe site built for people who want to know what to
          cook tonight. Every recipe shows how long it takes, how many it serves
          and what you need to buy.
        </p>
        <p>
          Recipe data comes from the DummyJSON sample API, so the dishes are
          sample content for now.
        </p>
      </section>

      <section aria-labelledby="values-title">
        <div className="mb-10 flex items-center gap-4">
          <span aria-hidden="true" className="h-px flex-1 bg-stone-300" />
          <h2
            id="values-title"
            className="text-2xl font-bold tracking-tight sm:text-3xl"
          >
            What we care about
          </h2>
          <span aria-hidden="true" className="h-px flex-1 bg-stone-300" />
        </div>
        <ul className="grid gap-6 md:grid-cols-3">
          {values.map(({ icon: Icon, title, text }) => (
            <li
              key={title}
              className="rounded-3xl border border-stone-200 bg-white p-6"
            >
              <span className="flex size-12 items-center justify-center rounded-2xl bg-orange-100 text-orange-700">
                <Icon aria-hidden="true" className="size-6" />
              </span>
              <h3 className="mt-4 text-lg font-semibold">{title}</h3>
              <p className="mt-1 text-stone-600">{text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-[2.5rem] bg-stone-900 px-6 py-16 text-center text-white">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Ready to cook?
        </h2>
        <Link
          to="/recipes"
          className="mt-8 inline-block rounded-full bg-orange-500 px-8 py-3 font-semibold text-stone-950 hover:bg-orange-400"
        >
          Browse recipes
        </Link>
      </section>
    </div>
  );
}
