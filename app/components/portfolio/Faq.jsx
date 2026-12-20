'use client';
import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, MessageCircle, Plus } from 'lucide-react';
import Reveal from '../Reveal';
import { trackEvent } from '@/lib/analytics';

const faqCategories = ['All', 'Results & Features', 'Process', 'Pricing & Tech'];

const faqs = [
  {
    category: 'Results & Features',
    q: 'How does a custom website actually help me get more coaching clients?',
    a: 'Most coaches lose potential clients because their link-in-bio or outdated site does not clearly explain who they help or make booking easy. I build a structured flow — clear value proposition, trust signals, program breakdown, reviews, FAQ, and a friction-free trial or discovery call booking form — so visitors feel confident taking the next step.',
  },
  {
    category: 'Results & Features',
    q: 'What features can you include in my coaching website?',
    a: 'Everything you need to run and grow your coaching business online: high-converting landing pages, program/course showcases, 1-on-1 free trial or discovery call booking forms, Calendly/Zoom links, WhatsApp instant chat, Stripe checkout, student dashboards, quizzes, automated completion certificates, email confirmations, and SEO-ready blog pages.',
  },
  {
    category: 'Results & Features',
    q: 'Can you build a course or online academy platform like your featured projects?',
    a: 'Yes. Both "Join for Quran Learning" and "Learning Platform" are live examples of what I build for coaches and educators — from 3-day free trial booking funnels for 1-on-1 academies to full course platforms with Stripe payments, quizzes, and certificates.',
  },
  {
    category: 'Process',
    q: 'How long does it take to design and launch a coaching website?',
    a: 'A focused coaching website or trial-booking landing site typically takes 2 to 3 weeks from our strategy call to launch. Larger platforms with student accounts, custom dashboards, Stripe checkout, and course modules usually take 4 to 6 weeks depending on scope.',
  },
  {
    category: 'Process',
    q: 'What do I need to prepare before we start?',
    a: 'You do not need everything figured out. Just share your coaching niche, who you help, your main offers or courses, and any brand colors or photos you already have. If you are missing website copy or structure, I will help you organize every section so it reads clearly and converts.',
  },
  {
    category: 'Pricing & Tech',
    q: 'I am not technical at all — will I be able to manage my website?',
    a: 'Absolutely. I handle all the technical setup, hosting, speed optimization, mobile responsiveness, and integrations. After launch, I walk you through how everything works in plain language, and you can also request updates anytime without touching code.',
  },
  {
    category: 'Pricing & Tech',
    q: 'How much does a coaching website cost and how do payments work?',
    a: 'Pricing depends on what your coaching business needs — a focused personal brand & booking site costs less than a full online course LMS with Stripe and student dashboards. After a free 20-minute strategy call, you receive a clear, fixed quote with milestone-based payments and zero hidden fees.',
  },
  {
    category: 'Process',
    q: 'Do you offer support after my website goes live?',
    a: 'Yes. Every launch includes post-launch support to make sure forms, bookings, and mobile views run smoothly. Whenever you add a new coaching program, seasonal offer, or landing page, I can help you update and scale your site.',
  },
];

export default function Faq() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [openQuestion, setOpenQuestion] = useState(faqs[0].q);

  const visibleFaqs =
    activeCategory === 'All'
      ? faqs
      : faqs.filter((item) => item.category === activeCategory);

  const whatsappLink = `https://wa.me/8801625230811?text=${encodeURIComponent(
    "Hi Arman, I have a question about building a website for my coaching business."
  )}`;

  return (
    <section id="faq" className="relative scroll-mt-24 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          {/* Left Sticky Column */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Reveal>
              <p className="font-mono text-xs font-medium uppercase tracking-[0.25em] text-primary">
                Frequently Asked Questions
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Questions coaches ask before we start
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                Honest answers on how the website helps you get clients, what&apos;s included,
                timelines, and how we work together.
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-8 rounded-2xl border border-border bg-card p-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/15 text-primary">
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-base font-semibold text-foreground">
                  Have a different question?
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  Send me a quick message about your coaching niche and I&apos;ll reply within 24 hours.
                </p>
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent('whatsapp_click', {
                      location: 'faq_card',
                      label: 'FAQ WhatsApp Link',
                    })
                  }
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:underline"
                >
                  Ask me on WhatsApp
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </Reveal>
          </div>

          {/* Right Accordion Column */}
          <div>
            <Reveal>
              <div className="mb-6 flex flex-wrap gap-2" role="tablist" aria-label="FAQ categories">
                {faqCategories.map((category) => {
                  const isActive = activeCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => {
                        setActiveCategory(category);
                        const nextList =
                          category === 'All'
                            ? faqs
                            : faqs.filter((item) => item.category === category);
                        if (nextList.length > 0 && !nextList.some((f) => f.q === openQuestion)) {
                          setOpenQuestion(nextList[0].q);
                        }
                      }}
                      className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                        isActive
                          ? 'border-primary bg-primary text-primary-foreground'
                          : 'border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </Reveal>

            <div className="space-y-3">
              {visibleFaqs.map((item, idx) => {
                const isOpen = openQuestion === item.q;
                return (
                  <Reveal key={item.q} delay={Math.min(idx * 0.04, 0.2)}>
                    <div
                      className={`overflow-hidden rounded-2xl border transition-colors ${
                        isOpen
                          ? 'border-primary/45 bg-card'
                          : 'border-border bg-card/60 hover:border-border/90 hover:bg-card'
                      }`}
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenQuestion(isOpen ? '' : item.q)}
                        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                      >
                        <div className="pr-2">
                          <span className="font-mono text-[10px] uppercase tracking-wider text-primary/80">
                            {item.category}
                          </span>
                          <h3 className="mt-1 font-display text-sm font-semibold text-foreground sm:text-base">
                            {item.q}
                          </h3>
                        </div>
                        <span
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                            isOpen
                              ? 'rotate-45 border-primary bg-primary text-primary-foreground'
                              : 'border-border bg-background/60 text-muted-foreground'
                          }`}
                          aria-hidden="true"
                        >
                          <Plus className="h-4 w-4" />
                        </span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            key="content"
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                            className="overflow-hidden"
                          >
                            <div className="border-t border-border/70 px-5 pb-5 pt-4 text-sm leading-relaxed text-muted-foreground sm:px-6">
                              {item.a}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
