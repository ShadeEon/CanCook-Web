import { Link } from "react-router";

export default function NotFoundPage() {
  return (
    <div className="py-24 text-center">
      <h1 className="text-3xl font-bold">Page not found</h1>
      <p className="mt-2 text-stone-600">
        We couldn't find what you were looking for.
      </p>
      <Link
        to="/recipes"
        className="mt-6 inline-block rounded-full bg-orange-600 px-6 py-2 font-medium text-white hover:bg-orange-700"
      >
        Browse recipes
      </Link>
    </div>
  );
}
