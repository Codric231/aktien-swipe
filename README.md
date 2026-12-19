# Aktien-Swipe

Web-App zum Wischen durch über 200 Aktien: nach rechts merken, nach links verwerfen, Karte antippen zeigt, womit die Firma ihr Geld verdient.

- Quiz-Modus, Merkliste mit Notizen, Vergleich von 2–3 Aktien, Auswertung der Merkliste
- Live-Kurse und Börsennews auf Knopfdruck über einen eigenen kleinen Cloudflare-Dienst (siehe `ANLEITUNG.md`)
- Live-Steckbrief zu jeder Firma (Wikipedia und Wikidata, direkt im Browser geladen, 7 Tage zwischengespeichert)
- Geräte-Abgleich (Handy und Computer, Ende-zu-Ende verschlüsselt über den Live-Dienst) und Sicherung als Datei
- Aktie des Tages mit Frage und Serie, Quiz-Duell mit Freunden per Link, Datencheck gegen Wikidata, Kursverlauf seit dem Merken
- Suche über alle Firmen, Freundeslisten (Merkliste teilen per Code oder Link), Kursentwicklung seit dem Merken
- Anonyme Nutzungszählung (einmal am Tag, ohne Kennung, abschaltbar), Auswertung unter `…workers.dev/stats`
- Links zum Weiterempfehlen bringen die Adresse des Live-Dienstes mit (`#u=…`), Freunde müssen nichts eintragen
- Installierbar auf dem Handy (Zum Startbildschirm hinzufügen), funktioniert offline
- Keine Anlageberatung. Steckbrief und Umsatzanteile sind gerundet, aus Modellwissen (Stand ca. 2024/25) und nicht geprüft.

App: `index.html` (Gerüst), `app.css` (Gestaltung), `app.js` (Logik), `sw.js` (Offline).
Daten: `data.js`, `data2.js` (Firmen, Einnahmequellen), `extra.js` (Steckbrief, Anteile, Geschäftsmodell).
Live-Dienst: `worker.js` mit `wrangler.toml` (Kurse, Verlauf, News, Freundeslisten, Geräte-Abgleich, Nutzungszählung).
Nach Änderungen an den Dateien in `sw.js` die `VERSION` erhöhen, damit installierte Apps die neue Fassung laden.
