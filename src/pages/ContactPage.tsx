import { CircleCheck, Send } from "lucide-react";
import { useState } from "react";
import type { SubmitEvent } from "react";
import PageHeader from "../components/PageHeader.tsx";

const fieldClass =
  "mt-2 w-full rounded-2xl border border-stone-300 bg-white px-4 py-3 outline-none focus:border-orange-500";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    // TODO: send the message to your email or backend service here
    setSubmitted(true);
  }

  return (
    <div className="space-y-12">
      <PageHeader
        title="Contact us"
        description="Questions or recipe ideas? Send us a message."
      />

      <div className="mx-auto max-w-xl rounded-3xl border border-stone-200 bg-white p-6 sm:p-8">
        {submitted ? (
          <div aria-live="polite" className="py-8 text-center">
            <CircleCheck
              aria-hidden="true"
              className="mx-auto size-12 text-orange-600"
            />
            <h2 className="mt-4 text-2xl font-bold">Form works</h2>
            <p className="mt-2 text-stone-600">
              This is a demo form, so your message wasn't sent.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <p className="text-sm text-stone-500">
              This is a demo form, so nothing is sent or saved.
            </p>
            <label className="block font-medium">
              Name
              <input
                type="text"
                name="name"
                required
                autoComplete="name"
                className={fieldClass}
              />
            </label>
            <label className="block font-medium">
              Email
              <input
                type="email"
                name="email"
                required
                autoComplete="email"
                className={fieldClass}
              />
            </label>
            <label className="block font-medium">
              Message
              <textarea
                name="message"
                required
                rows={5}
                className={fieldClass}
              />
            </label>
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-full bg-orange-600 px-6 py-3 font-semibold text-white hover:bg-orange-700"
            >
              Send message
              <Send aria-hidden="true" className="size-4" />
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
