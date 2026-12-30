'use client';
import React from 'react';
import Reveal from '../Reveal';
import SectionHeader from './SectionHeader';

const reasons = [
  {
    title: 'Local-Business Strategy, Not Generic Templates',
    description:
      'Every section is structured around how local customers actually choose — clear services, hours, location, reviews, trust signals, and a friction-free way to call or book.',
  },
  {
    title: 'Built to Drive Calls, Bookings & Orders',
    description:
      'Clear navigation, mobile-first menus, and instant WhatsApp, reservation, or quote buttons make it effortless for nearby visitors to take action instead of leaving your site.',
  },
  {
    title: 'Instant Credibility From the Very First Click',
    description:
      'People judge local businesses online before they ever walk in. A modern, fast, cohesive website makes your shop, clinic, or service look established and trustworthy.',
  },
  {
    title: 'Ready to Grow With Your Business',
    description:
      'Start with a focused local business site and contact/booking flow today, then expand into online ordering, Stripe payments, staff admin panels, or extra locations anytime.',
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
          title="Built around what local businesses actually need to grow"
          description="Whether you're launching your first website or upgrading an outdated one for your restaurant, clinic, shop, or service brand, here's what makes working together smooth."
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
