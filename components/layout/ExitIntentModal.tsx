"use client"

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { TrendingDown, ArrowRight, X } from 'lucide-react';

export function ExitIntentModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [hasShown, setHasShown] = useState(false);

  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0 && !hasShown) {
        setIsOpen(true);
        setHasShown(true);
      }
    };

    const timer = setTimeout(() => {
      document.addEventListener('mouseleave', handleMouseLeave);
    }, 5000);

    return () => {
      clearTimeout(timer);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [hasShown]);

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="text-2xl flex items-center gap-2">
            <TrendingDown className="h-6 w-6 text-brand-accent" />
            Warten Sie!
          </DialogTitle>
          <DialogDescription className="text-base pt-2">
            Bevor Sie gehen: Lassen Sie Ihre aktuellen Firmenverträge kostenlos prüfen
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="bg-slate-50 rounded-lg p-4 border border-slate-200">
            <div className="flex items-center gap-3 mb-3">
              <div className="text-3xl font-bold text-brand-accent">40%</div>
              <div className="text-sm text-muted-foreground">
                durchschnittliche Einsparung unserer Geschäftskunden
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              Die meisten Unternehmen zahlen zu viel, weil sich Großanbieter nicht um bestehende
              Verträge kümmern. Wir analysieren Ihr Einsparpotenzial – kostenlos und unverbindlich.
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="font-semibold text-sm">Was Sie erhalten:</h4>
            <ul className="space-y-1.5 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="text-brand-accent mt-0.5">✓</span>
                <span>Kostenlose Analyse Ihrer aktuellen Verträge</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-brand-accent mt-0.5">✓</span>
                <span>Konkretes Einsparpotenzial in Euro</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-brand-accent mt-0.5">✓</span>
                <span>Unverbindliche Beratung durch Philipp Berg</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-brand-accent mt-0.5">✓</span>
                <span>Keine versteckten Kosten oder Verpflichtungen</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <Button asChild className="flex-1" size="lg">
            <Link href="/kontakt">
              Kostenlose Analyse anfordern
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <Button
            variant="outline"
            onClick={() => setIsOpen(false)}
            className="flex-1"
            size="lg"
          >
            Später
          </Button>
        </div>

        <p className="text-xs text-center text-muted-foreground mt-2">
          Über 1.000 Firmenkunden vertrauen bereits auf unsere persönliche Betreuung
        </p>
      </DialogContent>
    </Dialog>
  );
}
