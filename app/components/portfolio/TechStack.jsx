'use client';
import React from 'react';
import { FaGithub } from 'react-icons/fa';
import {
  Atom,
  Braces,
  Code2,
  CreditCard,
  Database,
  GitBranch,
  Layers,
  MailCheck,
  Palette,
  Wind,
} from 'lucide-react';
import Reveal from '../Reveal';
import SectionHeader from './SectionHeader';

const tech = [
  { name: 'Next.js', note: 'Fast, SEO-friendly websites', icon: Layers },
  { name: 'React', note: 'Smooth interactive interfaces', icon: Atom },
  { name: 'Tailwind CSS', note: 'Modern, responsive design', icon: Wind },
  { name: 'MongoDB', note: 'Orders, reservations & leads', icon: Database },
  { name: 'Stripe', note: 'Secure online payments', icon: CreditCard },
  { name: 'Resend', note: 'Automated booking & receipts', icon: MailCheck },
  { name: 'JavaScript', note: 'Dynamic forms & logic', icon: Braces },
  { name: 'HTML / CSS', note: 'Accessible semantic foundation', icon: Code2 },
  { name: 'Git & GitHub', note: 'Reliable deployment workflow', icon: GitBranch },
  { name: 'UI Polish', note: 'Clean typography & motion', icon: Palette },
];

export default function TechStack() {
  return (
    <section id="skills" className="scroll-mt-24 border-y border-border/80 bg-card/20">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeader
            label="Tech Stack"
            title="Modern tools behind every business site"
            description="A reliable stack chosen for fast loading, clean SEO-friendly code, secure payments, and effortless future growth."
          />
          <Reveal delay={0.08}>
            <a
              href="https://github.com/arman-c0der"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 font-mono text-xs text-muted-foreground transition-colors hover:text-primary"
            >
              <FaGithub className="h-4 w-4" aria-hidden="true" />
              github.com/arman-c0der
            </a>
          </Reveal>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-5">
          {tech.map((t, i) => (
            <Reveal key={t.name} delay={Math.min(i * 0.04, 0.24)}>
              <div className="group h-full rounded-2xl border border-border bg-card/80 p-4 transition-colors hover:border-primary/45">
                <div className="flex items-center justify-between">
                  <t.icon
                    className="h-5 w-5 text-primary"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span className="font-mono text-[10px] text-muted-foreground">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="mt-3.5 font-display text-sm font-semibold text-foreground">
                  {t.name}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{t.note}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
