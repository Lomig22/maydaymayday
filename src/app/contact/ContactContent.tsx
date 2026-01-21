"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";
import Button from "@/components/Button";
import PageHeader from "@/components/PageHeader";

interface FAQItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onClick: () => void;
}

const FAQItem: React.FC<FAQItemProps> = ({ question, answer, isOpen, onClick }) => (
  <div className="border-b border-[var(--slate-200)]">
    <button
      onClick={onClick}
      className="w-full py-5 flex items-center justify-between text-left"
    >
      <span className="text-lg font-medium text-[var(--slate-900)]">{question}</span>
      <motion.svg
        animate={{ rotate: isOpen ? 180 : 0 }}
        className="w-5 h-5 text-[var(--primary-600)]"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
      </motion.svg>
    </button>
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="overflow-hidden"
        >
          <p className="pb-5 text-[var(--slate-600)] leading-relaxed">{answer}</p>
        </motion.div>
      )}
    </AnimatePresence>
  </div>
);

const ContactContent: React.FC = () => {
  const [openFAQ, setOpenFAQ] = useState<number | null>(0);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    organization: "",
    role: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const breadcrumb = [
    { label: "Accueil", href: "/" },
    { label: "Contact", href: "/contact" },
  ];

  const faqs = [
    {
      question: "Comment MaydayMayday collecte-t-il les données ?",
      answer:
        "MaydayMayday utilise des capteurs non intrusifs installés dans les services d'urgence. Ces capteurs comptent automatiquement le nombre de patients en salle d'attente et transmettent les données de manière anonymisée toutes les 15 minutes.",
    },
    {
      question: "La solution est-elle conforme au RGPD ?",
      answer:
        "Oui, MaydayMayday est 100% conforme au RGPD. Aucune donnée personnelle de patient n'est collectée. Nous traitons uniquement des données agrégées et anonymisées concernant les flux de patients.",
    },
    {
      question: "Combien de temps faut-il pour déployer la solution ?",
      answer:
        "Le déploiement de MaydayMayday est rapide et non perturbant. L'installation des capteurs et la configuration du système peuvent être réalisées en quelques jours, sans interruption de service.",
    },
    {
      question: "Quels types d'établissements peuvent utiliser MaydayMayday ?",
      answer:
        "MaydayMayday s'adresse à tous les établissements disposant d'un service d'urgence : hôpitaux publics, cliniques privées, centres hospitaliers universitaires, etc.",
    },
    {
      question: "Comment puis-je obtenir une démonstration ?",
      answer:
        "Remplissez le formulaire de contact ci-dessous ou envoyez-nous un email à contact@maydaymayday.fr. Notre équipe vous contactera dans les 24h pour organiser une démonstration personnalisée.",
    },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    setFormData({ name: "", email: "", organization: "", role: "", message: "" });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="bg-white text-[var(--slate-900)]">
      {/* Hero */}
      <PageHeader
        title="Parlons de votre projet"
        subtitle="Notre équipe est à votre disposition pour répondre à vos questions et vous accompagner dans votre démarche."
        breadcrumb={breadcrumb}
      />

      {/* Contact Form + Info */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Form */}
            <AnimatedSection>
              <div className="bg-[var(--slate-50)] p-8 md:p-10 rounded-2xl">
                <h2 className="text-2xl font-heading font-bold text-[var(--slate-900)] mb-6">
                  Envoyez-nous un message
                </h2>

                <AnimatePresence mode="wait">
                  {isSubmitted ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-center py-12"
                    >
                      <div className="w-16 h-16 bg-[var(--success)] rounded-full flex items-center justify-center mx-auto mb-6">
                        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <h3 className="text-xl font-semibold text-[var(--slate-900)] mb-2">
                        Message envoyé !
                      </h3>
                      <p className="text-[var(--slate-600)] mb-6">
                        Merci pour votre message. Notre équipe vous contactera dans les plus brefs délais.
                      </p>
                      <Button onClick={() => setIsSubmitted(false)} variant="outline">
                        Envoyer un autre message
                      </Button>
                    </motion.div>
                  ) : (
                    <motion.form
                      initial={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onSubmit={handleSubmit}
                      className="space-y-6"
                    >
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <label
                            htmlFor="name"
                            className="block text-sm font-medium text-[var(--slate-700)] mb-2"
                          >
                            Nom complet *
                          </label>
                          <input
                            type="text"
                            id="name"
                            name="name"
                            required
                            value={formData.name}
                            onChange={handleChange}
                            className="w-full px-4 py-3 rounded-xl border border-[var(--slate-200)] bg-white focus:ring-2 focus:ring-[var(--primary-500)] focus:border-transparent transition-all"
                            placeholder="Jean Dupont"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="email"
                            className="block text-sm font-medium text-[var(--slate-700)] mb-2"
                          >
                            Email professionnel *
                          </label>
                          <input
                            type="email"
                            id="email"
                            name="email"
                            required
                            value={formData.email}
                            onChange={handleChange}
                            className="w-full px-4 py-3 rounded-xl border border-[var(--slate-200)] bg-white focus:ring-2 focus:ring-[var(--primary-500)] focus:border-transparent transition-all"
                            placeholder="jean.dupont@hopital.fr"
                          />
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <label
                            htmlFor="organization"
                            className="block text-sm font-medium text-[var(--slate-700)] mb-2"
                          >
                            Organisation
                          </label>
                          <input
                            type="text"
                            id="organization"
                            name="organization"
                            value={formData.organization}
                            onChange={handleChange}
                            className="w-full px-4 py-3 rounded-xl border border-[var(--slate-200)] bg-white focus:ring-2 focus:ring-[var(--primary-500)] focus:border-transparent transition-all"
                            placeholder="CHU Paris"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="role"
                            className="block text-sm font-medium text-[var(--slate-700)] mb-2"
                          >
                            Votre rôle
                          </label>
                          <select
                            id="role"
                            name="role"
                            value={formData.role}
                            onChange={handleChange}
                            className="w-full px-4 py-3 rounded-xl border border-[var(--slate-200)] bg-white focus:ring-2 focus:ring-[var(--primary-500)] focus:border-transparent transition-all"
                          >
                            <option value="">Sélectionnez...</option>
                            <option value="medecin">Médecin</option>
                            <option value="directeur">Directeur d&apos;établissement</option>
                            <option value="ambulancier">Ambulancier / SAMU</option>
                            <option value="dsi">DSI / IT</option>
                            <option value="autre">Autre</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="message"
                          className="block text-sm font-medium text-[var(--slate-700)] mb-2"
                        >
                          Votre message *
                        </label>
                        <textarea
                          id="message"
                          name="message"
                          required
                          rows={5}
                          value={formData.message}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-xl border border-[var(--slate-200)] bg-white focus:ring-2 focus:ring-[var(--primary-500)] focus:border-transparent transition-all resize-none"
                          placeholder="Décrivez votre projet ou posez-nous vos questions..."
                        />
                      </div>

                      <Button
                        variant="primary"
                        size="lg"
                        className="w-full"
                      >
                        {isSubmitting ? (
                          <span className="flex items-center justify-center">
                            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Envoi en cours...
                          </span>
                        ) : (
                          "Envoyer le message"
                        )}
                      </Button>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </AnimatedSection>

            {/* Contact Info */}
            <AnimatedSection delay={0.2}>
              <div className="space-y-8">
                <div>
                  <h2 className="text-2xl font-heading font-bold text-[var(--slate-900)] mb-6">
                    Autres moyens de nous contacter
                  </h2>
                  
                  <div className="space-y-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-[var(--primary-100)] rounded-xl flex items-center justify-center text-[var(--primary-600)] flex-shrink-0">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                      </div>
                      <div>
                        <h3 className="font-semibold text-[var(--slate-900)] mb-1">Email</h3>
                        <a
                          href="mailto:contact@maydaymayday.fr"
                          className="text-[var(--primary-600)] hover:underline"
                        >
                          contact@maydaymayday.fr
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-[var(--primary-100)] rounded-xl flex items-center justify-center text-[var(--primary-600)] flex-shrink-0">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                      </div>
                      <div>
                        <h3 className="font-semibold text-[var(--slate-900)] mb-1">Adresse</h3>
                        <p className="text-[var(--slate-600)]">
                          Station F<br />
                          5 Parvis Alan Turing<br />
                          75013 Paris, France
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-[var(--primary-100)] rounded-xl flex items-center justify-center text-[var(--primary-600)] flex-shrink-0">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <div>
                        <h3 className="font-semibold text-[var(--slate-900)] mb-1">
                          Horaires
                        </h3>
                        <p className="text-[var(--slate-600)]">
                          Lundi - Vendredi : 9h00 - 18h00
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Social */}
                <div className="pt-8 border-t border-[var(--slate-200)]">
                  <h3 className="font-semibold text-[var(--slate-900)] mb-4">
                    Suivez-nous
                  </h3>
                  <div className="flex gap-4">
                    <a
                      href="#"
                      className="w-10 h-10 bg-[var(--slate-100)] rounded-lg flex items-center justify-center text-[var(--slate-600)] hover:bg-[var(--primary-100)] hover:text-[var(--primary-600)] transition-colors"
                    >
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                      </svg>
                    </a>
                    <a
                      href="#"
                      className="w-10 h-10 bg-[var(--slate-100)] rounded-lg flex items-center justify-center text-[var(--slate-600)] hover:bg-[var(--primary-100)] hover:text-[var(--primary-600)] transition-colors"
                    >
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[var(--slate-50)]">
        <div className="max-w-3xl mx-auto">
          <AnimatedSection className="text-center mb-12">
            <span className="inline-block px-4 py-2 bg-[var(--primary-100)] text-[var(--primary-700)] rounded-full text-sm font-medium mb-4">
              FAQ
            </span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-[var(--slate-900)] mb-6">
              Questions fréquentes
            </h2>
          </AnimatedSection>

          <AnimatedSection>
            <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-[var(--slate-100)]">
              {faqs.map((faq, index) => (
                <FAQItem
                  key={index}
                  question={faq.question}
                  answer={faq.answer}
                  isOpen={openFAQ === index}
                  onClick={() => setOpenFAQ(openFAQ === index ? null : index)}
                />
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[var(--primary-700)] to-[var(--primary-900)]">
        <AnimatedSection className="max-w-4xl mx-auto text-center">
          <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-8">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
          </div>
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-6">
            Besoin d&apos;une réponse rapide ?
          </h2>
          <p className="text-lg text-[var(--primary-200)] mb-10 max-w-2xl mx-auto">
            Notre équipe est disponible pour vous accompagner. N&apos;hésitez pas à nous contacter directement par email.
          </p>
          <a
            href="mailto:contact@maydaymayday.fr"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-[var(--primary-700)] rounded-xl font-semibold hover:bg-[var(--slate-100)] transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            contact@maydaymayday.fr
          </a>
        </AnimatedSection>
      </section>
    </div>
  );
};

export default ContactContent;
