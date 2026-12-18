# Live-Dienst einrichten (ca. 10 Minuten, kostenlos)

Der Live-Dienst holt auf Knopfdruck aktuelle Kurse (Yahoo Finance) und Börsennews (Google News, deutsch) und gibt sie an die App weiter. Er läuft als Cloudflare Worker. Die kostenlose Stufe erlaubt 100.000 Abrufe pro Tag.

1. Kostenloses Konto anlegen: https://dash.cloudflare.com/sign-up
2. Im Dashboard **Workers & Pages** → **Create** → **Create Worker** wählen. Name: `aktien-swipe-live` → **Deploy**.
3. **Edit code** öffnen, alles löschen und den kompletten Inhalt von `worker.js` einfügen → **Deploy**.
4. Die Adresse oben kopieren, z. B. `https://aktien-swipe-live.DEINNAME.workers.dev`.
5. In der App auf das Zahnrad tippen, die Adresse einfügen und **Speichern & testen** wählen.

Wichtig: Der Dienst antwortet nur auf Anfragen von `https://codric231.github.io`. Läuft die App unter einer anderen Adresse, trage sie in `worker.js` oben bei `ALLOWED_ORIGINS` ein und deploye den Dienst neu.

Hinweise:
- Yahoo-Finance und Google-News-RSS sind keine offiziellen, garantierten Schnittstellen. Sie können sich ändern oder zeitweise Anfragen ablehnen.
- Kurse können je nach Börse verzögert sein.
- Wird für eine Aktie kein Kurs gefunden, stimmt vermutlich das Börsenkürzel nicht. Die Zuordnung steht in `index.html` in der Tabelle `YS`.
