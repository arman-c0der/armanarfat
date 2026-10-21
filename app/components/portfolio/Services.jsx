'use client'
import React from 'react';
import { AppWindow, Gauge, Globe, MonitorSmartphone, Plug, Wrench } from 'lucide-react';
import Reveal from '../Reveal';
import SectionHeader from './SectionHeader';

const services = [
  {
    icon: Globe,
    title: 'High-Converting Websites',
    description: 'Fast, modern, and mobile-ready websites designed to convert online traffic into paying customers and table bookings.',
  },
  {
    icon: AppWindow,
    title: 'Custom Portals & Dashboards',
    description: 'Streamline your operations with real-time admin panels to manage orders, menus, reservations, and analytics seamlessly.',
  },
  {
    icon: MonitorSmartphone,
    title: 'Mobile-First User Experience',
    description: 'Seamless mobile interfaces that remove friction for your users, keeping bounce rates low and sales high across every device.',
  },
  {
    icon: Gauge,
    title: 'Speed & Conversion Optimization',
    description: 'Lightning-fast page loads that rank higher on Google, cut bounce rates, and ensure visitors don’t leave before purchasing.',
  },
  {
    icon: Plug,
    title: 'Automated Workflows & Payments',
    description: 'Connect your platform with Stripe, automated email receipts, online ordering, and CRM tools to fully automate daily tasks.',
  },
  {
    icon: Wrench,
    title: 'Ongoing Support & Maintenance',
    description: 'Keep your website fast, secure, and updated with zero downtime, so you can focus 100% on growing your core business.',
  },
];

export default function Services() {
  return (
    <section id="services" className="border-y border-border bg-card/30">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
        <SectionHeader
          label="Services"
          title="High-Impact Solutions to Grow Your Business"
          description="I don't just write code — I build complete digital systems that automate operations, boost conversions, and elevate your brand."
        />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={Math.min(i * 0.06, 0.3)}>
              <div className="group h-full rounded-xl border border-border bg-card p-6 transition-colors hover:border-primary/50">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-border bg-secondary/60 transition-colors group-hover:border-primary/40">
                  <s.icon className="h-5 w-5 text-primary" strokeWidth={1.75} aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}