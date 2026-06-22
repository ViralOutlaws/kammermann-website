"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Counter from "@/components/ui/Counter";
import AnimatedText from "@/components/ui/AnimatedText";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import { languagesAndClients } from "@/lib/content";

const clientTags = ["Wirtschaft", "Politik", "Non-Profit-Organisationen"];

export default function About() {
  const imageWrapRef = useRef<HTMLDivElement>(null);
  const imageRevealRef = useRef<HTMLDivElement>(null);
  const imageInnerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia();

    // Eleganter Clip-Path-Reveal beim ersten Einblenden – läuft überall außer bei reduzierter Bewegung
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          imageRevealRef.current,
          { clipPath: "inset(100% 0% 0% 0%)", opacity: 0 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            opacity: 1,
            duration: 1.3,
            ease: "power3.out",
            scrollTrigger: {
              trigger: imageWrapRef.current,
              start: "top 85%",
              toggleActions: "play none none none",
            },
          }
        );
      }, imageWrapRef);

      return () => ctx.revert();
    });

    // Auf Mobile/bei reduzierter Bewegung bleibt das Foto an seinem Platz
    mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        // Foto bewegt sich ca. 20% langsamer als der Rest der Seite
        gsap.to(imageInnerRef.current, {
          yPercent: 10,
          ease: "none",
          scrollTrigger: {
            trigger: imageWrapRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      }, imageWrapRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section id="ueber-mich" className="relative overflow-hidden bg-background-soft py-28 md:py-40">
      <div className="container-edge grid items-center gap-16 md:grid-cols-2 md:gap-20">
        {/* Parallax-Portrait mit Reveal-Effekt beim ersten Einblenden */}
        <div ref={imageWrapRef} className="relative aspect-[4/5] overflow-hidden border border-line">
          <div ref={imageRevealRef} className="absolute inset-0">
            <div ref={imageInnerRef} className="absolute -inset-y-[10%] inset-x-0">
              <Image
                src="/images/joerg-kammermann.jpg"
                alt="Porträt Jörg Kammermann"
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover"
                priority
              />
            </div>
          </div>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent" />
        </div>

        {/* Inhalt */}
        <div>
          <p className="mb-4 text-xs uppercase tracking-[0.35em] text-gold">
            Über mich – Jörg Kammermann
          </p>
          <AnimatedText
            as="h2"
            text="Zwei Jahrzehnte Erfahrung für Ihren nächsten Schritt."
            className="font-display text-3xl leading-tight text-foreground sm:text-4xl md:text-5xl"
          />

          <RevealOnScroll delay={0.1} className="mt-10 flex items-baseline gap-4">
            <div className="flex items-baseline font-display text-7xl text-gold md:text-8xl">
              <Counter to={20} />
              <span>+</span>
            </div>
            <span className="max-w-[10rem] text-sm leading-snug tracking-wide text-foreground-muted">
              Jahre Erfahrung als Trainer &amp; Berater
            </span>
          </RevealOnScroll>

          <RevealOnScroll delay={0.2} className="mt-10 max-w-lg space-y-5 text-foreground-muted leading-relaxed">
            <p>
              Jörg Kammermann begleitet seit über zwei Jahrzehnten Menschen und
              Organisationen durch Veränderung – als Trainer, Berater und
              Sparringspartner auf Augenhöhe.
            </p>
            <p>
              Sein Anspruch: Wissen, das trägt. Lösungen, die wirken. Und ein
              Gegenüber, das genauso fordert wie fördert.
            </p>
          </RevealOnScroll>

          <RevealOnScroll delay={0.3} className="mt-10">
            <div className="flex flex-wrap gap-3">
              {clientTags.map((tag) => (
                <span
                  key={tag}
                  className="border border-line px-4 py-2 text-xs tracking-wide text-foreground-muted transition-colors hover:border-gold/40 hover:text-gold"
                >
                  {tag}
                </span>
              ))}
            </div>
            <p className="mt-4 text-xs tracking-wide text-foreground-muted/70">
              {languagesAndClients.languages}
            </p>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
