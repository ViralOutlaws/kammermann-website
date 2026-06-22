"use client";

import { motion, type Variants } from "framer-motion";

interface AnimatedTextProps {
  text: string;
  className?: string;
  /** Verzögerung bis zum Start der Animation (Sekunden) */
  delay?: number;
  /** Versatz zwischen den Wörtern (Sekunden) */
  stagger?: number;
  /** Bei "mount" startet die Animation sofort, bei "scroll" beim Einblenden */
  trigger?: "mount" | "scroll";
  as?: "h1" | "h2" | "h3" | "p" | "span";
}

const wordVariants: Variants = {
  hidden: { y: "110%" },
  visible: {
    y: "0%",
    transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] },
  },
};

/**
 * Zerlegt einen Text in einzelne Wörter und blendet sie
 * gestaffelt von unten nach oben ein – für den cinematischen
 * "Text-Reveal"-Effekt.
 */
export default function AnimatedText({
  text,
  className = "",
  delay = 0,
  stagger = 0.06,
  trigger = "scroll",
  as = "span",
}: AnimatedTextProps) {
  const words = text.split(" ");

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: stagger,
        delayChildren: delay,
      },
    },
  };

  const Tag = motion[as];

  return (
    <Tag
      className={className}
      variants={containerVariants}
      initial="hidden"
      {...(trigger === "mount"
        ? { animate: "visible" }
        : { whileInView: "visible", viewport: { once: true, amount: 0.4 } })}
    >
      {words.map((word, i) => (
        <span
          key={`${word}-${i}`}
          className="inline-block overflow-hidden pb-[0.1em]"
        >
          <motion.span className="inline-block" variants={wordVariants}>
            {word}
            {i !== words.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
