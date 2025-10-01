# Top Mobile GmbH Website

Moderne Next.js 14 Website für Top Mobile GmbH – Mobilfunk & Internet für Privat & Unternehmen in München.

## Technologie-Stack

- **Framework**: Next.js 14 (App Router)
- **Sprache**: TypeScript
- **Styling**: Tailwind CSS
- **UI-Komponenten**: shadcn/ui + Radix UI
- **Icons**: Lucide React
- **Forms**: React Hook Form + Zod
- **Maps**: Leaflet + React Leaflet

## Funktionen

- ✅ Responsive Design für alle Geräte
- ✅ SEO-optimiert mit strukturierten Daten (JSON-LD)
- ✅ DSGVO/TTDSG-konform mit Cookie-Banner
- ✅ Lead-Formulare mit Validierung und Rate-Limiting
- ✅ Interaktive Karte des Standorts
- ✅ Performance-optimiert
- ✅ Barrierearm (A11y)

## Seiten

- `/` – Homepage mit Hero, Benefits, Services, Partner
- `/privatkunden` – B2C-Angebote
- `/geschaeftskunden` – B2B-Lösungen
- `/angebote` – Aktuelle Angebote (B2C & B2B)
- `/termin` – Terminvereinbarung
- `/kontakt` – Kontaktformular & Karte
- `/ueber-uns` – Team & Werte
- `/faq` – 12 Q&A (B2C & B2B)
- `/blog` – 3 Demo-Posts
- `/impressum` – Impressum
- `/datenschutz` – Datenschutzerklärung
- `/404` – Custom 404-Seite

## Installation & Entwicklung

### Voraussetzungen

- Node.js >= 18.18 < 20
- npm >= 10

### Setup

1. Repository klonen
2. Dependencies installieren:
   ```bash
   npm install
   ```

3. Umgebungsvariablen konfigurieren:
   ```bash
   cp .env.example .env
   ```
   Dann `.env` mit echten Werten befüllen:
   - `UST_ID` – Umsatzsteuer-Identifikationsnummer
   - `CALENDAR_LINK` – Link zum Terminbuchungstool
   - `CRM_WEBHOOK_URL` – Webhook-URL für Lead-Benachrichtigungen
   - `FORM_ENDPOINT` – Optional: Alternative Form-Endpoint
   - `ANALYTICS` – Google Analytics ID oder Plausible Domain

4. Entwicklungsserver starten:
   ```bash
   npm run dev
   ```
   Website läuft unter `http://localhost:3000`

## Build & Deployment

### Production Build

```bash
npm run build
```

Build-Artefakte werden in `.next/standalone/` erstellt.

### Production Server starten

```bash
npm start
```

Server läuft auf Port 3000.

### Deployment-Checkliste

1. ✅ `.env` mit Produktionswerten befüllen
2. ✅ `npm run build` erfolgreich durchgeführt
3. ✅ `npm start` lokal getestet
4. ✅ Browser-Cache und Service Worker gelöscht vor Preview
5. ✅ Lighthouse-Test: Performance, Accessibility, SEO ≥ 95

## API-Endpunkte

### POST `/api/lead`

Lead-Formular-Submission mit Validierung, Honeypot und Rate-Limiting.

**Request Body**:
```json
{
  "name": "Max Mustermann",
  "email": "max@beispiel.de",
  "phone": "+49 89 123456",
  "message": "Ich interessiere mich für...",
  "honeypot": "",
  "ts": 1234567890,
  "isB2B": false,
  "company": "Firma GmbH",
  "vatId": "DE123456789",
  "teamSize": "10-50"
}
```

**Response**:
```json
{ "success": true }
```

## Umgebungsvariablen

| Variable | Beschreibung | Erforderlich |
|----------|--------------|--------------|
| `UST_ID` | Umsatzsteuer-ID für Impressum | Ja |
| `CALENDAR_LINK` | iFrame-Link für Terminbuchung | Optional |
| `CRM_WEBHOOK_URL` | Webhook für Lead-Benachrichtigungen | Optional |
| `FORM_ENDPOINT` | Alternative Form-Endpoint | Optional |
| `ANALYTICS` | Analytics-ID (GA4 oder Plausible) | Optional |

## Projekt-Struktur

```
├── app/                      # Next.js App Router
│   ├── api/                  # API Routes
│   │   └── lead/            # Lead-Form Handler
│   ├── (pages)/             # Seiten
│   ├── layout.tsx           # Root Layout
│   ├── page.tsx             # Homepage
│   ├── globals.css          # Globale Styles
│   ├── sitemap.ts           # Sitemap Generator
│   └── robots.ts            # Robots.txt Generator
├── components/              # React-Komponenten
│   ├── ui/                  # shadcn/ui Komponenten
│   ├── layout/              # Header, Footer, Cookie-Banner
│   ├── forms/               # Lead-Form
│   └── LocationMap.tsx      # Leaflet-Karte
├── lib/                     # Utilities
│   ├── utils.ts             # cn() Helper
│   └── structured-data.ts   # JSON-LD Schemas
├── public/                  # Static Assets
├── .env.example             # Env-Template
├── next.config.mjs          # Next.js Config
├── tailwind.config.ts       # Tailwind Config
├── tsconfig.json            # TypeScript Config
└── package.json             # Dependencies
```

## Scripts

- `npm run dev` – Entwicklungsserver starten
- `npm run build` – Production Build erstellen
- `npm start` – Production Server starten (Port 3000)
- `npm run typecheck` – TypeScript Fehler prüfen
- `npm run clean` – Cache & Dependencies löschen

## Brand-Farben

- **Primary**: `#0F172A` (Slate-900)
- **Accent**: `#2563EB` (Blue-600)
- **Graustufen**: Slate-Palette

## SEO

- Strukturierte Daten: Organization, LocalBusiness, BreadcrumbList
- Meta-Tags: Title, Description, OG, Twitter Cards
- Sitemap: `https://top-mobile.eu/sitemap.xml`
- Robots.txt: `/robots.txt`

## DSGVO/TTDSG

- Cookie-Consent vor Analytics-Tracking
- Präferenz-Dialog für detaillierte Einstellungen
- Privacy-by-Design: Keine Tracking ohne Zustimmung
- Vollständige Datenschutzerklärung unter `/datenschutz`

## Support

Bei Fragen oder Problemen:

- **E-Mail**: kontakt@top-mobile.eu
- **Telefon**: 089 444 29 184
- **Adresse**: Innere Wiener Straße 54, 81667 München

---

© 2025 Top Mobile GmbH. Alle Rechte vorbehalten.
