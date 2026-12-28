import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export const EASE_PRIMARY = 'power3.out';
export const EASE_SOFT = 'power2.out';
export const MOTION_QUERY = '(prefers-reduced-motion: no-preference)';

export const SCROLL_DEFAULTS = {
  start: 'top 86%',
  once: true,
};

/**
 * Parses a display stat string such as "2,000+" or "13" into numeric pieces
 * so GSAP can animate the value without losing formatting.
 */
export function parseStatValue(raw) {
  const match = String(raw).trim().match(/^([^\d]*)([\d,]+(?:\.\d+)?)(.*)$/);
  if (!match) return null;

  const [, prefix, numStr, suffix] = match;
  const target = Number(numStr.replace(/,/g, ''));
  if (!Number.isFinite(target)) return null;

  return {
    prefix,
    target,
    suffix,
    useCommas: numStr.includes(','),
    decimals: (numStr.split('.')[1] || '').length,
  };
}

export { gsap, ScrollTrigger, useGSAP };
