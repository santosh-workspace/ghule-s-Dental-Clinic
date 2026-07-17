"use client";

import { motion, useReducedMotion } from "framer-motion";

/**
 * TextReveal — word-by-word rise/fade for headlines (premium text reveal).
 * Renders as a single heading; splits into animated words. Reduced-motion users
 * get the plain text instantly. Keep to hero / key headings for performance.
 */
export function TextReveal({
  text,
  as: Tag = "h1",
  className,
  highlight,
  delay = 0,
}: {
  text: string;
  as?: "h1" | "h2";
  className?: string;
  highlight?: string; // optional substring rendered in primary color
  delay?: number;
}) {
  const reduce = useReducedMotion();
  const words = text.split(" ");

  if (reduce) {
    return <Tag className={className}>{renderWithHighlight(text, highlight)}</Tag>;
  }

  const MotionTag = motion[Tag];
  return (
    <MotionTag
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.4 }}
      transition={{ staggerChildren: 0.045, delayChildren: delay }}
      aria-label={text}
    >
      {words.map((w, i) => {
        const isHi = highlight && highlight.split(" ").includes(w);
        return (
          <span key={i} className="inline-block overflow-hidden align-bottom" aria-hidden="true">
            <motion.span
              className={isHi ? "inline-block text-primary-600" : "inline-block"}
              variants={{
                hidden: { y: "110%" },
                show: { y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
              }}
            >
              {w}
              {i < words.length - 1 ? "\u00A0" : ""}
            </motion.span>
          </span>
        );
      })}
    </MotionTag>
  );
}

function renderWithHighlight(text: string, highlight?: string) {
  if (!highlight) return text;
  const idx = text.indexOf(highlight);
  if (idx === -1) return text;
  return (
    <>
      {text.slice(0, idx)}
      <span className="text-primary-600">{highlight}</span>
      {text.slice(idx + highlight.length)}
    </>
  );
}
