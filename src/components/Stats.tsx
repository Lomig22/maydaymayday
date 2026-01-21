"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import AnimatedSection from "./AnimatedSection";

interface StatCardProps {
  value: string;
  label: string;
  description: string;
  source?: string;
  delay?: number;
}

function StatCard({ value, label, description, source, delay = 0 }: StatCardProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [displayValue, setDisplayValue] = useState("0");

  useEffect(() => {
    if (!isInView) return;

    // Extract numeric value for animation
    const numericMatch = value.match(/[\d.]+/);
    if (!numericMatch) {
      setDisplayValue(value);
      return;
    }

    const targetNumber = parseFloat(numericMatch[0]);
    const hasDecimal = value.includes("h") || value.includes("min");
    const duration = 2000;
    const startTime = Date.now();

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing function
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = targetNumber * eased;

      if (hasDecimal && value.includes("h")) {
        setDisplayValue(`${current.toFixed(0)}h${value.includes("min") ? value.split("h")[1] : ""}`);
      } else {
        setDisplayValue(value.replace(numericMatch[0], Math.round(current).toString()));
      }

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setDisplayValue(value);
      }
    };

    const timer = setTimeout(() => {
      requestAnimationFrame(animate);
    }, delay * 1000);

    return () => clearTimeout(timer);
  }, [isInView, value, delay]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay, ease: [0.25, 0.1, 0.25, 1] }}
      className="relative bg-white rounded-2xl p-8 shadow-sm border border-[var(--slate-100)] text-center group hover:shadow-lg transition-shadow duration-300"
    >
      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1 h-8 bg-gradient-to-b from-[var(--primary-500)] to-transparent rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
      
      <p className="font-heading text-5xl lg:text-6xl font-bold text-[var(--primary-700)] mb-2">
        {displayValue}
      </p>
      <p className="text-lg font-semibold text-[var(--slate-800)] mb-3">
        {label}
      </p>
      <p className="text-[var(--slate-600)] text-sm leading-relaxed">
        {description}
      </p>
      {source && (
        <p className="mt-4 pt-4 border-t border-[var(--slate-100)] text-xs text-[var(--slate-400)]">
          Source : {source}
        </p>
      )}
    </motion.div>
  );
}

export default function Stats() {
  const stats = [
    {
      value: "4h23",
      label: "Temps d'attente moyen",
      description: "C'est le temps d'attente moyen aux urgences en France, un chiffre en constante augmentation.",
      source: "Sénat.fr, 2022",
    },
    {
      value: "23",
      label: "Décès évitables",
      description: "Décès liés à une prise en charge tardive, identifiés par le SAMU sur une année.",
      source: "Rapport SAMU",
    },
    {
      value: "21M",
      label: "Passages annuels",
      description: "Plus de 21 millions de passages aux urgences chaque année, soit 1 Français sur 3.",
      source: "DREES, 2023",
    },
  ];

  return (
    <section className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-[var(--primary-100)] text-[var(--primary-700)] text-sm font-medium mb-4">
            Les chiffres
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[var(--slate-900)] mb-6">
            Quand chaque minute compte
          </h2>
          <p className="text-lg text-[var(--slate-600)] leading-relaxed">
            Derrière ces statistiques, ce sont des vies humaines. Chaque minute gagnée 
            peut faire la différence entre un diagnostic précoce et une complication grave.
          </p>
        </AnimatedSection>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {stats.map((stat, index) => (
            <StatCard
              key={index}
              value={stat.value}
              label={stat.label}
              description={stat.description}
              source={stat.source}
              delay={index * 0.15}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
