import {
  ListChecks,
  Search,
  ShoppingBasket,
  UtensilsCrossed,
} from "lucide-react";
import { Link } from "react-router";
import PageHeader from "../components/PageHeader.tsx";

const services = [
  {
    icon: UtensilsCrossed,
    title: "Recipe collection",
    text: "Browse every recipe with photos, ratings, cuisine and difficulty.",
    to: "/recipes",
    cta: "Browse recipes",
  },
  {
    icon: Search,
    title: "Recipe search",
    text: "Look up a dish by name and share the results link with anyone.",
    to: "/recipes?q=pizza",
    cta: "Try a search",
  },
  {
    icon: ShoppingBasket,
    title: "Ingredient checklist",
    text: "Tick off ingredients as you gather them on any recipe page.",
    to: "/recipes",
    cta: "Pick a recipe",
  },
  {
    icon: ListChecks,
    title: "Step-by-step method",
    text: "Follow numbered instructions with prep and cook times up front.",
    to: "/recipes",
    cta: "Start cooking",
  },
];

export default function ServicesPage() {
  return (
    <div className="space-y-16">
      <PageHeader
        title="What we offer"
        description="Everything you need to pick a recipe and cook it."
      />

      <ul className="grid gap-6 md:grid-cols-2">
        {services.map(({ icon: Icon, title, text, to, cta }) => (
          <li
            key={title}
            className="flex flex-col items-start rounded-3xl border border-stone-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg motion-reduce:transition-none"
          >
            <span className="flex size-12 items-center justify-center rounded-2xl bg-orange-100 text-orange-700">
              <Icon aria-hidden="true" className="size-6" />
            </span>
            <h2 className="mt-4 text-xl font-bold">{title}</h2>
            <p className="mt-1 flex-1 text-stone-600">{text}</p>
            <Link
              to={to}
              className="mt-5 rounded-full bg-orange-600 px-5 py-2 text-sm font-semibold text-white hover:bg-orange-700"
            >
              {cta}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
