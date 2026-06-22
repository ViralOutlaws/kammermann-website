"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import AnimatedText from "@/components/ui/AnimatedText";
import { brand } from "@/lib/content";

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const skyRef = useRef<HTMLDivElement>(null);
  const personRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // Auf Mobile/bei reduzierter Bewegung bleibt der Hintergrund statisch
    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        // Ebene 1 – Himmel: bewegt sich am langsamsten (speed 0.3)
        gsap.to(skyRef.current, {
          yPercent: 9,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });

        // Ebene 2 – Person auf dem Gipfel: bewegt sich schneller (speed 0.6)
        gsap.to(personRef.current, {
          yPercent: 18,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }, sectionRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative flex min-h-screen flex-col justify-center overflow-hidden bg-background pt-24"
    >
      {/* Ebene 1: Himmel – unterste Ebene, bewegt sich am langsamsten */}
      <div ref={skyRef} className="absolute -inset-y-[8%] inset-x-0 z-0">
        <Image
          src="/images/hero-sky.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>

      {/* Ebene 2: Person auf dem Gipfel – über dem Himmel, bewegt sich schneller */}
      <div
        ref={personRef}
        className="absolute -inset-y-[8%] inset-x-0 z-[1] flex items-end justify-center"
      >
        <Image
          src="/images/hero-person.png"
          alt="Jörg Kammermann auf dem Gipfel"
          fill
          priority
          sizes="100vw"
          className="object-contain object-bottom"
        />
      </div>

      {/* Dunkler Overlay für Lesbarkeit der Texte */}
      <div className="absolute inset-0 z-[2] bg-gradient-to-b from-background/55 via-background/35 to-background" />
      <div className="absolute inset-0 z-[2] bg-gradient-to-r from-background/75 via-background/25 to-transparent" />

      <div className="container-edge relative z-10">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-6 text-xs uppercase tracking-[0.35em] text-gold sm:text-sm"
        >
          Coaching &amp; Beratung — {brand.location}
        </motion.p>

        <h1 className="font-display font-light leading-[0.95]">
          <AnimatedText
            text="Bildung."
            trigger="mount"
            delay={0.3}
            className="block text-[clamp(3.2rem,13vw,9rem)] text-foreground"
          />
          <AnimatedText
            text="Erfolg."
            trigger="mount"
            delay={0.45}
            className="block text-[clamp(3.2rem,13vw,9rem)] italic text-gold"
          />
          <AnimatedText
            text="Freiheit."
            trigger="mount"
            delay={0.6}
            className="block text-[clamp(3.2rem,13vw,9rem)] text-foreground"
          />
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 max-w-xl text-base leading-relaxed text-foreground-muted sm:text-lg"
        >
          {brand.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.8 }}
          className="mt-10 flex flex-wrap items-center gap-5"
        >
          <a
            href="#kontakt"
            className="inline-flex items-center bg-gold px-7 py-3 text-sm tracking-wide text-background transition-all duration-300 hover:bg-gold-light"
          >
            Kontakt aufnehmen
          </a>
          <a
            href="#ueber-mich"
            className="group inline-flex items-center gap-2 text-sm tracking-wide text-foreground-muted transition-colors hover:text-gold"
          >
            Mehr erfahren
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </a>
        </motion.div>
      </div>

      {/* Scroll-Indikator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 2.2 }}
        className="absolute bottom-10 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-3 sm:flex"
      >
        <span className="text-[0.65rem] tracking-[0.35em] text-foreground-muted">
          SCROLL
        </span>
        <motion.div
          animate={{ scaleY: [0.3, 1, 0.3], opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="h-12 w-px origin-top bg-gradient-to-b from-gold to-transparent"
        />
      </motion.div>
    </section>
  );
}
