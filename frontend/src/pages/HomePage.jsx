import { useRef, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Globe, ShoppingCart, Search, Palette, Smartphone,
  Zap, ArrowRight, Shield, Star, Code
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Spotlight } from '@/components/ui/spotlight';
import { SplineScene } from '@/components/ui/splite';
import { ScrollReveal, StaggerContainer, staggerItem } from '@/components/ScrollReveal';

const trustItems = [
  { icon: Zap, label: 'Fast Delivery' },
  { icon: Code, label: 'Clean Code' },
  { icon: Smartphone, label: 'Mobile-First' },
  { icon: Search, label: 'SEO-Ready' },
];

const services = [
  { icon: Globe, title: 'Web Development', desc: 'Custom web applications built with modern frameworks and best practices.' },
  { icon: ShoppingCart, title: 'E-Commerce', desc: 'High-converting online stores and marketplaces that scale with your business.' },
  { icon: Search, title: 'SEO Integration', desc: 'Search-optimized builds from the ground up for maximum visibility.' },
  { icon: Palette, title: 'UI/UX Design', desc: 'Research-driven interfaces that balance beauty with usability.' },
  { icon: Smartphone, title: 'Mobile Apps', desc: 'Native and cross-platform mobile apps with polished user experiences.' },
  { icon: Shield, title: 'POS Systems', desc: 'Intelligent point-of-sale solutions built for speed and reliability.' },
];

const steps = [
  { num: '01', title: 'Discovery', desc: 'We learn your business, define goals, and map the user journey to success.' },
  { num: '02', title: 'Build', desc: 'Rapid development with weekly progress reviews and transparent communication.' },
  { num: '03', title: 'Launch & Scale', desc: 'Deploy, optimize performance, and grow together with ongoing support.' },
];

const projects = [
  {
    title: 'RetailOS',
    category: 'POS System',
    desc: 'Complete point-of-sale system for a 50-location retail chain.',
    metric: '3x faster checkout',
    gradient: 'from-zinc-900 via-zinc-800/50 to-zinc-900',
  },
  {
    title: 'Luxe Market',
    category: 'E-Commerce',
    desc: 'Premium eCommerce platform with AI-powered product recommendations.',
    metric: '180% conversion lift',
    gradient: 'from-zinc-800/50 via-zinc-900 to-zinc-800/50',
  },
  {
    title: 'DataPulse',
    category: 'Analytics',
    desc: 'Real-time analytics dashboard for fintech operations.',
    metric: 'Sub-100ms response',
    gradient: 'from-zinc-900 to-zinc-800/30',
  },
];

const testimonials = [
  {
    quote: 'Inav8 delivered our platform in half the expected time. The quality speaks for itself.',
    name: 'Sarah Mitchell',
    role: 'CEO, TechFlow',
  },
  {
    quote: 'The POS system they built handles our peak hours flawlessly. Outstanding engineering.',
    name: 'James Kim',
    role: 'Founder, RetailHub',
  },
  {
    quote: 'Clean code, clear communication, and a product that exceeded every expectation.',
    name: 'Maria Torres',
    role: 'CTO, FinBridge',
  },
];

export default function HomePage() {
  const heroRef = useRef(null);
  const glowRef = useRef(null);

  const handleMouseMove = useCallback((e) => {
    if (!glowRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    glowRef.current.style.background = `radial-gradient(600px circle at ${e.clientX - rect.left}px ${e.clientY - rect.top}px, rgba(255,255,255,0.08), transparent 60%)`;
    glowRef.current.style.opacity = '1';
  }, []);

  const handleMouseLeave = useCallback(() => {
    if (!glowRef.current) return;
    glowRef.current.style.opacity = '0';
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* ===== HERO ===== */}
      <section
        ref={heroRef}
        data-testid="hero-section"
        className="relative overflow-hidden"
        style={{ height: 'calc(100vh - 80px)' }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        {/* Spline 3D Background — z-0 */}
        <div className="absolute inset-0 z-0" data-testid="hero-visual-container">
          <SplineScene
            scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
            className="w-full h-full"
          />
        </div>

        {/* Gradient overlays for readability — z-[2] */}
        <div className="absolute inset-0 z-[2] pointer-events-none bg-gradient-to-r from-black/90 via-black/50 to-transparent md:from-black/80 md:via-black/40" />
        <div className="absolute inset-0 z-[2] pointer-events-none bg-gradient-to-t from-[#050505] via-[#050505]/20 to-transparent" />

        {/* Spotlight — z-[3] */}
        <Spotlight className="-top-40 left-0 md:left-60 md:-top-20 z-[3]" fill="white" />

        {/* Mouse glow — z-[5] */}
        <div
          ref={glowRef}
          className="absolute inset-0 z-[5] pointer-events-none opacity-0 hidden md:block"
          style={{ transition: 'opacity 0.5s ease' }}
        />

        {/* Text + CTA overlay — z-10, pointer-events-none so mouse passes to Spline */}
        <div className="relative z-10 h-full flex items-end lg:items-center pb-16 lg:pb-0 pointer-events-none">
          <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-24 w-full">
            <div className="max-w-xl lg:max-w-2xl mx-auto lg:mx-0 text-center lg:text-left">
              {/* Glass panel — pointer-events-auto so buttons are clickable */}
              <div className="p-6 md:p-8 rounded-2xl bg-white/[0.02] backdrop-blur-[3px] border border-white/[0.04] pointer-events-auto">
                <ScrollReveal>
                  <p className="text-xs font-mono tracking-[0.3em] text-zinc-400 uppercase mb-6">
                    Software Development Studio
                  </p>
                </ScrollReveal>

                <ScrollReveal delay={0.1}>
                  <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tighter leading-[0.9] text-white mb-6">
                    Software that feels{' '}
                    <span className="gradient-text">effortless.</span>
                  </h1>
                </ScrollReveal>

                <ScrollReveal delay={0.2}>
                  <p className="text-sm md:text-base text-zinc-300 leading-relaxed max-w-lg mx-auto lg:mx-0 mb-8">
                    We build web applications, POS systems, eCommerce platforms, and SEO-ready
                    digital experiences that drive growth and deliver results.
                  </p>
                </ScrollReveal>

                <ScrollReveal delay={0.3}>
                  <div className="flex flex-wrap gap-4 mb-6 justify-center lg:justify-start">
                    <Link to="/services">
                      <Button
                        data-testid="cta-view-services"
                        className="bg-white text-black hover:bg-zinc-200 rounded-full px-8 h-12 text-sm font-medium transition-all duration-300 hover:scale-105"
                      >
                        View Services
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </Link>
                    <Link to="/contact">
                      <Button
                        data-testid="cta-contact"
                        variant="outline"
                        className="border-zinc-700 text-white hover:bg-white/10 rounded-full px-8 h-12 text-sm font-medium transition-all duration-300"
                      >
                        Contact
                      </Button>
                    </Link>
                  </div>
                </ScrollReveal>

                <ScrollReveal delay={0.4}>
                  <div className="flex flex-wrap gap-x-6 gap-y-2 justify-center lg:justify-start">
                    {trustItems.map(({ icon: Icon, label }) => (
                      <div key={label} className="flex items-center gap-2 text-zinc-400">
                        <Icon className="h-3.5 w-3.5" />
                        <span className="text-xs font-medium">{label}</span>
                      </div>
                    ))}
                  </div>
                </ScrollReveal>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== SERVICES PREVIEW ===== */}
      <section data-testid="services-preview" className="py-24 md:py-32 relative">
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_80%_20%,_rgba(255,255,255,0.02)_0%,_transparent_50%)]" />
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-24">
          <ScrollReveal>
            <p className="text-xs font-mono tracking-[0.3em] text-zinc-500 uppercase mb-4">What We Do</p>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white mb-16">
              Services built for scale.
            </h2>
          </ScrollReveal>

          <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6" staggerDelay={0.08}>
            {services.map(({ icon: Icon, title, desc }) => (
              <motion.div key={title} variants={staggerItem}>
                <Link to="/services" data-testid={`service-preview-${title.toLowerCase().replace(/\s+/g, '-')}`}>
                  <div className="group p-8 rounded-2xl bg-white/[0.02] border border-white/[0.06] hover:border-white/[0.15] transition-all duration-500 hover:bg-white/[0.04] h-full">
                    <Icon className="h-6 w-6 text-zinc-400 group-hover:text-white transition-colors duration-300 mb-6" />
                    <h3 className="font-heading text-lg font-semibold text-white mb-3">{title}</h3>
                    <p className="text-sm text-zinc-500 leading-relaxed">{desc}</p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </StaggerContainer>

          <ScrollReveal delay={0.2} className="mt-12 text-center">
            <Link to="/services">
              <Button
                data-testid="cta-all-services"
                variant="ghost"
                className="text-zinc-400 hover:text-white transition-colors"
              >
                View all services <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </ScrollReveal>
        </div>
      </section>

      <div className="section-divider max-w-[1400px] mx-auto" />

      {/* ===== HOW WE WORK ===== */}
      <section data-testid="how-we-work" className="py-24 md:py-32">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-24">
          <ScrollReveal>
            <p className="text-xs font-mono tracking-[0.3em] text-zinc-500 uppercase mb-4">Process</p>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white mb-16">
              How we work.
            </h2>
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-8 md:gap-12">
            {steps.map(({ num, title, desc }, i) => (
              <ScrollReveal key={num} delay={i * 0.15}>
                <div className="relative" data-testid={`step-${num}`}>
                  <span className="text-7xl md:text-8xl font-heading font-bold text-white/[0.04] leading-none select-none">
                    {num}
                  </span>
                  <h3 className="font-heading text-xl font-semibold text-white mt-4 mb-3">{title}</h3>
                  <p className="text-sm text-zinc-500 leading-relaxed">{desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider max-w-[1400px] mx-auto" />

      {/* ===== FEATURED WORK ===== */}
      <section data-testid="featured-work" className="py-24 md:py-32 relative">
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_50%_80%,_rgba(255,255,255,0.02)_0%,_transparent_50%)]" />
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-24">
          <ScrollReveal>
            <p className="text-xs font-mono tracking-[0.3em] text-zinc-500 uppercase mb-4">Portfolio</p>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white mb-16">
              Featured work.
            </h2>
          </ScrollReveal>

          <StaggerContainer className="grid md:grid-cols-3 gap-6" staggerDelay={0.12}>
            {projects.map(({ title, category, desc, metric, gradient }) => (
              <motion.div key={title} variants={staggerItem}>
                <div
                  data-testid={`project-${title.toLowerCase().replace(/\s+/g, '-')}`}
                  className="group rounded-2xl overflow-hidden border border-white/[0.06] hover:border-white/[0.15] transition-all duration-500"
                >
                  <div className={`h-48 bg-gradient-to-br ${gradient} relative overflow-hidden`}>
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-[radial-gradient(circle_at_50%_50%,_rgba(255,255,255,0.05)_0%,_transparent_70%)]" />
                    <div className="absolute bottom-4 left-4">
                      <span className="text-[10px] font-mono tracking-[0.2em] text-zinc-400 uppercase bg-black/40 backdrop-blur-sm px-3 py-1 rounded-full border border-white/10">
                        {category}
                      </span>
                    </div>
                  </div>
                  <div className="p-6 bg-[#0a0a0b]">
                    <h3 className="font-heading text-lg font-semibold text-white mb-2">{title}</h3>
                    <p className="text-sm text-zinc-500 mb-4 leading-relaxed">{desc}</p>
                    <div className="flex items-center gap-2">
                      <Zap className="h-3.5 w-3.5 text-zinc-400" />
                      <span className="text-xs font-mono text-zinc-400">{metric}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <div className="section-divider max-w-[1400px] mx-auto" />

      {/* ===== TESTIMONIALS ===== */}
      <section data-testid="testimonials" className="py-24 md:py-32">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-24">
          <ScrollReveal>
            <p className="text-xs font-mono tracking-[0.3em] text-zinc-500 uppercase mb-4">Testimonials</p>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white mb-16">
              What clients say.
            </h2>
          </ScrollReveal>

          <StaggerContainer className="grid md:grid-cols-3 gap-6" staggerDelay={0.1}>
            {testimonials.map(({ quote, name, role }) => (
              <motion.div key={name} variants={staggerItem}>
                <div
                  data-testid={`testimonial-${name.split(' ')[0].toLowerCase()}`}
                  className="p-8 rounded-2xl bg-white/[0.02] border border-white/[0.06] hover:border-white/[0.12] transition-all duration-500 h-full flex flex-col"
                >
                  <div className="flex gap-1 mb-6">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-zinc-600 text-zinc-600" />
                    ))}
                  </div>
                  <p className="text-sm text-zinc-300 leading-relaxed mb-8 flex-1">&ldquo;{quote}&rdquo;</p>
                  <div>
                    <p className="text-sm font-medium text-white">{name}</p>
                    <p className="text-xs text-zinc-500 mt-1">{role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ===== CTA STRIP ===== */}
      <section data-testid="cta-strip" className="py-24 md:py-32 relative">
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_50%_50%,_rgba(255,255,255,0.03)_0%,_transparent_50%)]" />
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-24 text-center">
          <ScrollReveal>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white mb-6">
              Ready to build something remarkable?
            </h2>
            <p className="text-base text-zinc-400 mb-10 max-w-md mx-auto">
              Let&apos;s talk about your next project and see how we can help.
            </p>
            <Link to="/contact">
              <Button
                data-testid="cta-get-in-touch"
                className="bg-white text-black hover:bg-zinc-200 rounded-full px-10 h-14 text-sm font-medium transition-all duration-300 hover:scale-105"
              >
                Get in Touch
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </motion.div>
  );
}
