"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import AnimatedText from "@/components/ui/AnimatedText";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import { principles } from "@/lib/content";

export default function Approach() {
  const sectionRef = useRef<HTMLElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Großflächiger Glow wandert beim Scrollen langsam durch die Sektion
      gsap.to(glowRef.current, {
        yPercent: 40,
        xPercent: -10,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="philosophie"
      ref={sectionRef}
      className="relative overflow-hidden bg-background-elevated py-28 md:py-44"
    >
      {/* Parallax-Hintergrundglanz */}
      <div
        ref={glowRef}
        className="pointer-events-none absolute left-1/2 top-0 h-[50rem] w-[50rem] -translate-x-1/2 rounded-full bg-gold/[0.07] blur-[160px]"
      />

      {/* Übergroßer Hintergrundtext */}
      <span className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 select-none whitespace-nowrap font-display text-[18rem] font-light text-foreground/[0.03] sm:text-[24rem]">
        Philosophie
      </span>

      <div className="container-edge relative z-10">
        <p className="mb-8 text-center text-xs uppercase tracking-[0.35em] text-gold">
          Wie ich arbeite
        </p>

        <AnimatedText
          as="h2"
          text="Ziel ist es, gemeinsam das Anliegen des Kunden zu lösen."
          className="mx-auto block max-w-4xl text-center font-display text-3xl italic leading-tight text-foreground sm:text-4xl md:text-5xl lg:text-6xl"
        />

        <RevealOnScroll delay={0.2} className="mx-auto mt-10 max-w-2xl text-center">
          <p className="text-base leading-relaxed text-foreground-muted sm:text-lg">
            Das Fundament ist Wissenschaft, gelehrt wird pure Praxis. Die
            Arbeit ist kurativ – gemeinsam mit dem Kunden werden
            maßgeschneiderte Lösungen entwickelt. Je selbstständiger das
            beratene Kundensystem nach der Beratung ist, desto erfolgreicher
            war die Arbeit.
          </p>
        </RevealOnScroll>

        {/* Kernprinzipien */}
        <div className="mt-24 grid gap-12 border-t border-line pt-16 md:grid-cols-3 md:gap-8">
          {principles.map((principle, i) => (
            <RevealOnScroll key={principle.title} delay={i * 0.15} className="text-center md:text-left">
              <span className="font-display text-3xl text-gold">
                0{i + 1}
              </span>
              <h3 className="mt-4 font-display text-xl text-foreground sm:text-2xl">
                {principle.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-foreground-muted">
                {principle.description}
              </p>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
