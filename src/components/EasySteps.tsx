import { Flame, ListChecks, ShoppingBasket, Utensils } from "lucide-react";

const steps = [
  {
    icon: Flame,
    title: "Plan your meal",
    text: "Check cooking time, servings and calories first.",
  },
  {
    icon: ShoppingBasket,
    title: "Know what to buy",
    text: "Every recipe lists its ingredients up front.",
  },
  {
    icon: ListChecks,
    title: "Follow along",
    text: "Numbered steps take you from prep to plate.",
  },
  {
    icon: Utensils,
    title: "Serve and enjoy",
    text: "Plate your dish and share it while it's fresh.",
  },
];

export default function EasySteps() {
  return (
    <section aria-labelledby="steps-title">
      {/* Title centred between two solid lines */}
      <div className="mb-10 flex items-center gap-4">
        <span aria-hidden="true" className="h-px flex-1 bg-stone-300" />
        <h2
          id="steps-title"
          className="text-center text-2xl font-bold tracking-tight sm:text-3xl"
        >
          Four Easy Steps
        </h2>
        <span aria-hidden="true" className="h-px flex-1 bg-stone-300" />
      </div>

      <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map(({ icon: Icon, title, text }) => (
          <li key={title} className="flex flex-col items-center text-center">
            <span className="flex size-14 items-center justify-center rounded-2xl bg-orange-100 text-orange-700">
              <Icon aria-hidden="true" className="size-7" />
            </span>
            <h3 className="mt-4 font-semibold">{title}</h3>
            <p className="mt-1 max-w-56 text-sm text-stone-600">{text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
