"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import Button from "./Button";

interface PageHeaderProps {
  title: string;
  subtitle: string;
  breadcrumb: { label: string; href: string }[];
  imageSrc?: string;
  imageAlt?: string;
  ctaButtons?: {
    label: string;
    href: string;
    variant?: "primary" | "secondary" | "outline";
  }[];
}

const PageHeader: React.FC<PageHeaderProps> = ({
  title,
  subtitle,
  breadcrumb,
  imageSrc,
  imageAlt,
  ctaButtons,
}) => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[var(--slate-50)] via-[var(--primary-50)] to-[var(--slate-100)] pt-32 pb-20">
      {/* Background Pattern */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 opacity-30">
          <svg
            className="absolute w-full h-full"
            viewBox="0 0 1000 1000"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="xMidYMid slice"
          >
            <defs>
              <linearGradient id="headerGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="var(--primary-200)" stopOpacity="0.3" />
                <stop offset="100%" stopColor="var(--primary-400)" stopOpacity="0.1" />
              </linearGradient>
            </defs>
            <circle cx="100" cy="100" r="80" fill="url(#headerGrad)" />
            <circle cx="900" cy="200" r="120" fill="url(#headerGrad)" />
            <circle cx="500" cy="800" r="100" fill="url(#headerGrad)" />
            <circle cx="150" cy="600" r="60" fill="url(#headerGrad)" />
            <circle cx="850" cy="700" r="90" fill="url(#headerGrad)" />
          </svg>
        </div>
        {imageSrc && (
          <Image
            src={imageSrc}
            alt={imageAlt || "Background"}
            fill
            style={{ objectFit: "cover" }}
            quality={100}
            className="opacity-20"
          />
        )}
      </div>

      <div className="max-w-7xl mx-auto relative z-10 px-4 sm:px-6 lg:px-8 text-center">
        {/* Breadcrumb */}
        <motion.nav
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-6 text-sm font-medium text-[var(--slate-600)]"
        >
          <ol className="flex justify-center items-center space-x-2">
            {breadcrumb.map((item, index) => (
              <li key={index} className="flex items-center">
                <Link
                  href={item.href}
                  className="hover:text-[var(--primary-600)] transition-colors"
                >
                  {item.label}
                </Link>
                {index < breadcrumb.length - 1 && (
                  <svg
                    className="mx-2 h-4 w-4 text-[var(--slate-400)]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                )}
              </li>
            ))}
          </ol>
        </motion.nav>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-[var(--slate-900)] leading-tight mb-6"
        >
          {title}
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg md:text-xl text-[var(--slate-600)] mb-10 max-w-3xl mx-auto leading-relaxed"
        >
          {subtitle}
        </motion.p>

        {/* CTA Buttons */}
        {ctaButtons && ctaButtons.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row justify-center gap-4"
          >
            {ctaButtons.map((button, index) => (
              <Button
                key={index}
                href={button.href}
                variant={button.variant || "primary"}
              >
                {button.label}
              </Button>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default PageHeader;
