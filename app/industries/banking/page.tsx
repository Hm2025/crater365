'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Shield, Zap, TrendingUp } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import Navbar from '@/components/navbar';
import Footer from '@/components/footer';

export default function BankingPage() {
  const challenges = [
    'Managing millions of documents with strict regulatory requirements',
    'Ensuring 24/7 security and compliance with financial regulations',
    'Accelerating document processing for faster customer service',
    'Reducing operational costs through automation',
  ];

  const solutions = [
    {
      icon: Shield,
      title: 'Regulatory Compliance',
      description: 'Full compliance with KYC, AML, and banking regulations with audit trails.',
    },
    {
      icon: Zap,
      title: 'Secure Document Management',
      description: 'Enterprise-grade security for sensitive financial documents.',
    },
    {
      icon: TrendingUp,
      title: 'Process Automation',
      description: 'Automate loan processing, account opening, and customer verification.',
    },
  ];

  const benefits = [
    { metric: '95%', description: 'Faster loan processing' },
    { metric: '40%', description: 'Cost reduction' },
    { metric: '100%', description: 'Regulatory compliance' },
  ];

  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center bg-gradient-to-br from-primary via-primary to-primary/90 text-white overflow-hidden pt-20">
        <Image
          src="/images/banking-sector.jpg"
          alt="Banking & Financial Services"
          fill
          className="absolute inset-0 object-cover opacity-20"
          priority
        />
        <div className="container mx-auto px-4 max-w-6xl relative z-10 py-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <Link href="/" className="text-accent hover:text-accent/80 mb-6 inline-flex items-center gap-2">
              <ArrowRight className="w-4 h-4 rotate-180" /> Back to Home
            </Link>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Banking & Financial Services
            </h1>
            <p className="text-xl text-white/90 mb-8">
              Secure document management for banks, insurance companies, and fintech organizations.
            </p>
            <Button className="bg-accent text-primary hover:bg-accent/90 text-lg h-12 px-8">
              Request a Demo
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Challenges Section */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4 max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-16"
          >
            <h2 className="text-4xl font-bold text-primary mb-6">Key Challenges in Banking</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {challenges.map((challenge, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex gap-4 p-6 bg-white rounded-lg border border-border"
                >
                  <div className="text-accent text-2xl flex-shrink-0">→</div>
                  <p className="text-muted-foreground">{challenge}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Solutions Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-primary mb-6">Crater365 Solutions</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {solutions.map((solution, index) => {
              const Icon = solution.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="p-8 bg-secondary rounded-lg border border-border"
                >
                  <Icon className="w-12 h-12 text-accent mb-4" />
                  <h3 className="text-2xl font-bold text-primary mb-3">{solution.title}</h3>
                  <p className="text-muted-foreground">{solution.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4 max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-primary mb-6">Measurable Results</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center p-12 bg-white rounded-lg border border-border"
              >
                <div className="text-5xl font-bold text-accent mb-3">{benefit.metric}</div>
                <p className="text-muted-foreground text-lg">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-primary/90 text-white">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl font-bold mb-6">Ready to Transform Your Banking Operations?</h2>
            <p className="text-xl text-white/90 mb-8">
              Join leading financial institutions managing their content with Crater365.
            </p>
            <Button className="bg-accent text-primary hover:bg-accent/90 text-lg h-12 px-8">
              Schedule a Demo
            </Button>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
