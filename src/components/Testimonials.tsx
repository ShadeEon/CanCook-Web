import { Quote } from "lucide-react";

// Placeholder content: replace with real quotes (with permission) before launch
const testimonials = [
  {
    quote:
      "I typed in chicken and garlic before dinner and found a 25-minute stir-fry that tasted better than takeout. No life-story preamble—just straight to cooking.",
    name: "Maya Lin",
    role: "Weeknight Home Cook",
    recipeTried: "Chicken Stir-Fry",
  },
  {
    quote:
      "As someone learning to cook in a small dorm kitchen, having exact prep times, servings, and numbered steps made my first homemade Margherita pizza come out crisp on the first try.",
    name: "Carlos Mendoza",
    role: "College Student",
    recipeTried: "Classic Margherita Pizza",
  },
  {
    quote:
      "Filtering by meal type and calories per serving saves me every Sunday when I plan lunches for the week. The ingredient lists are clean and easy to check off at the store.",
    name: "Hannah Alvarez",
    role: "Busy Parent of Two",
    recipeTried: "Mediterranean Quinoa Salad",
  },
];

export default function Testimonials() {
  return (
    <section aria-labelledby="testimonials-title">
      <h2 id="testimonials-title" className="text-3xl font-bold tracking-tight">
        What our cooks say
      </h2>
      <p className="mt-2 mb-8 text-sm text-stone-600">
        Stories from home cooks, students, and busy families using CanCook.
      </p>

      <div className="grid gap-6 md:grid-cols-3">
        {testimonials.map(({ quote, name, role, recipeTried }) => (
          <figure
            key={name}
            className="flex flex-col justify-between gap-6 rounded-3xl bg-orange-100/60 p-6"
          >
            <div className="space-y-4">
              <div className="flex flex-row items-center justify-between">
                <Quote aria-hidden="true" className="size-8 text-orange-600" />
                <span className="rounded-full bg-orange-600/10 px-3 py-1 text-xs font-medium text-orange-700">
                  {recipeTried}
                </span>
              </div>
              <blockquote className="text-lg text-stone-800">
                {quote}
              </blockquote>
            </div>
            <figcaption className="flex items-end justify-between gap-2">
              <div>
                <p className="font-semibold text-stone-900">{name}</p>
                <p className="text-sm text-stone-600">{role}</p>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
