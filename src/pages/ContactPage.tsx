import { ChevronDown, CircleCheck, Send } from "lucide-react";
import { useState } from "react";
import type { SubmitEvent } from "react";
import contactImage from "../assets/contact.jpg";
import PageHeader from "../components/PageHeader.tsx";

const fieldClass =
  "mt-2 w-full rounded-xl border border-stone-300 bg-white px-4 py-3 outline-none focus:border-orange-600 focus:ring-2 focus:ring-orange-600/20";

const selectClass =
  "w-full appearance-none rounded-xl border border-stone-300 bg-white py-3 pr-11 pl-4 outline-none focus:border-orange-600 focus:ring-2 focus:ring-orange-600/20";

const labelClass = "block font-medium";

const topics = ["Question", "Recipe idea", "Feedback", "Something else"];

function Required() {
  return (
    <span className="ml-1 text-sm font-normal text-stone-500">(Required)</span>
  );
}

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

      <div className="grid overflow-hidden rounded-2xl border border-stone-200 bg-white lg:grid-cols-2">
        {/* Photo */}
        <div className="relative min-h-72 bg-orange-100 lg:min-h-full">
          <img
            src={contactImage}
            alt=""
            className="absolute inset-0 size-full object-cover"
          />
          <div className="absolute inset-x-4 bottom-4 rounded-xl bg-white/90 p-4 backdrop-blur">
            <p className="font-display text-lg font-bold">
              We'd love to hear from you
            </p>
            <p className="text-sm text-stone-600">
              Questions, recipe ideas or feedback are all welcome.
            </p>
          </div>
        </div>

        {/* Form */}
        <div className="p-6 sm:p-10">
          {submitted ? (
            <div
              aria-live="polite"
              className="flex h-full flex-col items-center justify-center py-8 text-center"
            >
              <CircleCheck
                aria-hidden="true"
                className="size-14 text-orange-600"
              />
              <h2 className="mt-4 text-3xl font-bold">Message Sent!</h2>
              <p className="mt-2 max-w-sm text-stone-600">
                Thanks for your message! We'll get back to you soon.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-6 rounded-full border border-stone-300 px-6 py-2 font-semibold hover:bg-stone-100"
              >
                Send another message
              </button>
            </div>
          ) : (
            <>
              <h2 className="text-3xl font-bold tracking-tight">
                Send us a message
              </h2>
              <p className="mt-2 text-stone-600">
                We read every message and reply as soon as we can.
              </p>

              <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                <label className={labelClass}>
                  Name
                  <Required />
                  <input
                    type="text"
                    name="name"
                    required
                    autoComplete="name"
                    className={fieldClass}
                  />
                </label>
                <label className={labelClass}>
                  Email
                  <Required />
                  <input
                    type="email"
                    name="email"
                    required
                    autoComplete="email"
                    className={fieldClass}
                  />
                </label>
                <label className={labelClass}>
                  What is this about?
                  <div className="relative mt-2">
                    <select name="topic" className={selectClass}>
                      {topics.map((topic) => (
                        <option key={topic}>{topic}</option>
                      ))}
                    </select>
                    <ChevronDown
                      aria-hidden="true"
                      className="pointer-events-none absolute top-1/2 right-4 size-5 -translate-y-1/2 text-stone-500"
                    />
                  </div>
                </label>
                <label className={labelClass}>
                  Message
                  <Required />
                  <textarea
                    name="message"
                    required
                    rows={5}
                    className={fieldClass}
                  />
                </label>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-orange-600 px-8 py-3 font-semibold text-white hover:bg-orange-700"
                >
                  Send message
                  <Send aria-hidden="true" className="size-4" />
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
