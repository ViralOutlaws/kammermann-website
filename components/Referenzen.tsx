"use client";

import { motion } from "framer-motion";
import AnimatedText from "@/components/ui/AnimatedText";

// Bezier-Kurve als Tuple (TypeScript-Anforderung)
const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

// ─── Video-Daten ────────────────────────────────────────────────────────────────

const VIDEOS = [
  {
    src: "https://player.vimeo.com/video/245412526?controls=1",
    label: "Führungskräfteentwicklung",
  },
  {
    src: "https://player.vimeo.com/video/245423256?controls=1",
    label: "Coaching-Programm",
  },
  {
    src: "https://player.vimeo.com/video/245412292?controls=1",
    label: "Verhandlungstraining",
  },
];

// ─── Text-Referenzen ────────────────────────────────────────────────────────────

const ZITATE = [
  {
    quote:
      "Erst mal ein großes Lob, es ist alles sehr praxisnah, verständlich und angenehm ruhig und sachlich erklärt. Der Kurs ist den Preis absolut wert.",
    author: "Monika G.",
    role: "Technische Redakteurin",
  },
  {
    quote:
      "Als Start-Up-Coach absolut zu empfehlen. Strukturierte und genaue Vorgehensweise. Hat uns meilenweit vorangebracht.",
    author: "Lars, Melanie & Korbinian",
    role: "Start-Up-Gründer",
  },
  {
    quote:
      "Die Verhandlungstrainings haben unsere Einkaufsabteilung auf ein völlig neues Level gehoben. Messbare Ergebnisse schon nach dem ersten Workshop.",
    author: "Markus T.",
    role: "Head of Procurement",
  },
];

// ─── Hauptkomponente ────────────────────────────────────────────────────────────

export default function Referenzen() {
  return (
    <section id="referenzen" className="bg-[#080808] py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-8">

        {/* Sektions-Header */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: EASE }}
          className="mb-3 text-xs uppercase tracking-[0.35em] text-[#c9a96e]"
        >
          Referenzen
        </motion.p>
        <AnimatedText
          as="h2"
          text="Was Kunden sagen."
          className="font-display text-3xl text-foreground sm:text-4xl md:text-5xl"
        />

        {/* Zwei-Spalten-Layout: Videos links, Zitate rechts */}
        <div className="mt-16 flex gap-0">

          {/* ── LINKE SPALTE – Videos ── */}
          <div className="w-1/2 pr-12 border-r border-[#c9a96e]/20">
            <p className="mb-8 text-xs uppercase tracking-[0.4em] text-[#c9a96e]">
              Video-Stimmen
            </p>

            <div className="flex flex-col gap-10">
              {VIDEOS.map((video, i) => (
                <motion.div
                  key={video.src}
                  initial={{ opacity: 0, x: -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.7, ease: EASE, delay: i * 0.1 }}
                >
                  {/* 16:9 iframe */}
                  <div className="w-full aspect-video overflow-hidden rounded-xl bg-[#0f0f0f]">
                    <iframe
                      src={video.src}
                      className="h-full w-full"
                      allow="autoplay; fullscreen; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                  {/* Video-Label in Gold */}
                  <p className="mt-3 text-[11px] uppercase tracking-[0.3em] text-[#c9a96e]/70">
                    {video.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* ── Mittlere Trennlinie mit goldenem Symbol ── */}
          <div className="relative flex flex-col items-center">
            {/* Vertikale Linie */}
            <div className="w-px flex-1 bg-[#c9a96e]/30" />
            {/* Goldenes Symbol zentriert auf der Linie */}
            <span
              className="absolute top-1/2 -translate-y-1/2 font-display text-lg"
              style={{ color: "#c9a96e", opacity: 0.5 }}
            >
              &
            </span>
          </div>

          {/* ── RECHTE SPALTE – Textzitate ── */}
          <div className="w-1/2 pl-12">
            <p className="mb-8 text-xs uppercase tracking-[0.4em] text-[#c9a96e]">
              Schriftliche Referenzen
            </p>

            <div className="flex flex-col gap-16">
              {ZITATE.map((zitat, i) => (
                <motion.div
                  key={zitat.author}
                  className="relative"
                  initial={{ opacity: 0, x: 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.7, ease: EASE, delay: i * 0.1 }}
                >
                  {/* Großes dekoratives Anführungszeichen im Hintergrund */}
                  <span
                    aria-hidden
                    className="pointer-events-none select-none absolute -top-8 -left-2 font-serif leading-none"
                    style={{ fontSize: "6rem", color: "#c9a96e", opacity: 0.12 }}
                  >
                    „
                  </span>

                  {/* Zitat-Text */}
                  <p className="relative font-display italic text-base leading-relaxed text-foreground/85 md:text-lg">
                    {zitat.quote}
                  </p>

                  {/* Autorzeile */}
                  <footer className="relative mt-6 flex items-center gap-3">
                    <span
                      className="h-px w-8 shrink-0"
                      style={{ backgroundColor: "#c9a96e", opacity: 0.5 }}
                    />
                    <div>
                      <p className="text-sm font-medium tracking-wide text-foreground">
                        {zitat.author}
                      </p>
                      <p className="mt-0.5 text-xs tracking-wide text-foreground/50">
                        {zitat.role}
                      </p>
                    </div>
                  </footer>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
