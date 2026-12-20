'use client';
import React from 'react';
import { Quote, Star } from 'lucide-react';
import Reveal from '../Reveal';
import SectionHeader from './SectionHeader';

// NOTE: Replace these sample testimonials with verified quotes and names from your real clients before publishing.
const testimonials = [
  {
    name: 'Umar F.',
    role: 'Founder, Online Academy',
    initials: 'UF',
    projectTag: 'Trial Booking Funnel',
    result: 'Clearer inquiries & easier onboarding',
    quote:
      'Arman made it effortless for families to understand our courses and book a free trial right from their phone. Instead of answering the same questions in DMs all day, parents now submit everything neatly before we even speak.',
  },
  {
    name: 'Sarah M.',
    role: 'Career & Leadership Coach',
    initials: 'SM',
    projectTag: 'Coaching Website Redesign',
    result: 'Stronger first impression & faster load',
    quote:
      'Before working with Arman, my link-in-bio page felt disconnected from the level of coaching I provide. He turned my story, offer, and client process into a calm, modern website that prospects actually trust.',
  },
  {
    name: 'Daniel K.',
    role: 'Course Creator & Mentor',
    initials: 'DK',
    projectTag: 'Online Learning Platform',
    result: 'Stripe checkout + automated certificates',
    quote:
      'I wanted one clean platform to host lessons, accept payments, run quizzes, and issue certificates without duct-taping five tools together. Arman explained everything plainly and delivered a smooth experience for my students.',
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="scroll-mt-24 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeader
            label="Testimonials"
            title="What coaches & educators say about working together"
            description="Feedback focused on clarity, trust, smooth booking flows, and stress-free communication."
          />
          <Reveal delay={0.08}>
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-xs text-muted-foreground">
              <div className="flex items-center gap-0.5 text-primary" aria-hidden="true">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-primary" />
                ))}
              </div>
              <span>Built for trust &amp; client results</span>
            </div>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.08}>
              <article className="group flex h-full flex-col justify-between rounded-3xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/45 sm:p-7">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-0.5 text-primary" aria-label="5 out of 5 stars">
                      {[...Array(5)].map((_, idx) => (
                        <Star key={idx} className="h-3.5 w-3.5 fill-primary" aria-hidden="true" />
                      ))}
                    </div>
                    <Quote className="h-5 w-5 text-primary/45" aria-hidden="true" />
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-foreground/90 sm:text-[15px]">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-7 border-t border-border/80 pt-5">
                  <span className="inline-block rounded-full border border-primary/25 bg-primary/10 px-2.5 py-1 font-mono text-[10px] font-medium text-primary">
                    {t.result}
                  </span>

                  <div className="mt-4 flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-primary/30 bg-secondary font-display text-xs font-bold text-primary">
                      {t.initials}
                    </div>
                    <div>
                      <p className="font-display text-sm font-semibold text-foreground">{t.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {t.role} · <span className="text-foreground/75">{t.projectTag}</span>
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
