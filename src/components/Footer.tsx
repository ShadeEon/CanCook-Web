import { ChefHat, ExternalLink } from "lucide-react";
import { Link } from "react-router";

const columns = [
  {
    title: "Explore",
    links: [
      { label: "Home", to: "/" },
      { label: "All recipes", to: "/recipes" },
    ],
  },
  {
    title: "Popular searches",
    links: ["Pizza", "Chicken", "Salad", "Pasta"].map((term) => ({
      label: term,
      to: `/recipes?q=${term}`,
    })),
  },
];

const linkClass = "text-stone-600 hover:text-orange-700 hover:underline";

export default function Footer() {
  return (
    <footer className="mt-12 border-t border-stone-200 bg-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-2">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-2xl font-bold tracking-tight text-orange-600"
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
            <h2 className="font-semibold">{column.title}</h2>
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
        </div>
      </div>
    </footer>
  );
}
