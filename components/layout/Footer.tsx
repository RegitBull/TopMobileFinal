import Link from 'next/link';
import { Phone, Mail, MapPin, Clock, Star } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-brand-primary text-white">
      <div className="container-custom py-12 lg:py-16">
        <div className="grid gap-8 lg:grid-cols-4">
          <div>
            <h3 className="mb-4 text-lg font-semibold">Top Mobile GmbH</h3>
            <p className="text-sm text-white/80 leading-relaxed">
              Individuelle Mobilfunk- & Internetlösungen für Privat & Unternehmen in München – seit über 25 Jahren.
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-lg font-semibold">Kontakt</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <div>
                  <p>Innere Wiener Straße 54</p>
                  <p>81667 München</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 flex-shrink-0" />
                <a href="tel:08944429184" className="hover:text-brand-accent transition-colors">
                  089 444 29 184
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 flex-shrink-0" />
                <a href="mailto:kontakt@top-mobile.eu" className="hover:text-brand-accent transition-colors">
                  kontakt@top-mobile.eu
                </a>
              </div>
              <div className="flex items-start gap-2">
                <Clock className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <div>
                  <p>Mo–Fr: 10–18 Uhr</p>
                  <p className="text-xs text-white/60">Termine nach Vereinbarung</p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-lg font-semibold">Schnelllinks</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/privatkunden" className="hover:text-brand-accent transition-colors">
                  Privatkunden
                </Link>
              </li>
              <li>
                <Link href="/geschaeftskunden" className="hover:text-brand-accent transition-colors">
                  Geschäftskunden
                </Link>
              </li>
              <li>
                <Link href="/angebote" className="hover:text-brand-accent transition-colors">
                  Angebote
                </Link>
              </li>
              <li>
                <Link href="/termin" className="hover:text-brand-accent transition-colors">
                  Termin vereinbaren
                </Link>
              </li>
              <li>
                <Link href="/kontakt" className="hover:text-brand-accent transition-colors">
                  Kontakt
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-lg font-semibold">Bewertungen</h3>
            <a
              href="https://g.page/r/CSSS-fJlPfc9EBM/review"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-white/10 px-4 py-3 hover:bg-white/20 transition-colors"
            >
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <div className="text-sm">
                <p className="font-semibold">4.8 / 5.0</p>
                <p className="text-xs text-white/60">Google Bewertungen</p>
              </div>
            </a>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-8">
          <div className="flex flex-col gap-4 text-sm text-white/60 lg:flex-row lg:justify-between">
            <p>&copy; {new Date().getFullYear()} Top Mobile GmbH. Alle Rechte vorbehalten.</p>
            <div className="flex flex-wrap gap-4">
              <Link href="/impressum" className="hover:text-white transition-colors">
                Impressum
              </Link>
              <Link href="/datenschutz" className="hover:text-white transition-colors">
                Datenschutz
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
