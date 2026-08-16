import type { Metadata } from "next";
import Image from "next/image";
import { Award, Users, Wrench, HeartHandshake } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { SectionHeading } from "@/components/section-heading";
import { StatsStrip } from "@/components/stats-strip";
import { CtaBand } from "@/components/cta-band";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "GameReady Equipment Repair is Springfield, IL's dedicated sports equipment repair shop — bats, gloves, rackets, bikes, golf clubs and helmets, repaired by techs who play the sports too.",
};

const values = [
  {
    icon: Wrench,
    title: "Craftsmanship",
    text: "Every stitch, string and torque spec is done to a standard we would trust with our own game-day gear — because most of us still play.",
  },
  {
    icon: Users,
    title: "Players first",
    text: "Founded by a coach, a stringer and a mechanic in 2015. We know what a blown pocket or dead string costs you on the field.",
  },
  {
    icon: HeartHandshake,
    title: "Honest advice",
    text: "We repair first and replace only when a piece is truly done — and we always quote a firm price before we start working.",
  },
  {
    icon: Award,
    title: "Trusted locally",
    text: "486 five-star reviews, 300+ team programs served, and the gear of three state championship squads on our bench every season.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="px-4 pb-8 pt-36 sm:pt-40">
        <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2">
          <Reveal>
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-accent">Our story</p>
            <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-foreground text-balance sm:text-5xl">
              A decade of keeping Springfield in the game.
            </h1>
            <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-muted-foreground">
              <p>
                GameReady Equipment Repair started in 2015 with one bench, one stringing
                machine and a simple promise: fix every piece of gear like it is your own.
                Ten years and more than 12,000 repairs later, that promise still holds.
              </p>
              <p>
                We are still locally owned, still answer our own phones, and still stand
                behind every repair with a 90-day guarantee. When you drop gear with
                GameReady, you hand it to the people who will actually work on it.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="glass-card overflow-hidden rounded-3xl">
              <Image
                src="/images/about-shop.jpg"
                alt="GameReady technician stitching a baseball glove at the workshop bench"
                width={1024}
                height={768}
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="h-auto w-full object-cover"
                priority
              />
            </div>
          </Reveal>
        </div>
      </section>

      <StatsStrip />

      <section className="px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="What we stand for"
            title="The values under every repair"
            subtitle="Four principles that have carried us through a decade of seasons, tournaments and every kind of equipment failure."
          />
          <Stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4" stagger={0.08}>
            {values.map((v) => (
              <StaggerItem key={v.title} className="h-full">
                <div className="glass-card h-full rounded-3xl p-7">
                  <span className="flex size-12 items-center justify-center rounded-2xl bg-accent/15 text-accent-foreground">
                    <v.icon className="size-6" />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-bold text-foreground">{v.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{v.text}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="px-4 py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2">
          <Reveal className="order-2 lg:order-1">
            <div className="glass-card overflow-hidden rounded-3xl">
              <Image
                src="/images/extra-tools.jpg"
                alt="Professional repair tools in sharp focus on a GameReady workbench"
                width={1024}
                height={640}
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="h-auto w-full object-cover"
              />
            </div>
          </Reveal>
          <div className="order-1 lg:order-2">
            <SectionHeading
              align="left"
              eyebrow="The crew"
              title="Meet the people behind the bench"
              subtitle="Our techs average eight years at GameReady — they play the sports, know the gear, and treat every drop-off like their own bag."
            />
            <Stagger className="mt-8 space-y-4" stagger={0.08}>
              {[
                ["Ray Castellan", "Founder & Master Repair Tech — bats, gloves, golf — 25 years in the trade"],
                ["Tanya Ruiz", "Head Stringer — certified USRSA master stringer, 4,000+ rackets strung"],
                ["Devin Cole", "Lead Bike Mechanic — 12 years, ex-team mechanic for a pro cycling squad"],
                ["Jules Otieno", "Safety Gear Lead — helmet recertification and team contract manager"],
              ].map(([name, role]) => (
                <StaggerItem key={name}>
                  <div className="glass-card flex items-center gap-4 rounded-2xl p-5">
                    <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-primary/10 font-display text-lg font-bold text-primary">
                      {name.split(" ").map((n) => n[0]).join("")}
                    </span>
                    <div>
                      <p className="font-display text-base font-bold text-foreground">{name}</p>
                      <p className="text-sm text-muted-foreground">{role}</p>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </section>

      <CtaBand
        title="Play on gear you can trust"
        subtitle="Join 12,000+ repairs' worth of happy players and coaches. Get your free quote today — we will treat your gear like our own."
      />
    </>
  );
}
