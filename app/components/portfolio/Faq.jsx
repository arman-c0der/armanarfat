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
    q: 'How does a custom website actually help my local business get more customers?',
    a: 'Most local businesses lose nearby customers because their Facebook page alone or outdated site does not clearly show services, hours, pricing, or an easy way to book. I build a clear flow — fast mobile layout, trust signals, reviews, location info, FAQ, and one-tap call, WhatsApp, or booking buttons — so visitors turn into real inquiries and walk-ins.',
  },
  {
    category: 'Results & Features',
    q: 'What features can you include in my local business website?',
    a: 'Everything you need to attract and serve local customers online: high-converting service pages, interactive menus or price lists, table or appointment booking forms, click-to-call and WhatsApp chat, Google Maps embeds, direct online ordering with Stripe checkout, automated email confirmations, admin dashboards, and basic SEO-friendly setup (clean HTML, page titles & meta tags).',
  },
  {
    category: 'Results & Features',
    q: 'Can you build a booking or online ordering system like your featured projects?',
    a: 'Yes. Both "UK Dining" and "Tiffiny - Food Ordering Platform" are live examples of what I build for local businesses — from instant table reservations and menu explorers to direct online ordering with carts, automated receipts, and easy admin panels.',
  },
  {
    category: 'Process',
    q: 'How long does it take to design and launch a business website?',
    a: 'A focused local business website with services, contact/booking forms, and mobile polish typically takes 2 to 3 weeks from our strategy chat to launch. Larger platforms with online ordering, customer accounts, Stripe checkout, and custom admin dashboards usually take 4 to 6 weeks depending on scope.',
  },
  {
    category: 'Process',
    q: 'What do I need to prepare before we start?',
    a: 'You do not need everything figured out. Just share your business type, the areas you serve, your main services or menu, business hours, and any logo or photos you already have. If you are missing website copy or structure, I will help you organize every section so it reads clearly and converts.',
  },
  {
    category: 'Pricing & Tech',
    q: 'I am not technical at all — will I be able to manage my website?',
    a: 'Absolutely. I handle all the technical setup, hosting, speed optimization, mobile responsiveness, and integrations. After launch, I walk you through how everything works in plain language, and you can also request menu, price, or offer updates anytime without touching code.',
  },
  {
    category: 'Pricing & Tech',
    q: 'How much does a local business website cost and how do payments work?',
    a: 'Pricing depends on what your business needs — a focused service and booking site costs less than a full online ordering storefront with Stripe and an admin dashboard. After a free 20-minute chat, you receive a clear, fixed quote with milestone-based payments and zero hidden fees.',
  },
  {
    category: 'Process',
    q: 'Do you offer support after my website goes live?',
    a: 'Yes. Every launch includes post-launch support to make sure forms, bookings, and mobile views run smoothly. Whenever you run a seasonal promotion, update your services, or add a new location, I can help you update and grow your site.',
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
    "Hi Arman, I have a question about building a website for my local business."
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
                Questions business owners ask before we start
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                Honest answers on how the website brings you customers, what&apos;s included,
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
                  Send me a quick message about your local business and I&apos;ll reply within 24 hours.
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
