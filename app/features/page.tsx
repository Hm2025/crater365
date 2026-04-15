'use client';

import { motion } from 'framer-motion';
import Hero from '@/components/hero';
import Navbar from '@/components/navbar';
import Footer from '@/components/footer';
import {
  BarChart3,
  Cpu,
  FileText,
  Grid3X3,
  Lock,
  Workflow,
  Zap,
  Users,
  Brain,
  Share2,
  AlertCircle,
  Gauge,
} from 'lucide-react';

const featureCards = [
  {
    icon: FileText,
    title: 'Intelligent Document Processing',
    description: 'AI-powered OCR and document classification that understands context and extracts data with 99% accuracy.',
  },
  {
    icon: Workflow,
    title: 'Business Process Automation',
    description: 'Visual workflow builder for automating content-driven processes without code.',
  },
  {
    icon: Lock,
    title: 'Advanced Security',
    description: 'End-to-end encryption, role-based access control, and comprehensive audit trails.',
  },
  {
    icon: Brain,
    title: 'AI Content Intelligence',
    description: 'Machine learning models that understand your content and make intelligent recommendations.',
  },
  {
    icon: Share2,
    title: 'API-First Architecture',
    description: 'RESTful APIs and webhooks for seamless integration with your entire tech stack.',
  },
  {
    icon: BarChart3,
    title: 'Advanced Analytics',
    description: 'Real-time dashboards and reporting for complete visibility into content operations.',
  },
  {
    icon: Zap,
    title: 'Real-Time Collaboration',
    description: 'Live editing, comments, and version control for seamless team collaboration.',
  },
  {
    icon: Grid3X3,
    title: 'Flexible Architecture',
    description: 'Modular platform that scales from small projects to enterprise-wide deployments.',
  },
  {
    icon: Users,
    title: 'Multi-Tenant Support',
    description: 'Isolated workspaces for different teams and business units with shared governance.',
  },
  {
    icon: AlertCircle,
    title: 'Compliance Management',
    description: 'Built-in tools for retention management, legal holds, and regulatory compliance.',
  },
  {
    icon: Cpu,
    title: 'Intelligent Search',
    description: 'Semantic search powered by natural language processing for better discoverability.',
  },
  {
    icon: Gauge,
    title: 'Performance Optimization',
    description: 'Auto-scaling infrastructure that handles peak loads without performance degradation.',
  },
];

const advantages = [
  {
    title: 'Why Crater365 Wins',
    points: [
      'Cloud-native architecture built for modern enterprises',
      'AI-powered features that improve over time',
      'Fastest implementation in the industry (weeks, not months)',
      'Lowest total cost of ownership with subscription pricing',
      'Unmatched security and compliance certifications',
      'Best-in-class customer success and support',
    ],
  },
];

interface ArchitectureComponent {
  name: string;
  description: string;
}

const architectureLayers: ArchitectureComponent[] = [
  { name: 'Presentation Layer', description: 'Web, Mobile, Desktop & API Clients' },
  { name: 'Application Layer', description: 'Core ECM Services & Microservices' },
  { name: 'Data Layer', description: 'Distributed Database & Document Store' },
  { name: 'Infrastructure', description: 'Cloud-Native, Globally Distributed, Auto-Scaling' },
];

export default function FeaturesPage() {
  return (
    <>
      <Navbar />

      <Hero
        title="Comprehensive Features for Every Need"
        subtitle="Crater365 provides a complete suite of enterprise content management capabilities designed to handle the most complex business challenges."
        cta1Text="Get Demo"
        cta1Href="/contact"
        cta2Text="View Pricing"
        cta2Href="#pricing"
      />

      {/* Feature Grid */}
      <section className="py-20 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">All Features</h2>
            <p className="text-xl text-foreground/70 max-w-2xl">
              A complete platform purpose-built for enterprise content management.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featureCards.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.05 }}
                  viewport={{ once: true }}
                  className="p-8 bg-white rounded-2xl border border-border hover:shadow-xl hover:border-accent smooth-transition group"
                >
                  <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-accent group-hover:text-white smooth-transition">
                    <Icon size={28} className="text-accent group-hover:text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-primary mb-3">{feature.title}</h3>
                  <p className="text-foreground/70 leading-relaxed">{feature.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Crater365 Wins */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-12">Why Crater365 Wins</h2>

            <div className="grid md:grid-cols-2 gap-12">
              <div className="space-y-4">
                {advantages[0].points.map((point, index) => (
                  <motion.div
                    key={point}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-start gap-4 p-4 bg-secondary/30 rounded-lg"
                  >
                    <div className="w-6 h-6 bg-accent rounded-full flex items-center justify-center text-white flex-shrink-0 mt-0.5 font-bold text-sm">
                      ✓
                    </div>
                    <p className="text-lg text-foreground font-medium">{point}</p>
                  </motion.div>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-primary to-primary/90 text-white rounded-3xl p-8 flex flex-col justify-center"
              >
                <div className="text-5xl font-bold mb-4">5x</div>
                <p className="text-2xl font-semibold mb-3">Faster Deployment</p>
                <p className="text-white/80 mb-6">
                  Our cloud-native architecture and pre-built integrations mean you can deploy enterprise-grade content management in weeks, not months.
                </p>
                <a
                  href="/contact"
                  className="text-white font-semibold flex items-center gap-2 hover:text-accent smooth-transition"
                >
                  Schedule a demo →
                </a>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* System Architecture */}
      <section className="py-20 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-primary mb-12 text-center"
          >
            System Architecture
          </motion.h2>

          <div className="space-y-4 max-w-3xl mx-auto">
            {architectureLayers.map((layer, index) => (
              <motion.div
                key={layer.name}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="p-6 bg-white rounded-lg border border-border hover:border-accent smooth-transition"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-accent text-white rounded-lg flex items-center justify-center font-bold">
                    {index + 1}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-primary">{layer.name}</h3>
                    <p className="text-foreground/70">{layer.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="mt-12 p-8 bg-white rounded-2xl border border-border text-center"
          >
            <p className="text-foreground/70">
              Our microservices architecture ensures high availability, scalability, and fault tolerance with <span className="font-semibold">99.99% uptime SLA</span>
            </p>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-primary mb-4">Explore All Capabilities</h2>
          <p className="text-xl text-foreground/70 mb-8">
            Discover how Crater365 can revolutionize your content management and business processes.
          </p>
          <a
            href="/contact"
            className="inline-block px-8 py-4 bg-accent text-white rounded-lg font-semibold smooth-transition hover:glow-accent-strong hover:shadow-lg"
          >
            Request a Demo
          </a>
        </div>
      </section>

      <Footer />
    </>
  );
}
