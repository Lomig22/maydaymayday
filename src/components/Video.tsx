"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";

export default function Video() {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <section className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-block px-4 py-1.5 rounded-full bg-[var(--primary-100)] text-[var(--primary-700)] text-sm font-medium mb-4">
            Démonstration
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[var(--slate-900)] mb-6">
            MaydayMayday en action
          </h2>
          <p className="text-lg text-[var(--slate-600)] leading-relaxed">
            Découvrez comment notre solution transforme la prise de décision 
            dans les situations d&apos;urgence.
          </p>
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          <div className="max-w-4xl mx-auto">
            <div className="relative aspect-video rounded-2xl overflow-hidden bg-[var(--slate-100)] shadow-2xl shadow-[var(--slate-900)]/10">
              {/* Loading state */}
              {!isLoaded && (
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[var(--slate-100)] to-[var(--slate-200)]">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    className="w-12 h-12 border-4 border-[var(--primary-200)] border-t-[var(--primary-600)] rounded-full"
                  />
                </div>
              )}

              {/* Vimeo embed */}
              <iframe
                src="https://player.vimeo.com/video/1076911371?h=0&badge=0&autopause=0&player_id=0&app_id=58479&dnt=1"
                className="absolute inset-0 w-full h-full"
                frameBorder="0"
                allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media"
                title="MaydayMayday - Démonstration"
                onLoad={() => setIsLoaded(true)}
              />

              {/* Decorative corners */}
              <div className="absolute top-0 left-0 w-16 h-16 border-l-4 border-t-4 border-[var(--primary-300)] rounded-tl-2xl pointer-events-none opacity-50" />
              <div className="absolute bottom-0 right-0 w-16 h-16 border-r-4 border-b-4 border-[var(--primary-300)] rounded-br-2xl pointer-events-none opacity-50" />
            </div>

            {/* Video caption */}
            <p className="text-center text-sm text-[var(--slate-500)] mt-6">
              Présentation de la plateforme MaydayMayday et de ses fonctionnalités principales
            </p>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
