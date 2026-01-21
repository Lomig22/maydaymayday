import type { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ActeursContent from "./ActeursContent";

export const metadata: Metadata = {
  title: "Acteurs | MaydayMayday - Pour tous les professionnels de santé",
  description:
    "Découvrez comment MaydayMayday s'adapte aux besoins des patients, médecins, ambulanciers et hôpitaux.",
};

export default function ActeursPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navigation />
      <main className="flex-grow">
        <ActeursContent />
      </main>
      <Footer />
    </div>
  );
}
