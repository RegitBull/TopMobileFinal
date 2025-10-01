import { Metadata } from 'next';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { LeadForm } from '@/components/forms/LeadForm';
import { Building2, Users, Network, Shield, Globe, FileText, Smartphone, Radio, X, Check, CircleAlert as AlertCircle, UserCheck, RefreshCw, TrendingDown } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Geschäftskunden',
  description: 'Professionelle Mobilfunk- & Internet-Lösungen für Unternehmen. Rahmenverträge, MDM, Standortvernetzung, TK-Anlagen & mehr.',
};

export default function GeschaeftskundenPage() {
  const services = [
    {
      icon: FileText,
      title: 'Rahmenverträge & Flottenmanagement',
      description: 'Einheitliche Konditionen für alle Mitarbeiter, Sammelrechnung und zentrale Verwaltung. Optimal für Multi-SIM-Lösungen und Firmenflotten.',
    },
    {
      icon: Smartphone,
      title: 'eSIM & Gerätemanagement',
      description: 'Moderne eSIM-Lösungen und professionelles Mobile Device Management (MDM) für sichere und effiziente Geräteverwaltung.',
    },
    {
      icon: Network,
      title: 'Standortvernetzung & SD-WAN',
      description: 'Verbinden Sie mehrere Standorte sicher und performant. Von einfacher Standleitung bis zur komplexen SD-WAN-Architektur.',
    },
    {
      icon: Radio,
      title: 'TK-Anlagen & SIP-Trunks',
      description: 'Moderne Telefonie-Lösungen für Ihr Unternehmen. Von Cloud-TK-Anlagen bis zu klassischen On-Premise-Systemen.',
    },
    {
      icon: Globe,
      title: 'EU/Non-EU Roaming',
      description: 'Optimierte Roaming-Lösungen für Mitarbeiter im Außendienst – auch außerhalb der EU. Transparente Kosten, keine Überraschungen.',
    },
    {
      icon: Shield,
      title: 'Lifecycle & Asset-Service',
      description: 'Professionelle Verwaltung Ihrer Hardware über den gesamten Lebenszyklus. Von der Beschaffung bis zur sicheren Entsorgung.',
    },
  ];

  const useCases = [
    {
      title: 'KMU & Mittelstand',
      description: 'Sie benötigen 10–100 SIM-Karten für Ihr Team? Wir richten Ihnen einen Rahmenvertrag ein, der Verwaltung vereinfacht und Kosten transparent hält.',
    },
    {
      title: 'Kanzleien & Büros',
      description: 'Festnetz, Internet und Mobilfunk aus einer Hand. Inklusive Rufnummernportierung und nahtloser Umstellung ohne Ausfall.',
    },
    {
      title: 'Bau & Logistik',
      description: 'Ihre Fahrer sind auch außerhalb der EU unterwegs? Wir konfigurieren Tarife mit Non-EU-Roaming-Optionen und vermeiden Kostenfallen.',
    },
  ];

  return (
    <>
      <section className="bg-gradient-to-br from-brand-primary to-slate-800 text-white py-16 lg:py-20">
        <div className="container-custom">
          <div className="max-w-3xl">
            <h1 className="mb-6">Geschäftskunden-Lösungen</h1>
            <p className="text-xl text-white/90 leading-relaxed">
              Professionelle Mobilfunk- und Internetlösungen für Unternehmen jeder Größe.
              Von der Einzellösung bis zum deutschlandweiten Rahmenvertrag.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-slate-50">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="mb-4">Das Problem mit Großanbietern</h2>
            <p className="text-lg text-muted-foreground">
              Viele Unternehmen zahlen Jahr für Jahr zu viel – weil niemand sich kümmert
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-2 max-w-5xl mx-auto">
            <Card className="border-2 border-red-200 bg-red-50/50">
              <CardHeader>
                <div className="flex items-center gap-2 mb-3">
                  <AlertCircle className="h-8 w-8 text-red-600" />
                  <CardTitle className="text-2xl text-red-900">Bei Großanbietern</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <X className="h-5 w-5 text-red-600 flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-red-900">Verträge laufen unoptimiert weiter – teilweise seit Jahren</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <X className="h-5 w-5 text-red-600 flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-red-900">Keine proaktive Beratung oder Tarifoptimierung</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <X className="h-5 w-5 text-red-600 flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-red-900">Callcenter-Warteschleifen statt persönlichem Ansprechpartner</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <X className="h-5 w-5 text-red-600 flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-red-900">Wechselnde Ansprechpartner ohne Kenntnis Ihrer Anforderungen</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <X className="h-5 w-5 text-red-600 flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-red-900">Sie müssen selbst neue Tarife suchen und vergleichen</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <X className="h-5 w-5 text-red-600 flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-red-900">Automatische Verlängerungen zu veralteten Konditionen</span>
                  </li>
                </ul>
                <div className="mt-6 p-4 bg-red-100 rounded-lg">
                  <p className="text-sm font-semibold text-red-900">Ergebnis:</p>
                  <p className="text-sm text-red-800 mt-1">
                    Unternehmen zahlen oft 30-40% mehr als nötig – Jahr für Jahr.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 border-green-200 bg-green-50/50">
              <CardHeader>
                <div className="flex items-center gap-2 mb-3">
                  <UserCheck className="h-8 w-8 text-green-600" />
                  <CardTitle className="text-2xl text-green-900">Bei Top Mobile</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-green-900">Quartalsweise Vertragsoptimierung – wir prüfen proaktiv</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-green-900">Persönlicher Ansprechpartner (Philipp Berg) kennt Ihr Unternehmen</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-green-900">Direkte Erreichbarkeit – keine Warteschleifen</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-green-900">Wir informieren Sie aktiv über bessere Tarife und Konditionen</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-green-900">Regelmäßige Check-ups ohne zusätzliche Anfrage Ihrerseits</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-green-900">Kontinuierliche Betreuung über die gesamte Vertragslaufzeit</span>
                  </li>
                </ul>
                <div className="mt-6 p-4 bg-green-100 rounded-lg">
                  <div className="flex items-center gap-2 mb-1">
                    <TrendingDown className="h-5 w-5 text-green-700" />
                    <p className="text-sm font-semibold text-green-900">Ergebnis:</p>
                  </div>
                  <p className="text-sm text-green-800">
                    Durchschnittlich 40% Kostenersparnis + Zeitersparnis durch aktive Betreuung.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-12 max-w-2xl mx-auto">
            <p className="text-lg text-muted-foreground mb-6">
              <strong className="text-foreground">Sie haben Wichtigeres zu tun</strong> als Tarife zu vergleichen.
              Wir übernehmen das für Sie – kontinuierlich und proaktiv.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="mb-4">Unsere Enterprise-Leistungen</h2>
            <p className="text-lg text-muted-foreground">
              Maßgeschneiderte Lösungen für moderne Unternehmen – sicher, skalierbar und effizient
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
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="mb-4">Typische Anwendungsfälle</h2>
            <p className="text-lg text-muted-foreground">
              So unterstützen wir Unternehmen aus verschiedenen Branchen
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {useCases.map((useCase) => (
              <Card key={useCase.title}>
                <CardHeader>
                  <Building2 className="h-10 w-10 text-brand-accent mb-3" />
                  <CardTitle className="text-xl">{useCase.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="leading-relaxed">
                    {useCase.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="container-custom">
          <div className="grid gap-12 lg:grid-cols-2 items-start">
            <div>
              <h2 className="mb-6">Ihr Partner für digitale Infrastruktur</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Mit über 25 Jahren Erfahrung und mehr als 1.000 Geschäftskunden deutschlandweit verstehen wir
                  die Herausforderungen moderner Unternehmen.
                </p>
                <p>
                  <strong className="text-foreground">Persönlicher Ansprechpartner:</strong> Philipp Berg ist
                  Ihr direkter Kontakt für alle Enterprise-Anfragen und koordiniert die Umsetzung individueller Lösungen.
                </p>
                <p>
                  <strong className="text-foreground">Deutschlandweite Betreuung:</strong> Auch bei mehreren
                  Standorten haben Sie einen zentralen Ansprechpartner und einheitliche Konditionen.
                </p>
                <p>
                  <strong className="text-foreground">Schnelle Umsetzung:</strong> Von der Analyse über das
                  Angebot bis zur Umstellung – wir arbeiten effizient und halten Sie stets informiert.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h3 className="text-2xl font-semibold mb-6">Geschäftskunden-Beratung anfragen</h3>
              <LeadForm type="b2b" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
