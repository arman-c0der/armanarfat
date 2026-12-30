'use client';
import React from 'react';
import { ArrowUpRight, Mail, MessageCircle } from 'lucide-react';
import Reveal from '../Reveal';
import { trackEvent } from '@/lib/analytics';

export default function CtaSection() {
  const whatsappLink = `https://wa.me/8801625230811?text=${encodeURIComponent(
    "Hi Arman, I run a local business and I'd love to book a free chat about my website."
  )}`;

  return (
    <section id="contact" className="relative scroll-mt-24 overflow-hidden px-5 py-24 sm:px-8 sm:py-28">
      <div
        className="pointer-events-none absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_65%_65%_at_50%_50%,black,transparent)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[22rem] w-[42rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/14 blur-[120px]"
        aria-hidden="true"
      />

      <Reveal className="relative mx-auto max-w-4xl">
        <div className="glass-panel rounded-[2rem] border border-primary/25 px-6 py-14 text-center shadow-2xl sm:px-12 sm:py-20">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 font-mono text-xs font-medium text-primary">
            <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
            Now booking local business projects
          </span>

          <h2 className="mt-6 font-display text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
            Ready to turn your website into a{' '}
            <span className="text-gradient-primary">24/7 customer-booking system?</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Tell me about your local business, shop, clinic, or service — even if you&apos;re just
            getting started. You&apos;ll get a free 20-minute strategy chat, honest recommendations,
            and a reply within 24 hours.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent('whatsapp_click', {
                  location: 'cta_section',
                  label: 'CTA WhatsApp Button',
                })
              }
              className="inline-flex h-12 items-center gap-2 rounded-xl bg-primary px-7 text-sm font-semibold text-primary-foreground shadow-[0_12px_32px_-10px_oklch(0.87_0.21_128_/_0.65)] transition-all hover:-translate-y-0.5 hover:brightness-105"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Chat on WhatsApp
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="mailto:arman.arfat24@gmail.com?subject=Local%20Business%20Website%20Inquiry"
              onClick={() =>
                trackEvent('email_click', {
                  location: 'cta_section',
                  label: 'CTA Email Button',
                })
              }
              className="inline-flex h-12 items-center gap-2 rounded-xl border border-border bg-background/70 px-7 text-sm font-semibold text-foreground transition-all hover:-translate-y-0.5 hover:border-primary/50 hover:text-primary"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              Email Arman
            </a>
          </div>

          <p className="mt-8 font-mono text-xs text-muted-foreground">
            <span className="text-primary">$</span> arman.arfat24@gmail.com — no pressure, clear roadmap
          </p>
        </div>
      </Reveal>
    </section>
  );
}
