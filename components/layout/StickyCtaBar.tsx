"use client"

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { X, Phone, ArrowRight } from 'lucide-react';

export function StickyCtaBar() {
  const [isVisible, setIsVisible] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 600 && !isDismissed) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isDismissed]);

  const handleDismiss = () => {
    setIsDismissed(true);
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-brand-primary text-white shadow-2xl border-t-2 border-brand-accent animate-in slide-in-from-bottom duration-300">
      <div className="container-custom py-3">
        <div className="flex items-center justify-between gap-4">
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold mb-1">
              Zahlen Sie noch 2022er Tarife?
            </p>
            <p className="text-xs text-white/80 hidden sm:block">
              Kostenlose Vertragsanalyse – Durchschnittlich 40% Einsparung
            </p>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
            <Button
              size="sm"
              variant="secondary"
              asChild
              className="text-xs sm:text-sm"
            >
              <Link href="/kontakt">
                <span className="hidden sm:inline">Kostenlose Analyse</span>
                <span className="sm:hidden">Analyse</span>
                <ArrowRight className="ml-1 sm:ml-2 h-3 w-3 sm:h-4 sm:w-4" />
              </Link>
            </Button>

            <Button
              size="sm"
              variant="outline"
              asChild
              className="bg-white/10 border-white/20 text-white hover:bg-white hover:text-brand-primary text-xs sm:text-sm hidden sm:flex"
            >
              <a href="tel:08944429184">
                <Phone className="mr-2 h-4 w-4" />
                Anrufen
              </a>
            </Button>

            <button
              onClick={handleDismiss}
              className="p-1 hover:bg-white/10 rounded transition-colors"
              aria-label="Schließen"
            >
              <X className="h-4 w-4 sm:h-5 sm:w-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
