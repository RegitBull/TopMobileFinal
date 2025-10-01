import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { CookieBanner } from '@/components/layout/CookieBanner';
import { StickyCtaBar } from '@/components/layout/StickyCtaBar';
import { ExitIntentModal } from '@/components/layout/ExitIntentModal';
import { Toaster } from '@/components/ui/toaster';
import { organizationSchema, localBusinessSchema } from '@/lib/structured-data';

const inter = Inter({ subsets: ['latin'], display: 'swap' });

export const metadata: Metadata = {
  title: {
    default: 'Top Mobile GmbH – Mobilfunk & Internet für Privat & Unternehmen in München',
    template: '%s | Top Mobile GmbH'
  },
  description: 'Individuelle Mobilfunk- & Internetlösungen für Privat & Unternehmen in München – seit über 25 Jahren. Persönliche Beratung, faire Konditionen, starke Partner.',
  keywords: ['Mobilfunk München', 'Internet München', 'Geschäftskunden Mobilfunk', 'Vodafone Partner', 'M-net', 'Handyshop München'],
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon.ico', sizes: '16x16', type: 'image/x-icon' }
    ],
    shortcut: '/favicon.ico',
    apple: '/favicon.svg',
  },
  openGraph: {
    type: 'website',
    locale: 'de_DE',
    url: 'https://top-mobile.eu',
    siteName: 'Top Mobile GmbH',
    title: 'Top Mobile GmbH – Mobilfunk & Internet für München',
    description: 'Individuelle Mobilfunk- & Internetlösungen für Privat & Unternehmen in München – seit über 25 Jahren.',
  },
  robots: {
    index: true,
    follow: true,
  }
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="de">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
      </head>
      <body className={inter.className}>
        <Header />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
        <CookieBanner />
        <StickyCtaBar />
        <ExitIntentModal />
        <Toaster />
      </body>
    </html>
  );
}
