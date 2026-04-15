'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Hero from '@/components/hero';
import Navbar from '@/components/navbar';
import Footer from '@/components/footer';
import { Building2, DollarSign, GraduationCap, Factory, ShoppingCart, ArrowRight } from 'lucide-react';

interface IndustryInfo {
  title: string;
  icon: React.ElementType;
  description: string;
  challenges: string[];
  solutions: string[];
  capabilities: string[];
  impact: {
    metric: string;
    value: string;
  };
}

const industries: Record<string, IndustryInfo> = {
  banking: {
    title: 'Banking & Financial Services',
    icon: DollarSign,
    description:
      'Financial institutions face unprecedented demands for compliance, security, and operational efficiency. Crater365 enables secure content management with complete regulatory compliance.',
    challenges: [
      'Regulatory compliance and audit requirements',
      'Document lifecycle management across departments',
      'Customer data protection and privacy',
      'Legacy system integration',
    ],
    solutions: [
      'Automated compliance workflows and audit trails',
      'Granular access control and encryption',
      'API integration with core banking systems',
      'Real-time monitoring and alerting',
    ],
    capabilities: [
      'HIPAA and SOC 2 Type II compliance',
      'Advanced metadata management',
      'Automated retention policies',
      'Multi-tenant data isolation',
    ],
    impact: {
      metric: 'Compliance Cost Reduction',
      value: '60%',
    },
  },
  education: {
    title: 'Education & Research',
    icon: GraduationCap,
    description:
      'Universities and educational institutions manage vast repositories of research, student records, and operational documents. Crater365 provides secure, scalable content management.',
    challenges: [
      'Managing diverse content types',
      'Student and faculty access management',
      'Research data preservation',
      'Interdepartmental collaboration',
    ],
    solutions: [
      'Flexible taxonomy for different content types',
      'Role-based access for students and faculty',
      'Digital preservation features',
      'Built-in collaboration tools',
    ],
    capabilities: [
      'Full-text search across all content types',
      'Version control for research data',
      'Automated metadata extraction',
      'Integration with learning management systems',
    ],
    impact: {
      metric: 'Research Efficiency Gain',
      value: '75%',
    },
  },
  government: {
    title: 'Government & Public Sector',
    icon: Building2,
    description:
      'Government agencies handle sensitive citizen data and must meet strict compliance requirements. Crater365 provides FedRAMP-authorized content management.',
    challenges: [
      'Federal compliance and security standards',
      'Interagency data sharing',
      'Public records management',
      'Freedom of information requests',
    ],
    solutions: [
      'FedRAMP and NIST-compliant infrastructure',
      'Secure interagency collaboration',
      'Automated FOIA processing',
      'Comprehensive audit capabilities',
    ],
    capabilities: [
      'FedRAMP Authorized deployment',
      'Advanced classification controls',
      'Redaction and de-identification',
      'Complete audit and compliance reports',
    ],
    impact: {
      metric: 'FOIA Processing Time',
      value: '70% Faster',
    },
  },
  manufacturing: {
    title: 'Manufacturing & Supply Chain',
    icon: Factory,
    description:
      'Manufacturers manage complex product documentation, supply chain contracts, and operational records. Crater365 enables seamless collaboration across facilities.',
    challenges: [
      'Managing technical documentation versions',
      'Supply chain partner collaboration',
      'Quality and compliance documentation',
      'Production schedule coordination',
    ],
    solutions: [
      'Version control and CAD integration',
      'Partner portal for secure sharing',
      'Automated quality documentation',
      'Real-time production status visibility',
    ],
    capabilities: [
      'CAD file management and preview',
      'Bill of Materials automation',
      'Supplier portal management',
      'Change order tracking',
    ],
    impact: {
      metric: 'Documentation Accuracy',
      value: '99%',
    },
  },
  retail: {
    title: 'Retail & E-Commerce',
    icon: ShoppingCart,
    description:
      'Retailers manage product information, marketing content, and operational procedures across multiple channels. Crater365 enables centralized content management.',
    challenges: [
      'Product information consistency',
      'Multi-channel content management',
      'Marketing content versioning',
      'Store operations documentation',
    ],
    solutions: [
      'Unified product information management',
      'Multi-channel publishing workflows',
      'Approval processes for marketing content',
      'Store operations manuals and updates',
    ],
    capabilities: [
      'Product asset management',
      'Bulk metadata management',
      'Automated content syndication',
      'Mobile content access',
    ],
    impact: {
      metric: 'Time to Market',
      value: '50% Faster',
    },
  },
};

export default function IndustriesPage() {
  const [activeIndustry, setActiveIndustry] = useState<keyof typeof industries>('banking');
  const industry = industries[activeIndustry];
  const IndustryIcon = industry.icon;

  return (
    <>
      <Navbar />

      <Hero
        title="Industry-Specific Solutions"
        subtitle="Crater365 serves diverse industries with specialized features and compliance certifications tailored to each sector's unique requirements."
        cta1Text="Get Demo"
        cta1Href="/contact"
        cta2Text="View Case Studies"
        cta2Href="#case-studies"
      />

      {/* Industry Selector & Details */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Tab Buttons */}
          <div className="flex flex-wrap gap-3 mb-12 justify-center md:justify-start">
            {Object.entries(industries).map(([key, ind]) => {
              const TabIcon = ind.icon;
              return (
                <motion.button
                  key={key}
                  onClick={() => setActiveIndustry(key as keyof typeof industries)}
                  className={`flex items-center gap-2 px-4 py-3 rounded-lg font-medium smooth-transition ${
                    activeIndustry === key
                      ? 'bg-accent text-white shadow-lg glow-accent'
                      : 'bg-secondary text-foreground hover:bg-secondary/80'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <TabIcon size={18} />
                  <span className="hidden sm:inline">{ind.title.split(' ')[0]}</span>
                </motion.button>
              );
            })}
          </div>

          {/* Industry Content */}
          <motion.div
            key={activeIndustry}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-12"
          >
            {/* Header */}
            <div className="flex items-start gap-6">
              <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center flex-shrink-0">
                <IndustryIcon size={32} className="text-accent" />
              </div>
              <div>
                <h2 className="text-4xl font-bold text-primary mb-3">{industry.title}</h2>
                <p className="text-lg text-foreground/70">{industry.description}</p>
              </div>
            </div>

            {/* Key Challenges & Solutions */}
            <div className="grid md:grid-cols-2 gap-8">
              {/* Challenges */}
              <div className="p-8 bg-red-50/50 dark:bg-red-950/20 rounded-2xl border border-red-200/50 dark:border-red-900/30">
                <h3 className="text-2xl font-bold text-primary mb-6">Key Challenges</h3>
                <ul className="space-y-4">
                  {industry.challenges.map((challenge, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="text-red-500 font-bold mt-1">•</span>
                      <span className="text-foreground/80">{challenge}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Solutions */}
              <div className="p-8 bg-green-50/50 dark:bg-green-950/20 rounded-2xl border border-green-200/50 dark:border-green-900/30">
                <h3 className="text-2xl font-bold text-primary mb-6">Crater365 Solutions</h3>
                <ul className="space-y-4">
                  {industry.solutions.map((solution, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="text-green-600 font-bold mt-1">✓</span>
                      <span className="text-foreground/80">{solution}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Capabilities Grid */}
            <div>
              <h3 className="text-2xl font-bold text-primary mb-6">Specific Capabilities</h3>
              <div className="grid md:grid-cols-2 gap-4">
                {industry.capabilities.map((capability, index) => (
                  <motion.div
                    key={capability}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="p-4 bg-secondary rounded-lg flex items-center gap-3 hover:bg-secondary/80 smooth-transition"
                  >
                    <div className="w-5 h-5 bg-accent rounded-full flex items-center justify-center text-white text-xs font-bold">
                      ✓
                    </div>
                    <span className="text-foreground font-medium">{capability}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Impact Metric */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
              className="p-8 bg-gradient-to-br from-accent/10 to-accent/5 rounded-2xl border border-accent/20"
            >
              <p className="text-sm text-foreground/60 mb-2">Business Impact</p>
              <p className="text-5xl font-bold text-accent mb-2">{industry.impact.value}</p>
              <p className="text-lg text-foreground">{industry.impact.metric}</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Value Chain Section */}
      <section className="py-20 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
              Industry-Specific Value Chains
            </h2>
            <p className="text-xl text-foreground/70">
              Crater365 integrates seamlessly into your industry&apos;s unique workflows and processes.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: 'Pre-Sales & Implementation',
                items: ['Proposal Management', 'Contract Management', 'Compliance Review'],
              },
              {
                title: 'Operations',
                items: ['Process Automation', 'Document Routing', 'Quality Assurance'],
              },
              {
                title: 'Compliance & Governance',
                items: ['Retention Management', 'Audit Trails', 'Legal Holds'],
              },
              {
                title: 'Analytics & Insights',
                items: ['Performance Dashboards', 'Usage Analytics', 'Trend Analysis'],
              },
            ].map((chain, index) => (
              <motion.div
                key={chain.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="p-6 bg-white rounded-xl border border-border"
              >
                <h3 className="text-lg font-bold text-primary mb-4">{chain.title}</h3>
                <ul className="space-y-2">
                  {chain.items.map((item) => (
                    <li key={item} className="flex items-center gap-3 text-foreground/80">
                      <div className="w-2 h-2 bg-accent rounded-full"></div>
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-primary mb-4">See How Crater365 Serves Your Industry</h2>
          <p className="text-xl text-foreground/70 mb-8">
            Get a personalized demo tailored to your industry and use cases.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-accent text-white rounded-lg font-semibold smooth-transition hover:glow-accent-strong hover:shadow-lg"
          >
            Schedule Demo
            <ArrowRight size={18} />
          </a>
        </div>
      </section>

      <Footer />
    </>
  );
}
