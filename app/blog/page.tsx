import { Metadata } from 'next';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, Calendar } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Tipps und Informationen rund um Mobilfunk, Internet und digitale Kommunikation.',
};

export default function BlogPage() {
  const posts = [
    {
      id: 1,
      title: 'eSIM erklärt: Chancen für Privat & Unternehmen',
      excerpt:
        'Die eSIM revolutioniert die mobile Kommunikation. Erfahren Sie, welche Vorteile die digitale SIM-Karte bietet und wie Unternehmen davon profitieren können.',
      date: '2025-09-15',
      slug: 'esim-erklaert-chancen-privat-unternehmen',
    },
    {
      id: 2,
      title: 'MDM für KMU: Geräte sicher & effizient verwalten',
      excerpt:
        'Mobile Device Management ist nicht nur für Großkonzerne relevant. Wir zeigen, wie auch kleine und mittlere Unternehmen von zentraler Geräteverwaltung profitieren.',
      date: '2025-09-08',
      slug: 'mdm-kmu-geraete-sicher-effizient-verwalten',
    },
    {
      id: 3,
      title: 'Glasfaser-Checkliste: So prüfen Sie die Verfügbarkeit',
      excerpt:
        'Glasfaser verspricht Highspeed-Internet. Doch nicht überall ist der Anschluss verfügbar. Mit unserer Checkliste prüfen Sie die Optionen für Ihre Adresse.',
      date: '2025-09-01',
      slug: 'glasfaser-checkliste-verfuegbarkeit-pruefen',
    },
  ];

  return (
    <>
      <section className="bg-gradient-to-br from-brand-primary to-slate-800 text-white py-16 lg:py-20">
        <div className="container-custom">
          <div className="max-w-3xl">
            <h1 className="mb-6">Blog</h1>
            <p className="text-xl text-white/90 leading-relaxed">
              Wissenswertes rund um Mobilfunk, Internet und digitale Kommunikation –
              verständlich erklärt von unseren Experten.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="container-custom max-w-4xl">
          <div className="space-y-8">
            {posts.map((post) => (
              <Card key={post.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                    <Calendar className="h-4 w-4" />
                    <time dateTime={post.date}>
                      {new Date(post.date).toLocaleDateString('de-DE', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </time>
                  </div>
                  <CardTitle className="text-2xl">{post.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <CardDescription className="text-base leading-relaxed">
                    {post.excerpt}
                  </CardDescription>
                  <Button variant="outline" asChild>
                    <Link href={`/blog/${post.slug}`}>
                      Weiterlesen
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
