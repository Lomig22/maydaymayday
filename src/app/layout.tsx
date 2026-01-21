import type { Metadata } from "next";
import { Plus_Jakarta_Sans, DM_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "MaydayMayday | Orientation en temps réel vers les urgences disponibles",
  description: "La solution qui oriente en temps réel vers les services d'urgence les moins saturés. Gagnez du temps. Sauvez des vies.",
  keywords: ["urgences", "hôpital", "santé", "orientation", "temps réel", "saturation", "healthcare"],
  authors: [{ name: "MaydayMayday" }],
  openGraph: {
    title: "MaydayMayday | Gagnez du temps. Sauvez des vies.",
    description: "La solution qui oriente en temps réel vers les services d'urgence les moins saturés.",
    type: "website",
    locale: "fr_FR",
  },
  twitter: {
    card: "summary_large_image",
    title: "MaydayMayday | Gagnez du temps. Sauvez des vies.",
    description: "La solution qui oriente en temps réel vers les services d'urgence les moins saturés.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="scroll-smooth">
      <body
        className={`${plusJakarta.variable} ${dmSans.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
