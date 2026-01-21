import type { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import AProposContent from "./AProposContent";

export const metadata: Metadata = {
  title: "À propos | MaydayMayday - Notre histoire et notre mission",
  description:
    "Découvrez l'histoire, la mission et les valeurs de MaydayMayday, ainsi que nos partenaires clés.",
};

export default function AProposPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navigation />
      <main className="flex-grow">
        <AProposContent />
      </main>
      <Footer />
    </div>
  );
}
