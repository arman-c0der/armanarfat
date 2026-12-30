'use client';
import React from 'react';
import {
  ArrowRight,
  CalendarCheck2,
  LayoutDashboard,
  MessageSquare,
  MessageSquareHeart,
  Monitor,
  ShoppingBag,
  Smartphone,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import Reveal from '../Reveal';
import SectionHeader from './SectionHeader';
import { trackEvent } from '@/lib/analytics';

const services = [
  {
    icon: Sparkles,
    tag: 'Attract & Trust',
    title: 'High-Converting Business Websites',
    description:
      'Custom websites built for your local brand — clearly showing your services, prices or menus, photos, reviews, hours, and why nearby customers should pick you.',
    outcome: 'Turns local searches into confident inquiries.',
  },
  {
    icon: CalendarCheck2,
    tag: 'Lead Capture',
    title: 'Appointment, Table & Quote Booking',
    description:
      'Simple booking and request forms, table reservations, instant click-to-call buttons, and WhatsApp chat so customers can reach you without back-and-forth delays.',
    outcome: 'Fills your calendar and table slots automatically.',
  },
  {
    icon: ShoppingBag,
    tag: 'Boost Local Sales',
    title: 'Direct Online Ordering & Storefronts',
    description:
      'Sell food, groceries, products, or packages directly from your own website — with smooth carts, fast mobile browsing, and zero heavy third-party commissions.',
    outcome: 'Keep more profit from every local order.',
  },
  {
    icon: LayoutDashboard,
    tag: 'Operations',
    title: 'Payments, Receipts & Admin Panels',
    description:
      'Connect Stripe checkout, automated email confirmations (Resend), and easy-to-use admin dashboards so you can manage orders, menus, and bookings in minutes.',
    outcome: 'Saves hours of manual phone calls and paperwork.',
  },
  {
    icon: Smartphone,
    tag: 'Performance',
    title: 'Fast, Mobile-First & Clean Websites',
    description:
      'Most local customers check businesses right from their phone. I build fast-loading, mobile-responsive websites with clean code, Google Maps embeds, and basic SEO-friendly setup.',
    outcome: 'Smooth experience on every phone, ready for growth.',
  },
  {
    icon: MessageSquareHeart,
    tag: 'Peace of Mind',
    title: 'Launch & Ongoing Business Support',
    description:
      'After launch, you get direct support for seasonal offers, new service pages, menu updates, and performance checks whenever your business grows.',
    outcome: 'A reliable developer in your corner long-term.',
  },
];

const processSteps = [
  {
    icon: MessageSquare,
    pill: 'Start Here',
    title: 'Free Strategy Chat',
    desc: 'Message me on WhatsApp or share your business idea.',
    offsetClass: 'lg:mt-0',
  },
  {
    icon: CalendarCheck2,
    pill: 'Planning',
    title: 'Plan & Design',
    desc: 'We map your pages, services, and custom visual layout.',
    offsetClass: 'lg:mt-16',
  },
  {
    icon: Monitor,
    pill: 'Development',
    title: 'Build & Connect',
    desc: 'I build your site, booking/order flow, and mobile UI.',
    offsetClass: 'lg:mt-0',
  },
  {
    icon: TrendingUp,
    pill: 'Launch',
    title: 'Launch & Grow',
    desc: 'Go live smoothly with support as your business grows.',
    offsetClass: 'lg:mt-16',
  },
];

export default function Services() {
  return (
    <section id="services" className="scroll-mt-24 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeader
            label="How I Help Local Businesses"
            title="Everything your local business website needs to win customers"
            description="You don't need just a pretty page — you need a clear, trustworthy system that looks great on every phone, answers customer questions, and drives calls and bookings while you run your business."
          />
          <Reveal delay={0.08}>
            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-all hover:gap-2.5"
            >
              Discuss your business website
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={Math.min(i * 0.05, 0.25)}>
              <div className="group flex h-full flex-col justify-between rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/45">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-primary/25 bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                      <s.icon className="h-5 w-5" strokeWidth={1.85} aria-hidden="true" />
                    </div>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                      {s.tag}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-lg font-semibold text-foreground">
                    {s.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                    {s.description}
                  </p>
                </div>

                <p className="mt-5 border-t border-border/70 pt-4 font-mono text-[11px] text-primary/90">
                  → {s.outcome}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Open-air 4-Step Wavy Process Timeline (No Boxes) */}
        <div id="process" className="relative mt-28 scroll-mt-24 pt-6 sm:mt-32">
          {/* Header */}
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center rounded-full border border-primary/25 bg-primary/10 px-4 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-primary">
              Four Simple Steps
            </span>

            <h3 className="mt-5 font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              How It{' '}
              <span className="relative inline-block">
                <span className="relative z-10">Works</span>
                <span
                  className="absolute bottom-1 left-0 right-0 z-0 h-2.5 -rotate-1 rounded-sm bg-primary/35"
                  aria-hidden="true"
                />
              </span>
            </h3>

            {/* Decorative thin divider with center diamond */}
            <div className="mx-auto mt-5 flex items-center justify-center gap-3" aria-hidden="true">
              <span className="h-px w-10 bg-primary/45" />
              <span className="h-2 w-2 rotate-45 bg-primary" />
              <span className="h-px w-10 bg-primary/45" />
            </div>

            <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
              Start your business website journey in four clear, stress-free steps.
            </p>
          </Reveal>

          {/* Timeline Area */}
          <div className="relative mx-auto mt-16 max-w-6xl">
            {/* Desktop wavy dashed connector curve */}
            <svg
              viewBox="0 0 1200 180"
              fill="none"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-x-0 top-0 hidden h-[180px] w-full lg:block"
              aria-hidden="true"
            >
              {/* Soft base curve */}
              <path
                d="M 10 92 C 70 92, 105 56, 150 56 C 275 56, 325 128, 450 128 C 575 128, 625 56, 750 56 C 875 56, 925 128, 1050 128 C 1110 128, 1148 92, 1190 92"
                stroke="oklch(0.87 0.21 128 / 22%)"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              {/* Crisp dashed highlight curve */}
              <path
                d="M 10 92 C 70 92, 105 56, 150 56 C 275 56, 325 128, 450 128 C 575 128, 625 56, 750 56 C 875 56, 925 128, 1050 128 C 1110 128, 1148 92, 1190 92"
                stroke="oklch(0.87 0.21 128 / 65%)"
                strokeWidth="1.5"
                strokeDasharray="6 7"
                strokeLinecap="round"
              />
              {/* Subtle accent dots along the wave */}
              <circle cx="905" cy="96" r="4" fill="oklch(0.87 0.21 128)" />
              <circle cx="1190" cy="92" r="4.5" fill="oklch(0.87 0.21 128)" />
            </svg>

            {/* Decorative curve only on desktop to keep mobile/tablet text clean */}
            <div className="relative z-10 grid gap-12 sm:grid-cols-2 sm:gap-10 lg:grid-cols-4 lg:gap-6">
              {processSteps.map((step, i) => (
                <Reveal
                  key={step.title}
                  delay={i * 0.08}
                  className={`flex flex-col items-center text-center ${step.offsetClass}`}
                >
                  {/* Circular Icon Node */}
                  <div className="relative flex h-[92px] w-[92px] items-center justify-center rounded-full border border-primary/25 bg-background shadow-[0_0_40px_-10px_oklch(0.87_0.21_128_/_0.4)]">
                    <div className="flex h-[70px] w-[70px] items-center justify-center rounded-full border border-primary/40 bg-card text-primary transition-transform duration-300 hover:scale-105">
                      <step.icon className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
                    </div>
                    <span className="sr-only">Step {i + 1}</span>
                  </div>

                  {/* Step Pill */}
                  <span className="mt-5 inline-flex items-center rounded-full border border-primary/25 bg-primary/10 px-3.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-primary">
                    {step.pill}
                  </span>

                  {/* Step Title & Description */}
                  <h4 className="mt-3 font-display text-lg font-bold text-foreground">
                    {step.title}
                  </h4>
                  <p className="mt-1.5 max-w-[230px] text-sm leading-relaxed text-muted-foreground">
                    {step.desc}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Centered CTA Button */}
          <Reveal delay={0.2} className="mt-16 flex justify-center">
            <a
              href="#contact"
              onClick={() =>
                trackEvent('cta_click', {
                  location: 'process_step_one',
                  label: 'Start with Step One',
                })
              }
              className="inline-flex h-12 items-center gap-2 rounded-full bg-primary px-8 text-sm font-semibold text-primary-foreground shadow-[0_14px_34px_-10px_oklch(0.87_0.21_128_/_0.65)] transition-all hover:-translate-y-0.5 hover:brightness-105"
            >
              Start with Step One
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
