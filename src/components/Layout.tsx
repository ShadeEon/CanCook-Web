import { BookOpen, ChefHat, House } from "lucide-react";
import { Link, NavLink, Outlet, ScrollRestoration } from "react-router";
import Footer from "./Footer";

const navClass = ({ isActive }: { isActive: boolean }) =>
  `flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium transition ${
    isActive
      ? "bg-orange-100 text-orange-800"
      : "text-stone-600 hover:text-stone-900"
  }`;

export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col bg-orange-50/40 text-stone-900">
      <header className="sticky top-0 z-10 border-b border-stone-200 bg-white/90 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <Link
            to="/"
            className="flex items-center gap-1 text-2xl font-bold tracking-tight text-orange-600"
          >
            <ChefHat aria-hidden="true" className="size-7" />
            CanCook
          </Link>
          <div className="flex gap-1">
            <NavLink to="/" end className={navClass}>
              <House aria-hidden="true" className="size-4" />
              Home
            </NavLink>
            <NavLink to="/recipes" className={navClass}>
              <BookOpen aria-hidden="true" className="size-4" />
              Recipes
            </NavLink>
          </div>
        </nav>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
        <Outlet />
      </main>

      <Footer />
      <ScrollRestoration />
    </div>
  );
}
