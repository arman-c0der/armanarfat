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
    detail: 'Nearby customers immediately see what you offer, your service area, prices or menus, and why they should choose you.',
  },
  {
    title: 'Frictionless Calls, Bookings & Orders',
    detail: 'Guide visitors straight from finding you on Google to calling your shop, booking an appointment, or placing an order.',
  },
  {
    title: 'Zero Tech Headaches for You',
    detail: 'I handle design, development, mobile polish, speed, and integrations — with simple, jargon-free updates.',
  },
];

const businessFocus = [
  'Local Business Sites',
  'Booking & Reservations',
  'Online Ordering',
  'Stripe Payments',
  'WhatsApp & Google Maps',
  'Fast Mobile Design',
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
                Your Local Growth System
              </p>
              <span className="inline-flex items-center gap-1 rounded-full bg-primary/15 px-2.5 py-1 font-mono text-[10px] font-medium text-primary">
                <TrendingUp className="h-3 w-3" aria-hidden="true" />
                Conversion Ready
              </span>
            </div>

            <div className="mt-6 space-y-3">
              {[
                { step: '01', label: 'Attract', desc: 'Fast, mobile-friendly & clean code' },
                { step: '02', label: 'Build Trust', desc: 'Services, photos, reviews, hours & FAQ' },
                { step: '03', label: 'Convert', desc: 'Calls, WhatsApp, bookings & online orders' },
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
              {businessFocus.map((item) => (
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
            label="Why Businesses Choose Me"
            title="You run a great local business. Your website should bring people through the door."
          />
          <Reveal delay={0.08}>
            <p className="mt-5 leading-relaxed text-muted-foreground">
              Most local businesses rely solely on word-of-mouth, a Facebook page, or an outdated
              website that looks broken on mobile. Nearby customers search Google, feel unsure, and
              end up calling a competitor instead.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              I&apos;m Arman — a full-stack web developer focused on building modern websites,
              booking systems, and online ordering platforms for local businesses. Every section,
              button, and form is built around one goal: <strong className="font-medium text-foreground">turning local visitors into steady phone calls, bookings, and paying customers.</strong>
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
