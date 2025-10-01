import { Metadata } from 'next';
import { LeadForm } from '@/components/forms/LeadForm';
import { Calendar, Clock, MapPin } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export const metadata: Metadata = {
  title: 'Termin vereinbaren',
  description: 'Vereinbaren Sie einen Beratungstermin bei Top Mobile in München. Online oder telefonisch.',
};

export default function TerminPage() {
  const calendarLink = process.env.NEXT_PUBLIC_CALENDAR_LINK || process.env.CALENDAR_LINK;

  return (
    <>
      <section className="bg-gradient-to-br from-brand-primary to-slate-800 text-white py-16 lg:py-20">
        <div className="container-custom">
          <div className="max-w-3xl">
            <h1 className="mb-6">Termin vereinbaren</h1>
            <p className="text-xl text-white/90 leading-relaxed">
              Buchen Sie direkt online einen Beratungstermin oder nutzen Sie unser Kontaktformular.
              Wir melden uns umgehend bei Ihnen.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="container-custom">
          <div className="grid gap-12 lg:grid-cols-2 items-start">
            <div>
              {calendarLink ? (
                <div className="rounded-2xl border shadow-lg overflow-hidden bg-white">
                  <iframe
                    src={calendarLink}
                    width="100%"
                    height="800"
                    frameBorder="0"
                    title="Terminbuchung"
                  />
                </div>
              ) : (
                <Card>
                  <CardContent className="p-8">
                    <h2 className="text-2xl font-semibold mb-6">Terminanfrage</h2>
                    <LeadForm />
                  </CardContent>
                </Card>
              )}
            </div>

            <div className="space-y-6">
              <div>
                <h2 className="mb-6">Was Sie erwartet</h2>
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 h-12 w-12 rounded-full bg-brand-accent/10 flex items-center justify-center">
                      <Calendar className="h-6 w-6 text-brand-accent" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Individuelle Beratung</h3>
                      <p className="text-muted-foreground leading-relaxed">
                        Wir nehmen uns Zeit für Ihre Fragen und Anforderungen. Gemeinsam finden
                        wir die beste Lösung für Ihre Situation.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 h-12 w-12 rounded-full bg-brand-accent/10 flex items-center justify-center">
                      <Clock className="h-6 w-6 text-brand-accent" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Flexible Zeiten</h3>
                      <p className="text-muted-foreground leading-relaxed">
                        Reguläre Öffnungszeiten Mo–Fr 10–18 Uhr. Termine außerhalb dieser Zeiten
                        sind nach Vereinbarung möglich.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 h-12 w-12 rounded-full bg-brand-accent/10 flex items-center justify-center">
                      <MapPin className="h-6 w-6 text-brand-accent" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Vor Ort oder Online</h3>
                      <p className="text-muted-foreground leading-relaxed">
                        Besuchen Sie uns im Shop in München-Haidhausen oder wählen Sie einen
                        Video-Call. Für Geschäftskunden bieten wir auch Vor-Ort-Termine an.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <Card className="bg-slate-50">
                <CardContent className="p-6">
                  <h3 className="font-semibold mb-3">Direkter Kontakt</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Sie möchten lieber telefonisch einen Termin vereinbaren?
                  </p>
                  <div className="space-y-2 text-sm">
                    <p>
                      <strong>Telefon:</strong>{' '}
                      <a href="tel:08944429184" className="text-brand-accent hover:underline">
                        089 444 29 184
                      </a>
                    </p>
                    <p>
                      <strong>E-Mail:</strong>{' '}
                      <a
                        href="mailto:kontakt@top-mobile.eu"
                        className="text-brand-accent hover:underline"
                      >
                        kontakt@top-mobile.eu
                      </a>
                    </p>
                    <p>
                      <strong>WhatsApp:</strong>{' '}
                      <a
                        href="https://wa.me/08944429184"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-brand-accent hover:underline"
                      >
                        Nachricht senden
                      </a>
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
