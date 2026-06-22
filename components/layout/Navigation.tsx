"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import Image from "next/image";
import { brand } from "@/lib/content";

// Statische Link-Definitionen – Anker-Links erhalten auf Unterseiten ein "/" Prefix
const NAV_LINKS = [
  { label: "Über mich", href: "/ueber-mich", fixed: true },
  { label: "Leistungen", href: "#leistungen" },
  { label: "Philosophie", href: "#philosophie" },
  { label: "Referenzen", href: "#referenzen" },
  { label: "Kontakt", href: "#kontakt" },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollY } = useScroll();

  // Pfad-basierte Logik für smartes Hybrid-Routing
  const pathname = usePathname();
  const isHome = pathname === "/";

  // Anker-Links: auf Unterseiten mit "/" prefix damit Next.js zur Startseite + Anker navigiert
  const resolveHref = (link: (typeof NAV_LINKS)[number]) =>
    link.fixed ? link.href : isHome ? link.href : `/${link.href}`;

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 40);
  });

  // Body-Scroll sperren, wenn das Mobile-Menü offen ist
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-background/80 backdrop-blur-md border-b border-line"
            : "bg-transparent"
        }`}
      >
        <div className="container-edge flex items-center justify-between py-5">
          {/* Logo: auf Startseite zum Seitenanfang, auf Unterseiten zur Startseite */}
          <a href={isHome ? "#top" : "/"} className="flex items-center gap-3">
            <Image
              src="/images/logo-jk.png"
              alt="Jörg Kammermann Logo"
              width={170}
              height={37}
              priority
              className="h-10 w-auto md:h-12"
            />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-10">
            {NAV_LINKS.map((link) => {
              // "Über mich" Link erhält aktiven Zustand wenn pathname === '/ueber-mich'
              const isActive = link.fixed && pathname === link.href;
              return (
                <a
                  key={link.href}
                  href={resolveHref(link)}
                  className={`text-sm tracking-wide transition-colors duration-300 relative group ${
                    isActive ? "text-gold" : "text-foreground-muted hover:text-gold"
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute -bottom-1 left-0 h-px bg-gold transition-all duration-300 ${
                      isActive ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* CTA-Button: Anker-Link ebenfalls dynamisch */}
          <a
            href={resolveHref({ label: "Kontakt", href: "#kontakt" })}
            className="hidden lg:inline-flex items-center border border-gold/40 px-5 py-2 text-sm tracking-wide text-gold hover:bg-gold hover:text-background transition-all duration-300"
          >
            Erstgespräch
          </a>

          {/* Mobile Menu Button */}
          <button
            aria-label="Menü öffnen"
            onClick={() => setMenuOpen((o) => !o)}
            className="lg:hidden relative z-50 flex h-10 w-10 flex-col items-center justify-center gap-1.5"
          >
            <span
              className={`block h-px w-6 bg-foreground transition-transform duration-300 ${
                menuOpen ? "translate-y-[3px] rotate-45" : ""
              }`}
            />
            <span
              className={`block h-px w-6 bg-foreground transition-transform duration-300 ${
                menuOpen ? "-translate-y-[3px] -rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </header>

      {/* Mobile Fullscreen Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ clipPath: "circle(0% at 100% 0%)" }}
            animate={{ clipPath: "circle(150% at 100% 0%)" }}
            exit={{ clipPath: "circle(0% at 100% 0%)" }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-40 bg-background flex flex-col items-center justify-center gap-8"
          >
            {NAV_LINKS.map((link, i) => {
              const isActive = link.fixed && pathname === link.href;
              return (
                <motion.a
                  key={link.href}
                  href={resolveHref(link)}
                  onClick={() => setMenuOpen(false)}
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.15 + i * 0.07, duration: 0.5 }}
                  className={`font-display text-3xl transition-colors ${
                    isActive ? "text-gold" : "text-foreground hover:text-gold"
                  }`}
                >
                  {link.label}
                </motion.a>
              );
            })}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="mt-6 text-xs tracking-[0.3em] text-foreground-muted"
            >
              {brand.name.toUpperCase()}
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
