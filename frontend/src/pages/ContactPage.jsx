import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Instagram, MapPin, Send, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { toast } from 'sonner';
import { ScrollReveal } from '@/components/ScrollReveal';

const contactInfo = [
  { icon: Mail, label: 'Email', value: 'hello@inav8.dev', href: 'mailto:hello@inav8.dev' },
  { icon: Instagram, label: 'Instagram', value: '@inav8.dev', href: '#' },
  { icon: MapPin, label: 'Location', value: 'Remote-first, Global', href: null },
];

const faqs = [
  {
    q: 'What is your typical project timeline?',
    a: 'Most projects range from 4-16 weeks depending on scope and complexity. We provide detailed timelines during the discovery phase and keep you updated with weekly progress reports.',
  },
  {
    q: 'How do you handle project communication?',
    a: 'We use a combination of Slack, weekly video calls, and a shared project dashboard. You will have direct access to your project lead at all times throughout the engagement.',
  },
  {
    q: 'Do you offer ongoing maintenance?',
    a: 'Yes. All projects include a post-launch support period, and we offer monthly maintenance packages for long-term partnerships to ensure your product stays performant.',
  },
  {
    q: 'What technologies do you specialize in?',
    a: 'Our core stack includes React, Next.js, Node.js, Python, and cloud platforms like AWS and Vercel. We choose the best tools for each project based on requirements.',
  },
  {
    q: 'How does pricing work?',
    a: 'We offer both fixed-price and time-and-materials engagements. Every project starts with a detailed proposal and transparent pricing with no hidden fees or surprises.',
  },
  {
    q: 'Can you work with our existing systems?',
    a: 'Absolutely. We specialize in integrating with existing codebases, APIs, and third-party services. We will audit your current setup and plan the best approach forward.',
  },
];

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', company: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success("Message sent successfully! We'll get back to you within 24 hours.");
    setSubmitted(true);
    setForm({ name: '', email: '', company: '', message: '' });
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Page Header */}
      <section data-testid="contact-header" className="pt-16 pb-24 md:pt-24 md:pb-32 relative">
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_20%_30%,_rgba(255,255,255,0.03)_0%,_transparent_50%)]" />
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-24">
          <ScrollReveal>
            <p className="text-xs font-mono tracking-[0.3em] text-zinc-500 uppercase mb-4">Contact</p>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tighter text-white mb-6">
              Let&apos;s start a conversation.
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="text-base md:text-lg text-zinc-400 leading-relaxed max-w-2xl">
              Have a project in mind? Fill out the form below and we&apos;ll get back to you within 24 hours.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Contact Form + Info */}
      <section data-testid="contact-form-section" className="pb-24 md:pb-32">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-24">
          <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
            {/* Form */}
            <ScrollReveal className="lg:col-span-3">
              <form onSubmit={handleSubmit} className="space-y-6" data-testid="contact-form">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-medium text-zinc-400">
                      Name
                    </label>
                    <Input
                      id="name"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      placeholder="Your name"
                      data-testid="contact-name-input"
                      className="bg-zinc-900/50 border-zinc-800 focus:border-white/30 text-white rounded-xl h-12 px-4 transition-all placeholder:text-zinc-600"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-medium text-zinc-400">
                      Email
                    </label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                      placeholder="you@company.com"
                      data-testid="contact-email-input"
                      className="bg-zinc-900/50 border-zinc-800 focus:border-white/30 text-white rounded-xl h-12 px-4 transition-all placeholder:text-zinc-600"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="company" className="text-sm font-medium text-zinc-400">
                    Company
                  </label>
                  <Input
                    id="company"
                    name="company"
                    value={form.company}
                    onChange={handleChange}
                    placeholder="Your company (optional)"
                    data-testid="contact-company-input"
                    className="bg-zinc-900/50 border-zinc-800 focus:border-white/30 text-white rounded-xl h-12 px-4 transition-all placeholder:text-zinc-600"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-medium text-zinc-400">
                    Message
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    placeholder="Tell us about your project..."
                    data-testid="contact-message-input"
                    className="bg-zinc-900/50 border-zinc-800 focus:border-white/30 text-white rounded-xl p-4 transition-all placeholder:text-zinc-600 resize-none"
                  />
                </div>

                <Button
                  type="submit"
                  data-testid="contact-submit-btn"
                  disabled={submitted}
                  className="bg-white text-black hover:bg-zinc-200 rounded-full px-8 h-12 text-sm font-medium transition-all duration-300 hover:scale-105 disabled:opacity-70 disabled:hover:scale-100"
                >
                  {submitted ? (
                    <>
                      <CheckCircle className="mr-2 h-4 w-4" />
                      Sent!
                    </>
                  ) : (
                    <>
                      <Send className="mr-2 h-4 w-4" />
                      Send Message
                    </>
                  )}
                </Button>
              </form>
            </ScrollReveal>

            {/* Contact Info */}
            <ScrollReveal delay={0.2} className="lg:col-span-2">
              <div className="space-y-6">
                <div>
                  <p className="text-xs font-mono tracking-[0.3em] text-zinc-500 uppercase mb-6">
                    Get in touch
                  </p>
                  <div className="space-y-4">
                    {contactInfo.map(({ icon: Icon, label, value, href }) => (
                      <div key={label} className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-xl bg-white/[0.05] border border-white/[0.08] flex items-center justify-center shrink-0">
                          <Icon className="h-4 w-4 text-zinc-400" />
                        </div>
                        <div>
                          <p className="text-xs text-zinc-500 mb-0.5">{label}</p>
                          {href ? (
                            <a
                              href={href}
                              data-testid={`contact-info-${label.toLowerCase()}`}
                              className="text-sm text-zinc-300 hover:text-white transition-colors"
                            >
                              {value}
                            </a>
                          ) : (
                            <p className="text-sm text-zinc-300">{value}</p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Availability badge */}
                <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/[0.06] mt-8">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-2 h-2 rounded-full bg-white animate-pulse-soft" />
                    <span className="text-xs font-mono tracking-wider text-zinc-400 uppercase">
                      Available for projects
                    </span>
                  </div>
                  <p className="text-sm text-zinc-500 leading-relaxed">
                    We&apos;re currently accepting new projects. Average response time is under 24 hours.
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <div className="section-divider max-w-[1400px] mx-auto" />

      {/* FAQ */}
      <section data-testid="faq-section" className="py-24 md:py-32">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-24">
          <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
            <ScrollReveal className="lg:col-span-2">
              <p className="text-xs font-mono tracking-[0.3em] text-zinc-500 uppercase mb-4">FAQ</p>
              <h2 className="font-heading text-3xl sm:text-4xl font-semibold tracking-tight text-white mb-4">
                Common questions.
              </h2>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Can&apos;t find what you&apos;re looking for? Reach out and we&apos;ll be happy to help.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.15} className="lg:col-span-3">
              <Accordion type="single" collapsible className="space-y-3">
                {faqs.map(({ q, a }, i) => (
                  <AccordionItem
                    key={i}
                    value={`faq-${i}`}
                    data-testid={`faq-item-${i + 1}`}
                    className="border border-white/[0.06] rounded-xl px-6 data-[state=open]:bg-white/[0.02] transition-colors"
                  >
                    <AccordionTrigger className="text-sm font-medium text-zinc-300 hover:text-white py-5 hover:no-underline">
                      {q}
                    </AccordionTrigger>
                    <AccordionContent className="text-sm text-zinc-500 leading-relaxed pb-5">
                      {a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
