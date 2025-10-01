/*
  # Terminanfragen-Tabelle erstellen

  1. Neue Tabelle
    - `lead_requests`
      - `id` (uuid, primary key) - Eindeutige ID für jede Anfrage
      - `name` (text) - Name des Anfragenden
      - `email` (text) - E-Mail-Adresse
      - `phone` (text, optional) - Telefonnummer
      - `message` (text) - Nachricht/Anliegen
      - `is_b2b` (boolean) - Privat- oder Geschäftskunde
      - `company` (text, optional) - Firmenname bei B2B
      - `vat_id` (text, optional) - USt-IdNr. bei B2B
      - `team_size` (text, optional) - Teamgröße bei B2B
      - `ip_address` (text) - IP-Adresse des Anfragenden
      - `status` (text) - Status (new, contacted, completed, cancelled)
      - `created_at` (timestamptz) - Zeitstempel der Anfrage
      - `updated_at` (timestamptz) - Letzte Aktualisierung

  2. Sicherheit
    - Enable RLS auf `lead_requests` Tabelle
    - Policy: Nur authentifizierte Admins können Anfragen lesen
    - Policy: Jeder kann Anfragen erstellen (für Formular)
    - Policy: Nur authentifizierte Admins können Status aktualisieren

  3. Indizes
    - Index auf `created_at` für schnelle zeitbasierte Abfragen
    - Index auf `status` für Filterung nach Status
    - Index auf `email` für Duplikat-Prüfung
*/

-- Erstelle die lead_requests Tabelle
CREATE TABLE IF NOT EXISTS lead_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text,
  message text NOT NULL,
  is_b2b boolean DEFAULT false,
  company text,
  vat_id text,
  team_size text,
  ip_address text,
  status text DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'completed', 'cancelled')),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE lead_requests ENABLE ROW LEVEL SECURITY;

-- Policy: Jeder kann Anfragen erstellen (für das öffentliche Formular)
CREATE POLICY "Anyone can create lead requests"
  ON lead_requests
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

-- Policy: Nur authentifizierte Benutzer können Anfragen lesen
CREATE POLICY "Authenticated users can read all lead requests"
  ON lead_requests
  FOR SELECT
  TO authenticated
  USING (true);

-- Policy: Nur authentifizierte Benutzer können Status aktualisieren
CREATE POLICY "Authenticated users can update lead requests"
  ON lead_requests
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Erstelle Indizes für bessere Performance
CREATE INDEX IF NOT EXISTS idx_lead_requests_created_at ON lead_requests(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_lead_requests_status ON lead_requests(status);
CREATE INDEX IF NOT EXISTS idx_lead_requests_email ON lead_requests(email);

-- Erstelle eine Funktion für automatisches Update von updated_at
CREATE OR REPLACE FUNCTION update_lead_requests_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Erstelle Trigger für automatisches Update von updated_at
DROP TRIGGER IF EXISTS lead_requests_updated_at_trigger ON lead_requests;
CREATE TRIGGER lead_requests_updated_at_trigger
  BEFORE UPDATE ON lead_requests
  FOR EACH ROW
  EXECUTE FUNCTION update_lead_requests_updated_at();
