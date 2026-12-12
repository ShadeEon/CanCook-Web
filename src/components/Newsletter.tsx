import { CircleCheck, Mail, Send } from "lucide-react";
import { useState } from "react";
import type { SubmitEvent } from "react";

export default function Newsletter() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    // TODO: send the email to your newsletter service here
    setSubmitted(true);
  }

  return (
    <section
      aria-labelledby="newsletter-title"
      className="rounded-2xl bg-orange-700 px-6 py-14 text-center text-white"
    >
      <h2
        id="newsletter-title"
        className="text-3xl font-bold tracking-tight sm:text-4xl"
      >
        Get recipes in your inbox
      </h2>
      <p className="mx-auto mt-3 max-w-md text-orange-50">
        Subscribe for new dish ideas. This is a demo form, so nothing is sent or
        saved.
      </p>

      <div aria-live="polite" className="mx-auto mt-8 max-w-md">
        {submitted ? (
          <p className="flex items-center justify-center gap-2 font-semibold">
            <CircleCheck aria-hidden="true" className="size-5 shrink-0" />
            Form works. Your email wasn't saved.
          </p>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-3 sm:flex-row"
          >
            <label className="flex flex-1 items-center gap-2 rounded-full bg-white px-5 text-stone-900 focus-within:ring-2 focus-within:ring-white focus-within:ring-offset-2 focus-within:ring-offset-orange-700">
              <Mail
                aria-hidden="true"
                className="size-5 shrink-0 text-stone-500"
              />
              <span className="sr-only">Email address</span>
              <input
                type="email"
                name="email"
                required
                autoComplete="email"
                placeholder="you@example.com"
                className="w-full min-w-0 bg-transparent py-3 outline-none"
              />
            </label>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-stone-900 px-6 py-3 font-semibold text-white hover:bg-stone-800 focus-visible:outline-white"
            >
              Subscribe
              <Send aria-hidden="true" className="size-4" />
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
