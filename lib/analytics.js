'use client';

import { track } from '@vercel/analytics';

/**
 * Sends a custom analytics event to both Google Analytics 4 (if configured)
 * and Vercel Analytics. Country, city, device, and referrer are captured
 * automatically by both platforms.
 *
 * @param {string} eventName - Snake_case event name (e.g. 'whatsapp_click')
 * @param {Record<string, string | number | boolean>} [params] - Event metadata
 */
export function trackEvent(eventName, params = {}) {
  if (typeof window === 'undefined') return;

  // Send to Google Analytics 4
  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, params);
  }

  // Send to Vercel Analytics (safe no-op if custom events aren't enabled on plan)
  try {
    track(eventName, params);
  } catch {
    // Ignore errors when Vercel Analytics script is blocked by ad blockers
  }
}
