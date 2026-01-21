"use client";

import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";

const steps = [
  {
    step: "01",
    title: "Collecte en temps réel",
    description: "Des capteurs non intrusifs installés dans les services d'urgence collectent les données de flux. Mise à jour automatique toutes les 15 minutes.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
      </svg>
    ),
    features: ["Capteurs non intrusifs", "Données anonymisées", "Mise à jour toutes les 15 min"],
  },
  {
    step: "02",
    title: "Analyse intelligente",
    description: "Nos algorithmes croisent les flux de patients avec la disponibilité du personnel médical pour calculer instantanément le taux d'occupation réel.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    features: ["Croisement multi-sources", "Calcul taux d'occupation", "Prédiction intelligente"],
  },
  {
    step: "03",
    title: "Transparence visuelle",
    description: "Une carte interactive géolocalisée affiche en temps réel l'état de chaque service avec un code couleur clair et universel.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
      </svg>
    ),
    features: ["Carte interactive", "Géolocalisation", "Code couleur universel"],
  },
];

const statusColors = [
  { color: "var(--status-available)", label: "Disponible", description: "Temps d'attente < 1h" },
  { color: "var(--status-moderate)", label: "Modéré", description: "Temps d'attente 1-2h" },
  { color: "var(--status-busy)", label: "Saturé", description: "Temps d'attente > 2h" },
  { color: "var(--status-critical)", label: "Critique", description: "Urgences uniquement" },
];

export default function Solution() {
  return (
    <section id="solution" className="py-24 lg:py-32 bg-[var(--slate-50)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center max-w-3xl mx-auto mb-20">
          <span className="inline-block px-4 py-1.5 rounded-full bg-[var(--status-available)]/10 text-[var(--status-available)] text-sm font-medium mb-4">
            Notre solution
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[var(--slate-900)] mb-6">
            Une technologie simple, des décisions plus rapides
          </h2>
          <p className="text-lg text-[var(--slate-600)] leading-relaxed">
            MaydayMayday connecte tous les acteurs de la chaîne d&apos;urgence avec une information 
            fiable, claire et instantanée.
          </p>
        </AnimatedSection>

        {/* Steps */}
        <div className="grid lg:grid-cols-3 gap-8 mb-20">
          {steps.map((step, index) => (
            <AnimatedSection key={index} delay={index * 0.15}>
              <div className="relative bg-white rounded-2xl p-8 shadow-sm border border-[var(--slate-100)] h-full group hover:shadow-lg hover:border-[var(--primary-200)] transition-all duration-300">
                {/* Step number */}
                <div className="absolute -top-4 left-8">
                  <span className="inline-block px-3 py-1 bg-[var(--primary-700)] text-white text-sm font-bold rounded-full">
                    {step.step}
                  </span>
                </div>

                {/* Icon */}
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[var(--primary-100)] to-[var(--primary-50)] text-[var(--primary-700)] flex items-center justify-center mb-6 mt-2 group-hover:scale-105 transition-transform">
                  {step.icon}
                </div>

                <h3 className="font-heading text-xl font-semibold text-[var(--slate-900)] mb-3">
                  {step.title}
                </h3>
                <p className="text-[var(--slate-600)] leading-relaxed mb-6">
                  {step.description}
                </p>

                {/* Features list */}
                <ul className="space-y-2">
                  {step.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-[var(--slate-700)]">
                      <svg className="w-4 h-4 text-[var(--status-available)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* Connection line for desktop */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-[var(--slate-200)]">
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-[var(--primary-300)]" />
                  </div>
                )}
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* Status colors legend */}
        <AnimatedSection delay={0.3}>
          <div className="bg-white rounded-2xl p-8 lg:p-12 shadow-sm border border-[var(--slate-100)]">
            <h3 className="font-heading text-xl font-semibold text-[var(--slate-900)] text-center mb-8">
              Code couleur universel
            </h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {statusColors.map((status, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  className="flex items-center gap-4 p-4 rounded-xl bg-[var(--slate-50)] hover:bg-[var(--slate-100)] transition-colors"
                >
                  <div
                    className="w-12 h-12 rounded-full flex-shrink-0 shadow-inner"
                    style={{ backgroundColor: status.color }}
                  />
                  <div>
                    <p className="font-semibold text-[var(--slate-900)]">{status.label}</p>
                    <p className="text-sm text-[var(--slate-500)]">{status.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
