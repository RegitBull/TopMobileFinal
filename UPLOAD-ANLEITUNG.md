# 🚀 Upload-Anleitung für All-Inkl.com

## Schritt 1: FTP-Zugangsdaten herausfinden

1. Loggen Sie sich im **All-Inkl.com KAS** ein (https://kas.all-inkl.com)
2. Gehen Sie zu **"Einstellungen"** → **"FTP-Zugänge"**
3. Notieren Sie sich:
   - **FTP-Server:** (z.B. `ihre-domain.de` oder `webXX.all-inkl.com`)
   - **Benutzername:** (Ihr KAS-Login)
   - **Passwort:** (Ihr KAS-Passwort)

## Schritt 2: FileZilla herunterladen (falls noch nicht vorhanden)

1. Gehen Sie zu https://filezilla-project.org/download.php?type=client
2. Laden Sie FileZilla Client herunter (kostenlos)
3. Installieren Sie FileZilla

## Schritt 3: Mit FTP verbinden

1. Öffnen Sie FileZilla
2. Oben links füllen Sie aus:
   - **Host:** `ihre-domain.de` oder `ftp.ihre-domain.de`
   - **Benutzername:** Ihr KAS-Benutzername
   - **Passwort:** Ihr KAS-Passwort
   - **Port:** `21` (Standard FTP)
3. Klicken Sie auf **"Verbinden"**

## Schritt 4: Alte Dateien löschen (WICHTIG!)

1. In FileZilla sehen Sie rechts den **Server** (All-Inkl)
2. Navigieren Sie zu Ihrem Website-Verzeichnis:
   - Meistens: `/` (Root)
   - Oder: `/www/` oder `/httpdocs/`
3. **LÖSCHEN Sie ALLE alten Dateien und Ordner** im Website-Verzeichnis
   - Markieren Sie alles → Rechtsklick → Löschen

## Schritt 5: Neue Website hochladen

1. In FileZilla auf der **linken Seite** (Ihr Computer):
   - Navigieren Sie zum Projekt-Ordner
   - Öffnen Sie den **`out/`** Ordner

2. Auf der **rechten Seite** (Server):
   - Sie sollten im leeren Website-Verzeichnis sein

3. **Upload starten:**
   - Markieren Sie ALLE Dateien und Ordner im `out/` Ordner (links)
   - Ziehen Sie sie auf die rechte Seite (Server)
   - ODER: Rechtsklick → "Hochladen"

4. **Warten Sie**, bis alle Dateien hochgeladen sind
   - Das dauert ca. 2-5 Minuten
   - Unten sehen Sie den Fortschritt

## Schritt 6: .htaccess Datei erstellen

1. In FileZilla, rechte Seite (Server):
   - Rechtsklick → "Datei erstellen"
   - Name: `.htaccess`

2. Rechtsklick auf `.htaccess` → "Anzeigen/Bearbeiten"

3. Fügen Sie folgenden Inhalt ein:

```apache
# Enable GZIP compression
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
  ExpiresByType image/webp "access plus 1 year"
  ExpiresByType image/svg+xml "access plus 1 year"
  ExpiresByType text/css "access plus 1 month"
  ExpiresByType application/javascript "access plus 1 month"
</IfModule>

# Force HTTPS (falls Sie SSL haben)
RewriteEngine On
RewriteCond %{HTTPS} off
RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]

# Remove .html extension for clean URLs
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteCond %{REQUEST_FILENAME}.html -f
RewriteRule ^(.+)$ $1.html [L,QSA]

# Custom 404 page
ErrorDocument 404 /404.html
```

4. Speichern und schließen

## Schritt 7: Website testen

1. Öffnen Sie Ihren Browser
2. Gehen Sie zu Ihrer Domain: `https://ihre-domain.de`
3. Testen Sie:
   - ✅ Startseite lädt
   - ✅ Navigation funktioniert
   - ✅ Bilder werden angezeigt
   - ✅ Kontaktformular öffnet sich
   - ✅ Lead-Formular funktioniert

## Schritt 8: Lead-Verwaltung prüfen

1. Gehen Sie zu: `https://ihre-domain.de/admin/termine`
2. Hier sehen Sie alle eingegangenen Leads
3. Sie können die Seite bookmarken für den täglichen Zugriff

## ✅ Checkliste nach dem Upload

- [ ] Alle Dateien hochgeladen (ca. 700+ Dateien)
- [ ] `_next/` Ordner ist komplett auf dem Server
- [ ] `.htaccess` Datei erstellt
- [ ] Website lädt im Browser
- [ ] Kontaktformular funktioniert
- [ ] `/admin/termine` ist erreichbar
- [ ] HTTPS funktioniert (falls SSL aktiviert)

## 🆘 Troubleshooting

### Website zeigt weiße Seite
- **Problem:** `_next/` Ordner fehlt oder ist unvollständig
- **Lösung:** Laden Sie den kompletten `out/` Ordner nochmal hoch

### CSS/Styles fehlen
- **Problem:** Pfade sind falsch oder Dateien fehlen
- **Lösung:** Löschen Sie alles und laden Sie den `out/` Ordner komplett neu hoch

### Kontaktformular funktioniert nicht
- **Problem:** Supabase-Verbindung
- **Lösung:** Öffnen Sie die Browser-Konsole (F12) und schauen Sie nach Fehlermeldungen

### 404 Fehler bei Unterseiten
- **Problem:** `.htaccess` fehlt oder ist falsch
- **Lösung:** Erstellen Sie die `.htaccess` wie in Schritt 6 beschrieben

### FTP-Verbindung schlägt fehl
- **Mögliche Ursachen:**
  - Falscher Server (versuchen Sie `ftp.ihre-domain.de` oder `webXX.all-inkl.com`)
  - Falsche Zugangsdaten
  - Port nicht auf 21 gesetzt
- **Lösung:** Prüfen Sie die Zugangsdaten im KAS unter "FTP-Zugänge"

## 📞 Weitere Hilfe benötigt?

Kontaktieren Sie All-Inkl Support:
- E-Mail: info@all-inkl.com
- Telefon: +49 (0)361 5406-0

## 🎉 Fertig!

Ihre Website ist jetzt live auf All-Inkl.com und voll funktionsfähig!

**Wichtige URLs:**
- Ihre Website: `https://ihre-domain.de`
- Lead-Verwaltung: `https://ihre-domain.de/admin/termine`
- All-Inkl KAS: `https://kas.all-inkl.com`
