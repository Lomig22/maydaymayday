import type { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import AvantagesContent from "./AvantagesContent";

export const metadata: Metadata = {
  title: "Avantages | MaydayMayday - Une solution qui profite à tous",
  description:
    "Découvrez les bénéfices concrets de MaydayMayday pour les patients, le personnel médical et les systèmes de santé.",
};

export default function AvantagesPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navigation />
      <main className="flex-grow">
        <AvantagesContent />
      </main>
      <Footer />
    </div>
  );
}
