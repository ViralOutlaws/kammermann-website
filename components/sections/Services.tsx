"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { services, languagesAndClients } from "@/lib/content";
import AnimatedText from "@/components/ui/AnimatedText";

export default function Services() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const rows = gsap.utils.toArray<HTMLElement>(".service-row");
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const isDesktop = window.matchMedia("(min-width: 768px)").matches;

        rows.forEach((row) => {
          gsap.fromTo(
            row,
            { opacity: 0, y: isDesktop ? 80 : 30 },
            {
              opacity: 1,
              y: 0,
              duration: isDesktop ? 0.9 : 0.6,
              ease: "power3.out",
              scrollTrigger: {
                trigger: row,
                start: "top 85%",
                toggleActions: "play none none none",
              },
            }
          );
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="leistungen" className="relative bg-background py-32 md:py-48">
      <div className="container-edge" ref={containerRef}>
        <p className="mb-4 text-xs uppercase tracking-[0.35em] text-gold">
          Leistungen
        </p>
        <AnimatedText
          as="h2"
          text="Worin ich Sie unterstütze."
          className="max-w-2xl font-display text-3xl text-foreground sm:text-4xl md:text-5xl"
        />

        {/* Nummerierte Liste – Zeile für Zeile mit goldener Trennlinie */}
        <div className="mt-20 border-t border-line md:mt-28">
          {services.map((service, i) => (
            <div
              key={service.index}
              className="service-row group relative flex flex-col gap-4 border-b border-l-2 border-line border-l-transparent py-10 pl-6 transition-[border-color,background-color] duration-500 hover:border-l-gold hover:bg-background-elevated/30 md:flex-row md:items-center md:gap-12 md:py-16 md:pl-10"
            >
              {/* Große goldene Nummer mit Zähleffekt */}
              <div className="md:w-[14rem] md:shrink-0">
                <span className="service-number block origin-left font-display leading-none text-gold/90 transition-transform duration-500 ease-out [font-variant-numeric:tabular-nums] group-hover:scale-110 text-[clamp(3rem,18vw,4.5rem)] md:text-[clamp(6rem,9vw,11rem)]">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>

              {/* Titel und Kurzbeschreibung */}
              <div>
                <h3 className="font-display text-2xl text-foreground transition-colors duration-300 group-hover:text-gold md:text-3xl">
                  {service.title}
                </h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-foreground-muted md:text-base">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-10 text-sm tracking-wide text-foreground-muted">
          {languagesAndClients.clients}
        </p>
      </div>
    </section>
  );
}
