import type { Metadata } from "next";
import { Inter, Fraunces } from "next/font/google";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { BackgroundBlobs } from "@/components/background-blobs";
import { Toaster } from "sonner";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://gameready-equipment-repair.amsitservices.com"),
  title: {
    default: "GameReady Equipment Repair — Sports Equipment Repair, Springfield IL",
    template: "%s | GameReady Equipment Repair",
  },
  description:
    "GameReady Equipment Repair keeps your game-ready: bat & glove repair, racket restringing, bike tune-ups, golf club repair, helmet & gear refurbishment and team maintenance contracts in Springfield, IL.",
  keywords: [
    "sports equipment repair",
    "bat repair",
    "glove repair",
    "racket restringing",
    "bike tune-up",
    "golf club repair",
    "helmet refurbishment",
    "team equipment maintenance",
    "Springfield IL",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "GameReady Equipment Repair",
    title: "GameReady Equipment Repair — Sports Equipment Repair, Springfield IL",
    description:
      "Pro-level repair for bats, gloves, rackets, bikes, golf clubs and helmets — plus team maintenance contracts and free pickup & delivery.",
    url: "https://gameready-equipment-repair.amsitservices.com",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "GameReady Equipment Repair workshop with sports equipment on workbenches",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "GameReady Equipment Repair — Sports Equipment Repair, Springfield IL",
    description:
      "Pro-level repair for bats, gloves, rackets, bikes, golf clubs and helmets — plus team contracts and free pickup & delivery.",
    images: ["/images/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable}`}>
      <body className="relative min-h-screen antialiased">
        <BackgroundBlobs />
        <Navbar />
        <main className="relative z-10">{children}</main>
        <Footer />
        <Toaster position="top-center" richColors />
      </body>
    </html>
  );
}
