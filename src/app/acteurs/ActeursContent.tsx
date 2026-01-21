"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";
import Button from "@/components/Button";
import PageHeader from "@/components/PageHeader";

interface Actor {
  id: string;
  label: string;
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  testimonial: {
    quote: string;
    author: string;
    role: string;
  };
  color: string;
}

const actors: Actor[] = [
  {
    id: "patients",
    label: "Patients & familles",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
      </svg>
    ),
    title: "Patients & familles",
    subtitle: "Trouvez les urgences les plus adaptées, rapidement.",
    description:
      "En situation d'urgence, chaque minute compte. MaydayMayday vous guide vers le service d'urgence le plus approprié, en tenant compte de la disponibilité en temps réel.",
    features: [
      "Visualisation des temps d'attente en temps réel",
      "Géolocalisation des services d'urgence proches",
      "Orientation vers les établissements les moins saturés",
      "Interface simple utilisable en situation de stress",
    ],
    testimonial: {
      quote:
        "En pleine nuit, j'ai pu trouver des urgences disponibles à moins de 20 minutes. Mon fils a été pris en charge rapidement.",
      author: "Sophie M.",
      role: "Mère de famille",
    },
    color: "from-blue-500 to-blue-700",
  },
  {
    id: "medecins",
    label: "Médecins urgentistes",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
    title: "Médecins urgentistes",
    subtitle: "Moins de pression, plus d'efficacité.",
    description:
      "MaydayMayday permet une meilleure répartition des flux de patients, réduisant la surcharge de travail et améliorant les conditions de prise en charge.",
    features: [
      "Tableau de bord en temps réel de l'affluence",
      "Alertes en cas de saturation imminente",
      "Optimisation de la gestion des lits et des ressources",
      "Meilleure coordination avec les équipes pré-hospitalières",
    ],
    testimonial: {
      quote:
        "La solution MaydayMayday a transformé notre quotidien. Nous pouvons anticiper les pics d'affluence et mieux organiser nos équipes.",
      author: "Dr. Jean Dupont",
      role: "Chef de service des urgences, CHU Lyon",
    },
    color: "from-green-500 to-green-700",
  },
  {
    id: "ambulanciers",
    label: "Ambulanciers & SAMU",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: "Ambulanciers & SAMU",
    subtitle: "Décisions plus rapides et plus éclairées.",
    description:
      "Accédez en temps réel à l'état des urgences pour orienter les patients vers l'établissement le plus adapté, sans perte de temps ni appels inutiles.",
    features: [
      "Vue d'ensemble des disponibilités hospitalières",
      "Itinéraires optimisés vers les urgences",
      "Communication facilitée avec les services d'accueil",
      "Réduction des transferts inutiles de patients",
    ],
    testimonial: {
      quote:
        "En tant qu'ambulancier, avoir une vision claire des urgences disponibles en temps réel est un atout majeur pour sauver des vies.",
      author: "Marc Dubois",
      role: "Ambulancier, SAMU 75",
    },
    color: "from-orange-500 to-orange-700",
  },
  {
    id: "hopitaux",
    label: "Hôpitaux & cliniques",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
    title: "Hôpitaux & cliniques",
    subtitle: "Gestion optimisée des ressources.",
    description:
      "MaydayMayday offre une visibilité globale sur l'affluence et la capacité des services d'urgence, permettant une meilleure planification.",
    features: [
      "Tableaux de bord de suivi de l'activité",
      "Données agrégées pour l'analyse stratégique",
      "Amélioration de la satisfaction patient",
      "Réduction des coûts liés à la sur-occupation",
    ],
    testimonial: {
      quote:
        "L'intégration de MaydayMayday a permis à notre établissement d'optimiser la gestion de nos urgences de manière significative.",
      author: "Dr. Sylvie Lefevre",
      role: "Directrice d'hôpital, AP-HP",
    },
    color: "from-purple-500 to-purple-700",
  },
];

const ActeursContent: React.FC = () => {
  const [activeActor, setActiveActor] = useState(actors[0]);

  const breadcrumb = [
    { label: "Accueil", href: "/" },
    { label: "Acteurs", href: "/acteurs" },
  ];

  const ctaButtons = [
    { label: "Nous contacter", href: "/contact", variant: "primary" as const },
    { label: "Voir la solution", href: "/solution", variant: "outline" as const },
  ];

  return (
    <div className="bg-white text-[var(--slate-900)]">
      {/* Hero */}
      <PageHeader
        title="Une solution pour chaque acteur"
        subtitle="Du patient à l'hôpital, en passant par les ambulanciers et les médecins, MaydayMayday répond aux besoins spécifiques de chaque intervenant."
        breadcrumb={breadcrumb}
        ctaButtons={ctaButtons}
      />

      {/* Tabs */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Tab buttons */}
          <AnimatedSection className="flex flex-wrap justify-center gap-3 mb-12">
            {actors.map((actor) => (
              <button
                key={actor.id}
                onClick={() => setActiveActor(actor)}
                className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl font-medium transition-all duration-300 ${
                  activeActor.id === actor.id
                    ? "bg-[var(--primary-600)] text-white shadow-lg shadow-[var(--primary-600)]/30"
                    : "bg-[var(--slate-100)] text-[var(--slate-700)] hover:bg-[var(--slate-200)]"
                }`}
              >
                {actor.icon}
                <span className="hidden sm:inline">{actor.label}</span>
              </button>
            ))}
          </AnimatedSection>

          {/* Content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeActor.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="grid md:grid-cols-2 gap-12 items-center"
            >
              {/* Left: Info */}
              <div>
                <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r ${activeActor.color} text-white text-sm font-medium mb-6`}>
                  {activeActor.icon}
                  {activeActor.label}
                </div>

                <h2 className="text-3xl md:text-4xl font-heading font-bold text-[var(--slate-900)] mb-4">
                  {activeActor.title}
                </h2>

                <p className="text-xl text-[var(--primary-600)] font-medium mb-6">
                  {activeActor.subtitle}
                </p>

                <p className="text-lg text-[var(--slate-600)] mb-8 leading-relaxed">
                  {activeActor.description}
                </p>

                <ul className="space-y-4 mb-10">
                  {activeActor.features.map((feature, index) => (
                    <li key={index} className="flex items-start text-[var(--slate-700)]">
                      <svg className="w-6 h-6 mr-3 text-[var(--success)] flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button href="/contact" variant="primary">
                  En savoir plus
                </Button>
              </div>

              {/* Right: Visual + Testimonial */}
              <div className="relative">
                {/* Phone mockup */}
                <div className="relative mx-auto w-64 md:w-72">
                  <div className={`relative bg-gradient-to-br ${activeActor.color} rounded-[3rem] p-3 shadow-2xl`}>
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-6 bg-[var(--slate-900)] rounded-b-xl z-10"></div>
                    <div className="relative bg-white rounded-[2.5rem] overflow-hidden aspect-[9/19]">
                      {/* App UI Placeholder */}
                      <div className="p-5 pt-10">
                        <div className="h-3 w-24 bg-[var(--slate-200)] rounded mb-2"></div>
                        <div className="h-2 w-32 bg-[var(--slate-100)] rounded mb-6"></div>
                        
                        <div className="space-y-3">
                          <div className="flex items-center gap-3 bg-[var(--slate-50)] rounded-xl p-3">
                            <div className="w-4 h-4 bg-[var(--success)] rounded-full"></div>
                            <div className="flex-1">
                              <div className="h-2.5 w-full bg-[var(--slate-200)] rounded mb-1"></div>
                              <div className="h-2 w-2/3 bg-[var(--slate-100)] rounded"></div>
                            </div>
                          </div>
                          <div className="flex items-center gap-3 bg-[var(--slate-50)] rounded-xl p-3">
                            <div className="w-4 h-4 bg-[var(--warning)] rounded-full"></div>
                            <div className="flex-1">
                              <div className="h-2.5 w-full bg-[var(--slate-200)] rounded mb-1"></div>
                              <div className="h-2 w-1/2 bg-[var(--slate-100)] rounded"></div>
                            </div>
                          </div>
                          <div className="flex items-center gap-3 bg-[var(--slate-50)] rounded-xl p-3">
                            <div className="w-4 h-4 bg-[var(--danger)] rounded-full"></div>
                            <div className="flex-1">
                              <div className="h-2.5 w-full bg-[var(--slate-200)] rounded mb-1"></div>
                              <div className="h-2 w-3/4 bg-[var(--slate-100)] rounded"></div>
                            </div>
                          </div>
                        </div>

                        <div className="mt-6 bg-[var(--primary-50)] rounded-xl p-3">
                          <div className="h-2 w-20 bg-[var(--primary-200)] rounded mb-2"></div>
                          <div className="h-8 w-full bg-[var(--primary-100)] rounded"></div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Decorative elements */}
                  <div className={`absolute -top-6 -right-6 w-24 h-24 bg-gradient-to-br ${activeActor.color} rounded-full opacity-30 blur-2xl`}></div>
                  <div className={`absolute -bottom-6 -left-6 w-32 h-32 bg-gradient-to-br ${activeActor.color} rounded-full opacity-20 blur-3xl`}></div>
                </div>

                {/* Testimonial Card */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="mt-8 bg-[var(--slate-50)] p-6 rounded-2xl shadow-sm border border-[var(--slate-100)]"
                >
                  <svg className="w-8 h-8 text-[var(--primary-200)] mb-3" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                  </svg>
                  <p className="text-[var(--slate-700)] italic mb-4">
                    &ldquo;{activeActor.testimonial.quote}&rdquo;
                  </p>
                  <div>
                    <p className="font-semibold text-[var(--slate-900)]">
                      {activeActor.testimonial.author}
                    </p>
                    <p className="text-sm text-[var(--slate-600)]">
                      {activeActor.testimonial.role}
                    </p>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Résumé des profils */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[var(--slate-50)]">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="text-center mb-16">
            <span className="inline-block px-4 py-2 bg-[var(--primary-100)] text-[var(--primary-700)] rounded-full text-sm font-medium mb-4">
              Vue d&apos;ensemble
            </span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-[var(--slate-900)] mb-6">
              Chaque acteur, une solution adaptée
            </h2>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {actors.map((actor, index) => (
              <AnimatedSection key={actor.id} delay={index * 0.1}>
                <motion.div
                  whileHover={{ y: -8 }}
                  onClick={() => {
                    setActiveActor(actor);
                    window.scrollTo({ top: 400, behavior: "smooth" });
                  }}
                  className="cursor-pointer bg-white p-6 rounded-2xl shadow-sm border border-[var(--slate-100)] hover:shadow-lg transition-all duration-300"
                >
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${actor.color} flex items-center justify-center text-white mb-4`}>
                    {actor.icon}
                  </div>
                  <h3 className="text-lg font-heading font-semibold text-[var(--slate-900)] mb-2">
                    {actor.label}
                  </h3>
                  <p className="text-sm text-[var(--slate-600)]">
                    {actor.subtitle}
                  </p>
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
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </div>
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-6">
            Prêt à rejoindre le mouvement ?
          </h2>
          <p className="text-lg text-[var(--primary-200)] mb-10 max-w-2xl mx-auto">
            Quel que soit votre rôle dans le système de santé, MaydayMayday a une solution pour vous.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button href="/contact" variant="secondary" size="lg" className="bg-white text-[var(--primary-700)] hover:bg-[var(--slate-100)]">
              Nous contacter
            </Button>
            <Button href="/solution" variant="outline" size="lg" className="border-white/30 text-white hover:bg-white/10">
              Découvrir la solution
            </Button>
          </div>
        </AnimatedSection>
      </section>
    </div>
  );
};

export default ActeursContent;
