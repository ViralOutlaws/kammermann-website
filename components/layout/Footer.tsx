import Link from "next/link";
import Image from "next/image";
import { brand, contact } from "@/lib/content";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-background-soft">
      <div className="container-edge py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div>
          <p className="font-display text-xl tracking-[0.15em] text-foreground">
            B<span className="text-gold">E</span>F
          </p>
          <p className="mt-2 text-sm text-foreground-muted max-w-sm">
            {brand.name} — {brand.person}. Coaching &amp; Beratung in{" "}
            {brand.location}.
          </p>
        </div>

        <div className="flex flex-col gap-2 text-sm text-foreground-muted">
          <a href={`mailto:${contact.email}`} className="hover:text-gold transition-colors">
            {contact.email}
          </a>
          <a href={`tel:${contact.phone.replace(/\s/g, "")}`} className="hover:text-gold transition-colors">
            {contact.phoneDisplay}
          </a>
        </div>

        <nav className="flex gap-6 text-sm text-foreground-muted">
          <Link href="/impressum" className="hover:text-gold transition-colors">
            Impressum
          </Link>
          <Link href="/datenschutz" className="hover:text-gold transition-colors">
            Datenschutz
          </Link>
        </nav>
      </div>

      {/* Kooperationen */}
      <div className="container-edge border-t border-line py-10">
        <p className="mb-5 text-xs uppercase tracking-[0.35em] text-foreground-muted">
          Kooperationen
        </p>
        <a
          href="https://whomoves.de"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block opacity-70 transition-opacity hover:opacity-100"
        >
          <Image
            src="/images/who-moves-logo.png"
            alt="who moves Logo"
            width={300}
            height={112}
            className="h-auto w-[150px]"
          />
        </a>
      </div>

      <div className="container-edge pb-8">
        <p className="text-xs text-foreground-muted/60 tracking-wide">
          © {year} {brand.name}. Alle Rechte vorbehalten.
        </p>
      </div>
    </footer>
  );
}
