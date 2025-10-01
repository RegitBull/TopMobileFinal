import { Metadata } from 'next';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

export const metadata: Metadata = {
  title: 'Häufig gestellte Fragen (FAQ)',
  description: 'Antworten auf die häufigsten Fragen zu Mobilfunk, Internet, Tarifen und unseren Services.',
};

export default function FAQPage() {
  const faqs = [
    {
      question: 'Kann ich meine Rufnummer mitnehmen?',
      answer: 'Ja, selbstverständlich. Wir übernehmen die komplette Portierung Ihrer bestehenden Rufnummer zu Ihrem neuen Anbieter. Der Vorgang dauert in der Regel 1-2 Wochen und erfolgt nahtlos ohne Ausfallzeiten.',
      category: 'b2c',
    },
    {
      question: 'Was bringt mir eine Vertragsverlängerung im Shop?',
      answer: 'Bei einer Verlängerung in unserem Shop erhalten Sie persönliche Betreuung, können sich verschiedene Geräte direkt ansehen und mitnehmen, bekommen eine Sofort-Einrichtung und haben danach einen direkten Ansprechpartner vor Ort. Außerdem können wir oft exklusive Shop-Konditionen anbieten.',
      category: 'b2c',
    },
    {
      question: 'Bieten Sie Finanzierung oder Leasing für Geräte an?',
      answer: 'Ja, wir bieten verschiedene Finanzierungs- und Leasing-Modelle an – sowohl für Privatkunden als auch für Geschäftskunden. Sprechen Sie uns einfach darauf an, wir finden eine passende Lösung.',
      category: 'b2c',
    },
    {
      question: 'Welche Unterlagen brauche ich für einen Vertragsabschluss?',
      answer: 'Für Privatkunden: einen gültigen Personalausweis oder Reisepass, Ihre Bankverbindung und gegebenenfalls Ihren aktuellen Vertrag (bei Rufnummernmitnahme). Geschäftskunden benötigen zusätzlich einen Handelsregisterauszug oder Gewerbeschein.',
      category: 'b2c',
    },
    {
      question: 'Wie schnell bekomme ich Internet zuhause?',
      answer: 'Das hängt von der Verfügbarkeit und der gewählten Anschlussart ab. Bei vorhandenen DSL- oder Kabel-Anschlüssen oft binnen weniger Tage. Bei Glasfaser-Neuanschlüssen kann es 2-6 Wochen dauern. Wir prüfen die Verfügbarkeit an Ihrer Adresse und informieren Sie transparent über die Zeitschiene.',
      category: 'b2c',
    },
    {
      question: 'Haben Sie auch Zubehör und Router im Shop?',
      answer: 'Ja, wir führen eine große Auswahl an Zubehör: Schutzhüllen, Displayschutz, Ladekabel, Powerbanks, Router und mehr. Sie können alles direkt mitnehmen und bei Bedarf auch gleich einrichten lassen.',
      category: 'b2c',
    },
    {
      question: 'Welche Vorteile bietet ein Rahmenvertrag?',
      answer: 'Ein Rahmenvertrag bietet einheitliche Konditionen für alle Mitarbeiter, eine zentrale Sammelrechnung, einfache Verwaltung über ein Online-Portal, Sonderkonditionen bei größeren Abnahmemengen und einen festen Ansprechpartner für alle Belange.',
      category: 'b2b',
    },
    {
      question: 'Betreuen Sie auch Unternehmen mit mehreren Standorten?',
      answer: 'Ja, wir betreuen Unternehmen deutschlandweit – auch mit mehreren Standorten. Sie haben dabei einen zentralen Ansprechpartner, einheitliche Konditionen und können alle Standorte bequem über eine Sammelrechnung verwalten.',
      category: 'b2b',
    },
    {
      question: 'Unterstützen Sie Mobile Device Management (MDM)?',
      answer: 'Ja, wir beraten Sie umfassend zu MDM-Lösungen und unterstützen bei der Implementierung. Damit können Sie Firmengeräte zentral verwalten, Sicherheitsrichtlinien durchsetzen und Apps remote installieren oder löschen.',
      category: 'b2b',
    },
    {
      question: 'Wie läuft eine Umstellung für Firmenkunden ab?',
      answer: 'Der Ablauf ist klar strukturiert: 1) Bedarfsanalyse und Bestandsaufnahme, 2) Individuelles Angebot mit transparenten Kosten, 3) Abstimmung der Umstellungstermine, 4) Koordinierte Umstellung mit minimalem Aufwand für Sie, 5) Laufende Betreuung durch Ihren persönlichen Ansprechpartner.',
      category: 'b2b',
    },
    {
      question: 'Bieten Sie auch internationale Roaming-Lösungen an?',
      answer: 'Ja, wir konfigurieren Tarife mit optimierten Roaming-Optionen – sowohl für die EU als auch für Länder außerhalb der EU. Besonders für Außendienst-Mitarbeiter oder internationale Teams eine wichtige Kostenkontrolle.',
      category: 'b2b',
    },
    {
      question: 'Haben wir bei Ihnen einen festen Ansprechpartner?',
      answer: 'Ja, definitiv. Für Geschäftskunden ist Philipp Berg Ihr direkter Ansprechpartner für alle strategischen und operativen Fragen. Er koordiniert alle Bereiche und sorgt dafür, dass Sie schnell und unkompliziert Unterstützung erhalten.',
      category: 'b2b',
    },
  ];

  return (
    <>
      <section className="bg-gradient-to-br from-brand-primary to-slate-800 text-white py-16 lg:py-20">
        <div className="container-custom">
          <div className="max-w-3xl">
            <h1 className="mb-6">Häufig gestellte Fragen</h1>
            <p className="text-xl text-white/90 leading-relaxed">
              Antworten auf die wichtigsten Fragen zu unseren Services, Tarifen und Abläufen.
              Nicht die passende Antwort gefunden? Sprechen Sie uns gerne direkt an.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="container-custom max-w-4xl">
          <div className="mb-12">
            <h2 className="text-center mb-4">Privatkunden</h2>
            <Accordion type="single" collapsible className="space-y-4">
              {faqs
                .filter((faq) => faq.category === 'b2c')
                .map((faq, index) => (
                  <AccordionItem
                    key={index}
                    value={`b2c-${index}`}
                    className="border rounded-lg px-6"
                  >
                    <AccordionTrigger className="text-left hover:no-underline">
                      <span className="font-semibold">{faq.question}</span>
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground leading-relaxed">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
            </Accordion>
          </div>

          <div>
            <h2 className="text-center mb-4">Geschäftskunden</h2>
            <Accordion type="single" collapsible className="space-y-4">
              {faqs
                .filter((faq) => faq.category === 'b2b')
                .map((faq, index) => (
                  <AccordionItem
                    key={index}
                    value={`b2b-${index}`}
                    className="border rounded-lg px-6"
                  >
                    <AccordionTrigger className="text-left hover:no-underline">
                      <span className="font-semibold">{faq.question}</span>
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground leading-relaxed">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
            </Accordion>
          </div>
        </div>
      </section>
    </>
  );
}
