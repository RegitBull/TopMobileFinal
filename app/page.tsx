import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Phone, Wifi, Users, Award, CircleCheck as CheckCircle, ArrowRight, Building2, Smartphone, Globe, Zap, MessageCircle, TrendingDown, Star, Shield } from 'lucide-react';

export default function Home() {
  return (
    <>
      <section className="relative bg-gradient-to-br from-brand-primary via-brand-primary to-slate-800 text-white">
        <div className="container-custom py-20 lg:py-32">
          <div className="max-w-3xl">
            <h1 className="mb-6">
              Mobilfunk & Internet – Lösungen, die einfach passen
            </h1>
            <p className="text-xl mb-8 text-white/90 leading-relaxed">
              Individuelle Tarife, starke Partner, persönlicher Service – für Privat und Unternehmen.
              Transparente Beratung ohne versteckte Kosten.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" variant="secondary" asChild>
                <Link href="/termin">
                  Termin vereinbaren
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="bg-white/10 border-white/20 text-white hover:bg-white hover:text-brand-primary">
                <Link href="/kontakt">Rückruf anfordern</Link>
              </Button>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 mt-6">
              <Button size="lg" variant="outline" asChild className="bg-white/10 border-white/20 text-white hover:bg-white hover:text-brand-primary">
                <a href="tel:08944429184">
                  <Phone className="mr-2 h-5 w-5" />
                  Jetzt anrufen
                </a>
              </Button>
              <Button size="lg" variant="outline" asChild className="bg-[#25D366]/20 border-[#25D366]/40 text-white hover:bg-[#25D366] hover:border-[#25D366]">
                <a href="https://wa.me/08944429184" target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="mr-2 h-5 w-5" />
                  Per WhatsApp erreichen
                </a>
              </Button>
            </div>

            <div className="mt-12 flex flex-wrap gap-8 text-sm">
              <div className="flex items-center gap-2">
                <Award className="h-5 w-5 text-brand-accent" />
                <span>25+ Jahre Erfahrung</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5 text-brand-accent" />
                <span>&gt;1.000 Stamm- & Firmenkunden</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-white border-y border-slate-200">
        <div className="container-custom">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            <div className="text-center">
              <div className="flex items-center justify-center gap-2 mb-2">
                <TrendingDown className="h-8 w-8 text-brand-accent" />
              </div>
              <div className="text-3xl font-bold text-brand-primary mb-1">bis 40%</div>
              <div className="text-sm text-muted-foreground">Durchschnittliche Einsparung</div>
            </div>

            <div className="text-center">
              <div className="flex items-center justify-center gap-2 mb-2">
                <Users className="h-8 w-8 text-brand-accent" />
              </div>
              <div className="text-3xl font-bold text-brand-primary mb-1">1.000+</div>
              <div className="text-sm text-muted-foreground">Zufriedene Firmenkunden</div>
            </div>

            <div className="text-center">
              <div className="flex items-center justify-center gap-2 mb-2">
                <Award className="h-8 w-8 text-brand-accent" />
              </div>
              <div className="text-3xl font-bold text-brand-primary mb-1">25+ Jahre</div>
              <div className="text-sm text-muted-foreground">Persönliche Betreuung</div>
            </div>

            <div className="text-center">
              <div className="flex items-center justify-center gap-2 mb-2">
                <Star className="h-8 w-8 text-brand-accent" />
              </div>
              <div className="text-3xl font-bold text-brand-primary mb-1">4.8 / 5.0</div>
              <div className="text-sm text-muted-foreground">Google Bewertungen</div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-slate-50">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="mb-4">Ihre Vorteile mit Top Mobile</h2>
            <p className="text-lg text-muted-foreground">
              Individuelle Lösungen für Privat- und Geschäftskunden in München und deutschlandweit
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader>
                <Zap className="h-10 w-10 text-brand-accent mb-3" />
                <CardTitle className="text-xl">Schnelle Umstellung</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="leading-relaxed">
                  Schnelle Umstellung & Sofort-Einrichtung – wir kümmern uns um alles.
                </CardDescription>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CheckCircle className="h-10 w-10 text-brand-accent mb-3" />
                <CardTitle className="text-xl">Transparente Kosten</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="leading-relaxed">
                  Transparente Kosten & persönliche Betreuung – keine versteckten Gebühren.
                </CardDescription>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Building2 className="h-10 w-10 text-brand-accent mb-3" />
                <CardTitle className="text-xl">Business-Konditionen</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="leading-relaxed">
                  Business-Sonderkonditionen & Rahmenverträge für Unternehmen jeder Größe.
                </CardDescription>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Users className="h-10 w-10 text-brand-accent mb-3" />
                <CardTitle className="text-xl">Deutschlandweit</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="leading-relaxed">
                  &gt;1.000 Kunden deutschlandweit vertrauen auf unseren Service.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="mb-4">Unsere Leistungen</h2>
            <p className="text-lg text-muted-foreground">
              Ob Privat oder Geschäftlich – wir haben die passende Lösung für Sie
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            <Card className="border-2 hover:border-brand-accent transition-colors">
              <CardHeader>
                <Smartphone className="h-12 w-12 text-brand-accent mb-3" />
                <CardTitle className="text-2xl">Privatkunden</CardTitle>
                <CardDescription className="text-base">
                  Individuelle Mobilfunk- & Internetlösungen für Ihre persönlichen Bedürfnisse
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-brand-accent flex-shrink-0 mt-0.5" />
                    <span>Smartphone-Verkauf & Tarifberatung</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-brand-accent flex-shrink-0 mt-0.5" />
                    <span>Festnetz & Internet (DSL/Glasfaser)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-brand-accent flex-shrink-0 mt-0.5" />
                    <span>eSIM & Rufnummernmitnahme</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-brand-accent flex-shrink-0 mt-0.5" />
                    <span>Zubehör & Sofort-Einrichtung</span>
                  </li>
                </ul>
                <Button asChild className="w-full mt-4">
                  <Link href="/privatkunden">
                    Mehr erfahren
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-brand-accent transition-colors">
              <CardHeader>
                <Building2 className="h-12 w-12 text-brand-accent mb-3" />
                <CardTitle className="text-2xl">Geschäftskunden</CardTitle>
                <CardDescription className="text-base">
                  Professionelle Lösungen für Unternehmen, Kanzleien & Gewerbetreibende
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-brand-accent flex-shrink-0 mt-0.5" />
                    <span>Rahmenverträge & Flottenmanagement</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-brand-accent flex-shrink-0 mt-0.5" />
                    <span>MDM & eSIM-Gerätemanagement</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-brand-accent flex-shrink-0 mt-0.5" />
                    <span>Standortvernetzung & SD-WAN</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-brand-accent flex-shrink-0 mt-0.5" />
                    <span>TK-Anlagen & EU/Non-EU Roaming</span>
                  </li>
                </ul>
                <Button asChild className="w-full mt-4">
                  <Link href="/geschaeftskunden">
                    Mehr erfahren
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="mb-4">Erfolgsgeschichten unserer Kunden</h2>
            <p className="text-lg text-muted-foreground">
              Echte Ergebnisse von Unternehmen, die auf unsere persönliche Betreuung setzen
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Badge className="w-fit mb-2" variant="secondary">Logistik</Badge>
                <CardTitle className="text-xl">180 Mitarbeiter</CardTitle>
                <CardDescription>Internationales Logistikunternehmen</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm font-semibold text-foreground mb-2">Problem:</p>
                  <p className="text-sm text-muted-foreground">
                    Verträge seit 2020 unverändert, hohe Kosten für Non-EU Roaming, keine zentrale Verwaltung
                  </p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground mb-2">Lösung:</p>
                  <p className="text-sm text-muted-foreground">
                    Rahmenvertrag mit optimierten Roaming-Paketen, MDM-Integration, zentrale Sammelrechnung
                  </p>
                </div>
                <div className="pt-2 border-t">
                  <div className="flex items-center gap-2 text-brand-accent font-bold">
                    <TrendingDown className="h-5 w-5" />
                    <span className="text-2xl">35%</span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">Kosteneinsparung seit 2023</p>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Badge className="w-fit mb-2" variant="secondary">Rechtswesen</Badge>
                <CardTitle className="text-xl">45 Mitarbeiter</CardTitle>
                <CardDescription>Rechtsanwaltskanzlei</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm font-semibold text-foreground mb-2">Problem:</p>
                  <p className="text-sm text-muted-foreground">
                    Einzelverträge für alle Mitarbeiter, unterschiedliche Konditionen, hoher Verwaltungsaufwand
                  </p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground mb-2">Lösung:</p>
                  <p className="text-sm text-muted-foreground">
                    Einheitlicher Rahmenvertrag, DSGVO-konforme Geräteverwaltung, persönlicher Ansprechpartner
                  </p>
                </div>
                <div className="pt-2 border-t">
                  <div className="flex items-center gap-2 text-brand-accent font-bold">
                    <TrendingDown className="h-5 w-5" />
                    <span className="text-2xl">42%</span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">Kosteneinsparung + Zeitersparnis</p>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Badge className="w-fit mb-2" variant="secondary">Handwerk</Badge>
                <CardTitle className="text-xl">28 Mitarbeiter</CardTitle>
                <CardDescription>Handwerksbetrieb</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm font-semibold text-foreground mb-2">Problem:</p>
                  <p className="text-sm text-muted-foreground">
                    Altverträge aus 2018, unzureichendes Datenvolumen, keine Unterstützung vom Großanbieter
                  </p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground mb-2">Lösung:</p>
                  <p className="text-sm text-muted-foreground">
                    Moderne Tarife mit mehr Datenvolumen, günstigere Konditionen, quartalsweise Vertragsoptimierung
                  </p>
                </div>
                <div className="pt-2 border-t">
                  <div className="flex items-center gap-2 text-brand-accent font-bold">
                    <TrendingDown className="h-5 w-5" />
                    <span className="text-2xl">38%</span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">Kosteneinsparung bei mehr Leistung</p>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-12">
            <Button asChild size="lg">
              <Link href="/referenzen">
                Weitere Erfolgsgeschichten
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-slate-50">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="mb-4">So arbeiten wir</h2>
            <p className="text-lg text-muted-foreground">
              Einfach, transparent und persönlich – in drei Schritten zu Ihrer Lösung
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            <div className="text-center">
              <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-brand-accent text-white text-2xl font-bold mb-4">
                1
              </div>
              <h3 className="text-xl mb-3">Bedarf klären</h3>
              <p className="text-muted-foreground leading-relaxed">
                In einem persönlichen Gespräch ermitteln wir Ihre individuellen Anforderungen und Wünsche.
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-brand-accent text-white text-2xl font-bold mb-4">
                2
              </div>
              <h3 className="text-xl mb-3">Optionen vergleichen</h3>
              <p className="text-muted-foreground leading-relaxed">
                Wir präsentieren Ihnen passende Lösungen unserer Partner und vergleichen transparent die Konditionen.
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-brand-accent text-white text-2xl font-bold mb-4">
                3
              </div>
              <h3 className="text-xl mb-3">Einrichtung & Support</h3>
              <p className="text-muted-foreground leading-relaxed">
                Wir übernehmen die komplette Einrichtung und stehen Ihnen auch danach als Ansprechpartner zur Seite.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-white">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="mb-4">Was unsere Kunden sagen</h2>
            <p className="text-lg text-muted-foreground">
              Über 1.000 zufriedene Kunden vertrauen auf unseren persönlichen Service
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <a
              href="https://g.page/r/CSSS-fJlPfc9EBM/review"
              target="_blank"
              rel="noopener noreferrer"
              className="block"
            >
              <Card className="border-2 hover:border-brand-accent transition-all hover:shadow-xl">
                <CardContent className="p-8">
                  <div className="flex flex-col md:flex-row items-center gap-6">
                    <div className="flex-shrink-0">
                      <div className="bg-brand-accent/10 rounded-full p-6">
                        <Star className="h-16 w-16 text-brand-accent fill-brand-accent" />
                      </div>
                    </div>
                    <div className="flex-1 text-center md:text-left">
                      <div className="flex items-center justify-center md:justify-start gap-1 mb-3">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="h-6 w-6 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                      <div className="text-4xl font-bold text-brand-primary mb-2">4.8 / 5.0</div>
                      <p className="text-lg text-muted-foreground mb-3">
                        Basierend auf Google Bewertungen
                      </p>
                      <p className="text-sm text-muted-foreground">
                        "Persönliche Beratung und faire Konditionen – genau das, was man von einem lokalen Anbieter erwartet."
                      </p>
                    </div>
                    <div className="flex-shrink-0">
                      <Button variant="outline" size="lg">
                        Bewertungen lesen
                        <ArrowRight className="ml-2 h-5 w-5" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </a>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-slate-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="mb-4">Starke Partner für beste Lösungen</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Wir arbeiten ausschließlich mit führenden Anbietern zusammen, um Ihnen die besten Tarife und Services zu bieten.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 mb-8">
            <Card className="p-6 flex flex-col items-center text-center hover:shadow-xl transition-all bg-white border-slate-200">
              <div className="mb-4 h-16 flex items-center justify-center">
                <Image
                  src="/Vodafone_icon.svg"
                  alt="Vodafone"
                  width={100}
                  height={64}
                  className="h-16 w-auto object-contain"
                />
              </div>
              <h3 className="font-bold text-lg mb-2">Vodafone</h3>
              <p className="text-sm text-muted-foreground mb-3">
                Deutschlands größtes Mobilfunknetz
              </p>
              <div className="mt-auto space-y-1.5">
                <Badge variant="default" className="text-xs bg-[#E60000] hover:bg-[#E60000]/90">
                  Platinum Partner
                </Badge>
                <p className="text-xs text-muted-foreground font-medium">
                  Seit 25 Jahren
                </p>
              </div>
            </Card>

            <Card className="p-6 flex flex-col items-center text-center hover:shadow-xl transition-all bg-white border-slate-200">
              <div className="mb-4 h-16 flex items-center justify-center">
                <Image
                  src="/mnet_logo@2x.png"
                  alt="M-net"
                  width={120}
                  height={64}
                  className="h-12 w-auto object-contain"
                />
              </div>
              <h3 className="font-bold text-lg mb-2">M-net</h3>
              <p className="text-sm text-muted-foreground mb-3">
                Regionaler Glasfaser-Spezialist
              </p>
              <div className="mt-auto">
                <Badge variant="secondary" className="text-xs">
                  Autorisierter Vertriebspartner
                </Badge>
              </div>
            </Card>

            <Card className="p-6 flex flex-col items-center text-center hover:shadow-xl transition-all bg-white border-slate-200">
              <div className="mb-4 h-16 flex items-center justify-center">
                <Image
                  src="/pyur-logo.jpg"
                  alt="PYUR"
                  width={120}
                  height={64}
                  className="h-12 w-auto object-contain"
                />
              </div>
              <h3 className="font-bold text-lg mb-2">PYUR</h3>
              <p className="text-sm text-muted-foreground mb-3">
                Internet & TV über Kabel
              </p>
              <div className="mt-auto">
                <Badge variant="secondary" className="text-xs">
                  Autorisierter Vertriebspartner
                </Badge>
              </div>
            </Card>

            <Card className="p-6 flex flex-col items-center text-center hover:shadow-xl transition-all bg-white border-slate-200">
              <div className="mb-4 h-16 flex items-center justify-center">
                <Image
                  src="/telekom_carrier.svg"
                  alt="Telekom"
                  width={100}
                  height={64}
                  className="h-16 w-auto object-contain"
                />
              </div>
              <h3 className="font-bold text-lg mb-2">Telekom</h3>
              <p className="text-sm text-muted-foreground mb-3">
                Deutschlands führender Telekommunikationsanbieter
              </p>
              <div className="mt-auto">
                <Badge variant="secondary" className="text-xs">
                  Autorisierter Vertriebspartner
                </Badge>
              </div>
            </Card>

            <Card className="p-6 flex flex-col items-center text-center hover:shadow-xl transition-all bg-white border-slate-200">
              <div className="mb-4 h-16 flex items-center justify-center">
                <div className="text-4xl font-bold text-[#0066B3]">
                  O<sub className="text-2xl">2</sub>
                </div>
              </div>
              <h3 className="font-bold text-lg mb-2">O2 Business</h3>
              <p className="text-sm text-muted-foreground mb-3">
                Geschäftslösungen für Unternehmen
              </p>
              <div className="mt-auto">
                <Badge variant="secondary" className="text-xs">
                  Autorisierter Vertriebspartner
                </Badge>
              </div>
            </Card>
          </div>

          <p className="text-center text-sm text-muted-foreground italic">
            Marken und Logos sind Eigentum der jeweiligen Rechteinhaber. Wir sind autorisierte Vertriebspartner.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-brand-primary text-white">
        <div className="container-custom text-center">
          <h2 className="mb-6">Bereit für Ihre individuelle Lösung?</h2>
          <p className="text-xl mb-8 text-white/90 max-w-2xl mx-auto leading-relaxed">
            Vereinbaren Sie jetzt einen unverbindlichen Beratungstermin oder fordern Sie einen Rückruf an.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild>
              <Link href="/termin">
                Termin vereinbaren
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="bg-white/10 border-white/20 text-white hover:bg-white hover:text-brand-primary">
              <Link href="/kontakt">Rückruf anfordern</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
