import type { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SolutionContent from "./SolutionContent";

export const metadata: Metadata = {
  title: "Solution | MaydayMayday - L'application qui révolutionne les urgences",
  description:
    "Découvrez comment MaydayMayday optimise la gestion des flux d'urgence grâce à la géolocalisation et aux données en temps réel.",
};

export default function SolutionPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navigation />
      <main className="flex-grow">
        <SolutionContent />
      </main>
      <Footer />
    </div>
  );
}
