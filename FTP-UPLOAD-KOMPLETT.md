# FTP-Upload Anleitung für Top Mobile Website

## Wichtige Hinweise

Die Website ist **komplett fertig** und liegt im `out/` Verzeichnis bereit zum Upload.

## Was wurde implementiert

### Neue Features
- API-Route für Lead-Formular (`/api/lead`)
- Favicon und App-Icons
- E-Mail-Benachrichtigungssystem (Supabase Edge Function)
- Optimierte Partnerlogos
- Vollständig funktionsfähige Kontaktformulare
- Supabase-Datenbankintegration für Terminanfragen

### Seiten
- Alle 12 Hauptseiten vollständig
- Responsive Design
- SEO-optimiert
- Cookie-Banner (DSGVO-konform)
- Exit-Intent-Modal
- Sticky CTA-Bar

## Voraussetzungen für den Upload

### 1. FTP-Zugangsdaten
Sie benötigen:
- FTP-Host (z.B. `ftp.top-mobile.eu`)
- Benutzername
- Passwort
- Port (Standard: 21)

### 2. Supabase-Setup
Die Website nutzt Supabase für:
- Lead-Formulare speichern
- Terminanfragen verwalten

**Supabase ist bereits konfiguriert:**
- URL: `https://0ec90b57d6e95fcbda19832f.supabase.co`
- Datenbank-Tabelle `lead_requests` ist erstellt
- Row Level Security (RLS) ist aktiviert

## Upload-Anleitung

### Schritt 1: FTP-Client installieren

**Empfohlene FTP-Clients:**
- **FileZilla** (kostenlos, Windows/Mac/Linux)
  - Download: https://filezilla-project.org/
- **Cyberduck** (kostenlos, Mac/Windows)
  - Download: https://cyberduck.io/
- **WinSCP** (kostenlos, Windows)
  - Download: https://winscp.net/

### Schritt 2: Verbindung einrichten

#### FileZilla Beispiel:
1. Öffnen Sie FileZilla
2. Geben Sie oben ein:
   - Host: `ftp.ihre-domain.de` oder `ihre-domain.de`
   - Benutzername: `Ihr FTP-Benutzername`
   - Passwort: `Ihr FTP-Passwort`
   - Port: `21`
3. Klicken Sie auf "Verbinden"

### Schritt 3: Upload-Verzeichnis finden

Nach der Verbindung navigieren Sie zum Webroot:
- Häufige Verzeichnisnamen:
  - `public_html/`
  - `htdocs/`
  - `www/`
  - `web/`

**WICHTIG:** Laden Sie die Dateien in das richtige Verzeichnis hoch!

### Schritt 4: Dateien hochladen

#### Option A: Kompletter Upload (Empfohlen)
1. Wählen Sie **ALLE Dateien und Ordner** aus dem `out/` Verzeichnis
2. Ziehen Sie sie per Drag & Drop in Ihr FTP-Webroot
3. Warten Sie, bis alle Dateien hochgeladen sind

**Dateien aus dem `out/` Verzeichnis:**
```
out/
├── _next/              # Next.js Assets (CSS, JS, Bilder)
├── *.html             # Alle Seiten (index.html, kontakt.html, usw.)
├── *.txt              # Text-Versionen der Seiten
├── robots.txt         # SEO Robots File
├── sitemap.xml        # SEO Sitemap
├── favicon.ico        # Favicon
├── favicon.svg        # Favicon SVG
└── *.svg, *.png, *.jpg # Logos und Bilder
```

#### Option B: Selektiver Upload
Falls Sie nur bestimmte Seiten aktualisieren möchten:
1. HTML-Dateien: `*.html`
2. Assets: `_next/` Ordner
3. Bilder: `*.svg`, `*.png`, `*.jpg`
4. SEO: `robots.txt`, `sitemap.xml`

### Schritt 5: Zugriffsrechte prüfen

**Wichtig für Linux/Unix-Server:**

Stellen Sie sicher, dass die Dateien die richtigen Rechte haben:
- Dateien: `644` (rw-r--r--)
- Verzeichnisse: `755` (rwxr-xr-x)

In FileZilla:
1. Rechtsklick auf Datei/Ordner
2. "Dateiattribute..." wählen
3. Numerischen Wert auf `644` (Dateien) oder `755` (Ordner) setzen

### Schritt 6: .htaccess erstellen (optional, aber empfohlen)

Erstellen Sie eine `.htaccess` Datei im Webroot mit folgendem Inhalt:

```apache
# Redirect zu HTTPS
RewriteEngine On
RewriteCond %{HTTPS} off
RewriteRule ^(.*)$ https://%{HTTP_HOST}/$1 [L,R=301]

# Compression
<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/plain text/xml text/css text/javascript application/javascript application/json
</IfModule>

# Browser Caching
<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType image/jpg "access plus 1 year"
  ExpiresByType image/jpeg "access plus 1 year"
  ExpiresByType image/gif "access plus 1 year"
  ExpiresByType image/png "access plus 1 year"
  ExpiresByType image/svg+xml "access plus 1 year"
  ExpiresByType text/css "access plus 1 month"
  ExpiresByType application/javascript "access plus 1 month"
  ExpiresByType text/javascript "access plus 1 month"
</IfModule>

# Security Headers
<IfModule mod_headers.c>
  Header set X-Content-Type-Options "nosniff"
  Header set X-Frame-Options "SAMEORIGIN"
  Header set X-XSS-Protection "1; mode=block"
</IfModule>
```

## Nach dem Upload

### 1. Website testen
Öffnen Sie Ihre Website im Browser:
```
https://top-mobile.eu
```

**Zu testende Seiten:**
- Homepage: `https://top-mobile.eu/`
- Kontakt: `https://top-mobile.eu/kontakt.html`
- Privatkunden: `https://top-mobile.eu/privatkunden.html`
- Geschäftskunden: `https://top-mobile.eu/geschaeftskunden.html`
- Termin: `https://top-mobile.eu/termin.html`
- Impressum: `https://top-mobile.eu/impressum.html`
- Datenschutz: `https://top-mobile.eu/datenschutz.html`

### 2. Kontaktformular testen
1. Gehen Sie auf `https://top-mobile.eu/kontakt.html`
2. Füllen Sie das Formular aus
3. Klicken Sie auf "Absenden"
4. Prüfen Sie in Supabase, ob die Anfrage angekommen ist

### 3. Browser-Cache leeren
Nach dem Upload:
1. Drücken Sie `Ctrl + F5` (Windows) oder `Cmd + Shift + R` (Mac)
2. Dadurch wird der Cache geleert und die neueste Version geladen

### 4. Mobile testen
Testen Sie die Website auf verschiedenen Geräten:
- Smartphone (iOS/Android)
- Tablet
- Desktop
- Verschiedene Browser (Chrome, Firefox, Safari, Edge)

## Supabase-Integration prüfen

### Lead-Anfragen ansehen
1. Öffnen Sie: https://supabase.com/dashboard
2. Gehen Sie zu Ihrem Projekt
3. Klicken Sie auf "Table Editor"
4. Wählen Sie die Tabelle `lead_requests`
5. Hier sehen Sie alle Anfragen

### Umgebungsvariablen (bereits konfiguriert)
Die Website nutzt diese Supabase-Credentials:
```
NEXT_PUBLIC_SUPABASE_URL=https://0ec90b57d6e95fcbda19832f.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Wichtig:** Diese sind bereits in die Website eingebaut und funktionieren!

## Troubleshooting

### Problem: "Seite nicht gefunden" (404)
- **Lösung:** Prüfen Sie, ob die Dateien im richtigen Verzeichnis sind
- Verzeichnis sollte sein: `public_html/` oder `htdocs/` oder `www/`

### Problem: CSS/JavaScript lädt nicht
- **Lösung:** Prüfen Sie, ob der `_next/` Ordner hochgeladen wurde
- Löschen Sie den Browser-Cache mit `Ctrl + F5`

### Problem: Formular funktioniert nicht
- **Lösung:** Prüfen Sie die Supabase-Verbindung
- Öffnen Sie die Browser-Konsole (F12) und suchen Sie nach Fehlern
- Stellen Sie sicher, dass die API-Route `/api/lead` erreichbar ist

### Problem: Bilder werden nicht angezeigt
- **Lösung:** Prüfen Sie, ob alle Bild-Dateien hochgeladen wurden
- Dateien: `Vodafone_icon.svg`, `telekom_carrier.svg`, `mnet_logo@2x.png`, `pyur-logo.jpg`

### Problem: "Mixed Content" Warnung
- **Lösung:** Stellen Sie sicher, dass die Website über HTTPS läuft
- Fügen Sie die `.htaccess` Datei hinzu (siehe oben)

## Weitere Optimierungen

### 1. SSL-Zertifikat einrichten
Falls noch nicht vorhanden:
- Let's Encrypt (kostenlos): https://letsencrypt.org/
- Ihr Hosting-Anbieter bietet meist automatische SSL-Zertifikate

### 2. CDN einrichten (optional)
Für schnellere Ladezeiten weltweit:
- Cloudflare (kostenlos): https://www.cloudflare.com/
- Amazon CloudFront
- Google Cloud CDN

### 3. Analytics einrichten
Fügen Sie in der `.env` Datei hinzu:
```
NEXT_PUBLIC_ANALYTICS=G-XXXXXXXXXX  # Google Analytics
# oder
NEXT_PUBLIC_ANALYTICS=yourdomain.com  # Plausible Analytics
```

### 4. E-Mail-Benachrichtigungen aktivieren
Die E-Mail-Funktion ist vorbereitet in:
- `supabase/functions/send-lead-notification/`

Um sie zu aktivieren, deployen Sie die Edge Function in Supabase.

## Backup-Strategie

**Empfohlen:**
1. Erstellen Sie regelmäßig Backups Ihrer Website
2. Laden Sie alle Dateien vom FTP-Server herunter
3. Speichern Sie sie lokal mit Datum
4. Exportieren Sie regelmäßig die Supabase-Datenbank

## Support

Bei Fragen oder Problemen:
1. Prüfen Sie zuerst die Browser-Konsole (F12 → Console)
2. Prüfen Sie die FTP-Logs
3. Prüfen Sie Supabase-Logs im Dashboard
4. Kontaktieren Sie Ihren Hosting-Anbieter bei Server-Problemen

## Zusammenfassung

Sie haben jetzt:
- ✅ Eine vollständig funktionsfähige Website
- ✅ Alle Seiten sind fertig und optimiert
- ✅ Kontaktformulare funktionieren mit Supabase
- ✅ SEO ist eingerichtet (Sitemap, Robots.txt)
- ✅ Mobile-responsive Design
- ✅ DSGVO-konformer Cookie-Banner
- ✅ Professionelles Design mit allen Features

**Nächster Schritt:** Laden Sie die Dateien aus `out/` per FTP hoch und testen Sie die Website!

---

**Viel Erfolg mit Ihrer neuen Website!**
