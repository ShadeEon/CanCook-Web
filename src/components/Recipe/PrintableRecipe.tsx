import type { Recipe } from "../../api/recipes.ts";
import { totalTime } from "../../lib/recipe.ts";

// Only visible when printing. On screen it stays hidden.
export default function PrintableRecipe({ recipe }: { recipe: Recipe }) {
  const facts = [
    { label: "Prep", value: `${recipe.prepTimeMinutes} min` },
    { label: "Cook", value: `${recipe.cookTimeMinutes} min` },
    { label: "Total", value: `${totalTime(recipe)} min` },
    { label: "Servings", value: recipe.servings },
    { label: "Calories", value: recipe.caloriesPerServing },
  ];

  return (
    <div className="hidden text-black print:block">
      <p className="font-display text-lg font-bold text-orange-600">CanCook</p>

      <header className="mt-4 flex items-start gap-6 border-b-2 border-black pb-5">
        <div className="flex-1">
          <h1 className="text-4xl leading-tight font-bold">{recipe.name}</h1>
          <p className="mt-2 text-sm">
            {recipe.cuisine} · {recipe.mealType.join(", ")} ·{" "}
            {recipe.difficulty}
          </p>
          <p className="mt-1 text-sm">
            Rated {recipe.rating.toFixed(1)} from {recipe.reviewCount} reviews
          </p>
        </div>
        <img
          src={recipe.image}
          alt=""
          className="h-36 w-48 shrink-0 rounded object-cover"
        />
      </header>

      <dl className="grid grid-cols-5 border-b border-black py-4 text-center">
        {facts.map(({ label, value }) => (
          <div key={label}>
            <dt className="text-xs">{label}</dt>
            <dd className="font-bold">{value}</dd>
          </div>
        ))}
      </dl>

      <section className="mt-6 break-inside-avoid">
        <h2 className="text-2xl font-bold">Ingredients</h2>
        <ul className="mt-3 columns-2 gap-8">
          {recipe.ingredients.map((ingredient, index) => (
            <li
              key={index}
              className="flex break-inside-avoid items-start gap-2 py-1 text-sm"
            >
              {/* Empty box to tick with a pen */}
              <span
                aria-hidden="true"
                className="mt-0.5 size-3.5 shrink-0 border border-black"
              />
              {ingredient}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-6">
        <h2 className="text-2xl font-bold">Instructions</h2>
        <ol className="mt-3 space-y-3">
          {recipe.instructions.map((step, index) => (
            <li key={index} className="flex break-inside-avoid gap-3">
              <span className="font-display w-6 shrink-0 text-xl leading-tight font-bold">
                {index + 1}
              </span>
              <p className="leading-relaxed">{step}</p>
            </li>
          ))}
        </ol>
      </section>

      <footer className="mt-8 border-t border-stone-400 pt-3 text-xs text-stone-600">
        Printed from CanCook · {window.location.href}
      </footer>
    </div>
  );
}
