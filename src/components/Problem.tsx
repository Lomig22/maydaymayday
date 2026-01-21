"use client";

import AnimatedSection from "./AnimatedSection";

const problems = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "Saturation des services",
    description: "Les services d'urgence sont régulièrement saturés, créant des délais d'attente dangereux pour les patients.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
      </svg>
    ),
    title: "Déséquilibre entre établissements",
    description: "Certains hôpitaux sont débordés tandis que d'autres à proximité disposent de capacités disponibles.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
      </svg>
    ),
    title: "Manque de visibilité en temps réel",
    description: "Aucune vue d'ensemble n'existe pour connaître instantanément l'état d'occupation des urgences.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
    title: "Impact humain majeur",
    description: "Les conséquences affectent directement les patients, leurs proches et le personnel médical épuisé.",
  },
];

export default function Problem() {
  return (
    <section id="probleme" className="py-24 lg:py-32 bg-[var(--slate-50)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-[var(--status-busy)]/10 text-[var(--status-busy)] text-sm font-medium mb-4">
            La problématique
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[var(--slate-900)] mb-6">
            Urgences sous pression, conséquences humaines majeures
          </h2>
          <p className="text-lg text-[var(--slate-600)] leading-relaxed">
            Le système d&apos;urgences français fait face à une crise profonde. Chaque jour, 
            des milliers de patients subissent les conséquences d&apos;un manque de coordination.
          </p>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {problems.map((problem, index) => (
            <AnimatedSection key={index} delay={index * 0.1}>
              <div className="bg-white rounded-2xl p-8 shadow-sm border border-[var(--slate-100)] hover:shadow-md hover:border-[var(--primary-200)] transition-all duration-300 h-full">
                <div className="w-14 h-14 rounded-xl bg-[var(--primary-100)] text-[var(--primary-700)] flex items-center justify-center mb-6">
                  {problem.icon}
                </div>
                <h3 className="font-heading text-xl font-semibold text-[var(--slate-900)] mb-3">
                  {problem.title}
                </h3>
                <p className="text-[var(--slate-600)] leading-relaxed">
                  {problem.description}
                </p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
