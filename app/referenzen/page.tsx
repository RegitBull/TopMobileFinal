import { Metadata } from 'next';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { TrendingDown, ArrowRight, Building2 } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Referenzen & Erfolgsgeschichten',
  description: 'Erfahren Sie, wie Unternehmen durch persönliche Betreuung und proaktive Vertragsoptimierung bis zu 40% sparen.',
};

export default function ReferenzenPage() {
  const caseStudies = [
    {
      id: 1,
      industry: 'Logistik',
      badge: 'Logistik',
      employees: '180 Mitarbeiter',
      companyType: 'Internationales Logistikunternehmen',
      problem: 'Verträge seit 2020 unverändert, hohe Kosten für Non-EU Roaming in Osteuropa und Türkei, keine zentrale Verwaltung der 180 SIM-Karten, unterschiedliche Konditionen je nach Vertragsabschluss.',
      solution: 'Umstellung auf einheitlichen Rahmenvertrag mit optimierten Roaming-Paketen für Osteuropa und Non-EU-Länder. Integration eines MDM-Systems für zentrale Geräteverwaltung. Einführung einer Sammelrechnung für bessere Kostentransparenz.',
      result: '35% Kosteneinsparung im ersten Jahr',
      savings: '35%',
      year: '2023',
      additionalBenefits: [
        'Reduzierung des administrativen Aufwands um 70%',
        'Quartalsweise Vertragsoptimierung durch persönlichen Ansprechpartner',
        'Keine Roaming-Kostenfallen mehr durch optimierte Tarife',
      ],
    },
    {
      id: 2,
      industry: 'Rechtswesen',
      badge: 'Rechtswesen',
      employees: '45 Mitarbeiter',
      companyType: 'Rechtsanwaltskanzlei mit 3 Standorten',
      problem: 'Einzelverträge für alle Mitarbeiter seit 2019, unterschiedliche Provider und Konditionen, hoher interner Verwaltungsaufwand, keine DSGVO-konforme zentrale Geräteverwaltung.',
      solution: 'Konsolidierung aller Verträge in einem einheitlichen Rahmenvertrag. Implementierung DSGVO-konformer MDM-Lösung für alle Geräte. Schulung der IT-Verantwortlichen. Philipp Berg als direkter Ansprechpartner für alle drei Standorte.',
      result: '42% Kosteneinsparung + erhebliche Zeitersparnis',
      savings: '42%',
      year: '2024',
      additionalBenefits: [
        'DSGVO-Compliance durch professionelle Geräteverwaltung',
        'Einheitliche Konditionen an allen Standorten',
        'Schnelle Reaktionszeiten bei Problemen',
      ],
    },
    {
      id: 3,
      industry: 'Handwerk',
      badge: 'Handwerk',
      employees: '28 Mitarbeiter',
      companyType: 'Handwerksbetrieb',
      problem: 'Altverträge aus 2018 mit unzureichendem Datenvolumen, teure Zusatzkosten durch Datenüberschreitungen, keine Unterstützung vom Großanbieter bei Optimierungswünschen.',
      solution: 'Migration auf moderne Tarife mit deutlich mehr Datenvolumen zu günstigeren Konditionen. Einrichtung quartalsweiser Check-ups zur Vertragsoptimierung. Persönlicher Ansprechpartner für alle Anliegen.',
      result: '38% Kosteneinsparung bei deutlich mehr Leistung',
      savings: '38%',
      year: '2023',
      additionalBenefits: [
        'Dreimal mehr Datenvolumen als vorher',
        'Keine Überschreitungskosten mehr',
        'Proaktive Benachrichtigung bei besseren Tarifen',
      ],
    },
    {
      id: 4,
      industry: 'Handel',
      badge: 'Handel',
      employees: '95 Mitarbeiter',
      companyType: 'Einzelhandelskette mit 7 Filialen',
      problem: 'Verschiedene Mobilfunk- und Internetanbieter je Filiale, keine einheitliche Verwaltung, teure Altverträge, lange Vertragslaufzeiten ohne Optimierung.',
      solution: 'Schritt-für-Schritt Migration aller Standorte auf einheitliche Provider und Konditionen. Zentrale Sammelrechnung. Standortvernetzung für interne Kommunikation. Regelmäßige Tarifoptimierung.',
      result: '31% Kosteneinsparung über alle Standorte',
      savings: '31%',
      year: '2024',
      additionalBenefits: [
        'Vereinfachte Verwaltung durch zentrale Abrechnung',
        'Bessere interne Vernetzung zwischen Filialen',
        'Ein Ansprechpartner für alle technischen Fragen',
      ],
    },
    {
      id: 5,
      industry: 'IT-Dienstleister',
      badge: 'IT & Technologie',
      employees: '62 Mitarbeiter',
      companyType: 'IT-Systemhaus',
      problem: 'Hohe Kosten durch individuelle Premium-Tarife, keine Volumenrabatte trotz 62 SIM-Karten, wechselnde Ansprechpartner beim Provider, lange Reaktionszeiten.',
      solution: 'Verhandlung eines Rahmenvertrags mit Volumenrabatten. Einführung flexibler Tarife für unterschiedliche Nutzerprofile (Außendienst vs. Büro). Persönlicher Ansprechpartner mit IT-Verständnis.',
      result: '33% Kosteneinsparung bei gleichbleibender Leistung',
      savings: '33%',
      year: '2023',
      additionalBenefits: [
        'Flexible Tarifanpassungen je nach Bedarf',
        'Schnelle Problemlösung durch direkten Draht',
        'Proaktive Beratung zu neuen Technologien (eSIM, 5G)',
      ],
    },
    {
      id: 6,
      industry: 'Gesundheitswesen',
      badge: 'Gesundheitswesen',
      employees: '38 Mitarbeiter',
      companyType: 'Pflegedienst mit mobilem Team',
      problem: 'Verträge aus 2020, unzureichende Netzabdeckung in ländlichen Gebieten, hohe Kosten, keine Flexibilität bei Vertragsanpassungen.',
      solution: 'Wechsel zu Provider mit besserer Netzabdeckung im ländlichen Raum. Spezielle Tarife für mobile Pflegeteams. DSGVO-konforme Lösung für sensible Gesundheitsdaten. Schnelle Anpassungen bei Personalwechsel.',
      result: '36% Kosteneinsparung + bessere Netzqualität',
      savings: '36%',
      year: '2024',
      additionalBenefits: [
        'Deutlich verbesserte Erreichbarkeit im Außendienst',
        'DSGVO-Compliance bei sensiblen Daten',
        'Flexible Vertragsanpassungen bei Personalwechsel',
      ],
    },
  ];

  return (
    <>
      <section className="bg-gradient-to-br from-brand-primary to-slate-800 text-white py-16 lg:py-20">
        <div className="container-custom">
          <div className="max-w-3xl">
            <h1 className="mb-6">Referenzen & Erfolgsgeschichten</h1>
            <p className="text-xl text-white/90 leading-relaxed">
              Erfahren Sie, wie Unternehmen durch persönliche Betreuung und proaktive Vertragsoptimierung
              durchschnittlich 35-40% ihrer Telekommunikationskosten einsparen.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-slate-50">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="mb-4">Das verbindet alle diese Unternehmen</h2>
            <p className="text-lg text-muted-foreground">
              Sie alle haben erkannt: Großanbieter kümmern sich nicht um bestehende Verträge.
              Bei Top Mobile wird Ihr Unternehmen kontinuierlich betreut.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 mb-12">
            {caseStudies.map((study) => (
              <Card key={study.id} className="hover:shadow-lg transition-shadow flex flex-col">
                <CardHeader>
                  <Badge className="w-fit mb-2" variant="secondary">{study.badge}</Badge>
                  <CardTitle className="text-xl">{study.employees}</CardTitle>
                  <CardDescription>{study.companyType}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 flex-grow">
                  <div>
                    <p className="text-sm font-semibold text-foreground mb-2">Ausgangssituation:</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {study.problem}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground mb-2">Unsere Lösung:</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {study.solution}
                    </p>
                  </div>
                  <div className="pt-2 border-t">
                    <div className="flex items-center gap-2 text-brand-accent font-bold mb-2">
                      <TrendingDown className="h-5 w-5" />
                      <span className="text-2xl">{study.savings}</span>
                    </div>
                    <p className="text-sm font-semibold text-foreground mb-3">{study.result}</p>
                    <div className="space-y-1.5">
                      <p className="text-xs font-semibold text-foreground">Weitere Vorteile:</p>
                      <ul className="space-y-1">
                        {study.additionalBenefits.map((benefit, idx) => (
                          <li key={idx} className="text-xs text-muted-foreground flex items-start gap-1.5">
                            <span className="text-brand-accent mt-0.5">•</span>
                            <span>{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="mb-4">Der Unterschied liegt in der Betreuung</h2>
              <p className="text-lg text-muted-foreground">
                Was diese Erfolgsgeschichten gemeinsam haben
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              <Card>
                <CardHeader>
                  <Building2 className="h-10 w-10 text-brand-accent mb-3" />
                  <CardTitle className="text-lg">Proaktive Optimierung</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Wir prüfen quartalsweise alle Verträge und informieren Sie aktiv über Einsparpotenziale
                    – ohne dass Sie danach fragen müssen.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <Building2 className="h-10 w-10 text-brand-accent mb-3" />
                  <CardTitle className="text-lg">Persönlicher Ansprechpartner</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Philipp Berg ist Ihr direkter Kontakt für alle Fragen. Keine Warteschleifen,
                    keine wechselnden Ansprechpartner.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <Building2 className="h-10 w-10 text-brand-accent mb-3" />
                  <CardTitle className="text-lg">Langfristige Partnerschaft</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Wir denken langfristig. Ihre Zufriedenheit ist wichtiger als der schnelle Abschluss.
                    Das zeigen unsere langjährigen Kundenbeziehungen.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-brand-primary text-white">
        <div className="container-custom text-center">
          <h2 className="mb-6">Zahlen Sie auch zu viel?</h2>
          <p className="text-xl mb-8 text-white/90 max-w-2xl mx-auto leading-relaxed">
            Lassen Sie Ihre aktuellen Verträge kostenlos prüfen. Wir zeigen Ihnen Ihr Einsparpotenzial auf –
            unverbindlich und transparent.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild>
              <Link href="/kontakt">
                Kostenlose Vertragsanalyse anfordern
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="bg-white/10 border-white/20 text-white hover:bg-white hover:text-brand-primary">
              <Link href="/termin">Beratungstermin vereinbaren</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
