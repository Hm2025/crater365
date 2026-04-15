'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

interface HeroProps {
  title: string;
  subtitle: string;
  cta1Text?: string;
  cta1Href?: string;
  cta2Text?: string;
  cta2Href?: string;
  gradient?: boolean;
}

export default function Hero({
  title,
  subtitle,
  cta1Text = 'Get Demo',
  cta1Href = '/contact',
  cta2Text = 'Learn More',
  cta2Href = '#',
  gradient = true,
}: HeroProps) {
  return (
    <section className="relative min-h-screen pt-24 pb-12 overflow-hidden">
      {/* Gradient Background */}
      {gradient && (
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-20 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 left-1/3 w-96 h-96 bg-accent/5 rounded-full blur-3xl"></div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-block mb-6 px-4 py-2 bg-accent/10 text-accent rounded-full text-sm font-medium"
          >
            Enterprise ECM Platform
          </motion.div>

          {/* Main Title */}
          <h1 className="text-5xl md:text-7xl font-bold text-balance mb-6 text-primary leading-tight">
            {title}
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-foreground/70 text-balance mb-8 max-w-3xl mx-auto leading-relaxed">
            {subtitle}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Link
              href={cta1Href}
              className="px-8 py-4 bg-accent text-white rounded-lg font-semibold smooth-transition hover:glow-accent-strong hover:shadow-lg flex items-center gap-2"
            >
              {cta1Text}
              <ArrowRight size={18} />
            </Link>
            <Link
              href={cta2Href}
              className="px-8 py-4 border-2 border-primary text-primary rounded-lg font-semibold smooth-transition hover:bg-primary/5 flex items-center gap-2"
            >
              {cta2Text}
              <ArrowRight size={18} />
            </Link>
          </div>

          {/* Stats or Additional Info */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-foreground/50 text-sm"
          >
            Trusted by enterprise leaders in banking, government, and education
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
