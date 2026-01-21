import type { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ContactContent from "./ContactContent";

export const metadata: Metadata = {
  title: "Contact | MaydayMayday - Parlons de votre projet",
  description:
    "Contactez l'équipe MaydayMayday pour une démonstration, un partenariat ou toute question sur notre solution.",
};

export default function ContactPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navigation />
      <main className="flex-grow">
        <ContactContent />
      </main>
      <Footer />
    </div>
  );
}
