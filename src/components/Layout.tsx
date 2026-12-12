import { ChefHat, Menu, Search, X } from "lucide-react";
import { useState } from "react";
import type { SubmitEvent } from "react";
import {
  Link,
  NavLink,
  Outlet,
  ScrollRestoration,
  useNavigate,
} from "react-router";
import Footer from "./Footer";

const navItems = [
  { to: "/", label: "Home", end: true },
  { to: "/recipes", label: "Recipes" },
  { to: "/services", label: "Services" },
  { to: "/about", label: "About Us" },
  { to: "/contact", label: "Contact Us" },
];

const browseLinks = [
  { label: "Breakfast", to: "/recipes?meal=Breakfast" },
  { label: "Lunch", to: "/recipes?meal=Lunch" },
  { label: "Dinner", to: "/recipes?meal=Dinner" },
  { label: "Snack", to: "/recipes?meal=Snack" },
  { label: "Dessert", to: "/recipes?meal=Dessert" },
  { label: "Top rated", to: "/recipes?sort=rating" },
  { label: "Quick meals", to: "/recipes?sort=quick" },
];

const navClass = ({ isActive }: { isActive: boolean }) =>
  `border-b-2 py-1 text-sm font-semibold transition-colors ${
    isActive
      ? "border-orange-600 text-stone-900"
      : "border-transparent text-stone-600 hover:text-stone-900"
  }`;

function SearchForm({
  className = "",
  onDone,
}: {
  className?: string;
  onDone?: () => void;
}) {
  const navigate = useNavigate();

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const q = String(new FormData(event.currentTarget).get("q") ?? "").trim();
    navigate(q ? `/recipes?${new URLSearchParams({ q })}` : "/recipes");
    onDone?.();
  }

  return (
    <form
      role="search"
      onSubmit={handleSubmit}
      className={`flex items-center gap-2 rounded-full bg-stone-100 px-4 focus-within:ring-2 focus-within:ring-orange-600 ${className}`}
    >
      <Search aria-hidden="true" className="size-4 shrink-0 text-stone-500" />
      <input
        type="search"
        name="q"
        placeholder="Search recipes"
        aria-label="Search recipes"
        className="w-full min-w-0 bg-transparent py-2 text-sm outline-none"
      />
    </form>
  );
}

export default function Layout() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <div className="flex min-h-screen flex-col bg-white text-stone-900">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:z-30 focus:bg-white focus:px-4 focus:py-2"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-20 border-b border-stone-200 bg-white print:hidden">
        <div className="mx-auto flex max-w-6xl items-center gap-6 px-4 py-3">
          <Link
            to="/"
            onClick={close}
            className="font-display flex items-center gap-1.5 text-3xl font-bold tracking-tight text-orange-600"
          >
            <ChefHat aria-hidden="true" className="size-7" />
            CanCook
          </Link>

          <SearchForm className="hidden max-w-xs flex-1 lg:flex" />

          <nav
            aria-label="Main"
            className="ml-auto hidden items-center gap-6 lg:flex"
          >
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={navClass}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
            className="ml-auto rounded-full p-2 hover:bg-stone-100 lg:hidden"
          >
            {open ? (
              <X aria-hidden="true" className="size-6" />
            ) : (
              <Menu aria-hidden="true" className="size-6" />
            )}
          </button>
        </div>

        <div className="border-t border-stone-100">
          <nav
            aria-label="Browse recipes"
            className="mx-auto flex max-w-6xl gap-6 overflow-x-auto px-4 py-2 text-sm"
          >
            {browseLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="shrink-0 text-stone-600 hover:text-orange-700"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        {open && (
          <div
            id="mobile-menu"
            className="border-t border-stone-200 px-4 py-4 lg:hidden"
          >
            <SearchForm onDone={close} />
            <nav aria-label="Mobile" className="mt-4 flex flex-col">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onClick={close}
                  className={({ isActive }) =>
                    `border-b border-stone-100 py-3 text-lg font-semibold ${
                      isActive ? "text-orange-700" : "text-stone-900"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
          </div>
        )}
      </header>

      <main id="main" className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
        <Outlet />
      </main>

      <Footer />
      <ScrollRestoration />
    </div>
  );
}
