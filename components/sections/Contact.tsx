"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import AnimatedText from "@/components/ui/AnimatedText";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import { contact } from "@/lib/content";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // Kein Backend angebunden – rein clientseitige Bestätigung
    setSubmitted(true);
  }

  return (
    <section id="kontakt" className="relative overflow-hidden bg-background-soft py-28 md:py-40">
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[40rem] w-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/[0.06] blur-[160px]"
        aria-hidden
      />

      <div className="container-edge relative z-10 grid gap-16 md:grid-cols-2 md:gap-20">
        {/* Linke Spalte: CTA & Kontaktdaten */}
        <div>
          <p className="mb-4 text-xs uppercase tracking-[0.35em] text-gold">
            Kontakt
          </p>
          <AnimatedText
            as="h2"
            text="Bereit für den nächsten Schritt?"
            className="font-display text-3xl leading-tight text-foreground sm:text-4xl md:text-5xl"
          />
          <RevealOnScroll delay={0.1} className="mt-6 max-w-md text-foreground-muted leading-relaxed">
            <p>
              Schreiben Sie mir, rufen Sie an, oder nutzen Sie das Formular –
              ich melde mich persönlich bei Ihnen zurück.
            </p>
          </RevealOnScroll>

          <RevealOnScroll delay={0.2} className="mt-12 space-y-6">
            <a
              href={`mailto:${contact.email}`}
              className="group flex items-center gap-4 text-foreground transition-colors hover:text-gold"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-line transition-colors group-hover:border-gold/50">
                <IconMail />
              </span>
              <span className="text-sm sm:text-base">{contact.email}</span>
            </a>

            <a
              href={`tel:${contact.phone.replace(/\s/g, "")}`}
              className="group flex items-center gap-4 text-foreground transition-colors hover:text-gold"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-line transition-colors group-hover:border-gold/50">
                <IconPhone />
              </span>
              <span className="text-sm sm:text-base">{contact.phoneDisplay}</span>
            </a>

            <div className="group flex items-center gap-4 text-foreground">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-line">
                <IconPin />
              </span>
              <span className="text-sm sm:text-base">{contact.address}</span>
            </div>
          </RevealOnScroll>
        </div>

        {/* Rechte Spalte: Formular */}
        <RevealOnScroll delay={0.15}>
          <div className="relative border border-line bg-background/40 p-8 md:p-10">
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex min-h-[20rem] flex-col items-center justify-center text-center"
                >
                  <span className="font-display text-5xl text-gold">✓</span>
                  <h3 className="mt-4 font-display text-2xl text-foreground">
                    Vielen Dank!
                  </h3>
                  <p className="mt-2 max-w-xs text-sm text-foreground-muted">
                    Ihre Nachricht wurde übermittelt. Ich melde mich in Kürze
                    bei Ihnen.
                  </p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-6"
                >
                  <div>
                    <label htmlFor="name" className="mb-2 block text-xs uppercase tracking-[0.25em] text-foreground-muted">
                      Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      className="w-full border-b border-line bg-transparent py-3 text-foreground outline-none transition-colors focus:border-gold"
                      placeholder="Ihr Name"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="mb-2 block text-xs uppercase tracking-[0.25em] text-foreground-muted">
                      E-Mail
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      className="w-full border-b border-line bg-transparent py-3 text-foreground outline-none transition-colors focus:border-gold"
                      placeholder="ihre@email.de"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="mb-2 block text-xs uppercase tracking-[0.25em] text-foreground-muted">
                      Nachricht
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={4}
                      className="w-full resize-none border-b border-line bg-transparent py-3 text-foreground outline-none transition-colors focus:border-gold"
                      placeholder="Wie kann ich Sie unterstützen?"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-gold py-4 text-sm tracking-[0.2em] text-background transition-colors duration-300 hover:bg-gold-light"
                  >
                    NACHRICHT SENDEN
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}

function IconMail() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="2" y="4" width="20" height="16" rx="1" />
      <path d="m3 6 9 6 9-6" />
    </svg>
  );
}

function IconPhone() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 5 5L14 13l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
    </svg>
  );
}

function IconPin() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M12 21s-7-5.5-7-11a7 7 0 1 1 14 0c0 5.5-7 11-7 11z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}
