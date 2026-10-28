'use client'
import React from 'react';
import { ArrowUpRight, FolderGit2 } from 'lucide-react';
import Reveal from '../Reveal';
import SectionHeader from './SectionHeader';

const projects = [
  {
    title: 'UK Dining',
    url: 'https://uk-dining.vercel.app/',
    hook: 'Transforming static restaurant visitors into paying guests with zero booking friction.',
    challenge: 'Traditional contact forms and phone bookings were causing lost reservations and high operational effort for restaurant staff.',
    solution: 'Built an all-in-one digital dining platform featuring an instant reservation engine and interactive menu explorer. Integrated a real-time admin portal that automates booking management, cuts daily manual work, and boosts guest retention.',
    tags: ['Next.js', 'Tailwind CSS', 'MongoDB', 'NextAuth', 'React', 'Cloudinary'],
    image: 'project/ukdining.png',
    alt: 'Screenshot of the UK Dining restaurant website with a reservation system',
  },
  {
    title: 'Tiffiny - Food Ordering Platform',
    url: 'https://restaurant-website-nine-gilt.vercel.app/',
    hook: 'Turning hungry website browsers into instant paid food orders.',
    challenge: 'Clunky menu layouts and high checkout friction were leading to abandoned carts and lost online food revenue.',
    solution: 'Engineered an ultra-fast, mobile-optimized online ordering storefront with instant menu filtering, seamless cart flows, and dynamic order management. Powered by automated email confirmation receipts (Resend) and a comprehensive admin dashboard.',
    tags: ['Next.js', 'Tailwind CSS', 'MongoDB', 'NextAuth', 'Resend', 'React', 'Cloudinary'],
    image: 'project/restaurant.png',
    alt: 'Screenshot of the Tiffiny online food ordering website and menu',
  },
  {
    title: 'Learning Platform',
    url: 'https://learning-platform-delta-cyan.vercel.app/',
    hook: 'Empowering instructors to monetize knowledge and students to earn verified certificates.',
    challenge: 'Traditional LMS solutions lacked smooth Stripe checkout flows, automated quiz evaluations, and instant completion certificate generation for students.',
    solution: 'Engineered a scalable e-learning platform allowing instructors to easily publish courses. Integrated Stripe for frictionless course purchasing, custom quizzes for progress evaluation, and automated certificate generation upon course completion.',
    tags: ['Next.js', 'Tailwind CSS', 'MongoDB', 'NextAuth', 'Stripe', 'Resend', 'React'],
    image: 'project/learning-platform.png',
    alt: 'Screenshot of the Learning Platform with course listings',
  },
  {
    title: 'Vegetables E-commerce',
    url: 'https://arman-c0der.github.io/vegetable-ecommerce/',
    hook: 'Delivering a lightning-fast digital storefront experience for fresh grocery shoppers.',
    challenge: 'Heavy e-commerce sites often reload slowly on mobile devices, resulting in poor shopper engagement and dropped interest.',
    solution: 'Developed a lightweight, highly responsive frontend e-commerce interface using pure HTML, JS, and Tailwind CSS. Features dynamic cart management, smooth product browsing, and an intuitive UI optimized for instant mobile loading.',
    tags: ['HTML', 'Tailwind CSS', 'JavaScript'],
    image: 'project/vegetables.png',
    alt: 'Screenshot of the Vegetables E-commerce website with product listing and shopping cart',
  },
  {
    title: 'Hotel Booking',
    url: 'https://stayswift-omega.vercel.app/',
    hook: 'Eliminating reservation delays with real-time room availability and instant payments.',
    challenge: 'Unclear room schedules and complicated checkout flows led to high bounce rates for potential hotel guests.',
    solution: 'Created an intuitive booking platform featuring real-time room calendars, instant pricing calculation, and secure payment processing. Streamlined the entire reservation flow from room discovery to instant confirmation.',
    tags: ['Next.js', 'Tailwind CSS', 'MongoDB', 'NextAuth', 'React'],
    image: 'project/hotel-booking.png',
    alt: 'Screenshot of the Hotel Booking website with a room availability calendar',
  },
  {
    title: 'Event Management',
    url: 'https://eventry-ashen.vercel.app/',
    hook: 'Connecting event organizers with attendees through interactive maps and instant ticket acquisition.',
    challenge: 'Users frequently struggle to find localized events and navigate complex multi-step registration forms.',
    solution: 'Built a comprehensive event discovery portal with interactive map integration, seamless event search, secure user authentication, demo payment workflows, and automated email ticket confirmations upon registration.',
    tags: ['Tailwind CSS', 'React', 'Next.js', 'MongoDB'],
    image: 'project/event.png',
    alt: 'Screenshot of the Event Management website with event listings and map',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-24 sm:px-8 sm:py-32">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHeader
          label="Featured Projects"
          title="Featured Case Studies & Client Solutions"
          description="A closer look at how I turned complex business challenges into seamless web experiences."
        />
        <Reveal delay={0.1}>
          <a
            href="https://github.com/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-11 items-center gap-2 rounded-md border border-border bg-card px-5 text-sm font-semibold transition-colors hover:border-primary/50 hover:text-primary active:scale-[0.98]"
          >
            <FolderGit2 className="h-4 w-4" aria-hidden="true" />
            View All Projects
          </a>
        </Reveal>
      </div>
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {projects.map((p, i) => (
          <Reveal key={p.title} delay={Math.min(i * 0.08, 0.24)}>
            <article className="group h-full overflow-hidden rounded-xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-1.5 border-b border-border px-4 py-2.5">
                  <span className="h-2 w-2 rounded-full bg-destructive/60" aria-hidden="true" />
                  <span className="h-2 w-2 rounded-full bg-amber-400/60" aria-hidden="true" />
                  <span className="h-2 w-2 rounded-full bg-primary/60" aria-hidden="true" />
                  <span className="ml-2 font-mono text-[11px] text-muted-foreground">{p.url}</span>
                </div>
                <div className="aspect-[3/2] overflow-hidden">
                  <img
                    src={p.image}
                    alt={p.alt || `Screenshot of ${p.title}`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="font-display text-lg font-semibold">{p.title}</h3>
                    <a
                      href={p.url}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Live demo of ${p.title}`}
                      className="inline-flex shrink-0 items-center gap-1 font-mono text-xs text-primary transition-colors hover:text-foreground"
                    >
                      Live Demo
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>

                  {/* Render Hook, Challenge & Solution */}
                  <div className="mt-3 space-y-3">
                    <p className="text-sm font-medium text-foreground italic">
                      "{p.hook}"
                    </p>
                    <div className="text-sm leading-relaxed text-muted-foreground space-y-2">
                      <p><strong className="text-foreground">The Challenge:</strong> {p.challenge}</p>
                      <p><strong className="text-foreground">The Solution:</strong> {p.solution}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="px-5 pb-5 sm:px-6 sm:pb-6">
                <ul className="flex flex-wrap gap-2" aria-label={`Technologies used in ${p.title}`}>
                  {p.tags.map((t) => (
                    <li
                      key={t}
                      className="rounded-full border border-border bg-secondary/60 px-2.5 py-1 font-mono text-[11px] text-muted-foreground"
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
    </section>
  );
}