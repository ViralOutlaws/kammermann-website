"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

// Goldener Custom-Cursor: präziser Punkt + nachlaufender Glow-Ring
// Wird per CSS auf Touch-Geräten und bei reduzierter Bewegung ausgeblendet
export default function CustomCursor() {
  const [hovering, setHovering] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // Glow-Ring folgt mit leichtem Verzögerungs-Effekt (Spring/Lag)
  const ringX = useSpring(cursorX, { damping: 25, stiffness: 250, mass: 0.5 });
  const ringY = useSpring(cursorY, { damping: 25, stiffness: 250, mass: 0.5 });

  useEffect(() => {
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (isTouch || reducedMotion) return;

    document.body.classList.add("custom-cursor");

    const handleMove = (event: MouseEvent) => {
      cursorX.set(event.clientX);
      cursorY.set(event.clientY);
    };

    const handleOver = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      setHovering(Boolean(target.closest("a, button, [data-cursor-hover]")));
    };

    window.addEventListener("mousemove", handleMove);
    window.addEventListener("mouseover", handleOver);

    return () => {
      document.body.classList.remove("custom-cursor");
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mouseover", handleOver);
    };
  }, [cursorX, cursorY]);

  return (
    <>
      {/* Präziser Punkt – folgt der Maus sofort */}
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[100] hidden h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold [@media(pointer:fine)_and_(prefers-reduced-motion:no-preference)]:block"
        style={{ x: cursorX, y: cursorY }}
      />
      {/* Glow-Ring – folgt mit Lag und vergrößert sich bei Hover */}
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[100] hidden -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold/60 bg-gold/10 blur-[2px] [@media(pointer:fine)_and_(prefers-reduced-motion:no-preference)]:block"
        style={{ x: ringX, y: ringY }}
        animate={{
          width: hovering ? 64 : 32,
          height: hovering ? 64 : 32,
          opacity: hovering ? 0.8 : 0.45,
        }}
        transition={{ duration: 0.3, ease: "easeOut" }}
      />
    </>
  );
}
