'use client';
import React from 'react';
import Reveal from '../Reveal';
import SectionHeader from './SectionHeader';

const reasons = [
  {
    title: 'Niche-Focused Strategy, Not Generic Templates',
    description:
      'Every section is structured around how coaching clients actually decide — clear outcomes, proof, trust signals, simple programs, and a friction-free call to action.',
  },
  {
    title: 'Built to Convert Visitors Into Booked Calls',
    description:
      'Clear navigation, persuasive flow, and strategic trial/discovery booking make it effortless for visitors to take the next step instead of leaving your site.',
  },
  {
    title: 'Credibility From the Very First Click',
    description:
      'Coaches sell trust. A modern, fast, cohesive website elevates your personal brand so potential clients feel confident investing in your program.',
  },
  {
    title: 'Ready to Scale From 1-on-1 to Courses',
    description:
      'Start with a focused coaching site and booking funnel today, then expand into student dashboards, paid courses, quizzes, and certificates whenever you are ready.',
  },
  {
    title: 'Clear, Friendly, Jargon-Free Communication',
    description:
      'You never have to wrestle with technical talk. I explain everything plainly, deliver on time, and stay available as your long-term web partner.',
  },
];

export default function WhyMe() {
  return (
    <section id="why-me" className="border-y border-border/80 bg-card/25">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-28">
        <SectionHeader
          label="Why Work With Me"
          title="Built around what coaches actually need to grow"
          description="Whether you're launching your first coaching offer or scaling an established online academy, here's what makes working together smooth."
        />
        <div className="mt-12 divide-y divide-border border-y border-border">
          {reasons.map((r, i) => (
            <Reveal key={r.title} delay={Math.min(i * 0.05, 0.22)}>
              <div className="group grid gap-2 py-7 transition-colors sm:grid-cols-[72px_1fr] md:grid-cols-[96px_1fr_1.35fr] md:items-baseline md:gap-8">
                <span className="font-mono text-sm font-semibold text-primary">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="font-display text-xl font-semibold text-foreground transition-colors group-hover:text-primary">
                  {r.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground sm:col-start-2 md:col-start-auto">
                  {r.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
