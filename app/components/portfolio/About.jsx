'use client';
import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import Reveal from '../Reveal';
import CountUp from '../CountUp';
import SectionHeader from './SectionHeader';

const stats = [
  { value: 3, suffix: '+', label: 'Years of Experience' },
  { value: 20, suffix: '+', label: 'Projects Delivered' },
  { value: 100, suffix: '%', label: 'Mobile & Speed Optimized' },
];

const promises = [
  'Conversion-Driven Design: Crafted to convert visitors into active customers',
  'Ultra-Fast Performance: Optimized for instant loading & top Google ranking',
  'Clear & Jargon-Free Updates: Direct communication with zero technical jargon',
];

const techBadges = ['React', 'Next.js', 'Tailwind CSS', 'MongoDB', 'Node.js'];

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-24 sm:px-8 sm:py-32">
      <div className="grid items-center gap-14 lg:grid-cols-2">
        <Reveal className="relative order-2 lg:order-1">
          <div className="absolute -inset-3 rotate-2 rounded-2xl border border-primary/30" aria-hidden="true" />
          <div className="relative rounded-2xl border border-border bg-card p-8 sm:p-10">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground">hello world — I&apos;m</p>
            <p className="mt-4 font-display text-7xl font-bold tracking-tight sm:text-8xl">
              AA<span className="text-primary">.</span>
            </p>
            <p className="mt-4 font-display text-xl font-semibold">Arman Arfat</p>
            <p className="mt-1 font-mono text-xs text-muted-foreground">Full-Stack Web Developer & Tech Partner</p>
            
            {/* Tech Badges */}
            <div className="mt-4 flex flex-wrap gap-1.5">
              {techBadges.map((badge) => (
                <span key={badge} className="rounded-md border border-border bg-secondary/50 px-2 py-0.5 font-mono text-[11px] text-muted-foreground">
                  {badge}
                </span>
              ))}
            </div>

            {/* Performance Visual Chart */}
            <div className="mt-8 flex items-end gap-2" aria-hidden="true">
              {[40, 65, 50, 80, 65, 98, 88].map((h, i) => (
                <span
                  key={i}
                  className={`w-full rounded-sm ${i === 5 ? 'bg-primary' : 'bg-secondary'}`}
                  style={{ height: `${h}px` }}
                />
              ))}
            </div>
            <p className="mt-3 font-mono text-[11px] text-muted-foreground">High performance & optimization metrics</p>
          </div>
          <div className="absolute -right-3 -top-5 rounded-full border border-border bg-background px-4 py-2 font-mono text-xs shadow-lg sm:-right-6">
            <span className="text-primary">●</span> open to freelance projects
          </div>
        </Reveal>

        <div className="order-1 lg:order-2">
          <SectionHeader
            label="About Me"
            title="Building high-performing web solutions that drive real business growth"
          />
          <Reveal delay={0.1}>
            <p className="mt-6 leading-relaxed text-muted-foreground">
              I&apos;m Arman — a Full-Stack Web Developer dedicated to helping business owners build a powerful online presence. Instead of just writing code, I engineer fast, high-converting web applications designed to streamline operations and boost revenue.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              From initial design and user experience to database architecture and final launch, I manage every project end-to-end so you can focus entirely on scaling your core business.
            </p>
          </Reveal>

          <Reveal delay={0.18}>
            <ul className="mt-6 space-y-3">
              {promises.map((p) => (
                <li key={p} className="flex items-start gap-3 text-sm">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/15">
                    <Check className="h-3 w-3 text-primary" aria-hidden="true" />
                  </span>
                  <span className="text-foreground/90 font-medium">{p}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.26}>
            <dl className="mt-10 grid grid-cols-3 gap-6 border-t border-border pt-8">
              {stats.map((s) => (
                <div key={s.label}>
                  <dd className="font-display text-3xl font-bold text-primary sm:text-4xl">
                    <CountUp value={s.value} suffix={s.suffix} />
                  </dd>
                  <dt className="mt-1 text-xs text-muted-foreground sm:text-sm">{s.label}</dt>
                </div>
              ))}
            </dl>

            {/* Direct CTA Button */}
            <div className="mt-8">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition-all hover:gap-3 hover:underline"
              >
                Let&apos;s discuss your business project
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}