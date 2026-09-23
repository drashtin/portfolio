"use client";

import { MotionConfig } from "framer-motion";

/**
 * Framer Motion animates via requestAnimationFrame, so the
 * `prefers-reduced-motion` rules in globals.css (which only reach CSS
 * animations and transitions) never touched it. This honours the OS setting
 * for every motion component on the page — transforms are dropped, opacity
 * fades are kept so content still appears.
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
