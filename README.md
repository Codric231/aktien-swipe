# Aktien-Swipe

Web-App zum Wischen durch über 200 Aktien: nach rechts merken, nach links verwerfen, Karte antippen zeigt, womit die Firma ihr Geld verdient.

- Quiz-Modus, Merkliste mit Notizen, Vergleich von 2–3 Aktien, Auswertung der Merkliste
- Live-Kurse und Börsennews auf Knopfdruck über einen eigenen kleinen Cloudflare-Dienst (siehe `live-worker/ANLEITUNG.md`)
- Installierbar auf dem Handy (Zum Startbildschirm hinzufügen), funktioniert offline
- Keine Anlageberatung. Steckbrief und Umsatzanteile sind gerundet, aus Modellwissen (Stand ca. 2024/25) und nicht geprüft.

Daten: `data.js`, `data2.js` (Firmen, Einnahmequellen), `extra.js` (Steckbrief, Anteile, Geschäftsmodell).
Nach Änderungen an den Dateien in `sw.js` die `VERSION` erhöhen, damit installierte Apps die neue Fassung laden.
