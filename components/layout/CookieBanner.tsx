"use client"

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { X } from 'lucide-react';

export function CookieBanner() {
  const [showBanner, setShowBanner] = useState(false);
  const [showPreferences, setShowPreferences] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('cookie-consent');
    if (!consent) {
      setShowBanner(true);
    } else if (consent === 'accepted') {
      loadAnalytics();
    }
  }, []);

  const loadAnalytics = () => {
    const analyticsId = process.env.NEXT_PUBLIC_ANALYTICS;
    if (!analyticsId) return;

    if (analyticsId.startsWith('G-')) {
      const script = document.createElement('script');
      script.src = `https://www.googletagmanager.com/gtag/js?id=${analyticsId}`;
      script.async = true;
      document.head.appendChild(script);

      window.dataLayer = window.dataLayer || [];
      const gtag = (...args: any[]) => {
        window.dataLayer.push(args);
      };
      gtag('js', new Date());
      gtag('config', analyticsId);
    }
  };

  const acceptAll = () => {
    localStorage.setItem('cookie-consent', 'accepted');
    setShowBanner(false);
    loadAnalytics();
  };

  const acceptNecessary = () => {
    localStorage.setItem('cookie-consent', 'necessary');
    setShowBanner(false);
  };

  if (!showBanner) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 bg-white border-t shadow-xl">
      <div className="container-custom py-6">
        {!showPreferences ? (
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex-1">
              <h3 className="font-semibold mb-2">Cookie-Einstellungen</h3>
              <p className="text-sm text-muted-foreground">
                Wir verwenden Cookies, um Ihre Erfahrung auf unserer Website zu verbessern.
                Notwendige Cookies sind für die Funktion der Website erforderlich.
                Analyse-Cookies helfen uns, die Nutzung zu verstehen und zu optimieren.
              </p>
            </div>
            <div className="flex flex-col gap-2 lg:flex-row lg:ml-6">
              <Button variant="outline" onClick={() => setShowPreferences(true)}>
                Einstellungen
              </Button>
              <Button variant="outline" onClick={acceptNecessary}>
                Nur Notwendige
              </Button>
              <Button onClick={acceptAll}>
                Alle akzeptieren
              </Button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold">Detaillierte Einstellungen</h3>
              <button onClick={() => setShowPreferences(false)}>
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-3 p-4 border rounded-lg">
                <input
                  type="checkbox"
                  checked
                  disabled
                  className="mt-1"
                />
                <div className="flex-1">
                  <p className="font-medium text-sm">Notwendige Cookies</p>
                  <p className="text-xs text-muted-foreground">
                    Diese Cookies sind für die Funktion der Website erforderlich und können nicht deaktiviert werden.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 border rounded-lg">
                <input
                  type="checkbox"
                  id="analytics"
                  className="mt-1"
                />
                <div className="flex-1">
                  <label htmlFor="analytics" className="font-medium text-sm cursor-pointer">
                    Analyse-Cookies
                  </label>
                  <p className="text-xs text-muted-foreground">
                    Diese Cookies helfen uns zu verstehen, wie Besucher mit unserer Website interagieren.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex gap-2 justify-end">
              <Button variant="outline" onClick={acceptNecessary}>
                Speichern
              </Button>
              <Button onClick={acceptAll}>
                Alle akzeptieren
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

declare global {
  interface Window {
    dataLayer: any[];
  }
}
