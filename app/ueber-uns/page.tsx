import { Metadata } from 'next';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Award, Users, MapPin, Heart } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Über uns',
  description: 'Über 25 Jahre Erfahrung in Mobilfunk & Internet. Lernen Sie unser Team und unsere Werte kennen.',
};

export default function UeberUnsPage() {
  const team = [
    {
      name: 'Ömer Su',
      role: 'Geschäftsführer',
      description: 'Verantwortlich für die Gesamtleitung, den Ausbau des Privatkundengeschäfts und die langfristige strategische Entwicklung des Unternehmens.',
    },
    {
      name: 'Philipp Berg',
      role: 'Strategischer Leiter & Ansprechpartner Geschäftskunden/Enterprise',
      description: 'Gesamtverantwortung und Koordination aller Bereiche. Direkter Ansprechpartner für individuelle Unternehmenslösungen wie Rahmenverträge, MDM und Standortvernetzung.',
    },
    {
      name: 'Emre Yildirim',
      role: 'Auszubildender & Backoffice-Support',
      description: 'Vollwertiges Teammitglied mit Fokus auf Backoffice-Prozesse und engagierter Service für Privatkunden.',
    },
  ];

  const values = [
    {
      icon: Heart,
      title: 'Transparenz',
      description: 'Ehrliche Beratung ohne versteckte Kosten. Wir zeigen Ihnen alle Optionen und helfen bei der besten Entscheidung.',
    },
    {
      icon: Users,
      title: 'Persönliche Erreichbarkeit',
      description: 'Kein Callcenter, sondern echte Menschen. Ihre Ansprechpartner kennen Sie und Ihre Anforderungen.',
    },
    {
      icon: Award,
      title: 'Fairness',
      description: 'Langfristige Kundenbeziehungen statt schneller Abschlüsse. Ihr Erfolg ist unser Erfolg.',
    },
    {
      icon: MapPin,
      title: 'Schnelle Umsetzung',
      description: 'Kurze Wege, schnelle Entscheidungen. Wir setzen Projekte zügig und zuverlässig um.',
    },
  ];

  return (
    <>
      <section className="bg-gradient-to-br from-brand-primary to-slate-800 text-white py-16 lg:py-20">
        <div className="container-custom">
          <div className="max-w-3xl">
            <h1 className="mb-6">Über Top Mobile</h1>
            <p className="text-xl text-white/90 leading-relaxed">
              Seit über 25 Jahren Ihr zuverlässiger Partner für Mobilfunk und Internet in München –
              mit persönlicher Beratung und deutschlandweitem Service.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="container-custom max-w-4xl">
          <div className="prose prose-lg max-w-none">
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              Top Mobile ist Ihr erfahrener Partner für individuelle Mobilfunk- und Internetlösungen.
              Mit über 25 Jahren Expertise und mehr als 1.000 Stamm- und Firmenkunden deutschlandweit
              verbinden wir persönliche Beratung mit professionellem Service.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              Unser Shop in München-Haidhausen ist Ihr Anlaufpunkt für alle Fragen rund um Mobilfunk,
              Internet und Festnetz. Wir arbeiten mit führenden Partnern wie Vodafone, M-net und PYUR
              zusammen und finden für jeden Bedarf die passende Lösung – transparent, fair und unkompliziert.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Ob Privatperson oder Unternehmen: Wir nehmen uns Zeit für Sie, vergleichen die Angebote
              und begleiten Sie vom ersten Gespräch über die Einrichtung bis zur laufenden Betreuung.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-slate-50">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="mb-4">Unser Team</h2>
            <p className="text-lg text-muted-foreground">
              Lernen Sie die Menschen hinter Top Mobile kennen
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3 max-w-5xl mx-auto">
            {team.map((member) => (
              <Card key={member.name}>
                <CardHeader>
                  <CardTitle className="text-xl">{member.name}</CardTitle>
                  <CardDescription className="font-semibold text-brand-accent">
                    {member.role}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {member.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="mb-4">Unsere Werte</h2>
            <p className="text-lg text-muted-foreground">
              Was uns antreibt und wie wir arbeiten
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <div key={value.title} className="text-center">
                <value.icon className="h-12 w-12 text-brand-accent mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-slate-50">
        <div className="container-custom max-w-4xl">
          <div className="text-center mb-8">
            <h2 className="mb-4">Unser Standort</h2>
            <p className="text-lg text-muted-foreground">
              Besuchen Sie uns in München-Haidhausen
            </p>
          </div>

          <Card>
            <CardContent className="p-8">
              <div className="grid gap-8 md:grid-cols-2">
                <div>
                  <h3 className="text-xl font-semibold mb-4">Top Mobile GmbH</h3>
                  <div className="space-y-3 text-muted-foreground">
                    <p className="flex items-start gap-2">
                      <MapPin className="h-5 w-5 flex-shrink-0 mt-0.5" />
                      <span>
                        Innere Wiener Straße 54<br />
                        81667 München
                      </span>
                    </p>
                    <p>
                      <strong className="text-foreground">Öffnungszeiten:</strong><br />
                      Mo–Fr: 10:00–18:00 Uhr<br />
                      <span className="text-sm">Termine nach Vereinbarung</span>
                    </p>
                  </div>
                </div>

                <div className="prose prose-sm max-w-none text-muted-foreground leading-relaxed">
                  <p>
                    Unser Shop befindet sich im lebendigen Stadtteil Haidhausen, zentral gelegen
                    und gut mit öffentlichen Verkehrsmitteln erreichbar. Parkplätze finden Sie
                    in der Umgebung.
                  </p>
                  <p>
                    Gerne vereinbaren wir mit Ihnen auch einen Termin außerhalb der regulären
                    Öffnungszeiten – sprechen Sie uns einfach an.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </>
  );
}
