import { Metadata } from 'next';
import { Card, CardContent } from '@/components/ui/card';
import { LeadForm } from '@/components/forms/LeadForm';
import { Phone, Mail, MapPin, Clock, MessageCircle } from 'lucide-react';
import dynamic from 'next/dynamic';

const LocationMap = dynamic(() => import('@/components/LocationMap'), {
  ssr: false,
  loading: () => <div className="h-96 bg-slate-100 rounded-2xl animate-pulse" />,
});

export const metadata: Metadata = {
  title: 'Kontakt',
  description: 'Kontaktieren Sie Top Mobile in München. Telefon, E-Mail, WhatsApp oder besuchen Sie uns im Shop.',
};

export default function KontaktPage() {
  return (
    <>
      <section className="bg-gradient-to-br from-brand-primary to-slate-800 text-white py-16 lg:py-20">
        <div className="container-custom">
          <div className="max-w-3xl">
            <h1 className="mb-6">Kontakt</h1>
            <p className="text-xl text-white/90 leading-relaxed">
              Wir sind für Sie da – telefonisch, per E-Mail, WhatsApp oder persönlich in unserem Shop in München.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="container-custom">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-16">
            <Card>
              <CardContent className="p-6">
                <Phone className="h-10 w-10 text-brand-accent mb-4" />
                <h3 className="font-semibold mb-2">Telefon</h3>
                <a
                  href="tel:08944429184"
                  className="text-brand-accent hover:underline"
                >
                  089 444 29 184
                </a>
                <p className="text-sm text-muted-foreground mt-2">
                  Mo–Fr: 10:00–18:00 Uhr
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <Mail className="h-10 w-10 text-brand-accent mb-4" />
                <h3 className="font-semibold mb-2">E-Mail</h3>
                <a
                  href="mailto:kontakt@top-mobile.eu"
                  className="text-brand-accent hover:underline text-sm break-all"
                >
                  kontakt@top-mobile.eu
                </a>
                <p className="text-sm text-muted-foreground mt-2">
                  Antwort binnen 24h
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <MessageCircle className="h-10 w-10 text-brand-accent mb-4" />
                <h3 className="font-semibold mb-2">WhatsApp</h3>
                <a
                  href="https://wa.me/08944429184"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand-accent hover:underline"
                >
                  Nachricht senden
                </a>
                <p className="text-sm text-muted-foreground mt-2">
                  Schnelle Antworten
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <MapPin className="h-10 w-10 text-brand-accent mb-4" />
                <h3 className="font-semibold mb-2">Shop</h3>
                <p className="text-sm">
                  Innere Wiener Str. 54<br />
                  81667 München
                </p>
                <p className="text-sm text-muted-foreground mt-2">
                  Haidhausen
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-12 lg:grid-cols-2 items-start">
            <div>
              <h2 className="mb-6">Ihre Nachricht an uns</h2>
              <LeadForm />
            </div>

            <div>
              <h2 className="mb-6">So finden Sie uns</h2>
              <Card>
                <CardContent className="p-6">
                  <div className="space-y-4 mb-6">
                    <div className="flex items-start gap-3">
                      <MapPin className="h-5 w-5 text-brand-accent flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-semibold">Adresse</p>
                        <p className="text-sm text-muted-foreground">
                          Innere Wiener Straße 54, 81667 München
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Clock className="h-5 w-5 text-brand-accent flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-semibold">Öffnungszeiten</p>
                        <p className="text-sm text-muted-foreground">
                          Montag–Freitag: 10:00–18:00 Uhr<br />
                          Termine nach Vereinbarung möglich
                        </p>
                      </div>
                    </div>
                  </div>

                  <LocationMap />
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
