# Terminverwaltungssystem

## Übersicht

Alle Terminanfragen, die über das Kontaktformular auf der Website eingehen, werden jetzt automatisch in einer Supabase-Datenbank gespeichert.

## Wo kommen die Termine an?

### 1. **Datenbank (Supabase)**
Alle Anfragen werden in der Tabelle `lead_requests` gespeichert mit folgenden Informationen:
- Name
- E-Mail-Adresse
- Telefonnummer (optional)
- Nachricht
- Kundentyp (Privat/B2B)
- Bei B2B: Firmenname, Teamgröße, USt-IdNr.
- IP-Adresse
- Status (neu, kontaktiert, abgeschlossen, abgesagt)
- Zeitstempel

### 2. **Admin-Dashboard**
Zugriff auf alle Terminanfragen über:
```
https://ihre-domain.de/admin/termine
```

## Admin-Dashboard Funktionen

### Statistiken
- Gesamtanzahl aller Anfragen
- Anzahl neuer Anfragen
- Anzahl kontaktierter Anfragen
- Anzahl abgeschlossener Anfragen

### Filter
- Alle Anfragen
- Nur neue Anfragen
- Nur kontaktierte Anfragen
- Nur abgeschlossene Anfragen
- Nur abgesagte Anfragen

### Aktionen pro Anfrage
- Als "Kontaktiert" markieren
- Als "Abgeschlossen" markieren
- Als "Abgesagt" markieren
- E-Mail direkt anklicken (öffnet E-Mail-Client)
- Telefonnummer direkt anklicken (startet Anruf)

### Anzeige
- Zeitstempel der Anfrage
- Vollständige Kontaktdaten
- Nachricht/Anliegen
- B2B-Informationen (falls vorhanden)
- Aktueller Status mit farblicher Kennzeichnung

## Sicherheit

### Row Level Security (RLS)
Die Datenbank ist durch Row Level Security geschützt:
- **Öffentlich**: Jeder kann Anfragen erstellen (für das Formular)
- **Authentifiziert**: Nur eingeloggte Admins können Anfragen lesen und bearbeiten

### Rate Limiting
Die API ist durch Rate Limiting geschützt:
- Maximal 5 Anfragen pro IP-Adresse in 15 Minuten
- Honeypot-Feld zum Schutz vor Spam-Bots

## Technische Details

### Datenbank-Schema
```sql
Table: lead_requests
- id (uuid, primary key)
- name (text)
- email (text)
- phone (text, optional)
- message (text)
- is_b2b (boolean)
- company (text, optional)
- vat_id (text, optional)
- team_size (text, optional)
- ip_address (text)
- status (text: 'new', 'contacted', 'completed', 'cancelled')
- created_at (timestamptz)
- updated_at (timestamptz)
```

### API Endpoint
```
POST /api/lead
```
Speichert neue Terminanfragen in der Datenbank.

### Webhook Integration (optional)
Wenn die Umgebungsvariable `CRM_WEBHOOK_URL` gesetzt ist, werden neue Anfragen auch an diesen Webhook gesendet.

## Zukünftige Erweiterungen

Mögliche Verbesserungen:
1. E-Mail-Benachrichtigungen bei neuen Anfragen
2. Notizen zu Anfragen hinzufügen
3. Anhänge/Dateien hochladen
4. Export-Funktion (CSV, Excel)
5. Kalender-Integration für tatsächliche Termine
6. Automatische Follow-up-Erinnerungen
7. Benutzer-Authentifizierung für Admin-Bereich
