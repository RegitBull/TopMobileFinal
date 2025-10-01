import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Chrome as Home, ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-brand-primary to-slate-800">
      <div className="container-custom text-center text-white">
        <h1 className="text-9xl font-bold mb-4">404</h1>
        <h2 className="text-3xl font-semibold mb-6">Seite nicht gefunden</h2>
        <p className="text-xl text-white/80 mb-8 max-w-md mx-auto">
          Die gesuchte Seite existiert leider nicht. Möglicherweise wurde sie verschoben oder gelöscht.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" variant="secondary" asChild>
            <Link href="/">
              <Home className="mr-2 h-5 w-5" />
              Zur Startseite
            </Link>
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="bg-white/10 border-white/20 text-white hover:bg-white hover:text-brand-primary"
            asChild
          >
            <Link href="/kontakt">
              <ArrowLeft className="mr-2 h-5 w-5" />
              Kontakt
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
