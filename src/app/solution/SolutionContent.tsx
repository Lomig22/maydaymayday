"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";
import Button from "@/components/Button";
import PageHeader from "@/components/PageHeader";

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, description }) => (
  <motion.div
    whileHover={{ y: -5 }}
    className="flex flex-col items-center text-center p-8 bg-white rounded-2xl shadow-sm border border-[var(--slate-100)] hover:shadow-lg transition-all duration-300"
  >
    <div className="w-16 h-16 bg-[var(--primary-100)] rounded-xl flex items-center justify-center mb-6 text-[var(--primary-600)]">
      {icon}
    </div>
    <h3 className="text-xl font-heading font-semibold text-[var(--slate-900)] mb-3">
      {title}
    </h3>
    <p className="text-[var(--slate-600)] leading-relaxed">{description}</p>
  </motion.div>
);

interface StepCardProps {
  step: string;
  title: string;
  description: string;
  features: string[];
  icon: React.ReactNode;
}

const StepCard: React.FC<StepCardProps> = ({
  step,
  title,
  description,
  features,
  icon,
}) => (
  <div className="relative flex flex-col items-center text-center p-8 bg-white rounded-2xl shadow-lg border border-[var(--slate-100)]">
    <div className="absolute -top-4 -left-4 bg-[var(--primary-600)] text-white rounded-full h-10 w-10 flex items-center justify-center text-lg font-bold shadow-lg">
      {step}
    </div>
    <div className="w-20 h-20 bg-gradient-to-br from-[var(--primary-100)] to-[var(--primary-200)] rounded-2xl flex items-center justify-center mb-6 text-[var(--primary-600)]">
      {icon}
    </div>
    <h3 className="text-2xl font-heading font-semibold text-[var(--slate-900)] mb-3">
      {title}
    </h3>
    <p className="text-[var(--slate-600)] mb-6 leading-relaxed">{description}</p>
    <ul className="text-left w-full space-y-3">
      {features.map((feature, index) => (
        <li key={index} className="flex items-center text-[var(--slate-700)]">
          <svg
            className="h-5 w-5 mr-3 text-[var(--success)]"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
          {feature}
        </li>
      ))}
    </ul>
  </div>
);

const SolutionContent: React.FC = () => {
  const breadcrumb = [
    { label: "Accueil", href: "/" },
    { label: "Solution", href: "/solution" },
  ];

  const ctaButtons = [
    { label: "Demander une démonstration", href: "/contact", variant: "primary" as const },
    { label: "Voir la vidéo", href: "#video", variant: "outline" as const },
  ];

  return (
    <div className="bg-white text-[var(--slate-900)]">
      {/* Hero */}
      <PageHeader
        title="L'application qui révolutionne les urgences"
        subtitle="MaydayMayday vous connecte aux urgences appropriées, en temps réel, pour une prise en charge rapide et efficace."
        breadcrumb={breadcrumb}
        ctaButtons={ctaButtons}
      />

      {/* Section: Fonctionnalités principales */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[var(--slate-50)]">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="text-center mb-16">
            <span className="inline-block px-4 py-2 bg-[var(--primary-100)] text-[var(--primary-700)] rounded-full text-sm font-medium mb-4">
              Fonctionnalités
            </span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-[var(--slate-900)] mb-6">
              Réduction de l&apos;attente, allègement de la pression
            </h2>
            <p className="text-lg text-[var(--slate-600)] max-w-3xl mx-auto">
              MaydayMayday apporte des bénéfices concrets et mesurables à tous les acteurs des urgences.
            </p>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <AnimatedSection delay={0.1}>
              <FeatureCard
                icon={
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                }
                title="Géolocalisation des urgences"
                description="Consultez instantanément la disponibilité en temps réel et par ordre de priorité des services d'urgence autour de vous."
              />
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <FeatureCard
                icon={
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                }
                title="Données en temps réel"
                description="Accédez aux informations d'attente en temps réel, dérivées du nombre de patients et de la disponibilité du personnel."
              />
            </AnimatedSection>
            <AnimatedSection delay={0.3}>
              <FeatureCard
                icon={
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                }
                title="Interface simple et accessible"
                description="Navigation facile et intuitive pour tous, conçue pour être utilisée même en situation de stress."
              />
            </AnimatedSection>
            <AnimatedSection delay={0.4}>
              <FeatureCard
                icon={
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                }
                title="Analyse et projection"
                description="Vert, orange, rouge ou noir : identifiez rapidement le niveau de saturation des établissements."
              />
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Section: Comment ça marche */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="text-center mb-16">
            <span className="inline-block px-4 py-2 bg-[var(--primary-100)] text-[var(--primary-700)] rounded-full text-sm font-medium mb-4">
              Comment ça marche
            </span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-[var(--slate-900)] mb-6">
              Simplicité d&apos;utilisation, résultats concrets
            </h2>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
            <AnimatedSection delay={0.1}>
              <StepCard
                step="01"
                title="Collecte en temps réel"
                description="Des capteurs discrets et non intrusifs détectent le nombre de patients en salle d'attente."
                features={[
                  "Capteurs non intrusifs",
                  "Données anonymisées",
                  "Mise à jour toutes les 15 min",
                ]}
                icon={
                  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4" />
                  </svg>
                }
              />
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <StepCard
                step="02"
                title="Analyse intelligente"
                description="Les données sont croisées avec la disponibilité du personnel médical pour calculer le taux d'occupation."
                features={[
                  "Croisement multi-sources",
                  "Calcul taux d'occupation",
                  "Prédiction intelligente",
                ]}
                icon={
                  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                }
              />
            </AnimatedSection>
            <AnimatedSection delay={0.3}>
              <StepCard
                step="03"
                title="Transparence totale"
                description="Les résultats sont affichés sur une carte interactive avec un code couleur simple et universel."
                features={[
                  "Carte interactive",
                  "Géolocalisation",
                  "Code couleur universel",
                ]}
                icon={
                  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                  </svg>
                }
              />
            </AnimatedSection>
          </div>

          {/* Code couleur */}
          <AnimatedSection className="mt-16">
            <div className="bg-[var(--slate-50)] p-8 md:p-12 rounded-3xl">
              <h3 className="text-2xl font-heading font-semibold text-[var(--slate-900)] mb-8 text-center">
                Code couleur universel
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div className="flex flex-col items-center text-center">
                  <div className="w-16 h-16 rounded-full bg-[var(--success)] mb-4 shadow-lg shadow-green-500/30"></div>
                  <p className="font-semibold text-[var(--slate-900)]">Disponible</p>
                  <p className="text-sm text-[var(--slate-600)]">Attente &lt; 1h</p>
                </div>
                <div className="flex flex-col items-center text-center">
                  <div className="w-16 h-16 rounded-full bg-[var(--warning)] mb-4 shadow-lg shadow-orange-500/30"></div>
                  <p className="font-semibold text-[var(--slate-900)]">Modéré</p>
                  <p className="text-sm text-[var(--slate-600)]">Attente 1-2h</p>
                </div>
                <div className="flex flex-col items-center text-center">
                  <div className="w-16 h-16 rounded-full bg-[var(--danger)] mb-4 shadow-lg shadow-red-500/30"></div>
                  <p className="font-semibold text-[var(--slate-900)]">Saturé</p>
                  <p className="text-sm text-[var(--slate-600)]">Attente &gt; 2h</p>
                </div>
                <div className="flex flex-col items-center text-center">
                  <div className="w-16 h-16 rounded-full bg-[var(--slate-800)] mb-4 shadow-lg shadow-slate-800/30"></div>
                  <p className="font-semibold text-[var(--slate-900)]">Critique</p>
                  <p className="text-sm text-[var(--slate-600)]">Urgences vitales</p>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Section: Vidéo */}
      <section id="video" className="py-20 px-4 sm:px-6 lg:px-8 bg-[var(--slate-900)]">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection className="text-center mb-12">
            <span className="inline-block px-4 py-2 bg-[var(--primary-900)] text-[var(--primary-300)] rounded-full text-sm font-medium mb-4">
              Démonstration
            </span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-6">
              Découvrez MaydayMayday en action
            </h2>
            <p className="text-lg text-[var(--slate-400)] max-w-2xl mx-auto">
              Voyez comment notre solution transforme la prise de décision dans les situations d&apos;urgence.
            </p>
          </AnimatedSection>

          <AnimatedSection>
            <div className="relative w-full aspect-video rounded-2xl shadow-2xl overflow-hidden border-4 border-[var(--slate-700)]">
              <iframe
                src="https://player.vimeo.com/video/1076911371?h=8d7a3c8e6d&color=4A90E2&title=0&byline=0&portrait=0"
                width="100%"
                height="100%"
                frameBorder="0"
                allow="autoplay; fullscreen; picture-in-picture"
                allowFullScreen
                title="MaydayMayday — Sauver des vies en réduisant l'attente aux urgences"
                className="absolute top-0 left-0 w-full h-full"
              ></iframe>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Section: Application Mobile */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <AnimatedSection>
              <span className="inline-block px-4 py-2 bg-[var(--primary-100)] text-[var(--primary-700)] rounded-full text-sm font-medium mb-4">
                Application mobile
              </span>
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-[var(--slate-900)] mb-6">
                Votre guide en temps réel vers les urgences disponibles
              </h2>
              <p className="text-lg text-[var(--slate-600)] mb-8 leading-relaxed">
                L&apos;application MaydayMayday vous permet de prendre la meilleure décision en situation d&apos;urgence. Orientation, décision, réduction des délais — tout ce dont vous avez besoin dans votre poche.
              </p>

              <div className="space-y-6 mb-10">
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-[var(--primary-100)] rounded-xl flex items-center justify-center mr-4 text-[var(--primary-600)] flex-shrink-0">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-[var(--slate-900)]">
                      Géolocalisation
                    </h3>
                    <p className="text-[var(--slate-600)]">
                      Trouvez les urgences les plus proches de votre position
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-[var(--primary-100)] rounded-xl flex items-center justify-center mr-4 text-[var(--primary-600)] flex-shrink-0">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-[var(--slate-900)]">
                      Temps réel
                    </h3>
                    <p className="text-[var(--slate-600)]">
                      Informations actualisées toutes les 15 minutes
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-[var(--primary-100)] rounded-xl flex items-center justify-center mr-4 text-[var(--primary-600)] flex-shrink-0">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-[var(--slate-900)]">
                      Données sécurisées
                    </h3>
                    <p className="text-[var(--slate-600)]">
                      Protection totale de vos données personnelles
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-4">
                <a
                  href="#"
                  className="inline-flex items-center px-5 py-3 bg-[var(--slate-900)] text-white rounded-xl hover:bg-[var(--slate-800)] transition-colors"
                >
                  <svg className="w-8 h-8 mr-3" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
                  </svg>
                  <div className="text-left">
                    <p className="text-xs opacity-80">Bientôt sur</p>
                    <p className="font-semibold">App Store</p>
                  </div>
                </a>
                <a
                  href="#"
                  className="inline-flex items-center px-5 py-3 bg-[var(--slate-900)] text-white rounded-xl hover:bg-[var(--slate-800)] transition-colors"
                >
                  <svg className="w-8 h-8 mr-3" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 01-.61-.92V2.734a1 1 0 01.609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 010 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.8 8.99l-2.302 2.302-8.634-8.634z"/>
                  </svg>
                  <div className="text-left">
                    <p className="text-xs opacity-80">Bientôt sur</p>
                    <p className="font-semibold">Google Play</p>
                  </div>
                </a>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <div className="relative flex justify-center">
                {/* Phone Frame */}
                <div className="relative w-72 md:w-80">
                  <div className="relative bg-[var(--slate-900)] rounded-[3rem] p-3 shadow-2xl">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-7 bg-[var(--slate-900)] rounded-b-2xl z-10"></div>
                    <div className="relative bg-gradient-to-br from-[var(--primary-500)] to-[var(--primary-700)] rounded-[2.5rem] overflow-hidden aspect-[9/19]">
                      {/* Placeholder App UI */}
                      <div className="p-6 pt-12">
                        <div className="bg-white/20 backdrop-blur rounded-2xl p-4 mb-4">
                          <div className="flex items-center gap-3 mb-3">
                            <div className="w-10 h-10 bg-white/30 rounded-full"></div>
                            <div>
                              <div className="h-3 w-24 bg-white/40 rounded mb-1"></div>
                              <div className="h-2 w-16 bg-white/30 rounded"></div>
                            </div>
                          </div>
                        </div>
                        <div className="space-y-3">
                          <div className="flex items-center gap-3 bg-white/10 backdrop-blur rounded-xl p-3">
                            <div className="w-4 h-4 bg-[var(--success)] rounded-full"></div>
                            <div className="flex-1">
                              <div className="h-2.5 w-full bg-white/30 rounded mb-1"></div>
                              <div className="h-2 w-2/3 bg-white/20 rounded"></div>
                            </div>
                          </div>
                          <div className="flex items-center gap-3 bg-white/10 backdrop-blur rounded-xl p-3">
                            <div className="w-4 h-4 bg-[var(--warning)] rounded-full"></div>
                            <div className="flex-1">
                              <div className="h-2.5 w-full bg-white/30 rounded mb-1"></div>
                              <div className="h-2 w-1/2 bg-white/20 rounded"></div>
                            </div>
                          </div>
                          <div className="flex items-center gap-3 bg-white/10 backdrop-blur rounded-xl p-3">
                            <div className="w-4 h-4 bg-[var(--danger)] rounded-full"></div>
                            <div className="flex-1">
                              <div className="h-2.5 w-full bg-white/30 rounded mb-1"></div>
                              <div className="h-2 w-3/4 bg-white/20 rounded"></div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* Decorative elements */}
                  <div className="absolute -top-8 -right-8 w-32 h-32 bg-[var(--primary-200)] rounded-full opacity-50 blur-2xl"></div>
                  <div className="absolute -bottom-8 -left-8 w-40 h-40 bg-[var(--primary-300)] rounded-full opacity-40 blur-3xl"></div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[var(--primary-700)] to-[var(--primary-900)]">
        <AnimatedSection className="max-w-4xl mx-auto text-center">
          <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-8">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
          </div>
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-6">
            Prêt à révolutionner vos urgences ?
          </h2>
          <p className="text-lg text-[var(--primary-200)] mb-10 max-w-2xl mx-auto">
            Rejoignez les établissements qui font confiance à MaydayMayday pour améliorer la gestion de leurs flux d&apos;urgence.
          </p>
          <Button href="/contact" variant="secondary" size="lg" className="bg-white text-[var(--primary-700)] hover:bg-[var(--slate-100)]">
            Demander une démonstration
          </Button>
        </AnimatedSection>
      </section>
    </div>
  );
};

export default SolutionContent;
