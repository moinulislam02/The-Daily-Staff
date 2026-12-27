import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqSection } from "@/components/FaqSection";
import { SubscribeClient } from "@/components/SubscribeClient";
import { SITE_EMAIL, SITE_NAME } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Home Delivery & Digital Subscriptions",
  description:
    "Subscribe to The Daily Staff for digital reader access, the 7:00 am Morning Wire dispatch, and print broadsheet home delivery.",
  alternates: {
    canonical: "/subscribe",
  },
  openGraph: {
    title: `Home Delivery & Digital Subscriptions | ${SITE_NAME}`,
    description:
      "Subscribe to The Daily Staff for digital reader access, the 7:00 am Morning Wire dispatch, and print broadsheet home delivery.",
    url: "/subscribe",
    type: "website",
  },
};

const SUBSCRIPTION_FAQS = [
  {
    question: "What is included in a Digital Reader subscription?",
    answer:
      "Digital Reader includes full access to every English and Bangla news desk, regional bureau dispatches, the daily 7:00 am Morning Wire email briefing, and searchable access to The Morgue archive.",
  },
  {
    question: "Does Print Home Delivery also include digital and E-Paper access?",
    answer:
      "Yes. The annual Print Home Delivery + E-Paper plan includes morning doorstep broadsheet delivery across Dhaka Metro along with the full page-for-page E-Paper replica and weekend supplements.",
  },
  {
    question: "How do I update or cancel my subscription?",
    answer: `Write to our reader desk at ${SITE_EMAIL} with your registered email address and subscription plan, and our circulation team will process plan changes or cancellations promptly.`,
  },
];

export default function SubscribePage() {
  return (
    <div className="py-6 max-w-4xl">
      <Breadcrumbs
        className="mb-4"
        items={[
          { name: "Front Page", href: "/" },
          { name: "Home Delivery" },
        ]}
      />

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

      <SubscribeClient />

      <FaqSection
        items={SUBSCRIPTION_FAQS}
        heading="Subscription Questions"
        eyebrow="Circulation Desk"
      />
    </div>
  );
}
