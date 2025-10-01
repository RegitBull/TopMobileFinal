import { Metadata } from 'next';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Smartphone, Wifi, Building2, Users } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Angebote',
  description: 'Aktuelle Angebote für Mobilfunk, Internet und Geschäftslösungen von Top Mobile.',
};

export default function AngebotePage() {
  const offers = [
    {
      id: 1,
      title: 'Smartphone-Bundles',
      description: 'Attraktive Kombinationen aus aktuellen Smartphones und passenden Tarifen. Finanzierung möglich.',
      category: 'b2c',
      badge: 'Aktion',
      icon: Smartphone,
    },
    {
      id: 2,
      title: 'Highspeed-Internet für Zuhause',
      description: 'DSL, Kabel oder Glasfaser – wir prüfen die Verfügbarkeit und finden den besten Tarif für Ihre Adresse.',
      category: 'b2c',
      badge: null,
      icon: Wifi,
    },
    {
      id: 3,
      title: 'Business-Rahmenverträge',
      description: 'Maßgeschneiderte Konditionen für Unternehmen ab 10 SIM-Karten. Zentrale Verwaltung und Sammelrechnung.',
      category: 'b2b',
      badge: 'Beliebt',
      icon: Building2,
    },
    {
      id: 4,
      title: 'Mobilfunk-Flatrates',
      description: 'Unbegrenzt telefonieren und surfen. Verschiedene Datenvolumen und Netze zur Auswahl.',
      category: 'b2c',
      badge: null,
      icon: Smartphone,
    },
    {
      id: 5,
      title: 'Firmen-Internet & TK-Anlagen',
      description: 'Professionelle Lösungen für Geschäftsstandorte. Von der Planung über Installation bis zur Wartung.',
      category: 'b2b',
      badge: null,
      icon: Building2,
    },
    {
      id: 6,
      title: 'MDM & Flottenmanagement',
      description: 'Zentrale Verwaltung aller Firmengeräte. Sicherheit, Updates und App-Verteilung aus einer Hand.',
      category: 'b2b',
      badge: 'Neu',
      icon: Users,
    },
  ];

  return (
    <>
      <section className="bg-gradient-to-br from-brand-primary to-slate-800 text-white py-16 lg:py-20">
        <div className="container-custom">
          <div className="max-w-3xl">
            <h1 className="mb-6">Unsere Angebote</h1>
            <p className="text-xl text-white/90 leading-relaxed">
              Entdecken Sie unsere aktuellen Angebote für Privat- und Geschäftskunden.
              Alle Angebote sind unverbindlich und können individuell angepasst werden.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="container-custom">
          <div className="mb-12">
            <h2 className="text-center mb-4">Privatkunden-Angebote</h2>
            <p className="text-center text-muted-foreground max-w-2xl mx-auto">
              Individuelle Lösungen für Ihren persönlichen Bedarf
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mb-16">
            {offers
              .filter((offer) => offer.category === 'b2c')
              .map((offer) => (
                <Card key={offer.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    {offer.badge && (
                      <Badge className="w-fit mb-2" variant="secondary">
                        {offer.badge}
                      </Badge>
                    )}
                    <offer.icon className="h-10 w-10 text-brand-accent mb-3" />
                    <CardTitle className="text-xl">{offer.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <CardDescription className="leading-relaxed">
                      {offer.description}
                    </CardDescription>
                    <Button asChild variant="outline" className="w-full">
                      <Link href="/kontakt">
                        Mehr erfahren
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
          </div>

          <div className="mb-12">
            <h2 className="text-center mb-4">Geschäftskunden-Angebote</h2>
            <p className="text-center text-muted-foreground max-w-2xl mx-auto">
              Professionelle Lösungen für Ihr Unternehmen
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {offers
              .filter((offer) => offer.category === 'b2b')
              .map((offer) => (
                <Card key={offer.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    {offer.badge && (
                      <Badge className="w-fit mb-2" variant="secondary">
                        {offer.badge}
                      </Badge>
                    )}
                    <offer.icon className="h-10 w-10 text-brand-accent mb-3" />
                    <CardTitle className="text-xl">{offer.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <CardDescription className="leading-relaxed">
                      {offer.description}
                    </CardDescription>
                    <Button asChild variant="outline" className="w-full">
                      <Link href="/kontakt">
                        Mehr erfahren
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-slate-50">
        <div className="container-custom text-center">
          <h2 className="mb-6">Individuelle Beratung gewünscht?</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Lassen Sie sich persönlich beraten und finden Sie das perfekte Angebot für Ihre Anforderungen.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild>
              <Link href="/termin">Termin vereinbaren</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/kontakt">Kontakt aufnehmen</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
