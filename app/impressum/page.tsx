import type { Metadata } from "next";
import { brand, contact } from "@/lib/content";

export const metadata: Metadata = {
  title: `Impressum – ${brand.name}`,
};

export default function Impressum() {
  return (
    <main className="bg-background pt-40 pb-28">
      <div className="container-edge max-w-3xl">
        <p className="mb-4 text-xs uppercase tracking-[0.35em] text-gold">
          Rechtliches
        </p>
        <h1 className="font-display text-4xl text-foreground md:text-5xl">
          Impressum
        </h1>

        <div className="mt-12 space-y-10 text-foreground-muted leading-relaxed">
          <section>
            <h2 className="font-display text-xl text-foreground">
              Angaben gemäß § 5 TMG
            </h2>
            <p className="mt-3">
              {brand.person}
              <br />
              {brand.name}
              <br />
              {contact.address}
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl text-foreground">Kontakt</h2>
            <p className="mt-3">
              Telefon: {contact.phoneDisplay}
              <br />
              E-Mail:{" "}
              <a href={`mailto:${contact.email}`} className="hover:text-gold transition-colors">
                {contact.email}
              </a>
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl text-foreground">
              Verantwortlich für den Inhalt nach § 55 Abs. 2 RStV
            </h2>
            <p className="mt-3">
              {brand.person}
              <br />
              {contact.address}
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl text-foreground">
              Haftung für Inhalte
            </h2>
            <p className="mt-3">
              Als Diensteanbieter sind wir gemäß § 7 Abs.1 TMG für eigene
              Inhalte auf diesen Seiten nach den allgemeinen Gesetzen
              verantwortlich. Eine Verpflichtung zur Überwachung übermittelter
              oder gespeicherter fremder Informationen besteht nach §§ 8 bis
              10 TMG nicht.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl text-foreground">
              Haftung für Links
            </h2>
            <p className="mt-3">
              Unser Angebot enthält Links zu externen Webseiten Dritter, auf
              deren Inhalte wir keinen Einfluss haben. Für die Inhalte der
              verlinkten Seiten ist stets der jeweilige Anbieter
              verantwortlich.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl text-foreground">
              Urheberrecht
            </h2>
            <p className="mt-3">
              Die durch die Seitenbetreiber erstellten Inhalte und Werke auf
              diesen Seiten unterliegen dem deutschen Urheberrecht.
              Vervielfältigung, Bearbeitung, Verbreitung und jede Art der
              Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der
              schriftlichen Zustimmung.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
