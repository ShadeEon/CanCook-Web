import { ArrowUp, ChefHat, ExternalLink, Search } from "lucide-react";
import type { SubmitEvent } from "react";
import { Link, useNavigate } from "react-router";

const columns = [
  {
    title: "Recipes",
    links: [
      { label: "Breakfast", to: "/recipes?meal=Breakfast" },
      { label: "Lunch", to: "/recipes?meal=Lunch" },
      { label: "Dinner", to: "/recipes?meal=Dinner" },
      { label: "Dessert", to: "/recipes?meal=Dessert" },
      { label: "Top rated", to: "/recipes?sort=rating" },
    ],
  },
  {
    title: "Explore",
    links: [
      { label: "Home", to: "/" },
      { label: "All recipes", to: "/recipes" },
      { label: "Services", to: "/services" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", to: "/about" },
      { label: "Contact Us", to: "/contact" },
    ],
  },
];

const linkClass = "text-stone-300 hover:text-white hover:underline";

export default function Footer() {
  const navigate = useNavigate();

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const q = String(new FormData(event.currentTarget).get("q") ?? "").trim();
    navigate(q ? `/recipes?${new URLSearchParams({ q })}` : "/recipes");
  }

  return (
    <footer className="mt-12 bg-stone-900 text-stone-300 print:hidden">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-14 sm:grid-cols-2 lg:grid-cols-5">
        <div className="sm:col-span-2">
          <Link
            to="/"
            className="font-display inline-flex items-center gap-1.5 text-3xl font-bold tracking-tight text-orange-400"
          >
            <ChefHat aria-hidden="true" className="size-8" />
            CanCook
          </Link>
          <p className="mt-4 max-w-sm text-lg text-stone-300">
            Find a dish, check the ingredients and cook it step by step.
          </p>

          <form
            role="search"
            onSubmit={handleSubmit}
            className="mt-6 flex max-w-sm items-center gap-2 rounded-full bg-white/10 px-4 focus-within:ring-2 focus-within:ring-orange-400"
          >
            <Search
              aria-hidden="true"
              className="size-4 shrink-0 text-stone-400"
            />
            <input
              type="search"
              name="q"
              placeholder="Search recipes"
              aria-label="Search recipes"
              className="w-full min-w-0 bg-transparent py-3 text-sm text-white outline-none placeholder:text-stone-400"
            />
          </form>
        </div>

        {columns.map((column) => (
          <nav key={column.title} aria-label={column.title}>
            <h2 className="text-lg font-bold text-white">{column.title}</h2>
            <ul className="mt-4 space-y-3 text-sm">
              {column.links.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-6 text-sm sm:flex-row">
          <p>© {new Date().getFullYear()} CanCook</p>
          <a
            href="https://dummyjson.com/docs/recipes"
            target="_blank"
            rel="noreferrer"
            className={`flex items-center gap-1.5 ${linkClass}`}
          >
            Recipe data from DummyJSON
            <ExternalLink aria-hidden="true" className="size-4" />
          </a>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-2 font-medium text-white hover:bg-white/10"
          >
            Back to top
            <ArrowUp aria-hidden="true" className="size-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
