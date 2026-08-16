export type Service = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  longDescription: string[];
  features: string[];
  icon: string;
  image: string;
  priceFrom: string;
};

export const services: Service[] = [
  {
    slug: "bat-glove-repair",
    name: "Bat & Glove Repair",
    tagline: "Game-ready bats and gloves, rebuilt like new.",
    description:
      "Re-lacing, re-webbing, palm repair, knob and end-cap work, bat handle wraps and break-in service for wood and alloy bats.",
    longDescription: [
      "A broken lace or a blown-out pocket can end a season mid-swing. We re-lace gloves with pro-grade rawhide, rebuild webs and palms, restitch pockets and repair wood and alloy bats — handles, knobs, end caps and grips.",
      "Every bat and glove we return is inspected, tensioned and tested before it leaves the bench, so it plays like the day it came out of the box — and often better.",
    ],
    features: [
      "Pro rawhide re-lacing and re-webbing",
      "Palm, pocket and index-finger repairs",
      "Bat knob, end-cap and handle repair",
      "Wood bat crack stabilization",
      "Custom grip and tape wrapping",
      "Break-in service for new gloves",
    ],
    icon: "Wrench",
    image: "/images/service-bat-glove.jpg",
    priceFrom: "$35",
  },
  {
    slug: "racket-restringing",
    name: "Racket Restringing",
    tagline: "Tennis, badminton and squash — strung to your specs.",
    description:
      "Precision restringing on professional machines with synthetic gut, multifilament, polyester and natural gut, strung to your exact tension.",
    longDescription: [
      "Dead strings are the most underrated performance killer in tennis. We string on professional drop-weight and electronic machines, with a library of string types from synthetic gut to natural gut and a full range of tensions.",
      "Bring in your racket or send it through our pickup service — most rackets are strung and ready within 24 hours, with grommet checks and grip replacement available while we are at it.",
    ],
    features: [
      "Electronic and drop-weight stringing machines",
      "Synthetic gut, multifilament, poly and natural gut",
      "Tension matched to your swing and frame",
      "Grommet and bumper replacement",
      "Grip over-wrap and replacement",
      "24-hour turnaround on most rackets",
    ],
    icon: "RefreshCw",
    image: "/images/service-racket.jpg",
    priceFrom: "$45",
  },
  {
    slug: "bike-tune-up-repair",
    name: "Bike Tune-Up & Repair",
    tagline: "Road, mountain, hybrid and kids' bikes, tuned and safe.",
    description:
      "Full tune-ups, brake and drivetrain service, flat fixes, wheel truing, suspension setup and safety inspections for every kind of bike.",
    longDescription: [
      "From commuter wheels to full-suspension trail bikes, our mechanics cover brakes, drivetrains, cables, wheels and suspension. Every tune-up ends with a full safety inspection and a test ride.",
      "We carry common parts in-house so most repairs are done in a day — and our fleet contracts keep rental, delivery and team bikes rolling all season.",
    ],
    features: [
      "Express and full-service tune-ups",
      "Brake, cable and drivetrain service",
      "Tire and flat repair, tubeless setup",
      "Wheel truing and spoke replacement",
      "Suspension setup and fork service",
      "Free safety inspection with every tune-up",
    ],
    icon: "Bike",
    image: "/images/service-bike.jpg",
    priceFrom: "$60",
  },
  {
    slug: "golf-club-repair",
    name: "Golf Club Repair",
    tagline: "Re-grips, re-shafts and loft & lie, done right.",
    description:
      "Re-gripping, re-shafting, loft and lie adjustment, ferrule repair and full club inspection with honest recommendations.",
    longDescription: [
      "Worn grips and off-spec lies silently cost you strokes. We re-grip with every major grip line, re-shaft woods, irons and wedges, and bend loft and lie to your fitter's specs on our bending machine.",
      "Full bag or single club — we inspect every club, quote before we work, and have most clubs back within 48 hours.",
    ],
    features: [
      "Re-gripping with all major grip brands",
      "Re-shafting, tipping and ferrule repair",
      "Loft and lie bending with digital gauge",
      "Swing-weight matching across your set",
      "Grip size and taper adjustments",
      "48-hour turnaround on most clubs",
    ],
    icon: "Flag",
    image: "/images/service-golf.jpg",
    priceFrom: "$25",
  },
  {
    slug: "helmet-gear-refurbishment",
    name: "Helmet & Gear Refurbishment",
    tagline: "Certified-safe helmets and pads, season after season.",
    description:
      "Helmet reconditioning, padding replacement, facemask repair, shoulder pad service and full gear sanitization for contact sports.",
    longDescription: [
      "Safety gear takes a beating every practice. We inspect, recondition and recertify football, hockey and lacrosse helmets, replace pads and straps, repair facemasks and sanitize shoulder pads and protective gear.",
      "Team programs get scheduled refurbishment windows before the season, so every athlete steps on the field in gear that passes inspection.",
    ],
    features: [
      "Helmet inspection and reconditioning",
      "Padding, liner and chin-strap replacement",
      "Facemask repair and hardware refresh",
      "Shoulder pad and body pad service",
      "Full-gear sanitization and odor removal",
      "Inspection reports for league compliance",
    ],
    icon: "HardHat",
    image: "/images/service-helmet.jpg",
    priceFrom: "$30",
  },
  {
    slug: "team-maintenance-contracts",
    name: "Team Maintenance Contracts",
    tagline: "Every athlete game-ready, all season long.",
    description:
      "Season-long equipment care for schools, clubs and leagues — priority repair windows, scheduled check-ups and flat-rate pricing.",
    longDescription: [
      "Coaches and athletic directors tell us the same thing every year: equipment is the last thing on the budget and the first thing that breaks. Our team contracts flip that — a flat monthly rate covers scheduled inspections, priority repair windows and documented maintenance records.",
      "From a single varsity program to a multi-school district, we scale the contract to your roster and sport mix, with a dedicated account contact who answers when a player's glove blows out the night before a game.",
    ],
    features: [
      "Flat-rate monthly pricing per program",
      "Priority same-week repair windows",
      "Pre-season and mid-season check-ups",
      "Scheduled helmet and gear recertification",
      "Documented maintenance records for admin",
      "Dedicated account contact",
    ],
    icon: "Users",
    image: "/images/service-team.jpg",
    priceFrom: "$150/mo",
  },
  {
    slug: "pickup-delivery-service",
    name: "Pickup & Delivery Service",
    tagline: "We come to you — gear picked up, repaired, returned.",
    description:
      "Free local pickup and delivery for gear and bikes, with a secure drop-off locker for after-hours and same-week turnaround guarantees.",
    longDescription: [
      "No time to sit in a shop? Schedule a pickup and we collect your bats, rackets, clubs, helmets or bikes from your home, school or club — then deliver them back game-ready.",
      "For schools and teams we run scheduled route days across the Springfield area, and our secure after-hours locker means you can drop gear off any time and pick it up when it suits you.",
    ],
    features: [
      "Free local pickup and delivery",
      "Scheduled route days for schools and teams",
      "After-hours secure drop-off locker",
      "Same-week turnaround guarantee",
      "Text updates at every step",
      "Serving Springfield and surrounding counties",
    ],
    icon: "Truck",
    image: "/images/service-pickup.jpg",
    priceFrom: "$20",
  },
];

export const serviceBySlug = (slug: string) =>
  services.find((s) => s.slug === slug);

export type Project = {
  slug: string;
  title: string;
  location: string;
  category: string;
  summary: string;
  details: string[];
  image: string;
  stats: { label: string; value: string }[];
};

export const projects: Project[] = [
  {
    slug: "riverton-high-varsity",
    title: "Riverton High Varsity — 40 Bats & Gloves Rebuilt Before State",
    location: "Springfield, IL",
    category: "Bat & Glove",
    summary:
      "Six days before the state tournament, the varsity program's entire bat and glove inventory arrived at our bench — every piece repaired, re-laced and tested in time for first pitch.",
    details: [
      "Re-laced 28 gloves with pro rawhide and rebuilt 6 blown-out pockets.",
      "Repaired knobs and end caps on 12 alloy bats; restitched 4 cracked wood bats.",
      "Delivered in 6 days with a two-season workmanship guarantee for the program.",
    ],
    image: "/images/project-1.jpg",
    stats: [
      { label: "Pieces serviced", value: "40" },
      { label: "Turnaround", value: "6 days" },
      { label: "Warranty", value: "2 seasons" },
    ],
  },
  {
    slug: "capital-city-tennis-club",
    title: "Capital City Tennis Club — 120 Rackets Re-Strung",
    location: "Capital City, IL",
    category: "Racket Restringing",
    summary:
      "Ahead of league season, the club handed us their entire rental and lesson fleet. Every racket was re-strung to spec, re-gripped and returned in two weeks.",
    details: [
      "Strung 120 rackets on electronic machines with a club-standard multifilament setup.",
      "Replaced grommets on 45 frames and re-gripped the full fleet.",
      "Set up a season contract so rentals never leave the pro shop with dead strings again.",
    ],
    image: "/images/project-2.jpg",
    stats: [
      { label: "Rackets strung", value: "120" },
      { label: "String types", value: "3" },
      { label: "Turnaround", value: "2 weeks" },
    ],
  },
  {
    slug: "metro-ride-share-fleet",
    title: "Metro Ride-Share — 60-Bike Fleet Tune-Ups",
    location: "Springfield, IL",
    category: "Bike Tune-Up",
    summary:
      "A local ride-share operator needed its entire fleet safe, quiet and rolling every morning. Our monthly contract keeps 60 bikes in constant rotation.",
    details: [
      "Full tune-up and safety inspection of all 60 bikes in the first two weeks.",
      "Replaced brakes, cables and tires on 38 bikes flagged during inspection.",
      "Monthly service windows keep fleet uptime at 99% through peak season.",
    ],
    image: "/images/project-3.jpg",
    stats: [
      { label: "Bikes serviced", value: "60" },
      { label: "Fleet uptime", value: "99%" },
      { label: "Contract", value: "Monthly" },
    ],
  },
];

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  rating: number;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "GameReady re-laced all 28 gloves and fixed our bats six days before state. Kids walked out holding equipment that looked brand new. Our season contract was the best money we spent.",
    name: "Coach Dan Whitfield",
    role: "Head Coach, Riverton High Varsity",
    rating: 5,
  },
  {
    quote:
      "I'm picky about tension and they nailed it — same feel as my usual stringer, but done in 24 hours and delivered to my door. The pickup service is genius.",
    name: "Elena Marchetti",
    role: "4.5 League Player, Capital City Tennis Club",
    rating: 5,
  },
  {
    quote:
      "They rebuilt the palm and pocket on my daughter's favorite glove instead of selling us a new one. She swears it plays better than ever. Honest people.",
    name: "Marcus Bell",
    role: "Parent, Springfield Youth League",
    rating: 5,
  },
  {
    quote:
      "Re-gripped my whole bag and bent my wedges to spec. Played 18 the next morning and the difference was immediate. Fast, fair, and they know clubs.",
    name: "Tom Jarvis",
    role: "Golfer, Brookside Country Club",
    rating: 5,
  },
  {
    quote:
      "Sixty bikes through their monthly program and our fleet has never been quieter. They text before pickup and the bikes always come back spotless.",
    name: "Alicia Nguyen",
    role: "Operations Manager, Metro Ride-Share",
    rating: 5,
  },
];

export type Faq = { question: string; answer: string };

export const faqs: Faq[] = [
  {
    question: "How long does a typical repair take?",
    answer:
      "Most repairs — glove re-lacing, grips, restringing, tune-ups — are done within 48 hours. Bigger jobs like re-shafting or full helmet reconditioning usually take 3–5 business days. Team contracts get priority same-week windows.",
  },
  {
    question: "Do you offer pickup and delivery?",
    answer:
      "Yes — pickup and delivery are free across the Springfield area. Schools and clubs can book scheduled route days, and our after-hours secure locker means you can drop gear off any time and grab it when it's ready.",
  },
  {
    question: "What brands and equipment do you work on?",
    answer:
      "We work on just about everything: wood and alloy bats, leather and synthetic gloves, tennis, badminton and squash rackets, road, mountain and hybrid bikes, golf clubs of every brand, and football, hockey and lacrosse helmets and pads.",
  },
  {
    question: "How much does a repair cost?",
    answer:
      "Most repairs start between $20 and $60 — glove re-lacing from $35, restringing from $45, bike tune-ups from $60, golf re-grips from $25. We inspect the gear first and quote a firm price before any work begins, so there are never surprises.",
  },
  {
    question: "Do you stand behind your work?",
    answer:
      "Every repair carries a 90-day workmanship guarantee, and bat & glove work for team contracts is covered for two seasons. If something we fixed fails in normal play, we make it right at no charge.",
  },
  {
    question: "Can you handle a whole team's equipment?",
    answer:
      "That's our specialty. Team maintenance contracts cover scheduled inspections, priority repair windows, helmet recertification and documented records — all at a flat monthly rate scaled to your roster and sport mix.",
  },
  {
    question: "Do I need an appointment to drop off gear?",
    answer:
      "No appointment needed during shop hours — just walk in, or use our secure after-hours locker if you can't make it during the day. If you're in a hurry, call ahead and we'll often have it done same-day.",
  },
];
