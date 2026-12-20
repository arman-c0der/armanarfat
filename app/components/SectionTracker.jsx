'use client';

import { useEffect, useRef } from 'react';
import { trackEvent } from '@/lib/analytics';

/**
 * Fires a single analytics event when a section becomes meaningfully visible.
 * Used to track when potential leads view Services, Projects, Testimonials, or FAQ.
 */
export default function SectionTracker({ sectionId, eventName, label }) {
  const firedRef = useRef(false);

  useEffect(() => {
    const element = document.getElementById(sectionId);
    if (!element || firedRef.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !firedRef.current) {
          firedRef.current = true;
          trackEvent(eventName, {
            section: sectionId,
            label: label || sectionId,
          });
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [sectionId, eventName, label]);

  return null;
}
