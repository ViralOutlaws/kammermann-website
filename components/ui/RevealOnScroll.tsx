"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface RevealOnScrollProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** Vertikaler Versatz beim Start (px) */
  y?: number;
  duration?: number;
}

/**
 * Sanftes Einblenden + Hochgleiten beim Erreichen des Viewports.
 * Basis-Baustein für gestaffelte Listen und Card-Grids.
 */
export default function RevealOnScroll({
  children,
  className = "",
  delay = 0,
  y = 40,
  duration = 0.8,
}: RevealOnScrollProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}
