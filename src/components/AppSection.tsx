"use client";

import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";

const features = [
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    title: "Géolocalisation",
    description: "Trouvez les urgences les plus proches de votre position",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "Temps réel",
    description: "Informations actualisées toutes les 15 minutes",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    title: "Données sécurisées",
    description: "Protection totale de vos données personnelles",
  },
];

export default function AppSection() {
  return (
    <section className="py-24 lg:py-32 bg-[var(--slate-50)] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content */}
          <AnimatedSection>
            <span className="inline-block px-4 py-1.5 rounded-full bg-[var(--primary-100)] text-[var(--primary-700)] text-sm font-medium mb-4">
              Application mobile
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[var(--slate-900)] mb-6">
              Votre guide en temps réel vers les urgences disponibles
            </h2>
            <p className="text-lg text-[var(--slate-600)] leading-relaxed mb-8">
              L&apos;application MaydayMayday vous permet de prendre la meilleure décision 
              en situation d&apos;urgence. Orientation, décision, réduction des délais — 
              tout ce dont vous avez besoin dans votre poche.
            </p>

            {/* Features */}
            <div className="space-y-4">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + index * 0.1 }}
                  className="flex items-start gap-4 p-4 rounded-xl bg-white border border-[var(--slate-100)] hover:shadow-md transition-shadow"
                >
                  <div className="w-10 h-10 rounded-lg bg-[var(--primary-100)] text-[var(--primary-700)] flex items-center justify-center flex-shrink-0">
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold text-[var(--slate-900)] mb-1">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-[var(--slate-600)]">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* App store buttons placeholder */}
            <div className="flex flex-wrap gap-4 mt-8">
              <div className="flex items-center gap-3 px-6 py-3 bg-[var(--slate-900)] text-white rounded-xl hover:bg-[var(--slate-800)] transition-colors cursor-pointer">
                <svg className="w-7 h-7" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
                </svg>
                <div className="text-left">
                  <p className="text-xs opacity-80">Bientôt sur</p>
                  <p className="font-semibold text-sm">App Store</p>
                </div>
              </div>
              <div className="flex items-center gap-3 px-6 py-3 bg-[var(--slate-900)] text-white rounded-xl hover:bg-[var(--slate-800)] transition-colors cursor-pointer">
                <svg className="w-7 h-7" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 01-.61-.92V2.734a1 1 0 01.609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 010 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.8 8.99l-2.302 2.302-8.634-8.634z"/>
                </svg>
                <div className="text-left">
                  <p className="text-xs opacity-80">Bientôt sur</p>
                  <p className="font-semibold text-sm">Google Play</p>
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* Phone mockup */}
          <AnimatedSection delay={0.2} className="relative">
            <div className="relative max-w-sm mx-auto">
              {/* Phone frame */}
              <div className="relative bg-[var(--slate-900)] rounded-[3rem] p-3 shadow-2xl">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/3 h-7 bg-[var(--slate-900)] rounded-b-2xl" />
                
                {/* Screen */}
                <div className="relative bg-white rounded-[2.25rem] overflow-hidden aspect-[9/19]">
                  {/* App UI mockup */}
                  <div className="absolute inset-0 p-4">
                    {/* Header */}
                    <div className="flex items-center justify-between mb-6 pt-8">
                      <div>
                        <p className="text-xs text-[var(--slate-500)]">Votre position</p>
                        <p className="font-semibold text-sm text-[var(--slate-900)]">Paris, 75011</p>
                      </div>
                      <div className="w-8 h-8 rounded-full bg-[var(--primary-100)] flex items-center justify-center">
                        <svg className="w-4 h-4 text-[var(--primary-700)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                      </div>
                    </div>

                    {/* Map placeholder */}
                    <div className="rounded-2xl bg-gradient-to-br from-[var(--primary-50)] to-[var(--slate-100)] aspect-square mb-4 relative overflow-hidden">
                      {/* Simple map illustration */}
                      <svg className="absolute inset-0 w-full h-full opacity-30" viewBox="0 0 100 100">
                        <path d="M10 50 Q30 20 50 40 T90 30" stroke="var(--slate-400)" fill="none" strokeWidth="0.5" />
                        <path d="M5 70 Q40 40 60 60 T95 50" stroke="var(--slate-400)" fill="none" strokeWidth="0.5" />
                      </svg>
                      
                      {/* Markers */}
                      <div className="absolute top-1/4 left-1/3 w-3 h-3 rounded-full bg-[var(--status-available)] shadow-md" />
                      <div className="absolute top-1/2 left-1/2 w-3 h-3 rounded-full bg-[var(--status-moderate)] shadow-md" />
                      <div className="absolute top-2/3 left-2/3 w-3 h-3 rounded-full bg-[var(--status-available)] shadow-md" />
                      
                      {/* Current location */}
                      <div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2">
                        <div className="w-4 h-4 rounded-full bg-[var(--primary-600)] border-2 border-white shadow-lg" />
                        <div className="absolute inset-0 w-4 h-4 rounded-full bg-[var(--primary-600)] animate-ping opacity-30" />
                      </div>
                    </div>

                    {/* Nearby hospital card */}
                    <div className="bg-white rounded-xl p-3 shadow-sm border border-[var(--slate-100)]">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-[var(--status-available)]/10 flex items-center justify-center">
                          <span className="w-3 h-3 rounded-full bg-[var(--status-available)]" />
                        </div>
                        <div className="flex-1">
                          <p className="font-semibold text-xs text-[var(--slate-900)]">Hôpital Saint-Antoine</p>
                          <p className="text-[10px] text-[var(--slate-500)]">1.2 km • ~15 min d&apos;attente</p>
                        </div>
                        <svg className="w-5 h-5 text-[var(--primary-600)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating notification */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 }}
                className="absolute -right-4 top-1/4 bg-white rounded-xl p-3 shadow-xl border border-[var(--slate-100)] max-w-[180px]"
              >
                <div className="flex items-center gap-2 mb-1">
                  <span className="w-2 h-2 rounded-full bg-[var(--status-available)]" />
                  <span className="text-xs font-medium text-[var(--status-available)]">Disponible</span>
                </div>
                <p className="text-xs text-[var(--slate-600)]">3 urgences à moins de 10 min</p>
              </motion.div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
