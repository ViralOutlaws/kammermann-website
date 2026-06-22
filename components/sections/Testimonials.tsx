"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import AnimatedText from "@/components/ui/AnimatedText";
import { testimonials } from "@/lib/content";

export default function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // Horizontales Scrollen mit Pin nur auf Desktop ohne reduzierte Bewegung
    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
      const section = sectionRef.current;
      const track = trackRef.current;
      if (!section || !track) return;

      const getDistance = () => track.scrollWidth - section.clientWidth;

      const tween = gsap.to(track, {
        x: () => -getDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${getDistance()}`,
          scrub: true,
          pin: true,
          invalidateOnRefresh: true,
        },
      });

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="referenzen"
      ref={sectionRef}
      className="relative overflow-hidden bg-background py-28 md:flex md:h-screen md:flex-col md:justify-center md:py-0"
    >
      <div className="container-edge mb-12 md:mb-16">
        <p className="mb-4 text-xs uppercase tracking-[0.35em] text-gold">
          Referenzen
        </p>
        <AnimatedText
          as="h2"
          text="Was Kunden berichten."
          className="font-display text-3xl text-foreground sm:text-4xl md:text-5xl"
        />
      </div>

      {/* Track: auf Mobile horizontal scrollbar mit Snap, auf Desktop per GSAP gesteuert */}
      <div className="overflow-x-auto pb-4 md:overflow-visible md:pb-0">
        <div
          ref={trackRef}
          className="flex w-max gap-6 px-6 snap-x snap-mandatory md:snap-none md:gap-10 md:px-[5vw]"
        >
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.author}
              className="relative w-[85vw] shrink-0 snap-center border border-line bg-background-soft p-10 md:w-[30rem] md:p-14"
            >
              <span className="pointer-events-none select-none font-display text-[5rem] leading-none text-gold/20 md:text-[6rem]">
                &ldquo;
              </span>
              <p className="mt-4 font-display text-xl italic leading-relaxed text-foreground md:text-2xl">
                {testimonial.quote}
              </p>
              <footer className="mt-8 flex items-center gap-4">
                <span className="h-px w-10 bg-gold/50" />
                <div>
                  <p className="text-sm font-medium tracking-wide text-foreground">
                    {testimonial.author}
                  </p>
                  <p className="text-xs tracking-wide text-foreground-muted">
                    {testimonial.role}
                  </p>
                </div>
              </footer>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
