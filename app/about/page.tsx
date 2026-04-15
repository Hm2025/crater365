'use client';

import { motion } from 'framer-motion';
import Hero from '@/components/hero';
import Navbar from '@/components/navbar';
import Footer from '@/components/footer';
import { Heart, Lightbulb, Target, Award, Users, TrendingUp } from 'lucide-react';

const values = [
  {
    icon: Heart,
    title: 'Customer First',
    description: 'Your success is our success. We are deeply invested in delivering exceptional value.',
  },
  {
    icon: Lightbulb,
    title: 'Innovation',
    description: 'We continuously innovate to stay ahead of industry needs and emerging technologies.',
  },
  {
    icon: Target,
    title: 'Reliability',
    description: 'Enterprise-grade stability and security you can depend on, every single day.',
  },
];

const differentiators = [
  {
    title: 'Cloud-Native from Day One',
    description:
      'Built for the cloud, not migrated from legacy systems. Crater365 was designed for modern enterprises.',
  },
  {
    title: 'AI-Powered Intelligence',
    description:
      'Machine learning models that improve with every interaction, providing smarter insights over time.',
  },
  {
    title: 'Fastest Deployment',
    description:
      'Most implementations complete in 6-8 weeks vs. 6-12 months for competitors. Time is money.',
  },
  {
    title: 'Built-in Compliance',
    description:
      'Security and compliance are baked in, not bolted on. FedRAMP authorized, SOC 2 certified, HIPAA compliant.',
  },
];

const approach = [
  {
    phase: '01',
    title: 'Discovery & Planning',
    description: 'We understand your unique business requirements, processes, and technical environment.',
    duration: 'Weeks 1-2',
  },
  {
    phase: '02',
    title: 'Implementation & Integration',
    description: 'Rapid deployment of core functionality with seamless integration to your systems.',
    duration: 'Weeks 3-6',
  },
  {
    phase: '03',
    title: 'Launch & Optimization',
    description: 'Go-live with comprehensive training and continuous optimization for peak performance.',
    duration: 'Weeks 7-8',
  },
];

const valueNetwork = [
  { label: 'Expert Implementation', value: '50+ specialists' },
  { label: 'Dedicated Support', value: '24/7 availability' },
  { label: 'Continuous Training', value: 'Monthly webinars' },
  { label: 'Regular Innovation', value: 'Quarterly updates' },
];

const certifications = [
  'SOC 2 Type II',
  'HIPAA',
  'GDPR',
  'ISO 27001',
  'FedRAMP Authorized',
  'PCI DSS Compliant',
];

const sectors = [
  'Banking & Financial Services',
  'Education & Research',
  'Government & Public Sector',
  'Manufacturing',
  'Retail & E-Commerce',
  'Healthcare',
  'Insurance',
  'Legal Services',
];

export default function AboutPage() {
  return (
    <>
      <Navbar />

      <Hero
        title="Reimagining Enterprise Content Management"
        subtitle="Crater365 was founded on the belief that content management should be simple, intelligent, and secure—not complex, legacy, and expensive."
        cta1Text="Contact Sales"
        cta1Href="/contact"
        cta2Text="View Case Studies"
        cta2Href="#case-studies"
      />

      {/* Our Story */}
      <section className="py-20 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="max-w-3xl"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">Our Story</h2>
            <div className="space-y-4 text-lg text-foreground/80 leading-relaxed">
              <p>
                Founded in 2020, Crater365 emerged from a simple observation: traditional ECM systems were
                bloated, expensive, and difficult to implement. Enterprises were spending millions on solutions
                that didn&apos;t solve their actual problems.
              </p>
              <p>
                Our founding team brought decades of experience from leading enterprise software companies. We saw
                the opportunity to build something fundamentally different—a cloud-native platform that could be
                deployed quickly, updated continuously, and priced fairly.
              </p>
              <p>
                Today, Crater365 powers content management for hundreds of enterprises across every major industry.
                We remain committed to our founding principles: simplicity, intelligence, and security.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-primary mb-12 text-center"
          >
            Mission, Vision & Values
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {[
              {
                label: 'Mission',
                title: 'Empower enterprises with intelligent content management',
                description:
                  'We make it easy for organizations to manage, organize, and activate their content at scale.',
              },
              {
                label: 'Vision',
                title: 'Content as a strategic asset',
                description:
                  'A world where every organization leverages their content to drive innovation and growth.',
              },
              {
                label: 'Values',
                title: 'Customer success, innovation, reliability',
                description: 'We are committed to delivering exceptional value through our platform and people.',
              },
            ].map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="p-8 bg-white rounded-2xl border border-border hover:shadow-lg smooth-transition"
              >
                <p className="text-sm text-accent font-semibold uppercase mb-2">{item.label}</p>
                <h3 className="text-2xl font-bold text-primary mb-3">{item.title}</h3>
                <p className="text-foreground/70">{item.description}</p>
              </motion.div>
            ))}
          </div>

          {/* Core Values */}
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="p-8 bg-secondary/50 rounded-2xl"
                >
                  <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mb-4">
                    <Icon size={24} className="text-accent" />
                  </div>
                  <h3 className="text-xl font-bold text-primary mb-3">{value.title}</h3>
                  <p className="text-foreground/70">{value.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Four Differentiators */}
      <section className="py-20 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-primary mb-12 text-center"
          >
            What Makes Crater365 Different
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-8">
            {differentiators.map((diff, index) => (
              <motion.div
                key={diff.title}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="p-8 bg-white rounded-xl border border-border hover:shadow-lg smooth-transition"
              >
                <h3 className="text-xl font-bold text-primary mb-3">{diff.title}</h3>
                <p className="text-foreground/70 leading-relaxed">{diff.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3-Phase Approach */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-primary mb-12 text-center"
          >
            Our Implementation Approach
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {approach.map((item, index) => (
              <motion.div
                key={item.phase}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="p-8 bg-gradient-to-br from-accent/10 to-accent/5 rounded-2xl border border-accent/20"
              >
                <div className="text-5xl font-bold text-[#d61815] mb-4">{item.phase}</div>
                <h3 className="text-2xl font-bold text-primary mb-3">{item.title}</h3>
                <p className="text-foreground/70 mb-4">{item.description}</p>
                <p className="text-sm text-foreground/50">{item.duration}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
            className="text-center p-8 bg-white rounded-xl border border-border"
          >
            <p className="text-lg text-foreground/70">
              <span className="font-bold text-primary">Average Implementation Time:</span> 6-8 weeks vs. 6-12 months
              for competitors
            </p>
          </motion.div>
        </div>
      </section>

      {/* Value Network */}
      <section className="py-20 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-primary mb-12 text-center"
          >
            The Crater365 Value Network
          </motion.h2>

          <div className="grid md:grid-cols-4 gap-6">
            {valueNetwork.map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.05 }}
                viewport={{ once: true }}
                className="p-6 bg-white rounded-xl border border-border text-center hover:border-accent smooth-transition"
              >
                <p className="text-sm text-foreground/60 mb-2">{item.label}</p>
                <p className="text-2xl font-bold text-primary">{item.value}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications & Sectors */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Certifications */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-primary mb-8">Certifications & Compliance</h2>
              <div className="grid grid-cols-2 gap-4">
                {certifications.map((cert, index) => (
                  <motion.div
                    key={cert}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.05 }}
                    viewport={{ once: true }}
                    className="p-4 bg-secondary rounded-lg border border-accent/20 flex items-center gap-3"
                  >
                    <Award size={20} className="text-accent flex-shrink-0" />
                    <span className="font-medium text-foreground">{cert}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Industries Served */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-primary mb-8">Industries We Serve</h2>
              <div className="grid grid-cols-2 gap-4">
                {sectors.map((sector, index) => (
                  <motion.div
                    key={sector}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.05 }}
                    viewport={{ once: true }}
                    className="p-4 bg-secondary rounded-lg flex items-center gap-3"
                  >
                    <Users size={20} className="text-accent flex-shrink-0" />
                    <span className="font-medium text-foreground">{sector}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-secondary/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-primary mb-4">Join Leading Enterprises</h2>
          <p className="text-xl text-foreground/70 mb-8">
            Experience the Crater365 difference. Schedule a personalized demo today.
          </p>
          <a
            href="/contact"
            className="inline-block px-8 py-4 bg-accent text-white rounded-lg font-semibold smooth-transition hover:glow-accent-strong hover:shadow-lg"
          >
            Schedule Demo
          </a>
        </div>
      </section>

      <Footer />
    </>
  );
}
