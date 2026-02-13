import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Target, Zap, Eye, Lightbulb, Check, ArrowRight,
  Users, Clock, TrendingUp, Shield
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ScrollReveal, StaggerContainer, staggerItem } from '@/components/ScrollReveal';

const values = [
  { icon: Target, title: 'Precision', desc: 'Every line of code is intentional. We build with purpose, not bloat.' },
  { icon: Zap, title: 'Speed', desc: 'Fast delivery without compromising quality. Your time matters to us.' },
  { icon: Eye, title: 'Transparency', desc: 'Open communication, honest timelines, and no surprises along the way.' },
  { icon: Lightbulb, title: 'Innovation', desc: 'We stay ahead of the curve so your product always leads, never follows.' },
];

const reasons = [
  'Full-stack expertise across web, mobile, and cloud',
  'Dedicated project leads for every engagement',
  'Performance-first architecture and best practices',
  'Post-launch support and continuous optimization',
  'Modern tech stack, always current with industry standards',
];

const stats = [
  { value: '150+', label: 'Projects Shipped', icon: TrendingUp },
  { value: '98%', label: 'Client Retention', icon: Users },
  { value: '99.9%', label: 'Uptime Average', icon: Shield },
  { value: '<24h', label: 'Response Time', icon: Clock },
];

export default function AboutPage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Page Header */}
      <section data-testid="about-header" className="pt-16 pb-24 md:pt-24 md:pb-32 relative">
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_30%_30%,_rgba(255,255,255,0.03)_0%,_transparent_50%)]" />
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-24">
          <ScrollReveal>
            <p className="text-xs font-mono tracking-[0.3em] text-zinc-500 uppercase mb-4">About Us</p>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tighter text-white mb-6">
              Building the future,<br />one product at a time.
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="text-base md:text-lg text-zinc-400 leading-relaxed max-w-2xl">
              We&apos;re a team of builders, designers, and strategists who believe great software
              should feel invisible. Founded on the principle that technology should serve
              people &mdash; not the other way around.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Abstract Visual */}
      <section className="pb-24 md:pb-32">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-24">
          <ScrollReveal>
            <div className="rounded-2xl overflow-hidden border border-white/[0.06] bg-gradient-to-br from-zinc-900/50 via-[#0a0a0b] to-zinc-900/30 h-64 md:h-80 flex items-center justify-center relative">
              <div
                className="absolute inset-0"
                style={{
                  backgroundImage: 'linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)',
                  backgroundSize: '60px 60px',
                }}
              />
              <div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full animate-glow-pulse"
                style={{
                  background: 'radial-gradient(circle, rgba(255,255,255,0.05) 0%, transparent 70%)',
                }}
              />
              <span className="text-xs font-mono tracking-[0.3em] text-white/10 uppercase relative z-10 select-none">
                Team / Abstract Visual
              </span>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <div className="section-divider max-w-[1400px] mx-auto" />

      {/* Mission / Values */}
      <section data-testid="values-section" className="py-24 md:py-32">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-24">
          <ScrollReveal>
            <p className="text-xs font-mono tracking-[0.3em] text-zinc-500 uppercase mb-4">Our Values</p>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white mb-16">
              What drives us.
            </h2>
          </ScrollReveal>

          <StaggerContainer className="grid sm:grid-cols-2 gap-6" staggerDelay={0.1}>
            {values.map(({ icon: Icon, title, desc }) => (
              <motion.div key={title} variants={staggerItem}>
                <div
                  data-testid={`value-${title.toLowerCase()}`}
                  className="p-8 rounded-2xl bg-white/[0.02] border border-white/[0.06] hover:border-white/[0.15] transition-all duration-500 h-full group"
                >
                  <div className="w-12 h-12 rounded-xl bg-white/[0.05] border border-white/[0.08] flex items-center justify-center mb-6 group-hover:bg-white/[0.08] transition-colors duration-300">
                    <Icon className="h-5 w-5 text-zinc-400 group-hover:text-white transition-colors duration-300" />
                  </div>
                  <h3 className="font-heading text-xl font-semibold text-white mb-3">{title}</h3>
                  <p className="text-sm text-zinc-500 leading-relaxed">{desc}</p>
                </div>
              </motion.div>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <div className="section-divider max-w-[1400px] mx-auto" />

      {/* Why Inav8 */}
      <section data-testid="why-inav8" className="py-24 md:py-32">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-24">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <ScrollReveal>
              <p className="text-xs font-mono tracking-[0.3em] text-zinc-500 uppercase mb-4">Why Choose Us</p>
              <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white mb-6">
                Why Inav8?
              </h2>
              <p className="text-base text-zinc-400 leading-relaxed">
                We combine deep technical expertise with a relentless focus on quality,
                delivering products that perform flawlessly and delight users.
              </p>
            </ScrollReveal>

            <div className="flex flex-col gap-4">
              {reasons.map((reason, i) => (
                <ScrollReveal key={reason} delay={i * 0.1}>
                  <div className="flex items-start gap-4 p-4 rounded-xl hover:bg-white/[0.02] transition-colors duration-300">
                    <div className="w-6 h-6 rounded-full bg-white/[0.08] border border-white/[0.12] flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="h-3 w-3 text-white" />
                    </div>
                    <span className="text-sm text-zinc-300 leading-relaxed">{reason}</span>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="section-divider max-w-[1400px] mx-auto" />

      {/* Stats */}
      <section data-testid="stats-section" className="py-24 md:py-32 relative">
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_50%_50%,_rgba(255,255,255,0.02)_0%,_transparent_50%)]" />
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-24">
          <StaggerContainer className="grid grid-cols-2 lg:grid-cols-4 gap-6" staggerDelay={0.1}>
            {stats.map(({ value, label, icon: Icon }) => (
              <motion.div key={label} variants={staggerItem}>
                <div
                  data-testid={`stat-${label.toLowerCase().replace(/\s+/g, '-')}`}
                  className="text-center p-8 rounded-2xl bg-white/[0.02] border border-white/[0.06] hover:border-white/[0.12] transition-all duration-500"
                >
                  <Icon className="h-5 w-5 text-zinc-500 mx-auto mb-4" />
                  <p className="font-heading text-3xl md:text-4xl font-bold text-white mb-2">{value}</p>
                  <p className="text-xs font-mono tracking-wider text-zinc-500 uppercase">{label}</p>
                </div>
              </motion.div>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 md:py-32 text-center relative">
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_50%_50%,_rgba(255,255,255,0.03)_0%,_transparent_50%)]" />
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-24">
          <ScrollReveal>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white mb-6">
              Want to work with us?
            </h2>
            <p className="text-base text-zinc-400 mb-10 max-w-md mx-auto">
              We&apos;re always looking for exciting projects and partnerships.
            </p>
            <Link to="/contact">
              <Button
                data-testid="about-cta-contact"
                className="bg-white text-black hover:bg-zinc-200 rounded-full px-10 h-14 text-sm font-medium transition-all duration-300 hover:scale-105"
              >
                Get in Touch <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </motion.div>
  );
}
