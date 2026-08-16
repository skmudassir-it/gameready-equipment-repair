import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, ShieldCheck, Clock, HeartHandshake } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { SectionHeading } from "@/components/section-heading";
import { ServiceIcon } from "@/components/service-icon";
import { StatsStrip } from "@/components/stats-strip";
import { TestimonialSlider } from "@/components/testimonial-slider";
import { ProjectSlider } from "@/components/project-slider";
import { FaqAccordion } from "@/components/faq-accordion";
import { CtaBand } from "@/components/cta-band";
import { Badge } from "@/components/ui/badge";
import { services, testimonials } from "@/lib/services";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "GameReady Equipment Repair — Sports Equipment Repair, Springfield IL",
  description:
    "Pro-level sports equipment repair in Springfield, IL: bat & glove repair, racket restringing, bike tune-ups, golf club repair, helmet & gear refurbishment, team contracts and free pickup & delivery.",
};

const whyUs = [
  {
    icon: ShieldCheck,
    title: "Certified & insured",
    text: "Fully insured shop with factory-trained techs across bats, rackets, bikes, golf and safety gear.",
  },
  {
    icon: Clock,
    title: "48-hour turnaround",
    text: "Most repairs are done within two days — and team contracts get priority same-week windows.",
  },
  {
    icon: HeartHandshake,
    title: "Repair first, honest advice",
    text: "We fix what can be fixed. If it's truly done, we'll tell you straight and quote fairly.",
  },
  {
    icon: CheckCircle2,
    title: "90-day guarantee",
    text: "Every repair is backed by our workmanship guarantee — team bat & glove work for two seasons.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "GameReady Equipment Repair",
  description:
    "Sports equipment repair shop in Springfield, IL: bat & glove repair, racket restringing, bike tune-ups, golf club repair, helmet & gear refurbishment, team maintenance contracts and pickup & delivery.",
  url: "https://gameready-equipment-repair.amsitservices.com",
  telephone: "+1-555-412-0120",
  email: "hello@gameready-equipment-repair.amsitservices.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "47 Bench Press Court",
    addressLocality: "Springfield",
    addressRegion: "IL",
    postalCode: "62702",
    addressCountry: "US",
  },
  geo: { "@type": "GeoCoordinates", latitude: 39.7817, longitude: -89.6501 },
  openingHours: "Mo-Fr 08:00-18:00",
  priceRange: "$$",
  foundingDate: "2015",
  areaServed: "Springfield, IL and surrounding counties",
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "486",
  },
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <section className="relative px-4 pb-10 pt-36 sm:pt-40">
        <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2">
          <Reveal>
            <Badge className="glass border-accent/30 bg-white/60 px-3 py-1 text-xs font-semibold text-primary">
              Springfield, IL &bull; Free pickup & delivery
            </Badge>
            <h1 className="mt-5 font-display text-4xl font-bold leading-[1.08] tracking-tight text-foreground text-balance sm:text-5xl lg:text-6xl">
              Broken gear, benched athlete. <span className="text-primary">We fix that.</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
              GameReady Equipment Repair re-laces, restrings, tunes and refurbishes the
              equipment your game depends on — with a 48-hour turnaround and free pickup
              and delivery across Springfield.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact" className={cn(buttonVariants({ size: "lg" }), "btn-gradient rounded-full text-base")}>
                Get a Free Quote <ArrowRight className="size-4" />
              </Link>
              <Link
                href="/services"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "glass rounded-full border-primary/20 text-base text-primary"
                )}
              >
                Explore Services
              </Link>
            </div>
            <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-4">
              {[
                ["12,000+", "repairs completed"],
                ["300+", "teams served"],
                ["48hr", "avg. turnaround"],
              ].map(([v, l]) => (
                <div key={l}>
                  <dt className="sr-only">{l}</dt>
                  <dd className="font-display text-2xl font-bold text-primary">{v}</dd>
                  <dd className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    {l}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <Reveal delay={0.15} className="relative">
            <div className="glass-card relative overflow-hidden rounded-3xl p-2">
              <Image
                src="/images/hero-workshop.jpg"
                alt="GameReady workshop workbenches with bats, gloves and rackets laid out for repair"
                width={1024}
                height={640}
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="h-auto w-full rounded-2xl object-cover"
                priority
              />
              <div className="glass-strong absolute bottom-6 left-6 right-6 flex items-center gap-3 rounded-2xl px-5 py-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-accent/90 text-accent-foreground">
                  <i className="fa-solid fa-screwdriver-wrench text-lg" aria-hidden />
                </span>
                <p className="text-sm font-medium leading-snug text-foreground">
                  “Picked up Tuesday, re-laced and back for Thursday’s game. Unreal.”
                  <span className="mt-0.5 block text-xs text-muted-foreground">
                    — Coach Dan W., Riverton High
                  </span>
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <StatsStrip />

      {/* Services grid */}
      <section className="px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="What we do"
            title="Every piece of gear, game-ready"
            subtitle="Seven services covering bats, gloves, rackets, bikes, clubs, helmets and entire team inventories — one bench, one guarantee."
          />
          <Stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <StaggerItem key={s.slug}>
                <Link
                  href={`/services/${s.slug}`}
                  className="glass-card group flex h-full flex-col rounded-3xl p-7"
                >
                  <span className="flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-colors group-hover:bg-accent/90 group-hover:text-accent-foreground">
                    <ServiceIcon name={s.icon} className="size-6" />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-bold text-foreground">{s.name}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {s.description}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
                    Learn more <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Why us */}
      <section className="px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <Reveal className="order-2 lg:order-1">
              <div className="glass-card relative overflow-hidden rounded-3xl">
                <Image
                  src="/images/about-shop.jpg"
                  alt="Repair technician stitching a baseball glove at the GameReady workbench"
                  width={1024}
                  height={768}
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="h-auto w-full object-cover"
                />
              </div>
            </Reveal>
            <div className="order-1 lg:order-2">
              <SectionHeading
                align="left"
                eyebrow="Why GameReady"
                title="The bench your league calls first"
                subtitle="We have repaired tens of thousands of bats, rackets, bikes and helmets — and that experience shows up in every stitch, string and torque spec."
              />
              <Stagger className="mt-8 grid gap-5 sm:grid-cols-2" stagger={0.07}>
                {whyUs.map((w) => (
                  <StaggerItem key={w.title}>
                    <div className="glass-card h-full rounded-2xl p-5">
                      <w.icon className="size-6 text-accent" />
                      <h3 className="mt-3 font-display text-base font-bold text-foreground">{w.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{w.text}</p>
                    </div>
                  </StaggerItem>
                ))}
              </Stagger>
            </div>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section className="px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="Recent work"
            title="Case studies from the bench"
            subtitle="Schools, clubs and fleets — see how we turn a pile of broken gear back into game-day ready."
          />
          <div className="mt-12">
            <ProjectSlider />
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="Word of mouth"
            title="What players and coaches say"
            subtitle={`Rated ${testimonials.length ? "4.9" : ""} out of 5 across 486 reviews — because we answer the phone and do what we promise.`}
          />
          <div className="mt-12">
            <TestimonialSlider />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <SectionHeading
            eyebrow="Good to know"
            title="Frequently asked questions"
            subtitle="Straight answers about turnaround, pricing, pickup and team contracts."
          />
          <div className="mt-10">
            <FaqAccordion />
          </div>
          <Reveal className="mt-8 text-center text-sm text-muted-foreground">
            Have a different question?{" "}
            <Link href="/contact" className="font-semibold text-accent hover:underline">
              Ask us directly
            </Link>
            .
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
