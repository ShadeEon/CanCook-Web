import { ArrowUp, ChefHat, ExternalLink } from "lucide-react";
import { Link } from "react-router";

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

const linkClass = "text-stone-600 hover:text-orange-700 hover:underline";

export default function Footer() {
  return (
    <footer className="mt-12 border-t-2 border-stone-900 bg-stone-50 print:hidden">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <Link
            to="/"
            className="font-display inline-flex items-center gap-1.5 text-3xl font-bold tracking-tight text-orange-600"
          >
            <ChefHat aria-hidden="true" className="size-7" />
            CanCook
          </Link>
          <p className="mt-4 max-w-sm text-stone-600">
            Find a dish, check the ingredients and cook it step by step.
          </p>
        </div>

        {columns.map((column) => (
          <nav key={column.title} aria-label={column.title}>
            <h2 className="text-lg font-bold">{column.title}</h2>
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

      <div className="border-t border-stone-200">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-6 text-sm text-stone-600 sm:flex-row">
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
            className="flex items-center gap-1.5 rounded-full border border-stone-300 bg-white px-4 py-2 font-medium hover:bg-stone-100"
          >
            Back to top
            <ArrowUp aria-hidden="true" className="size-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
