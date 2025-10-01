import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Impressum',
  description: 'Impressum der Top Mobile GmbH',
};

export default function ImpressumPage() {
  const ustId = process.env.NEXT_PUBLIC_UST_ID || process.env.UST_ID || '{{UST_ID}}';

  return (
    <>
      <section className="bg-gradient-to-br from-brand-primary to-slate-800 text-white py-16 lg:py-20">
        <div className="container-custom">
          <h1 className="mb-6">Impressum</h1>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="container-custom max-w-4xl prose prose-lg">
          <h2>Angaben gemäß § 5 TMG</h2>
          <p>
            <strong>Top Mobile GmbH</strong>
            <br />
            Innere Wiener Straße 54
            <br />
            81667 München
          </p>

          <h2>Vertreten durch</h2>
          <p>
            Geschäftsführer: Ömer Su
          </p>

          <h2>Kontakt</h2>
          <p>
            Telefon: 089 444 29 184
            <br />
            E-Mail: kontakt@top-mobile.eu
          </p>

          <h2>Registereintrag</h2>
          <p>
            Eintragung im Handelsregister
            <br />
            Registergericht: Amtsgericht München
            <br />
            Registernummer: HRB 200859
          </p>

          <h2>Umsatzsteuer-ID</h2>
          <p>
            Umsatzsteuer-Identifikationsnummer gemäß § 27a Umsatzsteuergesetz:
            <br />
            {ustId}
          </p>

          <h2>Verantwortlich für den Inhalt nach § 55 Abs. 2 RStV</h2>
          <p>
            Ömer Su
            <br />
            Innere Wiener Straße 54
            <br />
            81667 München
          </p>

          <h2>EU-Streitschlichtung</h2>
          <p>
            Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit:
            <br />
            <a
              href="https://ec.europa.eu/consumers/odr/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-accent hover:underline"
            >
              https://ec.europa.eu/consumers/odr/
            </a>
            <br />
            Unsere E-Mail-Adresse finden Sie oben im Impressum.
          </p>

          <h2>Verbraucherstreitbeilegung/Universalschlichtungsstelle</h2>
          <p>
            Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer
            Verbraucherschlichtungsstelle teilzunehmen.
          </p>
        </div>
      </section>
    </>
  );
}
