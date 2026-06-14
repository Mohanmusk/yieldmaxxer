"use client";

import { useState, FormEvent } from "react";
import { submitWaitlist } from "@/lib/submitWaitlist";
import { useToast } from "./ToastProvider";

export function CTASection() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const { showToast } = useToast();

  const validateEmail = (value: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      setError("Email is required");
      return;
    }
    if (!validateEmail(email)) {
      setError("Please enter a valid email address");
      return;
    }

    setSubmitting(true);
    setError("");

    const result = await submitWaitlist({ email: email.trim(), source: "cta" });

    setSubmitting(false);

    if (!result.success) {
      setError(result.errors?.email ?? result.error ?? "Something went wrong");
      return;
    }

    setEmail("");
    showToast(
      result.duplicate
        ? "You're already on the list — we'll be in touch soon."
        : "You're on the list! We'll be in touch soon."
    );
  };

  return (
    <section id="pricing" className="bg-gray-50">
      <div className="container-main section-pad text-center">
        <h2 className="mx-auto max-w-lg font-display text-[40px] leading-[1.15] tracking-[-0.5px] text-black">
          Stop paying for tokens.{" "}
          <span className="italic text-green">Start paying for results.</span>
        </h2>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="mx-auto mt-10 flex max-w-[420px] flex-col gap-2 sm:flex-row sm:items-start"
        >
          <div className="flex-1 text-left">
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) setError("");
              }}
              disabled={submitting}
              placeholder="you@company.com"
              className={`w-full rounded-sm border bg-white px-4 py-2.5 text-secondary text-black placeholder:text-gray-500 transition-colors focus:outline-none focus:ring-1 focus:ring-green disabled:opacity-60 ${
                error ? "border-red" : "border-gray-300"
              }`}
            />
            {error && (
              <p className="mt-1.5 text-[11px] text-red">{error}</p>
            )}
          </div>
          <button
            type="submit"
            disabled={submitting}
            className="shrink-0 rounded-sm bg-green px-5 py-2.5 text-secondary text-white transition-opacity duration-150 hover:opacity-85 disabled:opacity-60"
          >
            {submitting ? "Joining…" : "Join waitlist"}
          </button>
        </form>

        <p className="mt-6 text-[12px] text-gray-500">
          No credit card · No spam · Cancel anytime
        </p>
      </div>
    </section>
  );
}
