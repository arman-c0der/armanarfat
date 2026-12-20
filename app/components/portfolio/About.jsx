'use client';
import React from 'react';
import { ArrowRight, Check, TrendingUp } from 'lucide-react';
import Reveal from '../Reveal';
import CountUp from '../CountUp';
import SectionHeader from './SectionHeader';

const stats = [
  { value: 3, suffix: '+', label: 'Years Building Web Apps' },
  { value: 20, suffix: '+', label: 'Projects Shipped' },
  { value: 100, suffix: '%', label: 'Mobile & Speed Focused' },
];

const promises = [
  {
    title: 'Clear Positioning That Builds Instant Trust',
    detail: 'Visitors immediately see who you help, the transformation you offer, and why they should work with you.',
  },
  {
    title: 'Frictionless Booking & Enrollment Flows',
    detail: 'Guide prospects straight from landing on your site to booking a free trial, discovery call, or paid course.',
  },
  {
    title: 'Zero Tech Headaches for You',
    detail: 'I handle design, development, mobile polish, speed, and integrations — with simple, jargon-free updates.',
  },
];

const coachingFocus = [
  '1-on-1 Coaching Sites',
  'Free Trial Funnels',
  'Course & LMS Portals',
  'Stripe Payments',
  'WhatsApp & Email Sync',
  'SEO Blog Architecture',
];

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-24 sm:px-8 sm:py-28">
      <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        {/* Visual Card */}
        <Reveal className="relative order-2 lg:order-1">
          <div
            className="absolute -inset-2 rounded-3xl border border-primary/20 bg-primary/[0.03]"
            aria-hidden="true"
          />
          <div className="glass-panel relative overflow-hidden rounded-3xl border border-border p-7 sm:p-9">
            <div className="flex items-center justify-between">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
                Your Coaching Growth System
              </p>
              <span className="inline-flex items-center gap-1 rounded-full bg-primary/15 px-2.5 py-1 font-mono text-[10px] font-medium text-primary">
                <TrendingUp className="h-3 w-3" aria-hidden="true" />
                Conversion Ready
              </span>
            </div>

            <div className="mt-6 space-y-3">
              {[
                { step: '01', label: 'Attract', desc: 'SEO-ready pages & fast mobile load' },
                { step: '02', label: 'Build Trust', desc: 'Clear offer, proof, reviews & FAQ' },
                { step: '03', label: 'Convert', desc: 'Trial booking, WhatsApp & Stripe checkout' },
              ].map((row, idx) => (
                <div
                  key={row.step}
                  className="flex items-center gap-4 rounded-2xl border border-border/80 bg-background/60 p-4"
                >
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl font-mono text-xs font-bold ${
                      idx === 2
                        ? 'bg-primary text-primary-foreground'
                        : 'border border-primary/25 bg-primary/10 text-primary'
                    }`}
                  >
                    {row.step}
                  </span>
                  <div>
                    <p className="font-display text-sm font-semibold text-foreground">{row.label}</p>
                    <p className="text-xs text-muted-foreground">{row.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap gap-1.5">
              {coachingFocus.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-border bg-secondary/50 px-2.5 py-1 font-mono text-[10px] text-muted-foreground"
                >
                  {item}
                </span>
              ))}
            </div>

            <dl className="mt-7 grid grid-cols-3 gap-4 border-t border-border/80 pt-6">
              {stats.map((s) => (
                <div key={s.label}>
                  <dd className="font-display text-2xl font-bold text-primary sm:text-3xl">
                    <CountUp value={s.value} suffix={s.suffix} />
                  </dd>
                  <dt className="mt-1 text-[11px] leading-snug text-muted-foreground">{s.label}</dt>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>

        {/* Copy */}
        <div className="order-1 lg:order-2">
          <SectionHeader
            label="Why Coaches Choose Me"
            title="You coach people to transform. Your website should sell that transformation."
          />
          <Reveal delay={0.08}>
            <p className="mt-5 leading-relaxed text-muted-foreground">
              Most coaches rely solely on Instagram DMs, Linktree, or generic templates that fail
              to explain their true value. Potential clients visit, feel unsure, and click away
              without ever booking a call.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              I&apos;m Arman — a full-stack web developer focused on building custom coaching
              websites and online learning platforms. Every section, button, and form is designed
              around one goal: <strong className="font-medium text-foreground">turning curious visitors into confident clients and enrolled students.</strong>
            </p>
          </Reveal>

          <Reveal delay={0.14}>
            <ul className="mt-7 space-y-4">
              {promises.map((p) => (
                <li key={p.title} className="flex items-start gap-3.5">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/15">
                    <Check className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-foreground">{p.title}</p>
                    <p className="mt-0.5 text-sm leading-relaxed text-muted-foreground">{p.detail}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-all hover:-translate-y-0.5 hover:brightness-105"
              >
                Let&apos;s plan your Project
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#faq"
                className="text-sm font-medium text-muted-foreground underline-offset-4 transition-colors hover:text-primary hover:underline"
              >
                Read common questions
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
