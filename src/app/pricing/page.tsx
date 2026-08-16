import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, Sparkles } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { SectionHeading } from "@/components/section-heading";
import { FaqAccordion } from "@/components/faq-accordion";
import { CtaBand } from "@/components/cta-band";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Transparent pricing for sports equipment repair from GameReady Equipment Repair: bat & glove repair, restringing, bike tune-ups, golf club repair and team maintenance contracts. Firm quotes, no surprises.",
};

const plans = [
  {
    name: "Single Repair",
    price: "$35",
    unit: "from, per piece",
    features: [
      "Bat & glove repair from $35",
      "Racket restringing from $45",
      "Bike tune-ups from $60",
      "Golf re-grips from $25",
      "Helmet & gear refurbishment from $30",
      "90-day workmanship guarantee",
    ],
    cta: "Get a quote",
    featured: false,
  },
  {
    name: "Team Contract",
    price: "$150",
    unit: "from, per month",
    features: [
      "Flat-rate pricing per program",
      "Priority same-week repair windows",
      "Pre- and mid-season check-ups",
      "Helmet & gear recertification",
      "Documented maintenance records",
      "Dedicated account contact",
    ],
    cta: "Protect your season",
    featured: true,
  },
  {
    name: "Pickup & Delivery",
    price: "$0",
    unit: "free, local",
    features: [
      "Free pickup and delivery",
      "Scheduled route days for schools",
      "After-hours secure drop-off locker",
      "Same-week turnaround guarantee",
      "Text updates at every step",
      "Serving Springfield & beyond",
    ],
    cta: "Book a pickup",
    featured: false,
  },
];

export default function PricingPage() {
  return (
    <>
      <section className="px-4 pb-8 pt-36 sm:pt-40">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="Pricing"
            title="Honest numbers, firm quotes"
            subtitle="No hourly surprises, no vague ranges. We inspect your gear, then give you a firm written price before any work begins."
          />
        </div>
      </section>

      <section className="px-4 py-10 sm:py-14">
        <div className="mx-auto max-w-6xl">
          <Stagger className="grid gap-6 lg:grid-cols-3" stagger={0.09}>
            {plans.map((p) => (
              <StaggerItem key={p.name} className="h-full">
                <div
                  className={cn(
                    "glass-card relative flex h-full flex-col rounded-3xl p-8",
                    p.featured && "border-accent/60 shadow-xl shadow-primary/10"
                  )}
                >
                  {p.featured ? (
                    <span className="absolute -top-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-accent px-4 py-1.5 text-xs font-bold text-accent-foreground shadow-md">
                      <Sparkles className="size-3.5" /> Most popular
                    </span>
                  ) : null}
                  <h2 className="font-display text-xl font-bold text-foreground">{p.name}</h2>
                  <p className="mt-4">
                    <span className="font-display text-4xl font-bold text-primary">{p.price}</span>
                    <span className="ml-2 text-sm text-muted-foreground">{p.unit}</span>
                  </p>
                  <ul className="mt-6 flex-1 space-y-3">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-sm text-foreground/80">
                        <Check className="mt-0.5 size-4 shrink-0 text-accent" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/contact"
                    className={cn(
                      buttonVariants({ size: "lg" }),
                      "mt-8 w-full rounded-full",
                      p.featured ? "btn-gradient" : "glass border-primary/20 text-primary"
                    )}
                  >
                    {p.cta} <ArrowRight className="size-4" />
                  </Link>
                </div>
              </StaggerItem>
            ))}
          </Stagger>

          <Reveal className="mt-12">
            <div className="glass-card rounded-3xl p-8 text-center">
              <h3 className="font-display text-2xl font-bold text-foreground">
                Need something custom? Tell us about it.
              </h3>
              <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                Odd-size bats, vintage rackets, full-fleet overhauls, multi-sport district
                programs — if it can be repaired, we will quote it. Custom jobs get a
                written estimate within one business day.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="px-4 py-14">
        <div className="mx-auto max-w-3xl">
          <SectionHeading
            eyebrow="Pricing questions"
            title="What affects your final price"
          />
          <Reveal className="mt-10">
            <FaqAccordion />
          </Reveal>
        </div>
      </section>

      <CtaBand
        title="Want a firm number for your gear?"
        subtitle="Send us a few details and a photo if you have one — we will respond with a written quote, typically within one business day."
      />
    </>
  );
}
