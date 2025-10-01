import { Metadata } from 'next';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { LeadForm } from '@/components/forms/LeadForm';
import { Smartphone, Wifi, RefreshCw, Package, Phone, Globe } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Privatkunden',
  description: 'Mobilfunk- & Internetlösungen für Privatkunden in München. Smartphone-Verkauf, Tarifberatung, DSL/Glasfaser, eSIM & mehr.',
};

export default function PrivatkundenPage() {
  const services = [
    {
      icon: Smartphone,
      title: 'Smartphone-Verkauf',
      description: 'Große Auswahl an aktuellen Smartphones mit individueller Beratung. Wir helfen Ihnen, das passende Gerät für Ihre Bedürfnisse zu finden.',
    },
    {
      icon: Phone,
      title: 'Tarifberatung Mobilfunk',
      description: 'Vergleichen Sie Tarife unserer Partner Vodafone, M-net und PYUR. Wir finden den optimalen Tarif für Ihr Nutzungsverhalten.',
    },
    {
      icon: Wifi,
      title: 'Festnetz & Internet',
      description: 'DSL, Kabel oder Glasfaser – wir beraten Sie zu allen verfügbaren Anschlussarten und Tarifen für Ihr Zuhause.',
    },
    {
      icon: RefreshCw,
      title: 'eSIM & Rufnummernmitnahme',
      description: 'Wechseln Sie problemlos zu uns. Wir übernehmen die komplette Portierung Ihrer bestehenden Rufnummer.',
    },
    {
      icon: Package,
      title: 'Zubehör & Einrichtung',
      description: 'Von Schutzhüllen bis Router – alles aus einer Hand. Inklusive Sofort-Einrichtung in unserem Shop.',
    },
    {
      icon: Globe,
      title: 'Persönlicher Service',
      description: 'Auch nach dem Kauf sind wir für Sie da. Bei Fragen oder Problemen stehen wir Ihnen persönlich zur Seite.',
    },
  ];

  return (
    <>
      <section className="bg-gradient-to-br from-brand-primary to-slate-800 text-white py-16 lg:py-20">
        <div className="container-custom">
          <div className="max-w-3xl">
            <h1 className="mb-6">Mobilfunk & Internet für Privatkunden</h1>
            <p className="text-xl text-white/90 leading-relaxed">
              Persönliche Beratung, faire Tarife und zuverlässiger Service –
              alles aus einer Hand in unserem Shop in München-Haidhausen.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="mb-4">Unsere Leistungen für Sie</h2>
            <p className="text-lg text-muted-foreground">
              Umfassende Mobilfunk- und Internetlösungen – individuell auf Ihre Bedürfnisse zugeschnitten
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <Card key={service.title}>
                <CardHeader>
                  <service.icon className="h-10 w-10 text-brand-accent mb-3" />
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="leading-relaxed">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-slate-50">
        <div className="container-custom">
          <div className="grid gap-12 lg:grid-cols-2 items-start">
            <div>
              <h2 className="mb-6">Warum zu Top Mobile wechseln?</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Bei Top Mobile erhalten Sie mehr als nur einen neuen Vertrag. Wir nehmen uns Zeit für Sie,
                  vergleichen transparent die Angebote unserer Partner und finden gemeinsam die beste Lösung.
                </p>
                <p>
                  <strong className="text-foreground">Persönliche Betreuung:</strong> Ein fester Ansprechpartner,
                  der Sie kennt und Ihnen weiterhilft – auch nach dem Vertragsabschluss.
                </p>
                <p>
                  <strong className="text-foreground">Sofort-Einrichtung:</strong> Sie verlassen unseren Shop mit
                  einem komplett eingerichteten Gerät und müssen sich um nichts kümmern.
                </p>
                <p>
                  <strong className="text-foreground">Faire Konditionen:</strong> Keine versteckten Kosten,
                  transparente Preise und ehrliche Beratung zu allen Optionen.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h3 className="text-2xl font-semibold mb-6">Beratung anfragen</h3>
              <LeadForm type="b2c" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
