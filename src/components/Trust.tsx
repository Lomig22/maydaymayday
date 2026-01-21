"use client";

import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";

const partners = [
  { name: "CY Cergy Paris Université", shortName: "CY Université" },
  { name: "CIUS", shortName: "CIUS" },
  { name: "Eurobiomed", shortName: "Eurobiomed" },
  { name: "French Healthcare Association", shortName: "French Healthcare" },
  { name: "INSEAD", shortName: "INSEAD" },
  { name: "Station F", shortName: "Station F" },
  { name: "X-HEC Entrepreneurs", shortName: "X-HEC" },
  { name: "BPI France", shortName: "BPI France" },
];

export default function Trust() {
  return (
    <section id="partenaires" className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-[var(--primary-100)] text-[var(--primary-700)] text-sm font-medium mb-4">
            Écosystème
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[var(--slate-900)] mb-6">
            Ils nous font confiance
          </h2>
          <p className="text-lg text-[var(--slate-600)] leading-relaxed">
            MaydayMayday est soutenu par un écosystème d&apos;acteurs majeurs de la santé, 
            de l&apos;innovation et de l&apos;entrepreneuriat.
          </p>
        </AnimatedSection>

        {/* Partners grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8">
          {partners.map((partner, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ delay: index * 0.05, duration: 0.4 }}
              className="group"
            >
              <div className="h-24 lg:h-28 rounded-xl bg-[var(--slate-50)] border border-[var(--slate-100)] flex items-center justify-center px-6 hover:bg-white hover:border-[var(--primary-200)] hover:shadow-md transition-all duration-300">
                {/* Placeholder for logo - using text as fallback */}
                <span className="font-heading font-semibold text-[var(--slate-400)] group-hover:text-[var(--slate-600)] transition-colors text-center text-sm lg:text-base">
                  {partner.shortName}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional credibility */}
        <AnimatedSection delay={0.4} className="mt-16">
          <div className="bg-gradient-to-br from-[var(--primary-50)] to-[var(--slate-50)] rounded-2xl p-8 lg:p-12 text-center">
            <div className="grid sm:grid-cols-3 gap-8">
              <div>
                <p className="font-heading text-4xl font-bold text-[var(--primary-700)] mb-2">2024</p>
                <p className="text-[var(--slate-600)]">Année de création</p>
              </div>
              <div>
                <p className="font-heading text-4xl font-bold text-[var(--primary-700)] mb-2">France</p>
                <p className="text-[var(--slate-600)]">Déployé en France</p>
              </div>
              <div>
                <p className="font-heading text-4xl font-bold text-[var(--primary-700)] mb-2">100%</p>
                <p className="text-[var(--slate-600)]">Conforme RGPD</p>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
