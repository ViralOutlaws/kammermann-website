"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import AnimatedText from "@/components/ui/AnimatedText";

// Framer Motion Bezier (als Tuple für TS-Typ-Kompatibilität)
const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

// ─── Daten ─────────────────────────────────────────────────────────────────────

// Antrieb-Punkte im Hero (Kurzform mit "—" Prefix)
const ANTRIEB_HERO = [
  "Organisationen und Menschen wachsen zu sehen",
  "Neue Handlungsoptionen erarbeiten",
  "Visionen in Realitäten übersetzen",
];

const WERDEGANG = [
  { title: "Elektroniker", desc: "Handwerkliches Fundament – der erste Schritt" },
  { title: "Dipl. Volkswirt", desc: "Wirtschaftswissenschaftliche Analyse und Systemdenken" },
  { title: "M. Sc. Wirtschaftspsychologie", desc: "Die Schnittstelle von Mensch und Organisation" },
  { title: "Konflikt- & Fairnesscoach", desc: "Professionelle Konfliktlösung und Mediation" },
  { title: "Lösungsfokussierte Gesprächsführung", desc: "SySt® Methodik nach Insa Sparrer" },
  { title: "Organisationsentwicklung", desc: "Systemische Beratung von Organisationen" },
  { title: "Systemischer Berater", desc: "Aktuell in Ausbildung" },
  { title: "Hypnosystemische Konzepte", desc: "Milton-Erickson-Institut · In Ausbildung" },
  { title: "KonfliktlösungEssential", desc: "Ab Februar 2026" },
];

const WEITERBILDUNGEN = [
  "Systemische Organisationsberatung nach SySt®",
  "Organisationsentwicklung & Führungskräfteberatung",
  "Lösungsfokussierte Gesprächsführung",
  "Professionelle Verhandlungsführung (Harvard)",
  "NLP-Practitioner (DVNLP)",
  "Vertriebstraining",
  "Kommunikations- & Rhetoriktrainings",
];

const PROJEKTE = [
  "Qualifizierung von Projektverantwortlichen zur Umsetzung betrieblicher Veränderungsprozesse",
  "Image-Workshops im Rahmen von Wahlkampf",
  "Ausbildungsreihen für Führungskräfte",
  "Werte-Workshops",
  "Coaching zu Arbeitsbelastung",
  "Verhandlungstraining bei Interessenausgleich und Sozialplan",
  "Teamklausuren",
  "Einigungsstellen-Beisitzer",
];

// ─── Framer Motion Varianten für gestaffelte Hero-Texte ────────────────────────

// Übergeordneter Container: staggert Kinder mit 120ms Versatz
const heroContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.25,
    },
  },
};

// Jedes Text-Element erscheint von unten
const heroItem = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: EASE },
  },
};

// ─── Hauptkomponente ────────────────────────────────────────────────────────────

export default function UeberMich() {
  // Refs Block 2 – Zeitleiste
  const timelineRef = useRef<HTMLDivElement>(null);
  const timelineLineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // ── Block 2: Zeitleisten-Linie wächst beim Scrollen ──────────
        gsap.fromTo(
          timelineLineRef.current,
          { height: "0%" },
          {
            height: "100%",
            ease: "none",
            scrollTrigger: {
              trigger: timelineRef.current,
              start: "top 65%",
              end: "bottom 35%",
              scrub: 1,
            },
          }
        );
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <div id="ueber-mich">

      {/* ══════════════════════════════════════════════════════════════
          BLOCK 1 – CINEMATIC PORTRAIT HERO
          Foto (45%) links + Textblock rechts in zentriertem Flex-Container.
          Wasserzeichen "JK" als absolutes Dekorationselement oben rechts.
          Alle Elemente mit Framer Motion animiert.
      ══════════════════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden bg-[#08090c] pt-40 md:pt-48 pb-24">

        {/* ── Wasserzeichen "JK" oben rechts – dekorativ, nicht interaktiv ── */}
        <div
          className="absolute top-0 right-0 font-display select-none pointer-events-none"
          style={{ fontSize: "20rem", lineHeight: 1, color: "#f5f0e8", opacity: 0.03, letterSpacing: "-0.05em" }}
        >
          JK
        </div>

        {/* ── Haupt-Layout: Foto + Text nebeneinander, zentriert ── */}
        <div className="max-w-[1200px] mx-auto px-8 flex items-center gap-16">

          {/* Foto: 45% Breite, 500px hoch, Kopf bis Brust sichtbar */}
          <motion.div
            className="relative flex-shrink-0 overflow-hidden"
            style={{ width: "45%", height: "500px" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
          >
            <Image
              src="/images/joerg-kammermann.jpg"
              alt="Jörg Kammermann"
              fill
              style={{ objectFit: "cover", objectPosition: "center 20%" }}
              priority
            />
            {/* Weicher Gradient am rechten Rand – Übergang zum dunklen Textbereich */}
            <div
              className="absolute inset-0"
              style={{ background: "linear-gradient(to right, transparent 55%, #08090c 100%)" }}
            />
            {/* Namenszeile unten links im Foto */}
            <motion.div
              className="absolute bottom-6 left-6 flex flex-col gap-1"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 1.2, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="text-xs font-light tracking-[0.3em]" style={{ color: "#c9a96e" }}>
                JÖRG KAMMERMANN
              </span>
              <span className="text-[10px] font-light tracking-[0.2em]" style={{ color: "#f5f0e8", opacity: 0.4 }}>
                TRAINER & BERATER
              </span>
            </motion.div>
          </motion.div>

          {/* Textblock: vertikal zentriert, mit Goldlinie links */}
          <div className="relative flex flex-col flex-1">

            {/* Vertikale Goldlinie links vom Text – wächst von oben nach unten */}
            <motion.div
              className="absolute -left-8 top-0 bottom-0 w-px"
              style={{ backgroundColor: "#c9a96e", opacity: 0.4, transformOrigin: "top" }}
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ duration: 0.9, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
            />

            {/* Gold-Label */}
            <motion.span
              className="mb-4 text-xs font-light"
              style={{ color: "#c9a96e", letterSpacing: "0.5em" }}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              MEIN
            </motion.span>

            {/* Haupttitel */}
            <motion.h1
              className="font-display leading-[0.85]"
              style={{ fontSize: "clamp(5rem, 8vw, 9rem)", color: "#f5f0e8" }}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              Antrieb.
            </motion.h1>

            {/* Goldene horizontale Trennlinie */}
            <motion.div
              className="my-8 h-px"
              style={{ width: "60px", backgroundColor: "#c9a96e" }}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.6, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
            />

            {/* 3 Statements – gestaffelt von unten */}
            <div className="flex flex-col gap-4" style={{ maxWidth: "380px" }}>
              {ANTRIEB_HERO.map((punkt, i) => (
                <motion.div
                  key={punkt}
                  className="flex items-start gap-3"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.9 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                >
                  <span
                    className="shrink-0 font-display text-[10px] font-light"
                    style={{ color: "#c9a96e", letterSpacing: "0.1em", paddingTop: "0.3rem" }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-sm font-light leading-relaxed" style={{ color: "#f5f0e8", opacity: 0.6 }}>
                    {punkt}
                  </span>
                </motion.div>
              ))}
            </div>

          </div>
        </div>

      </section>

      {/* ══════════════════════════════════════════════════════════════
          BLOCK 2 – WERDEGANG
          Vertikale goldene Zeitleiste, abwechselnd links/rechts
      ══════════════════════════════════════════════════════════════ */}
      <div className="bg-background py-32 md:py-48">
        <div className="container-edge mb-20 md:mb-28">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: EASE }}
            className="mb-4 text-[11px] uppercase tracking-[0.35em] text-gold"
          >
            Mein Werdegang
          </motion.p>
          <AnimatedText
            as="h2"
            text="Neugier als Lebensprinzip."
            className="font-display text-3xl text-foreground sm:text-4xl md:text-5xl"
          />
        </div>

        <div ref={timelineRef} className="container-edge relative">
          {/* Vertikale Zeitleisten-Linie (Desktop) – wächst via GSAP */}
          <div className="hidden md:block absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px overflow-hidden">
            <div
              ref={timelineLineRef}
              className="w-full bg-gradient-to-b from-gold via-gold/60 to-gold/20"
              style={{ height: "0%" }}
            />
          </div>

          {/* Vertikale Akzent-Linie (Mobile) */}
          <div className="block md:hidden absolute left-5 top-0 bottom-0 w-px bg-gold/20" />

          <div>
            {WERDEGANG.map((item, i) => {
              const toRight = i % 2 === 0; // Gerade → rechte Spalte; Ungerade → linke Spalte
              return (
                <motion.div
                  key={item.title}
                  className="relative grid grid-cols-1 md:grid-cols-2 py-6 md:py-10 pl-14 md:pl-0"
                  initial={{ opacity: 0, x: toRight ? 36 : -36 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.75, ease: EASE, delay: 0.05 }}
                >
                  {/* Dot in der Mitte (Desktop) */}
                  <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 items-center justify-center w-5 h-5 rounded-full bg-background ring-2 ring-gold">
                    <div className="w-2 h-2 rounded-full bg-gold" />
                  </div>

                  {/* Dot links (Mobile) */}
                  <div className="block md:hidden absolute left-[13px] top-8 w-2.5 h-2.5 rounded-full bg-gold ring-2 ring-gold/20 z-10" />

                  {/* Linke Zelle – ungerade Einträge */}
                  <div className="hidden md:flex md:pr-16 items-center justify-end">
                    {!toRight && (
                      <div className="text-right">
                        <h3 className="font-display text-xl md:text-2xl text-foreground leading-tight">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 text-sm text-foreground-muted">{item.desc}</p>
                      </div>
                    )}
                  </div>

                  {/* Rechte Zelle – gerade Einträge */}
                  <div className="md:pl-16 flex items-center">
                    {toRight ? (
                      <div>
                        <h3 className="font-display text-xl md:text-2xl text-foreground leading-tight">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 text-sm text-foreground-muted">{item.desc}</p>
                      </div>
                    ) : (
                      /* Mobile: ungerade Einträge auch rechts (einspaltig) */
                      <div className="block md:hidden">
                        <h3 className="font-display text-xl text-foreground leading-tight">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 text-sm text-foreground-muted">{item.desc}</p>
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════════════════════════════
          BLOCK 3 – EXPERTISE MARQUEE
          Zwei Reihen laufen in entgegengesetzten Richtungen
      ══════════════════════════════════════════════════════════════ */}
      <div className="bg-[#0a0a0a] py-24 md:py-32 overflow-hidden">
        <style>{`
          @keyframes ue-left  { from { transform: translateX(0);    } to { transform: translateX(-50%); } }
          @keyframes ue-right { from { transform: translateX(-50%); } to { transform: translateX(0);    } }
        `}</style>

        <div className="container-edge mb-14">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: EASE }}
            className="mb-4 text-[11px] uppercase tracking-[0.35em] text-gold"
          >
            Expertise
          </motion.p>
          <AnimatedText
            as="h2"
            text="Lebenslanges Lernen."
            className="font-display text-3xl text-foreground sm:text-4xl md:text-5xl"
          />
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: EASE, delay: 0.2 }}
        >
          {/* Zeile 1 – Off-White, läuft nach links */}
          <div
            className="mb-5 overflow-hidden"
            style={{
              maskImage: "linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)",
              WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)",
            }}
          >
            <div
              className="flex whitespace-nowrap"
              style={{ animation: "ue-left 32s linear infinite", willChange: "transform" }}
            >
              {[...WEITERBILDUNGEN, ...WEITERBILDUNGEN].map((item, i) => (
                <span key={i} className="inline-flex items-center shrink-0">
                  <span className="font-display text-2xl md:text-3xl italic text-foreground/70 mx-8">
                    {item}
                  </span>
                  <span className="text-gold/60 text-base">·</span>
                </span>
              ))}
            </div>
          </div>

          {/* Zeile 2 – Gold, läuft nach rechts */}
          <div
            className="overflow-hidden"
            style={{
              maskImage: "linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)",
              WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)",
            }}
          >
            <div
              className="flex whitespace-nowrap"
              style={{ animation: "ue-right 38s linear infinite", willChange: "transform" }}
            >
              {[...WEITERBILDUNGEN, ...WEITERBILDUNGEN].map((item, i) => (
                <span key={i} className="inline-flex items-center shrink-0">
                  <span className="font-display text-2xl md:text-3xl italic text-gold/55 mx-8">
                    {item}
                  </span>
                  <span className="text-foreground/20 text-base">·</span>
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* ══════════════════════════════════════════════════════════════
          BLOCK 4 – AKTUELLE PROJEKTE
          Nummerierte Liste im Leistungs-Stil mit Hover-Effekt
      ══════════════════════════════════════════════════════════════ */}
      <div className="bg-background py-32 md:py-48">
        <div className="container-edge">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: EASE }}
            className="mb-4 text-[11px] uppercase tracking-[0.35em] text-gold"
          >
            Aktuelle Projekte
          </motion.p>
          <AnimatedText
            as="h2"
            text="Womit ich gerade arbeite."
            className="font-display text-3xl text-foreground sm:text-4xl md:text-5xl"
          />

          <div className="mt-20 border-t border-line">
            {PROJEKTE.map((projekt, i) => (
              <motion.div
                key={projekt}
                className="group relative flex items-start gap-6 border-b border-line border-l-2 border-l-transparent py-8 pl-6 transition-[border-color,background-color] duration-500 hover:border-l-gold hover:bg-background-elevated/20 md:gap-10 md:py-12 md:pl-10"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.7, ease: EASE, delay: i * 0.055 }}
              >
                {/* Große goldene Zahl */}
                <span className="shrink-0 w-14 md:w-20 font-display leading-none text-gold/80 transition-transform duration-500 group-hover:scale-105 [font-variant-numeric:tabular-nums] text-[2.5rem] md:text-[3.5rem]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="self-center text-base text-foreground/80 transition-colors duration-300 group-hover:text-foreground md:text-lg">
                  {projekt}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════════════════════════════
          BLOCK 5 – ENGAGEMENT
          YouTube-Video mit Überschrift, zentriert, whileInView Einblendung
      ══════════════════════════════════════════════════════════════ */}
      <section className="bg-[#080808] py-24 px-8">
        <motion.div
          className="max-w-4xl mx-auto flex flex-col items-center text-center gap-10"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: EASE }}
        >
          {/* Überschrift */}
          <div>
            <p className="text-[#c9a96e] text-xs tracking-[0.4em] mb-4">ENGAGEMENT</p>
            <h2
              className="text-4xl md:text-5xl font-light text-[#f5f0e8]"
              style={{ fontFamily: "Cormorant Garant, serif" }}
            >
              Was ich gerne unterstütze.
            </h2>
          </div>

          {/* YouTube-Video: 16:9, abgerundet, volle Spaltenbreite bis max-w-2xl */}
          <div className="w-full max-w-2xl aspect-video rounded-xl overflow-hidden shadow-2xl">
            <iframe
              src="https://www.youtube.com/embed/H_-1SWKQhY4?controls=1&rel=0&modestbranding=1"
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </motion.div>
      </section>

    </div>
  );
}
