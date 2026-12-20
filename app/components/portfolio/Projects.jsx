'use client';
import React, { useState } from 'react';
import Image from 'next/image';
import { ArrowUpRight, CheckCircle2, FolderGit2, Star } from 'lucide-react';
import Reveal from '../Reveal';
import SectionHeader from './SectionHeader';
import { trackEvent } from '@/lib/analytics';

const featuredCoachingProjects = [
  {
    rank: '01',
    badge: 'Featured Coaching Academy',
    title: 'Join for Quran Learning',
    subtitle: '1-on-1 Online Coaching & Free Trial Booking Platform',
    url: 'https://quran-learning-online-264r.vercel.app/',
    hook: 'Turning international parents and adult learners into booked 3-day free trial students — zero credit card friction.',
    challenge:
      'Parents and adult students looking for online Quran coaching often hesitate to enroll when websites feel cluttered, lack clear course paths, or make scheduling across time zones confusing.',
    solution:
      'Built a trust-first coaching academy website serving families in 12+ countries. Features a structured 4-step onboarding flow, course previews (Noorani Qaida, Tajweed, Hifz, Adults), male/female teacher preference, a guided 1-minute WhatsApp free-trial intake form, parent testimonials, and an SEO-ready learning blog.',
    highlights: [
      '3-day free trial intake funnel with WhatsApp & timezone flow',
      'Clear 1-on-1 course paths for kids, adults, Tajweed & Hifz',
      'Social proof reviews + blog built to attract organic leads',
    ],
    tags: ['Next.js', 'React', 'Tailwind CSS', 'Lead Funnel', 'Responsive UI', 'SEO Blog'],
    image: '/project/quran-learning.png',
    width: 1440,
    height: 960,
    alt: 'Screenshot of the Join for Quran Learning online coaching website featuring 1-to-1 live classes and 3-day free trial booking',
  },
  {
    rank: '02',
    badge: 'Featured Course & LMS Platform',
    title: 'Learning Platform',
    subtitle: 'Online Course Marketplace, Quizzes & Certificates',
    url: 'https://learning-platform-delta-cyan.vercel.app/',
    hook: 'Empowering coaches and educators to sell courses, track student progress, and issue verified certificates automatically.',
    challenge:
      'Coaches who want to scale beyond 1-on-1 sessions struggle with piecing together clunky LMS tools that break checkout flows, lack progress tracking, and require manual certificate work.',
    solution:
      'Engineered an end-to-end learning platform where instructors can publish categorized courses and monetize their expertise seamlessly. Integrated Stripe checkout for frictionless enrollment, NextAuth student accounts, custom quizzes for evaluation, Resend email notifications, and automated completion certificates.',
    highlights: [
      'Stripe-powered course checkout & instructor publishing',
      'Student accounts, structured lessons & quiz evaluations',
      'Automated email confirmations & completion certificates',
    ],
    tags: ['Next.js', 'Tailwind CSS', 'MongoDB', 'NextAuth', 'Stripe', 'Resend'],
    image: '/project/learning-platform.png',
    width: 1877,
    height: 907,
    alt: 'Screenshot of the Learning Platform featuring course categories and student onboarding',
  },
];

const moreProjects = [
  {
    category: 'Booking & Platforms',
    title: 'UK Dining',
    url: 'https://uk-dining.vercel.app/',
    hook: 'Transforming restaurant visitors into paying guests with zero booking friction.',
    solution:
      'All-in-one digital dining platform with instant table reservations, interactive menu explorer, and a real-time admin portal that automates booking management.',
    tags: ['Next.js', 'MongoDB', 'NextAuth', 'Cloudinary'],
    image: '/project/ukdining.png',
    alt: 'Screenshot of the UK Dining restaurant website with a reservation system',
  },
  {
    category: 'Booking & Platforms',
    title: 'Hotel Booking',
    url: 'https://stayswift-omega.vercel.app/',
    hook: 'Eliminating reservation delays with real-time room availability and instant checkout.',
    solution:
      'Intuitive booking platform featuring live room calendars, instant pricing calculation, user authentication, and streamlined reservation confirmations.',
    tags: ['Next.js', 'Tailwind CSS', 'MongoDB', 'NextAuth'],
    image: '/project/hotel-booking.png',
    alt: 'Screenshot of the Hotel Booking website with a room availability calendar',
  },
  {
    category: 'Booking & Platforms',
    title: 'Event Management',
    url: 'https://eventry-ashen.vercel.app/',
    hook: 'Connecting organizers with attendees through interactive maps and instant registration.',
    solution:
      'Event discovery portal with interactive map integration, search, user auth, demo payment workflows, and automated email ticket confirmations.',
    tags: ['Next.js', 'React', 'Tailwind CSS', 'MongoDB'],
    image: '/project/event.png',
    alt: 'Screenshot of the Event Management website with event listings and map',
  },
  {
    category: 'E-Commerce',
    title: 'Tiffiny - Food Ordering Platform',
    url: 'https://restaurant-website-nine-gilt.vercel.app/',
    hook: 'Turning website browsers into instant paid online orders.',
    solution:
      'Mobile-first ordering storefront with instant menu filtering, smooth cart flow, automated Resend email receipts, and a full admin dashboard.',
    tags: ['Next.js', 'MongoDB', 'Resend', 'Cloudinary'],
    image: '/project/restaurant.png',
    alt: 'Screenshot of the Tiffiny online food ordering website and menu',
  },
  {
    category: 'E-Commerce',
    title: 'Vegetables E-commerce',
    url: 'https://arman-c0der.github.io/vegetable-ecommerce/',
    hook: 'Lightning-fast storefront experience built for fresh grocery shoppers.',
    solution:
      'Lightweight, responsive storefront with dynamic cart management and instant mobile loading using pure HTML, JavaScript, and Tailwind CSS.',
    tags: ['HTML', 'Tailwind CSS', 'JavaScript'],
    image: '/project/vegetables.png',
    alt: 'Screenshot of the Vegetables E-commerce website with product listing and shopping cart',
  },
];

const filters = ['All', 'Booking & Platforms', 'E-Commerce'];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');

  const visibleMore =
    activeFilter === 'All'
      ? moreProjects
      : moreProjects.filter((p) => p.category === activeFilter);

  return (
    <section
      id="projects"
      className="relative scroll-mt-24 border-y border-border/80 bg-card/20 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeader
            label="Coaching & Learning Showcase"
            title="Start here: Live platforms built for coaches & educators"
            description="These two flagship projects show how I structure trust, free-trial booking, course selling, and student experiences so visitors take action."
          />
          <Reveal delay={0.08}>
            <a
              href="https://github.com/arman-c0der"
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-xl border border-border bg-card px-5 text-sm font-semibold transition-colors hover:border-primary/50 hover:text-primary"
            >
              <FolderGit2 className="h-4 w-4" aria-hidden="true" />
              GitHub Portfolio
            </a>
          </Reveal>
        </div>

        {/* #1 & #2 Flagship Coaching Spotlight */}
        <div className="mt-12 space-y-8">
          {featuredCoachingProjects.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08}>
              <article className="group relative overflow-hidden rounded-3xl border border-primary/25 bg-card transition-all duration-300 hover:border-primary/55 hover:shadow-[0_24px_60px_-28px_oklch(0.87_0.21_128_/_0.35)]">
                {/* Full-width browser preview — always shows the complete uncropped screenshot */}
                <div className="border-b border-border bg-background/60">
                  <div className="flex items-center justify-between border-b border-border px-4 py-3 sm:px-5">
                    <div className="flex min-w-0 items-center gap-2">
                      <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-destructive/70" aria-hidden="true" />
                      <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-amber-400/70" aria-hidden="true" />
                      <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-primary/80" aria-hidden="true" />
                      <span className="ml-2 truncate font-mono text-[11px] text-muted-foreground">
                        {p.url}
                      </span>
                    </div>
                    <span className="ml-3 shrink-0 font-mono text-[11px] font-semibold text-primary">
                      #{p.rank}
                    </span>
                  </div>

                  <a
                    href={p.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open live site for ${p.title}`}
                    onClick={() =>
                      trackEvent('project_click', {
                        project_title: p.title,
                        project_type: 'featured_coaching',
                        location: 'image',
                      })
                    }
                    className="block w-full overflow-hidden bg-background"
                  >
                    <Image
                      src={p.image}
                      alt={p.alt}
                      width={p.width}
                      height={p.height}
                      sizes="(max-width: 1200px) 100vw, 1152px"
                      priority={i === 0}
                      className="block h-auto w-full transition-opacity duration-300 group-hover:opacity-95"
                    />
                  </a>
                </div>

                {/* Case study content */}
                <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-10">
                  <div className="flex flex-col justify-between gap-6">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 font-mono text-[11px] font-medium text-primary">
                          <Star className="h-3 w-3 fill-primary" aria-hidden="true" />
                          {p.badge}
                        </span>
                        <span className="font-mono text-xs text-muted-foreground">
                          Priority Case Study {p.rank}
                        </span>
                      </div>

                      <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                        {p.title}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-primary/90">{p.subtitle}</p>

                      <p className="mt-4 rounded-xl border border-border/80 bg-background/50 p-3.5 text-sm italic leading-relaxed text-foreground/95">
                        &ldquo;{p.hook}&rdquo;
                      </p>
                    </div>

                    <div className="space-y-4">
                      <ul className="flex flex-wrap gap-1.5" aria-label={`Technologies used in ${p.title}`}>
                        {p.tags.map((t) => (
                          <li
                            key={t}
                            className="rounded-full border border-border bg-secondary/60 px-2.5 py-1 font-mono text-[10px] text-muted-foreground"
                          >
                            {t}
                          </li>
                        ))}
                      </ul>

                      <div className="flex flex-wrap items-center gap-3">
                        <a
                          href={p.url}
                          target="_blank"
                          rel="noreferrer"
                          onClick={() =>
                            trackEvent('project_click', {
                              project_title: p.title,
                              project_type: 'featured_coaching',
                              location: 'button',
                            })
                          }
                          className="inline-flex h-11 items-center gap-1.5 rounded-xl bg-primary px-5 text-sm font-semibold text-primary-foreground transition-all hover:-translate-y-0.5 hover:brightness-105"
                        >
                          View Live Website
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </a>
                        <a
                          href="#contact"
                          className="inline-flex h-11 items-center gap-1.5 rounded-xl border border-border bg-background/60 px-4 text-sm font-medium text-foreground transition-colors hover:border-primary/50 hover:text-primary"
                        >
                          Want something similar?
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col justify-center space-y-5 border-t border-border/80 pt-6 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
                    <div className="space-y-3 text-sm leading-relaxed text-muted-foreground">
                      <p>
                        <strong className="text-foreground">Challenge:</strong> {p.challenge}
                      </p>
                      <p>
                        <strong className="text-foreground">Solution:</strong> {p.solution}
                      </p>
                    </div>

                    <ul className="space-y-2.5 border-t border-border/70 pt-5">
                      {p.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2.5 text-sm text-foreground/90">
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                            aria-hidden="true"
                          />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Supporting Projects */}
        <div className="mt-20">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-5">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
                Additional Work
              </p>
              <h3 className="mt-1 font-display text-xl font-bold text-foreground sm:text-2xl">
                More booking systems &amp; web platforms
              </h3>
            </div>

            <div className="flex flex-wrap gap-1.5 rounded-xl border border-border bg-card p-1" role="tablist" aria-label="Filter projects">
              {filters.map((filter) => {
                const isActive = activeFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(filter)}
                    className={`rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors ${
                      isActive
                        ? 'bg-primary text-primary-foreground'
                        : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    {filter}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visibleMore.map((p, i) => (
              <Reveal key={p.title} delay={Math.min(i * 0.06, 0.2)}>
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/40">
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`View ${p.title} live demo`}
                    onClick={() =>
                      trackEvent('project_click', {
                        project_title: p.title,
                        project_type: p.category,
                        location: 'additional_image',
                      })
                    }
                    className="relative aspect-[16/10] overflow-hidden border-b border-border bg-background"
                  >
                    <Image
                      src={p.image}
                      alt={p.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                  </a>
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <span className="font-mono text-[10px] uppercase tracking-wider text-primary">
                            {p.category}
                          </span>
                          <h4 className="mt-1 font-display text-lg font-semibold text-foreground">
                            {p.title}
                          </h4>
                        </div>
                        <a
                          href={p.url}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`Live demo of ${p.title}`}
                          onClick={() =>
                            trackEvent('project_click', {
                              project_title: p.title,
                              project_type: p.category,
                              location: 'additional_button',
                            })
                          }
                          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
                        >
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </a>
                      </div>
                      <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                        {p.solution}
                      </p>
                    </div>

                    <ul className="mt-5 flex flex-wrap gap-1.5" aria-label={`Technologies used in ${p.title}`}>
                      {p.tags.map((t) => (
                        <li
                          key={t}
                          className="rounded-full border border-border bg-secondary/60 px-2.5 py-0.5 font-mono text-[10px] text-muted-foreground"
                        >
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
