import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Globe, Monitor, ShoppingCart, Search, Palette,
  Smartphone, Cog, Gauge, ArrowRight, Check, Clock
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ScrollReveal, StaggerContainer, staggerItem } from '@/components/ScrollReveal';

const services = [
  {
    icon: Globe,
    title: 'Web Development',
    desc: 'From simple landing pages to complex web applications, we build performant, accessible, and maintainable digital products.',
    features: ['Custom architecture', 'Responsive design', 'API integration', 'Performance optimization', 'Documentation'],
    timeline: '4-12 weeks',
  },
  {
    icon: Monitor,
    title: 'POS Systems',
    desc: 'Modern point-of-sale solutions designed for speed, reliability, and seamless integration with your existing operations.',
    features: ['Hardware integration', 'Inventory management', 'Real-time analytics', 'Multi-location support', 'Offline mode'],
    timeline: '8-16 weeks',
  },
  {
    icon: ShoppingCart,
    title: 'E-Commerce',
    desc: 'High-converting online stores built for growth, with advanced product management, payments, and analytics.',
    features: ['Product catalog', 'Payment processing', 'Order management', 'Customer accounts', 'Analytics dashboard'],
    timeline: '6-14 weeks',
  },
  {
    icon: Search,
    title: 'SEO Integration',
    desc: 'Technical SEO built into every project from day one, ensuring your digital presence ranks and converts.',
    features: ['Technical audit', 'Schema markup', 'Core Web Vitals', 'Content strategy', 'Monthly reporting'],
    timeline: '2-6 weeks',
  },
  {
    icon: Palette,
    title: 'UI/UX Design',
    desc: 'Research-driven interfaces that balance aesthetics with usability, creating experiences users genuinely love.',
    features: ['User research', 'Wireframes & prototypes', 'Design system', 'Usability testing', 'Handoff documentation'],
    timeline: '3-8 weeks',
  },
  {
    icon: Smartphone,
    title: 'Mobile App Development',
    desc: 'Native and cross-platform mobile applications that deliver performance and polished user experiences.',
    features: ['iOS & Android builds', 'Push notifications', 'Offline support', 'App store deployment', 'Crash monitoring'],
    timeline: '8-20 weeks',
  },
  {
    icon: Cog,
    title: 'Custom Integrations',
    desc: 'Connect your tools, automate workflows, and eliminate manual processes with custom integration solutions.',
    features: ['API development', 'Third-party integration', 'Workflow automation', 'Data migration', 'Monitoring'],
    timeline: '2-8 weeks',
  },
  {
    icon: Gauge,
    title: 'Performance Optimization',
    desc: 'Speed up your existing applications with deep performance audits and targeted optimizations.',
    features: ['Performance audit', 'Code optimization', 'CDN setup', 'Caching strategies', 'Load testing'],
    timeline: '1-4 weeks',
  },
];

const tiers = [
  {
    name: 'Starter',
    price: '$2,500',
    desc: 'Perfect for small projects and MVPs.',
    features: ['Single feature or page', 'Design + development', '2 revision rounds', '30-day support'],
    highlight: false,
  },
  {
    name: 'Growth',
    price: '$7,500',
    desc: 'For growing businesses with complex needs.',
    features: ['Multi-feature builds', 'Custom design system', 'Priority support', '90-day maintenance', 'Analytics setup'],
    highlight: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    desc: 'Tailored solutions for large-scale operations.',
    features: ['Dedicated team', 'Custom architecture', 'SLA guarantees', 'Ongoing partnership', '24/7 support'],
    highlight: false,
  },
];

export default function ServicesPage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Page Header */}
      <section data-testid="services-header" className="pt-16 pb-24 md:pt-24 md:pb-32 relative">
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_70%_20%,_rgba(255,255,255,0.03)_0%,_transparent_50%)]" />
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-24">
          <ScrollReveal>
            <p className="text-xs font-mono tracking-[0.3em] text-zinc-500 uppercase mb-4">Services</p>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tighter text-white mb-6">
              Everything you need<br />to ship great software.
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="text-base md:text-lg text-zinc-400 leading-relaxed max-w-2xl">
              From concept to launch, we offer a complete suite of services to bring your digital product to life.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Services Grid */}
      <section data-testid="services-list" className="pb-24 md:pb-32">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-24">
          <div className="grid md:grid-cols-2 gap-6">
            {services.map((service, i) => {
              const Icon = service.icon;
              return (
                <ScrollReveal key={service.title} delay={(i % 2) * 0.1}>
                  <div
                    data-testid={`service-card-${service.title.toLowerCase().replace(/\s+/g, '-')}`}
                    className="group p-8 rounded-2xl bg-white/[0.02] border border-white/[0.06] hover:border-white/[0.15] transition-all duration-500 h-full"
                  >
                    <div className="flex items-start gap-4 mb-6">
                      <div className="w-12 h-12 rounded-xl bg-white/[0.05] border border-white/[0.08] flex items-center justify-center shrink-0 group-hover:bg-white/[0.08] transition-colors duration-300">
                        <Icon className="h-5 w-5 text-zinc-400 group-hover:text-white transition-colors duration-300" />
                      </div>
                      <div>
                        <h3 className="font-heading text-xl font-semibold text-white">{service.title}</h3>
                        <div className="flex items-center gap-2 mt-1">
                          <Clock className="h-3 w-3 text-zinc-600" />
                          <span className="text-xs font-mono text-zinc-600">{service.timeline}</span>
                        </div>
                      </div>
                    </div>

                    <p className="text-sm text-zinc-400 leading-relaxed mb-6">{service.desc}</p>

                    <div className="space-y-2 mb-8">
                      <p className="text-xs font-mono tracking-wider text-zinc-500 uppercase mb-3">What you get</p>
                      {service.features.map((feature) => (
                        <div key={feature} className="flex items-center gap-3">
                          <Check className="h-3.5 w-3.5 text-zinc-500 shrink-0" />
                          <span className="text-sm text-zinc-400">{feature}</span>
                        </div>
                      ))}
                    </div>

                    <Link to="/contact">
                      <Button
                        data-testid={`quote-btn-${service.title.toLowerCase().replace(/\s+/g, '-')}`}
                        variant="outline"
                        className="border-zinc-800 text-zinc-300 hover:text-white hover:bg-zinc-900 rounded-full px-6 h-10 text-sm transition-all duration-300"
                      >
                        Request a Quote <ArrowRight className="ml-2 h-3.5 w-3.5" />
                      </Button>
                    </Link>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      <div className="section-divider max-w-[1400px] mx-auto" />

      {/* Pricing Teaser */}
      <section data-testid="pricing-section" className="py-24 md:py-32 relative">
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_50%_30%,_rgba(255,255,255,0.02)_0%,_transparent_50%)]" />
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-24">
          <ScrollReveal className="text-center mb-16">
            <p className="text-xs font-mono tracking-[0.3em] text-zinc-500 uppercase mb-4">Pricing</p>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white mb-4">
              Simple, transparent pricing.
            </h2>
            <p className="text-base text-zinc-400 max-w-md mx-auto">
              Every project is unique. These starting points give you an idea of investment levels.
            </p>
          </ScrollReveal>

          <StaggerContainer className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto" staggerDelay={0.12}>
            {tiers.map(({ name, price, desc, features, highlight }) => (
              <motion.div key={name} variants={staggerItem}>
                <div
                  data-testid={`pricing-${name.toLowerCase()}`}
                  className={`p-8 rounded-2xl border transition-all duration-500 h-full flex flex-col ${
                    highlight
                      ? 'bg-white/[0.04] border-white/[0.15] shadow-[0_0_40px_-10px_rgba(255,255,255,0.05)]'
                      : 'bg-white/[0.02] border-white/[0.06] hover:border-white/[0.12]'
                  }`}
                >
                  {highlight && (
                    <span className="text-[10px] font-mono tracking-[0.2em] text-zinc-400 uppercase bg-white/[0.06] self-start px-3 py-1 rounded-full mb-4 border border-white/[0.08]">
                      Popular
                    </span>
                  )}
                  <h3 className="font-heading text-lg font-semibold text-white mb-1">{name}</h3>
                  <p className="text-xs text-zinc-500 mb-6">{desc}</p>
                  <div className="mb-8">
                    <span className="text-xs text-zinc-500">Starting at</span>
                    <p className="font-heading text-3xl font-bold text-white">{price}</p>
                  </div>
                  <div className="space-y-3 mb-8 flex-1">
                    {features.map((f) => (
                      <div key={f} className="flex items-center gap-3">
                        <Check className="h-3.5 w-3.5 text-zinc-500 shrink-0" />
                        <span className="text-sm text-zinc-400">{f}</span>
                      </div>
                    ))}
                  </div>
                  <Link to="/contact">
                    <Button
                      data-testid={`pricing-cta-${name.toLowerCase()}`}
                      className={`w-full rounded-full h-12 text-sm font-medium transition-all duration-300 ${
                        highlight
                          ? 'bg-white text-black hover:bg-zinc-200 hover:scale-[1.02]'
                          : 'bg-transparent border border-zinc-800 text-white hover:bg-zinc-900'
                      }`}
                    >
                      Get Started <ArrowRight className="ml-2 h-3.5 w-3.5" />
                    </Button>
                  </Link>
                </div>
              </motion.div>
            ))}
          </StaggerContainer>
        </div>
      </section>
    </motion.div>
  );
}
