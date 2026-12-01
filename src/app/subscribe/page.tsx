"use client";

import React, { useState } from "react";
import { Check, CheckCircle2 } from "lucide-react";

const PLANS = [
  {
    id: "digital-monthly",
    name: "Digital Reader",
    price: "৳199",
    period: "/ month",
    description: "Unlimited access to every desk, morning wire dispatches, and The Morgue archive.",
    features: [
      "Full access to all stories & regional bureaus",
      "Morning Wire email dispatch at 7:00 am",
      "Searchable archive back to 1991",
    ],
  },
  {
    id: "print-delivery",
    name: "Print Home Delivery + E-Paper",
    price: "৳1,800",
    period: "/ year",
    popular: true,
    description: "Morning doorstep broadsheet across Dhaka plus the complete page-for-page replica.",
    features: [
      "Morning doorstep print broadsheet (Dhaka Metro)",
      "Full 24-page E-Paper replica PDF & viewer",
      "Weekend Spotlight & Literary Supplements",
    ],
  },
];

export default function SubscribePage() {
  const [selectedPlan, setSelectedPlan] = useState("print-delivery");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.includes("@")) return;
    setSubmitted(true);
  };

  return (
    <div className="py-6 max-w-4xl">
      <div className="border-b-2 border-[var(--ink)] pb-5">
        <p className="font-mono-meta text-[11px] uppercase tracking-widest text-[var(--vermilion)]">
          Subscriptions &amp; Print
        </p>
        <h1 className="mt-1 font-masthead uppercase text-4xl sm:text-5xl text-[var(--ink)]">
          Home Delivery
        </h1>
        <p className="mt-2 font-editorial italic text-base text-[var(--ink-muted)]">
          Independent reporting from Dhaka and all 64 districts, sustained by readers.
        </p>
      </div>

      <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-2">
        {PLANS.map((plan) => {
          const isSelected = selectedPlan === plan.id;
          return (
            <div
              key={plan.id}
              className={`border p-6 flex flex-col justify-between ${
                isSelected
                  ? "border-2 border-[var(--ink)] bg-[var(--ink-wash)]"
                  : "border-[var(--rule)] bg-[var(--paper)]"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-editorial text-2xl font-bold text-[var(--ink)]">
                    {plan.name}
                  </h2>
                  {plan.popular && (
                    <span className="bg-[var(--vermilion)] px-2 py-0.5 font-mono-meta text-[10px] uppercase tracking-wider text-white">
                      Recommended
                    </span>
                  )}
                </div>
                <div className="mt-3 flex items-baseline gap-1.5">
                  <span className="font-masthead text-4xl text-[var(--ink)]">{plan.price}</span>
                  <span className="font-mono-meta text-xs text-[var(--ink-muted)]">
                    {plan.period}
                  </span>
                </div>
                <p className="mt-2 font-editorial text-sm text-[var(--ink-muted)]">
                  {plan.description}
                </p>
                <ul className="mt-4 space-y-2 font-editorial text-sm text-[var(--ink)]">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <Check
                        className="h-4 w-4 shrink-0 text-[var(--vermilion)] mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPlan(plan.id)}
                className={`mt-6 w-full py-2 font-mono-meta text-xs uppercase tracking-wider cursor-pointer ${
                  isSelected
                    ? "bg-[var(--ink)] text-[var(--paper)]"
                    : "border border-[var(--ink)] text-[var(--ink)] hover:bg-[var(--ink-wash)]"
                }`}
              >
                {isSelected ? "Selected" : "Choose Edition"}
              </button>
            </div>
          );
        })}
      </div>

      <div className="mt-7 border border-[var(--ink)] bg-[var(--ink-wash)] p-6">
        <h2 className="font-editorial text-xl font-bold text-[var(--ink)]">
          Register Your Delivery Pass
        </h2>
        {submitted ? (
          <div className="mt-4 flex items-start gap-3 border border-[var(--ink)] bg-[var(--paper)] p-4">
            <CheckCircle2 className="h-5 w-5 shrink-0 text-[var(--cobalt)] mt-0.5" aria-hidden="true" />
            <div className="font-editorial text-sm text-[var(--ink)]">
              <p className="font-bold">Thank you, {fullName}.</p>
              <p className="mt-0.5 text-[var(--ink-muted)]">
                Delivery registration for{" "}
                <strong className="text-[var(--ink)]">
                  {PLANS.find((p) => p.id === selectedPlan)?.name}
                </strong>{" "}
                has been noted for <span className="font-mono-meta text-xs">{email}</span>.
              </p>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3 sm:items-end">
            <div>
              <label htmlFor="sub-name" className="block font-mono-meta text-[11px] uppercase text-[var(--ink-muted)]">
                Full Name
              </label>
              <input
                id="sub-name"
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Rafiqul Islam"
                className="mt-1 w-full border border-[var(--ink)] bg-[var(--paper)] px-3 py-1.5 font-editorial text-sm text-[var(--ink)]"
              />
            </div>
            <div>
              <label htmlFor="sub-email" className="block font-mono-meta text-[11px] uppercase text-[var(--ink-muted)]">
                Email Address
              </label>
              <input
                id="sub-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="reader@example.com"
                className="mt-1 w-full border border-[var(--ink)] bg-[var(--paper)] px-3 py-1.5 font-editorial text-sm text-[var(--ink)]"
              />
            </div>
            <button
              type="submit"
              className="h-[34px] bg-[var(--vermilion)] px-5 font-mono-meta text-xs uppercase tracking-wider text-white hover:opacity-90 cursor-pointer"
            >
              Start Subscription
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
