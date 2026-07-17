import type { Variants } from "framer-motion";

/**
 * Approved motion presets (Motion Rules / Framer Motion Patterns).
 * Durations follow the documented scale (Fast 0.2 / Standard 0.3 / Medium 0.5),
 * easing is easeOut / easeInOut. Never exceed 1s. Reused everywhere — never
 * re-invented inside components.
 */

const EASE = [0.22, 1, 0.36, 1] as const; // smooth easeOut

// Hero → Fade (Generator animation mapping)
export const fadeIn: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
};

// Generic upward reveal
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
};

// Gallery / cards → Reveal
export const reveal: Variants = {
  hidden: { opacity: 0, y: 20, scale: 0.98 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: EASE } },
};

// CTA → Scale
export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.96 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.4, ease: EASE } },
};

// Services → Stagger container
export const staggerContainer: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: EASE } },
};
