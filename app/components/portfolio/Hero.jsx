"use client";

import { ArrowRight, ArrowUpRight, CalendarCheck2, Smartphone, Sparkles } from "lucide-react";
import Image from "next/image";
import { motion } from "framer-motion";

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

const businessTypes = [
  "Restaurants & Cafes",
  "Clinics & Dental Practices",
  "Salons, Spas & Gyms",
  "Home & Local Services",
];

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative -mt-20 overflow-hidden bg-background px-5 pb-20 pt-32 sm:px-8 md:pb-28 md:pt-40"
    >
      {/* Ambient grid + radial glows */}
      <div
        className="pointer-events-none absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_75%_65%_at_50%_20%,black_25%,transparent_100%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-24 left-1/4 h-[26rem] w-[26rem] -translate-x-1/2 rounded-full bg-primary/14 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 right-0 h-[22rem] w-[22rem] rounded-full bg-emerald-400/10 blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
        {/* Left side */}
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.div
            variants={item}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-4 py-1.5 text-xs font-medium text-primary sm:text-sm"
          >
            <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
            Web Developer for Local Businesses
          </motion.div>

          <motion.h1
            variants={item}
            className="font-display text-4xl font-bold leading-[1.06] tracking-tight text-foreground sm:text-5xl lg:text-[3.65rem]"
          >
            I build websites that turn local searches into{" "}
            <span className="text-gradient-primary">paying customers.</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
          >
            Hi, I&apos;m <strong className="font-semibold text-foreground">Arman Arfat</strong>. I help
            local businesses, restaurants, clinics, and service providers replace outdated pages and
            missed calls with modern websites, online booking systems, and fast mobile experiences
            that bring in customers 24/7.
          </motion.p>

          <motion.div
            variants={item}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <a
              href="#projects"
              className="inline-flex h-12 items-center gap-2 rounded-xl bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-[0_12px_32px_-10px_oklch(0.87_0.21_128_/_0.65)] transition-all hover:-translate-y-0.5 hover:brightness-105"
            >
              My Case Studies
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#contact"
              className="inline-flex h-12 items-center gap-2 rounded-xl border border-border bg-card/80 px-6 text-sm font-semibold text-foreground backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-primary/50 hover:text-primary"
            >
              Book a Free Strategy Call
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </motion.div>

          {/* Who I build for */}
          <motion.div variants={item} className="mt-10 border-t border-border/70 pt-6">
            <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
              Built specifically for
            </p>
            <div className="flex flex-wrap gap-2">
              {businessTypes.map((type) => (
                <span
                  key={type}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card/70 px-3 py-1 text-xs font-medium text-foreground/85"
                >
                  <Sparkles className="h-3 w-3 text-primary" aria-hidden="true" />
                  {type}
                </span>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Right side - Editorial portrait frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-[360px] lg:ml-auto lg:mr-0"
        >
          {/* Glow */}
          <div
            className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-primary/25 via-emerald-400/10 to-transparent blur-2xl"
            aria-hidden="true"
          />

          {/* Main portrait card */}
          <div className="relative overflow-hidden rounded-[2rem] border border-border/90 bg-card p-2 shadow-2xl">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-[#0c0f0c]">
              <Image
                src="/asset/image/my-image.png"
                alt="Arman Arfat — Web Developer for Local Businesses"
                fill
                priority
                sizes="(max-width: 768px) 90vw, 360px"
                className="object-cover object-top"
              />
              <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/90 via-black/45 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                <div>
                  <p className="font-display text-base font-semibold text-white">Arman Arfat</p>
                  <p className="font-mono text-[11px] text-primary">Local Business Web Specialist</p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/60 px-3 py-1 font-mono text-[10px] text-white backdrop-blur-md">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
                  Available
                </span>
              </div>
            </div>
          </div>

          {/* Floating card top-left */}
          <div className="glass-panel absolute -left-3 top-8 hidden items-center gap-2.5 rounded-2xl border border-border/90 px-3.5 py-2.5 shadow-xl sm:flex lg:-left-10">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/15 text-primary">
              <CalendarCheck2 className="h-4 w-4" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-semibold text-foreground">Online Booking</p>
              <p className="font-mono text-[10px] text-muted-foreground">Tables, calls &amp; appointments</p>
            </div>
          </div>

          {/* Floating card bottom-right */}
          <div className="glass-panel absolute -right-3 bottom-16 hidden items-center gap-2.5 rounded-2xl border border-border/90 px-3.5 py-2.5 shadow-xl sm:flex lg:-right-8">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/15 text-primary">
              <Smartphone className="h-4 w-4" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-semibold text-foreground">Fast &amp; Mobile-First</p>
              <p className="font-mono text-[10px] text-muted-foreground">Built for every phone</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
