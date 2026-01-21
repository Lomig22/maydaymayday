import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Problem from "@/components/Problem";
import Stats from "@/components/Stats";
import Solution from "@/components/Solution";
import Video from "@/components/Video";
import Benefits from "@/components/Benefits";
import Trust from "@/components/Trust";
import AppSection from "@/components/AppSection";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <Hero />
      <Problem />
      <Stats />
      <Solution />
      <Video />
      <Benefits />
      <Trust />
      <AppSection />
      <CTA />
      <Footer />
    </main>
  );
}
