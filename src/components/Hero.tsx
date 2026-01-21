"use client";

import { motion } from "framer-motion";
import Button from "./Button";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Pattern */}
      <div className="absolute inset-0 -z-10">
        {/* Gradient background */}
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--primary-50)] via-white to-white" />
        
        {/* Abstract grid pattern */}
        <svg
          className="absolute inset-0 w-full h-full opacity-[0.03]"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id="heroGrid"
              width="60"
              height="60"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 60 0 L 0 0 0 60"
                fill="none"
                stroke="var(--primary-800)"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#heroGrid)" />
        </svg>

        {/* Floating shapes */}
        <motion.div
          animate={{
            y: [0, -20, 0],
            rotate: [0, 5, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-1/4 right-[15%] w-64 h-64 rounded-full bg-gradient-to-br from-[var(--primary-100)] to-[var(--primary-200)] opacity-40 blur-3xl"
        />
        <motion.div
          animate={{
            y: [0, 20, 0],
            rotate: [0, -5, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-1/4 left-[10%] w-80 h-80 rounded-full bg-gradient-to-tr from-[var(--status-available)]/10 to-[var(--primary-200)] opacity-30 blur-3xl"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="text-center lg:text-left"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--primary-100)] text-[var(--primary-800)] text-sm font-medium mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-[var(--status-available)] animate-pulse" />
              Solution déployée en France
            </motion.div>

            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-[var(--slate-900)] leading-tight mb-6">
              Gagnez du temps.{" "}
              <span className="text-[var(--primary-700)]">Sauvez des vies.</span>
            </h1>

            <p className="text-lg sm:text-xl text-[var(--slate-600)] leading-relaxed mb-8 max-w-xl mx-auto lg:mx-0">
              La solution qui oriente en temps réel vers les services d&apos;urgence 
              les moins saturés. Pour des décisions plus rapides, des soins plus efficaces.
            </p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <Button href="#solution" size="lg">
                Découvrir la solution
              </Button>
              <Button href="#contact" variant="outline" size="lg">
                Nous contacter
              </Button>
            </motion.div>

            {/* Trust indicators */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="mt-12 pt-8 border-t border-[var(--slate-200)]"
            >
              <p className="text-sm text-[var(--slate-500)] mb-4">
                Ils nous font confiance
              </p>
              <div className="flex items-center gap-8 justify-center lg:justify-start opacity-60">
                <div className="text-[var(--slate-400)] font-semibold text-sm">INSEAD</div>
                <div className="text-[var(--slate-400)] font-semibold text-sm">Station F</div>
                <div className="text-[var(--slate-400)] font-semibold text-sm">X-HEC</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Visual Element - Abstract Map/Dashboard */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
            className="relative hidden lg:block"
          >
            <div className="relative aspect-square max-w-lg mx-auto">
              {/* Main card */}
              <div className="absolute inset-4 rounded-3xl bg-white shadow-2xl shadow-[var(--primary-900)]/10 border border-[var(--slate-100)] overflow-hidden">
                {/* Header */}
                <div className="p-6 border-b border-[var(--slate-100)]">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-[var(--slate-500)]">Urgences disponibles</p>
                      <p className="text-2xl font-bold text-[var(--slate-900)]">Île-de-France</p>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-[var(--status-available)]">
                      <span className="w-2 h-2 rounded-full bg-[var(--status-available)] animate-pulse" />
                      En direct
                    </div>
                  </div>
                </div>

                {/* Map placeholder */}
                <div className="p-6">
                  <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-[var(--slate-50)] to-[var(--primary-50)] relative overflow-hidden">
                    {/* Abstract map lines */}
                    <svg className="absolute inset-0 w-full h-full opacity-20" viewBox="0 0 200 150">
                      <path d="M20 80 Q60 20 100 60 T180 40" stroke="var(--slate-400)" fill="none" strokeWidth="0.5" />
                      <path d="M10 120 Q80 60 120 100 T190 80" stroke="var(--slate-400)" fill="none" strokeWidth="0.5" />
                      <path d="M40 140 Q100 90 140 120 T200 100" stroke="var(--slate-400)" fill="none" strokeWidth="0.5" />
                    </svg>

                    {/* Location markers */}
                    {[
                      { top: "25%", left: "30%", status: "available" },
                      { top: "40%", left: "55%", status: "moderate" },
                      { top: "60%", left: "35%", status: "available" },
                      { top: "35%", left: "70%", status: "busy" },
                      { top: "70%", left: "60%", status: "available" },
                    ].map((marker, i) => (
                      <motion.div
                        key={i}
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.8 + i * 0.1, type: "spring" }}
                        className="absolute"
                        style={{ top: marker.top, left: marker.left }}
                      >
                        <div
                          className={`w-4 h-4 rounded-full border-2 border-white shadow-lg ${
                            marker.status === "available"
                              ? "bg-[var(--status-available)]"
                              : marker.status === "moderate"
                              ? "bg-[var(--status-moderate)]"
                              : "bg-[var(--status-busy)]"
                          }`}
                        />
                        {marker.status === "available" && (
                          <div className="absolute inset-0 w-4 h-4 rounded-full bg-[var(--status-available)] animate-ping opacity-40" />
                        )}
                      </motion.div>
                    ))}
                  </div>

                  {/* Legend */}
                  <div className="flex items-center justify-center gap-6 mt-4 text-xs text-[var(--slate-600)]">
                    <div className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full bg-[var(--status-available)]" />
                      Disponible
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full bg-[var(--status-moderate)]" />
                      Modéré
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full bg-[var(--status-busy)]" />
                      Saturé
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating stats card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2, duration: 0.5 }}
                className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-xl p-4 border border-[var(--slate-100)]"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-[var(--status-available)]/10 flex items-center justify-center">
                    <svg className="w-6 h-6 text-[var(--status-available)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-[var(--slate-900)]">-47%</p>
                    <p className="text-xs text-[var(--slate-500)]">Temps d&apos;attente</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-6 h-10 rounded-full border-2 border-[var(--slate-300)] flex items-start justify-center p-2"
        >
          <div className="w-1.5 h-1.5 rounded-full bg-[var(--slate-400)]" />
        </motion.div>
      </motion.div>
    </section>
  );
}
