'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import Navbar from '@/components/navbar';
import Footer from '@/components/footer';

export default function Home() {
  const features = [
    {
      number: '01',
      title: 'Intelligent Document Capture',
      description:
        'Transform paper documents into digital assets with advanced OCR technology. Our seamless integration with Kodak industrial scanners enables high-volume capture with exceptional accuracy.',
    },
    {
      number: '02',
      title: 'Workflow Automation',
      description:
        'Streamline document-centric processes with intelligent automation. From approval workflows to compliance checks, Crater365 ensures consistency and efficiency across your organization.',
    },
    {
      number: '03',
      title: 'Advanced Security',
      description:
        'Protect your sensitive information with enterprise-grade security. Role-based access control, encryption, and full compliance with ISO 9001-2015 and NITDA NDPR standards.',
    },
  ];

  const approaches = [
    {
      number: '01',
      title: 'Discover',
      description:
        'Joint assessment with your team to identify inefficiencies and explore digital opportunities. We understand your unique challenges and goals.',
    },
    {
      number: '02',
      title: 'Implement',
      description:
        'Deploy Crater365 with careful integration into your existing systems and workflows. Minimal disruption, maximum impact.',
    },
    {
      number: '03',
      title: 'Optimize',
      description:
        'Continuous monitoring and improvement to drive lasting value. We ensure your investment delivers returns for years to come.',
    },
  ];

  const industries = [
    {
      name: 'Banking & Financial Services',
      slug: 'banking',
      description: 'Secure document management for banks, insurance, and fintech companies.',
      image: '/images/banking-sector.jpg',
    },
    {
      name: 'Oil & Gas',
      slug: 'oil-gas',
      description: 'Compliance and workflow automation for the energy sector.',
      image: '/images/oilgas-sector.jpg',
    },
    {
      name: 'Healthcare',
      slug: 'healthcare',
      description: 'HIPAA-compliant records management and patient data systems.',
      image: '/images/healthcare-sector.jpg',
    },
    {
      name: 'Government',
      slug: 'government',
      description: 'Public sector digitization and official records management.',
      image: '/images/government-sector.jpg',
    },
    {
      name: 'Manufacturing',
      slug: 'manufacturing',
      description: 'Supply chain documentation and quality control systems.',
      image: '/images/manufacturing-sector.jpg',
    },
    {
      name: 'Telecommunications',
      slug: 'telecommunications',
      description: 'Customer records and service documentation management.',
      image: '/images/telecom-sector.jpg',
    },
  ];

  const credentials = [
    {
      title: 'ISO 9001-2015',
      description: 'Quality Management Certified',
    },
    {
      title: 'NITDA Certified',
      description: 'NDPR Compliant System',
    },
    {
      title: 'Microsoft Gold Partner',
      description: 'Cloud Solutions Provider',
    },
  ];

  const results = [
    { stat: '88%', label: 'Faster Process Rollout' },
    { stat: '50%', label: 'Faster Records Access' },
    { stat: '40-75%', label: 'Cost Savings' },
  ];

  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center bg-gradient-to-br from-primary via-primary to-primary/90 text-white overflow-hidden pt-20">
        <Image
          src="/images/hero-main.jpg"
          alt="Enterprise Content Management"
          fill
          className="absolute inset-0 object-cover opacity-20"
          priority
        />
        <div className="container mx-auto px-4 max-w-6xl relative z-10 py-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl mx-auto flex flex-col items-center text-center"
          >
            <h1 className="text-[24px] font-bold mb-6 leading-tight text-balance">
              Enterprise Content Management
            </h1>
            <h2 className="text-3xl md:text-[80px] font-bold text-[#d61815] mb-6 flex items-center gap-4">
              CRATER365
              <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="w-16 h-16 md:w-20 md:h-20 text-[#d61815]">
                <path d="m9 18 6-6-6-6" />
              </svg>
            </h2>
            <p className="text-xl md:text-2xl text-white/90 mb-8 text-balance">
              Where Collaboration Meets Automation
            </p>
            <p className="text-lg text-white/80 mb-10 max-w-2xl mx-auto text-balance">
              IPI Solutions' flagship platform for digitizing, automating, and transforming how African<br />enterprises manage content and workflows.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button className="bg-accent text-white hover:bg-accent/90 text-lg h-12 px-8 mx-auto">
                Request a Demo
              </Button>
              <Button
                variant="outline"
                className="border-white text-white bg-transparent hover:bg-transparent text-lg h-12 px-8 mx-auto"
              >
                Learn More
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About IPI Solutions */}
      <section className="py-20 bg-[#d9d9db]">
        <div className="container mx-auto px-4 max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl font-bold text-primary mb-6">
              A Legacy of Digital Transformation
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-3xl">
              Founded in 2008, IPI Solutions Nigeria Limited has evolved from a Microsoft solutions
              provider to a creator of world-class enterprise software. Our journey reflects our
              commitment to innovation and excellence in serving African enterprises.
            </p>
            <p className="text-lg text-muted-foreground mb-12">
              Our flagship product, Crater365, represents years of expertise in content management
              and digital transformation—built by Africans, for African businesses.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="text-center p-8 bg-white rounded-lg border border-border"
              >
                <div className="text-4xl font-bold text-accent mb-2">15+</div>
                <p className="text-muted-foreground">Years of Excellence</p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-center p-8 bg-white rounded-lg border border-border"
              >
                <div className="text-4xl font-bold text-accent mb-2">500+</div>
                <p className="text-muted-foreground">Enterprise Clients</p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-center p-8 bg-white rounded-lg border border-border"
              >
                <div className="text-4xl font-bold text-accent mb-2">6</div>
                <p className="text-muted-foreground">Industry Verticals</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* The Platform */}
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-primary mb-6 text-balance">
              One Platform. Endless Possibilities.
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Crater365 captures, stores, manages, and secures all forms of digital
              content—documents in motion or at rest, spoken, heard, or seen.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'Document Capture & OCR',
                description:
                  'Scan, OCR, and extract data from paper documents with seamless Kodak scanner integration.',
              },
              {
                title: 'Centralized Repository',
                description: 'Store all content in a secure, organized library with version control.',
              },
              {
                title: 'Workflow Automation',
                description: 'Automate document-centric processes and approval workflows.',
              },
              {
                title: 'Search & Retrieval',
                description:
                  'Find documents quickly with robust search and metadata tagging.',
              },
              {
                title: 'Version Control',
                description: 'Track changes and manage document versions with full audit trails.',
              },
              {
                title: 'Integration Hub',
                description: 'Connect with CRM, ERP, and other business applications.',
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="p-8 bg-white border border-border rounded-lg hover:border-accent hover:shadow-lg hover:glow-accent smooth-transition"
              >
                <h3 className="text-xl font-bold text-primary mb-3">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-[#474747]/20">
        <div className="container mx-auto px-4 max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-primary mb-6">Everything You Need to Go Paperless</h2>
          </motion.div>

          <div className="space-y-16">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className={`flex flex-col ${index === 1 ? 'md:flex-row-reverse' : 'md:flex-row'} gap-8 items-center`}
              >
                <div className="flex-shrink-0 w-full ${index === 1 ? 'md:order-2' : 'md:order-1'} md:w-1/3">
                  <Image
                    src={index === 0 ? "/images/crater365inter.png" : index === 1 ? "/images/workflow.jpg" : "/images/advace.jpg"}
                    alt={feature.title}
                    width={400}
                    height={300}
                    className="rounded-lg object-cover w-full h-64"
                  />
                </div>
                <div className="md:w-2/3">
                  <div className="text-5xl font-bold text-[#d61815] mb-4">{feature.number}</div>
                  <h3 className="text-3xl font-bold text-primary mb-4">{feature.title}</h3>
                  <p className="text-lg text-muted-foreground mb-6">{feature.description}</p>
                  <Button className="bg-accent text-white hover:bg-accent/90">
                    Learn more <ArrowRight className="w-4 h-4 ml-2 text-white" />
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-primary mb-6">A Proven Transformation Methodology</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {approaches.map((approach, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center p-8 bg-[#4A4A4A] rounded-lg border border-border"
              >
                <div className="text-5xl font-bold text-[#d61815] mb-4">{approach.number}</div>
                <h3 className="text-2xl font-bold text-white mb-4">{approach.title}</h3>
                <p className="text-white">{approach.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trusted Across Sectors */}
      <section className="py-20 bg-[#4A4A4A]/30 text-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-[#000076] mb-6">Trusted Across Sectors</h2>
            <p className="text-xl text-[#000076]/90">Crater365 serves enterprises across 6 industry verticals</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {industries.map((industry, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative overflow-hidden rounded-lg"
              >
                <Link href={`/industries/${industry.slug}`}>
                  <div className="relative h-80 bg-secondary cursor-pointer">
                    <Image
                      src={industry.image}
                      alt={industry.name}
                      fill
                      className="object-cover group-hover:scale-105 smooth-transition"
                    />
                    <div className="absolute inset-0 bg-black/60 group-hover:bg-black/50 smooth-transition flex flex-col justify-end p-6">
                      <h3 className="text-2xl font-bold mb-2">{industry.name}</h3>
                      <p className="text-white/90 mb-4">{industry.description}</p>
                      <Button className="bg-accent text-white hover:bg-accent/90 w-fit">
                        Learn more <ArrowRight className="w-4 h-4 ml-2 text-white" />
                      </Button>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section className="py-20 bg-[#0a1628]">
        <div className="container mx-auto px-4 max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-white mb-6">Results</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {results.map((result, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center p-8 bg-white rounded-lg border border-border"
              >
                <div className="text-5xl font-bold text-accent mb-2">{result.stat}</div>
                <p className="text-muted-foreground text-lg">{result.label}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-white p-12 rounded-lg border border-border italic text-lg text-primary text-balance"
          >
            &quot;They delivered on every promise—and made the complex feel simple.&quot;
            <p className="mt-4 font-bold">— Chief Information Officer, Healthcare Sector</p>
          </motion.div>
        </div>
      </section>

      {/* Credentials Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-primary mb-6">Enterprise-Grade Standards</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {credentials.map((credential, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center p-8 bg-[#4A4A4A] rounded-lg border border-border"
              >
                <div className="flex justify-center mb-4">
                  <Check className="w-8 h-8 text-[#d61815]" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">{credential.title}</h3>
                <p className="text-white">{credential.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#4A4A4A] text-white">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
              Begin Your Transformation
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Ready to transform your organization&apos;s content management? Let&apos;s discuss how
              Crater365 can help.
            </p>
            <Button className="bg-accent text-white hover:bg-accent/90 text-lg h-12 px-8">
              Get in Touch
            </Button>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
