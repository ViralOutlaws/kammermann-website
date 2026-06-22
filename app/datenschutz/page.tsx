import type { Metadata } from "next";
import { brand, contact } from "@/lib/content";

export const metadata: Metadata = {
  title: `Datenschutz – ${brand.name}`,
};

export default function Datenschutz() {
  return (
    <main className="bg-background pt-40 pb-28">
      <div className="container-edge max-w-3xl">
        <p className="mb-4 text-xs uppercase tracking-[0.35em] text-gold">
          Rechtliches
        </p>
        <h1 className="font-display text-4xl text-foreground md:text-5xl">
          Datenschutzerklärung
        </h1>

        <div className="mt-12 space-y-10 text-foreground-muted leading-relaxed">
          <section>
            <h2 className="font-display text-xl text-foreground">
              1. Verantwortlicher
            </h2>
            <p className="mt-3">
              Verantwortlicher im Sinne der Datenschutz-Grundverordnung (DSGVO)
              ist:
              <br />
              {brand.person}, {brand.name}
              <br />
              {contact.address}
              <br />
              E-Mail:{" "}
              <a href={`mailto:${contact.email}`} className="hover:text-gold transition-colors">
                {contact.email}
              </a>
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl text-foreground">
              2. Erhebung und Speicherung personenbezogener Daten
            </h2>
            <p className="mt-3">
              Beim Besuch dieser Website werden durch den Hosting-Anbieter
              automatisch Informationen in Server-Log-Dateien gespeichert, die
              Ihr Browser übermittelt (z. B. IP-Adresse, Datum und Uhrzeit der
              Anfrage, Browsertyp, Betriebssystem). Diese Daten sind nicht
              bestimmten Personen zuordenbar und werden ausschließlich zur
              Sicherstellung eines störungsfreien Betriebs ausgewertet.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl text-foreground">
              3. Kontaktformular
            </h2>
            <p className="mt-3">
              Wenn Sie uns über das Kontaktformular Anfragen zukommen lassen,
              werden Ihre Angaben aus dem Formular inklusive der von Ihnen
              dort angegebenen Kontaktdaten zwecks Bearbeitung der Anfrage und
              für den Fall von Anschlussfragen bei uns gespeichert. Diese
              Daten geben wir nicht ohne Ihre Einwilligung weiter.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl text-foreground">
              4. Ihre Rechte
            </h2>
            <p className="mt-3">
              Sie haben jederzeit das Recht auf Auskunft über Ihre
              gespeicherten personenbezogenen Daten, deren Herkunft und
              Empfänger sowie den Zweck der Datenverarbeitung. Ihnen steht
              außerdem ein Recht auf Berichtigung, Sperrung oder Löschung
              dieser Daten zu. Hierzu sowie zu weiteren Fragen zum Thema
              Datenschutz können Sie sich jederzeit über die im Impressum
              angegebenen Kontaktdaten an uns wenden.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl text-foreground">
              5. Cookies
            </h2>
            <p className="mt-3">
              Diese Website verwendet keine Tracking- oder Marketing-Cookies.
              Es werden ausschließlich technisch notwendige Daten verarbeitet,
              die für den Betrieb der Seite erforderlich sind.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
