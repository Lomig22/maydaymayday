"use client";

import AnimatedSection from "./AnimatedSection";

const benefits = [
  {
    target: "Patients",
    icon: (
      <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
      </svg>
    ),
    benefit: "Moins d'attente, moins de stress",
    description: "Orientation vers les services les plus disponibles, réduisant significativement le temps d'attente et l'anxiété.",
    color: "var(--status-available)",
    bgColor: "var(--status-available)",
  },
  {
    target: "Personnel médical",
    icon: (
      <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0zm6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    benefit: "Pression réduite, meilleure organisation",
    description: "Flux de patients mieux répartis permettant une prise en charge optimale et des conditions de travail améliorées.",
    color: "var(--primary-600)",
    bgColor: "var(--primary-600)",
  },
  {
    target: "Personnel paramédical",
    icon: (
      <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
      </svg>
    ),
    benefit: "Décisions plus rapides et éclairées",
    description: "Informations en temps réel pour orienter les patients vers le bon service, sans perte de temps ni appels inutiles.",
    color: "var(--status-moderate)",
    bgColor: "var(--status-moderate)",
  },
  {
    target: "Systèmes de santé",
    icon: (
      <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
    benefit: "Optimisation globale des ressources",
    description: "Meilleure utilisation des capacités hospitalières, réduction des coûts et amélioration de la qualité des soins.",
    color: "var(--primary-800)",
    bgColor: "var(--primary-800)",
  },
];

export default function Benefits() {
  return (
    <section id="benefices" className="py-24 lg:py-32 bg-[var(--slate-50)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-[var(--primary-100)] text-[var(--primary-700)] text-sm font-medium mb-4">
            Les bénéfices
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[var(--slate-900)] mb-6">
            Une solution qui profite à tous
          </h2>
          <p className="text-lg text-[var(--slate-600)] leading-relaxed">
            MaydayMayday améliore l&apos;expérience de chaque acteur du système de santé, 
            des patients aux institutions.
          </p>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {benefits.map((item, index) => (
            <AnimatedSection key={index} delay={index * 0.1}>
              <div className="bg-white rounded-2xl p-8 shadow-sm border border-[var(--slate-100)] h-full hover:shadow-lg transition-all duration-300 group">
                <div className="flex items-start gap-6">
                  {/* Icon */}
                  <div
                    className="w-20 h-20 rounded-2xl flex items-center justify-center flex-shrink-0 transition-transform group-hover:scale-105"
                    style={{ 
                      backgroundColor: `color-mix(in srgb, ${item.bgColor} 10%, transparent)`,
                      color: item.color 
                    }}
                  >
                    {item.icon}
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <span 
                      className="inline-block px-3 py-1 rounded-full text-xs font-medium mb-3"
                      style={{ 
                        backgroundColor: `color-mix(in srgb, ${item.bgColor} 10%, transparent)`,
                        color: item.color 
                      }}
                    >
                      {item.target}
                    </span>
                    <h3 className="font-heading text-xl font-semibold text-[var(--slate-900)] mb-2">
                      {item.benefit}
                    </h3>
                    <p className="text-[var(--slate-600)] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
