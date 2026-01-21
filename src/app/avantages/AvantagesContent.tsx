"use client";

import React from "react";
import { motion } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";
import Button from "@/components/Button";
import PageHeader from "@/components/PageHeader";

interface BenefitCardProps {
  icon: React.ReactNode;
  target: string;
  title: string;
  description: string;
  color: string;
}

const BenefitCard: React.FC<BenefitCardProps> = ({
  icon,
  target,
  title,
  description,
  color,
}) => (
  <motion.div
    whileHover={{ y: -8 }}
    className="flex flex-col items-center text-center p-8 bg-white rounded-2xl shadow-sm border border-[var(--slate-100)] hover:shadow-xl transition-all duration-300"
  >
    <div
      className={`w-20 h-20 rounded-2xl flex items-center justify-center mb-6 ${color}`}
    >
      {icon}
    </div>
    <span className="inline-block px-3 py-1 bg-[var(--primary-100)] text-[var(--primary-700)] rounded-full text-xs font-medium mb-3">
      {target}
    </span>
    <h3 className="text-xl font-heading font-semibold text-[var(--slate-900)] mb-3">
      {title}
    </h3>
    <p className="text-[var(--slate-600)] leading-relaxed">{description}</p>
  </motion.div>
);

interface StatCardProps {
  value: string;
  label: string;
  description: string;
}

const StatCard: React.FC<StatCardProps> = ({ value, label, description }) => (
  <motion.div
    whileHover={{ scale: 1.02 }}
    className="bg-gradient-to-br from-[var(--primary-600)] to-[var(--primary-800)] p-8 rounded-2xl text-center text-white"
  >
    <p className="text-5xl md:text-6xl font-bold mb-3">{value}</p>
    <h3 className="text-xl font-semibold mb-2">{label}</h3>
    <p className="text-[var(--primary-200)] text-sm">{description}</p>
  </motion.div>
);

interface TestimonialProps {
  quote: string;
  author: string;
  role: string;
  initials: string;
}

const Testimonial: React.FC<TestimonialProps> = ({
  quote,
  author,
  role,
  initials,
}) => (
  <div className="bg-white p-8 rounded-2xl shadow-sm border border-[var(--slate-100)]">
    <svg
      className="w-10 h-10 text-[var(--primary-200)] mb-4"
      fill="currentColor"
      viewBox="0 0 24 24"
    >
      <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
    </svg>
    <p className="text-[var(--slate-700)] italic mb-6 leading-relaxed text-lg">
      &ldquo;{quote}&rdquo;
    </p>
    <div className="flex items-center">
      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[var(--primary-500)] to-[var(--primary-700)] flex items-center justify-center text-white font-bold mr-4">
        {initials}
      </div>
      <div>
        <p className="font-semibold text-[var(--slate-900)]">{author}</p>
        <p className="text-sm text-[var(--slate-600)]">{role}</p>
      </div>
    </div>
  </div>
);

const AvantagesContent: React.FC = () => {
  const breadcrumb = [
    { label: "Accueil", href: "/" },
    { label: "Avantages", href: "/avantages" },
  ];

  const ctaButtons = [
    { label: "Découvrir la solution", href: "/solution", variant: "primary" as const },
    { label: "Nous contacter", href: "/contact", variant: "outline" as const },
  ];

  return (
    <div className="bg-white text-[var(--slate-900)]">
      {/* Hero */}
      <PageHeader
        title="Une solution qui profite à tous"
        subtitle="MaydayMayday améliore l'expérience de chaque acteur du système de santé, des patients aux institutions."
        breadcrumb={breadcrumb}
        ctaButtons={ctaButtons}
      />

      {/* Bénéfices par cible */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="text-center mb-16">
            <span className="inline-block px-4 py-2 bg-[var(--primary-100)] text-[var(--primary-700)] rounded-full text-sm font-medium mb-4">
              Pour chaque acteur
            </span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-[var(--slate-900)] mb-6">
              Des bénéfices adaptés à chaque besoin
            </h2>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <AnimatedSection delay={0.1}>
              <BenefitCard
                icon={
                  <svg className="w-10 h-10 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                }
                target="Patients"
                title="Moins d'attente, moins de stress"
                description="Orientation vers les services les plus disponibles, réduisant significativement le temps d'attente et l'anxiété."
                color="bg-blue-100"
              />
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <BenefitCard
                icon={
                  <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                }
                target="Personnel médical"
                title="Pression réduite, meilleure organisation"
                description="Flux de patients mieux répartis permettant une prise en charge optimale et des conditions de travail améliorées."
                color="bg-green-100"
              />
            </AnimatedSection>
            <AnimatedSection delay={0.3}>
              <BenefitCard
                icon={
                  <svg className="w-10 h-10 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                }
                target="Ambulanciers"
                title="Décisions plus rapides"
                description="Informations en temps réel pour orienter les patients vers le bon service, sans perte de temps ni appels inutiles."
                color="bg-orange-100"
              />
            </AnimatedSection>
            <AnimatedSection delay={0.4}>
              <BenefitCard
                icon={
                  <svg className="w-10 h-10 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                }
                target="Systèmes de santé"
                title="Optimisation globale"
                description="Meilleure utilisation des capacités hospitalières, réduction des coûts et amélioration de la qualité des soins."
                color="bg-purple-100"
              />
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Impact chiffré */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[var(--slate-50)]">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="text-center mb-16">
            <span className="inline-block px-4 py-2 bg-[var(--primary-100)] text-[var(--primary-700)] rounded-full text-sm font-medium mb-4">
              Impact mesurable
            </span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-[var(--slate-900)] mb-6">
              Des résultats concrets pour un système plus efficace
            </h2>
            <p className="text-lg text-[var(--slate-600)] max-w-3xl mx-auto">
              MaydayMayday ne se contente pas de promettre, nous délivrons des améliorations tangibles pour tous.
            </p>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-8">
            <AnimatedSection delay={0.1}>
              <StatCard
                value="-47%"
                label="Réduction du temps d'attente"
                description="Observé dans les établissements pilotes grâce à une meilleure orientation des patients."
              />
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <StatCard
                value="+20%"
                label="Optimisation des ressources"
                description="Meilleure répartition des patients et du personnel, évitant la surcharge."
              />
            </AnimatedSection>
            <AnimatedSection delay={0.3}>
              <StatCard
                value="95%"
                label="Satisfaction utilisateur"
                description="Patients et professionnels satisfaits de la clarté et de l'efficacité de la solution."
              />
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Témoignages */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="text-center mb-16">
            <span className="inline-block px-4 py-2 bg-[var(--primary-100)] text-[var(--primary-700)] rounded-full text-sm font-medium mb-4">
              Témoignages
            </span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-[var(--slate-900)] mb-6">
              Ils parlent de MaydayMayday
            </h2>
            <p className="text-lg text-[var(--slate-600)] max-w-3xl mx-auto">
              Découvrez ce que disent nos utilisateurs et partenaires de l&apos;impact de notre solution.
            </p>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 gap-8">
            <AnimatedSection delay={0.1}>
              <Testimonial
                quote="Grâce à MaydayMayday, nous avons pu réduire significativement le temps d'attente moyen dans notre service d'urgence. Le personnel est moins stressé et les patients sont mieux pris en charge."
                author="Dr. Antoine Dubois"
                role="Chef de service des urgences, CHU Paris"
                initials="AD"
              />
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <Testimonial
                quote="L'application est un véritable atout pour les ambulanciers. Nous pouvons orienter les patients vers l'hôpital le plus adapté en temps réel, ce qui est crucial pour les cas critiques."
                author="Sophie Martin"
                role="Ambulancière, SAMU 92"
                initials="SM"
              />
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Comparaison Avant/Après */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[var(--slate-900)]">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="text-center mb-16">
            <span className="inline-block px-4 py-2 bg-[var(--primary-900)] text-[var(--primary-300)] rounded-full text-sm font-medium mb-4">
              Transformation
            </span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-6">
              Avant et après MaydayMayday
            </h2>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 gap-8">
            <AnimatedSection delay={0.1}>
              <div className="bg-[var(--slate-800)] p-8 rounded-2xl border border-[var(--slate-700)]">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-[var(--danger)]/20 rounded-full flex items-center justify-center">
                    <svg className="w-5 h-5 text-[var(--danger)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-white">Avant MaydayMayday</h3>
                </div>
                <ul className="space-y-4">
                  {[
                    "Temps d'attente imprévisibles",
                    "Aucune visibilité sur la saturation",
                    "Stress pour les patients et le personnel",
                    "Répartition inefficace des ressources",
                    "Décisions basées sur l'intuition",
                  ].map((item, i) => (
                    <li key={i} className="flex items-center text-[var(--slate-400)]">
                      <svg className="w-5 h-5 mr-3 text-[var(--danger)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <div className="bg-gradient-to-br from-[var(--primary-700)] to-[var(--primary-900)] p-8 rounded-2xl">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-white">Avec MaydayMayday</h3>
                </div>
                <ul className="space-y-4">
                  {[
                    "Temps d'attente estimés en temps réel",
                    "Vision claire de la disponibilité",
                    "Expérience apaisée pour tous",
                    "Optimisation automatique des flux",
                    "Décisions basées sur les données",
                  ].map((item, i) => (
                    <li key={i} className="flex items-center text-[var(--primary-100)]">
                      <svg className="w-5 h-5 mr-3 text-[var(--success)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[var(--primary-700)] to-[var(--primary-900)]">
        <AnimatedSection className="max-w-4xl mx-auto text-center">
          <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-8">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-6">
            Prêt à optimiser votre système de santé ?
          </h2>
          <p className="text-lg text-[var(--primary-200)] mb-10 max-w-2xl mx-auto">
            Contactez-nous pour une démonstration personnalisée et découvrez comment MaydayMayday peut transformer vos services.
          </p>
          <Button href="/contact" variant="secondary" size="lg" className="bg-white text-[var(--primary-700)] hover:bg-[var(--slate-100)]">
            Demander une démonstration
          </Button>
        </AnimatedSection>
      </section>
    </div>
  );
};

export default AvantagesContent;
