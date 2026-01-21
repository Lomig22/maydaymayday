"use client";

import React from "react";
import { motion } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";
import Button from "@/components/Button";
import PageHeader from "@/components/PageHeader";

interface TimelineItemProps {
  year: string;
  title: string;
  description: string;
  isLast?: boolean;
}

const TimelineItem: React.FC<TimelineItemProps> = ({
  year,
  title,
  description,
  isLast = false,
}) => (
  <div className="relative flex gap-6">
    {/* Line */}
    <div className="flex flex-col items-center">
      <div className="w-12 h-12 bg-gradient-to-br from-[var(--primary-500)] to-[var(--primary-700)] rounded-full flex items-center justify-center text-white font-bold text-sm shadow-lg shadow-[var(--primary-500)]/30 z-10">
        {year}
      </div>
      {!isLast && (
        <div className="w-0.5 h-full bg-gradient-to-b from-[var(--primary-300)] to-transparent min-h-[80px]"></div>
      )}
    </div>
    {/* Content */}
    <div className="pb-10">
      <h3 className="text-xl font-heading font-semibold text-[var(--slate-900)] mb-2">
        {title}
      </h3>
      <p className="text-[var(--slate-600)] leading-relaxed">{description}</p>
    </div>
  </div>
);

interface ValueCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const ValueCard: React.FC<ValueCardProps> = ({ icon, title, description }) => (
  <motion.div
    whileHover={{ y: -5 }}
    className="flex flex-col items-center text-center p-8 bg-white rounded-2xl shadow-sm border border-[var(--slate-100)] hover:shadow-lg transition-all duration-300"
  >
    <div className="w-16 h-16 bg-gradient-to-br from-[var(--primary-100)] to-[var(--primary-200)] rounded-xl flex items-center justify-center mb-6 text-[var(--primary-600)]">
      {icon}
    </div>
    <h3 className="text-xl font-heading font-semibold text-[var(--slate-900)] mb-3">
      {title}
    </h3>
    <p className="text-[var(--slate-600)] leading-relaxed">{description}</p>
  </motion.div>
);

const AProposContent: React.FC = () => {
  const breadcrumb = [
    { label: "Accueil", href: "/" },
    { label: "À propos", href: "/a-propos" },
  ];

  const ctaButtons = [
    { label: "Nous contacter", href: "/contact", variant: "primary" as const },
    { label: "Voir la solution", href: "/solution", variant: "outline" as const },
  ];

  const partnerLogos = [
    { name: "INSEAD", initials: "IN" },
    { name: "Station F", initials: "SF" },
    { name: "X-HEC", initials: "XH" },
    { name: "BPI France", initials: "BP" },
    { name: "CY Université", initials: "CY" },
    { name: "Eurobiomed", initials: "EB" },
    { name: "French Healthcare", initials: "FH" },
    { name: "Marseille Innovation", initials: "MI" },
  ];

  return (
    <div className="bg-white text-[var(--slate-900)]">
      {/* Hero */}
      <PageHeader
        title="Notre mission : sauver des vies"
        subtitle="MaydayMayday est né d'un constat simple : en situation d'urgence, l'information peut faire la différence entre la vie et la mort."
        breadcrumb={breadcrumb}
        ctaButtons={ctaButtons}
      />

      {/* Notre histoire */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-start">
            <AnimatedSection>
              <span className="inline-block px-4 py-2 bg-[var(--primary-100)] text-[var(--primary-700)] rounded-full text-sm font-medium mb-6">
                Notre histoire
              </span>
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-[var(--slate-900)] mb-6">
                De l&apos;observation à l&apos;action
              </h2>
              <div className="space-y-4 text-lg text-[var(--slate-600)] leading-relaxed">
                <p>
                  En 2022, face au constat alarmant de la saturation des services d&apos;urgence en France, un groupe de professionnels de la santé et d&apos;entrepreneurs tech a décidé d&apos;agir.
                </p>
                <p>
                  Le problème était clair : certains services d&apos;urgence étaient débordés tandis que d&apos;autres, à quelques kilomètres, disposaient de capacités disponibles. Le manque d&apos;information en temps réel coûtait des vies.
                </p>
                <p>
                  MaydayMayday est né de cette volonté de créer un pont d&apos;information entre les patients, les ambulanciers et les établissements de santé.
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <div className="bg-[var(--slate-50)] p-8 rounded-2xl">
                <TimelineItem
                  year="22"
                  title="L'idée germe"
                  description="Face au constat de la saturation des urgences, l'idée de MaydayMayday naît."
                />
                <TimelineItem
                  year="23"
                  title="Première version"
                  description="Développement du prototype et premiers tests avec des établissements partenaires."
                />
                <TimelineItem
                  year="24"
                  title="Lancement officiel"
                  description="Déploiement de la solution en France avec le soutien d'investisseurs majeurs."
                />
                <TimelineItem
                  year="25"
                  title="Expansion"
                  description="Développement de nouvelles fonctionnalités et préparation de l'extension internationale."
                  isLast
                />
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Nos valeurs */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[var(--slate-50)]">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="text-center mb-16">
            <span className="inline-block px-4 py-2 bg-[var(--primary-100)] text-[var(--primary-700)] rounded-full text-sm font-medium mb-4">
              Nos valeurs
            </span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-[var(--slate-900)] mb-6">
              Ce qui nous guide au quotidien
            </h2>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <AnimatedSection delay={0.1}>
              <ValueCard
                icon={
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                }
                title="Impact humain"
                description="Chaque fonctionnalité est pensée pour son impact concret sur la vie des patients et du personnel soignant."
              />
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <ValueCard
                icon={
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                }
                title="Innovation responsable"
                description="Notre technologie est au service du système de santé, jamais l'inverse. Simple, efficace, éthique."
              />
            </AnimatedSection>
            <AnimatedSection delay={0.3}>
              <ValueCard
                icon={
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                }
                title="Transparence totale"
                description="Nous croyons que l'information doit être accessible à tous, en temps réel, sans intermédiaire."
              />
            </AnimatedSection>
            <AnimatedSection delay={0.4}>
              <ValueCard
                icon={
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                }
                title="Collaboration"
                description="Nous travaillons main dans la main avec tous les acteurs du système de santé pour créer une solution qui répond vraiment aux besoins."
              />
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Chiffres clés */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="text-center mb-16">
            <span className="inline-block px-4 py-2 bg-[var(--primary-100)] text-[var(--primary-700)] rounded-full text-sm font-medium mb-4">
              En chiffres
            </span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-[var(--slate-900)] mb-6">
              MaydayMayday aujourd&apos;hui
            </h2>
          </AnimatedSection>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: "2024", label: "Année de création" },
              { value: "France", label: "Déployé en France" },
              { value: "100%", label: "Conforme RGPD" },
              { value: "24/7", label: "Données temps réel" },
            ].map((stat, index) => (
              <AnimatedSection key={index} delay={index * 0.1}>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="text-center p-6 bg-gradient-to-br from-[var(--primary-50)] to-[var(--slate-50)] rounded-2xl"
                >
                  <p className="text-3xl md:text-4xl font-bold text-[var(--primary-600)] mb-2">
                    {stat.value}
                  </p>
                  <p className="text-[var(--slate-600)] font-medium">{stat.label}</p>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Partenaires */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[var(--slate-50)]">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="text-center mb-16">
            <span className="inline-block px-4 py-2 bg-[var(--primary-100)] text-[var(--primary-700)] rounded-full text-sm font-medium mb-4">
              Écosystème
            </span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-[var(--slate-900)] mb-6">
              Ils nous font confiance
            </h2>
            <p className="text-lg text-[var(--slate-600)] max-w-3xl mx-auto">
              MaydayMayday est soutenu par un écosystème d&apos;acteurs majeurs de la santé, de l&apos;innovation et de l&apos;entrepreneuriat.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
            {partnerLogos.map((partner, index) => (
              <AnimatedSection key={index} delay={index * 0.05}>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="bg-white p-6 rounded-xl shadow-sm border border-[var(--slate-100)] flex items-center justify-center h-20"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-[var(--slate-100)] rounded-lg flex items-center justify-center text-[var(--slate-600)] font-bold text-sm">
                      {partner.initials}
                    </div>
                    <span className="text-[var(--slate-700)] font-medium text-sm">
                      {partner.name}
                    </span>
                  </div>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[var(--primary-700)] to-[var(--primary-900)]">
        <AnimatedSection className="max-w-4xl mx-auto text-center">
          <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-8">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
          </div>
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-6">
            Envie d&apos;en savoir plus ?
          </h2>
          <p className="text-lg text-[var(--primary-200)] mb-10 max-w-2xl mx-auto">
            Nous serions ravis d&apos;échanger avec vous sur notre vision et comment MaydayMayday peut s&apos;intégrer à votre écosystème.
          </p>
          <Button href="/contact" variant="secondary" size="lg" className="bg-white text-[var(--primary-700)] hover:bg-[var(--slate-100)]">
            Nous contacter
          </Button>
        </AnimatedSection>
      </section>
    </div>
  );
};

export default AProposContent;
