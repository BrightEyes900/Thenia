# thenia.de mit GitHub Pages online stellen (Fassung 5)

Neu gegenüber Fassung 4: Vorschau beim Teilen, Icon für den Home-Bildschirm, Sicherheitsregel im Seitenkopf sowie robots.txt und sitemap.xml für Suchmaschinen.

Hochgeladen wird nur der **Inhalt** des Ordners `ZUM-HOCHLADEN`.

**Fassung 4 schon hochgeladen?** Dann gehst du im Repository auf **Add file → Upload files**, ziehst wieder alles aus `ZUM-HOCHLADEN` hinein und klickst auf **Commit changes**. Gleichnamige Dateien werden ersetzt, neue kommen dazu. Alles andere hier (Anleitung, `quelle/`, Vorschau) bleibt auf deinem Mac.

Alle Links sind relativ. Die Seite funktioniert deshalb sofort unter `DEINNAME.github.io/thenia/` und später genauso unter `thenia.de`.

## 1. Repository anlegen
1. Melde dich bei github.com an.
2. Klicke oben rechts auf **+ → New repository**.
3. Name: `thenia`. Sichtbarkeit: **Public** (im kostenlosen Tarif nötig).
4. Klicke auf **Create repository**.

## 2. Per Drag & Drop hochladen
1. Klicke auf der leeren Repository-Seite auf den Link **uploading an existing file**.
2. Öffne im Finder den Ordner `ZUM-HOCHLADEN`. Markiere **alles darin** mit ⌘A.
3. Zieh die Auswahl ins Browserfenster. Die Ordner `assets`, `support`, `impressum`, `datenschutz` und `nutzungsbedingungen` werden mit hochgeladen.
   - Am besten nimmst du Chrome. Falls Safari die Ordner nicht übernimmt, nimm Chrome.
   - Zur Kontrolle: Es sind 29 Dateien.
4. Klicke unten auf **Commit changes**.

## 3. Pages einschalten
1. Gehe im Repository zu **Settings → Pages**.
2. Wähle unter **Build and deployment** die Quelle **Deploy from a branch**, den Branch **main** und den Ordner **/ (root)**. Dann **Save**.
3. Nach 1–2 Minuten steht oben ein Link wie `https://DEINNAME.github.io/thenia/`. Öffne ihn und schau dir die Seite an.

## 4. thenia.de verbinden
1. Lege bei **IONOS → Domains & SSL → thenia.de → DNS** diese Einträge an:

   | Typ | Hostname | Wert |
   |---|---|---|
   | A | @ | 185.199.108.153 |
   | A | @ | 185.199.109.153 |
   | A | @ | 185.199.110.153 |
   | A | @ | 185.199.111.153 |
   | CNAME | www | DEINNAME.github.io |

   - Vorhandene **A- und AAAA-Einträge für `@` und `www`** löschst du.
   - **Alles für E-Mail bleibt stehen:** MX, der TXT-Eintrag mit „v=spf1…“ und „autodiscover“. Sonst kommt bei contact@thenia.de keine Post mehr an.
2. Trag auf GitHub unter **Settings → Pages → Custom domain** `thenia.de` ein und klicke auf **Save**. GitHub prüft dann die DNS-Einträge. Das kann bis zu ein paar Stunden dauern.
3. Wenn die Prüfung grün ist, setze den Haken bei **Enforce HTTPS**.

## 5. Domain bei GitHub verifizieren (Schutz vor Übernahme)
Damit kann kein anderes GitHub-Konto thenia.de für seine Seite eintragen.
1. Klick auf GitHub oben rechts auf dein **Profilbild → Settings**. Das sind die Einstellungen deines Kontos, nicht die des Repositorys.
2. Wähl links **Pages** und dann **Add a domain**. Gib `thenia.de` ein und klick auf **Add domain**.
3. GitHub zeigt einen **TXT-Eintrag**, mit einem Namen wie `_github-pages-challenge-DEINNAME` und einem langen Code als Wert.
4. Leg bei IONOS im DNS einen neuen Eintrag an. Typ **TXT**, Hostname `_github-pages-challenge-DEINNAME`; den Teil `.thenia.de` ergänzt IONOS selbst. Als Wert nimmst du den Code von GitHub.
5. Klick zurück auf GitHub auf **Verify**. Wenn es nicht sofort klappt, versuch es nach 10–30 Minuten erneut. Den TXT-Eintrag danach **nicht löschen**.

## Fassung 6 hochladen (Website ist schon online)
1. Entpacke `thenia-de-website-6.zip` auf dem Mac.
2. Öffne auf GitHub das Repository **BrightEyes900/Thenia**.
3. Klicke auf **Add file → Upload files** (bei schmalem Fenster: **+**).
4. Öffne im Finder `thenia-de-website-6` → **`ZUM-HOCHLADEN`**, geh **hinein**, drück **⌘A** und zieh alles ins Browserfenster. Nicht den Ordner selbst, nicht die Zip.
5. Warte, bis die Liste fertig ist (30 Dateien, darunter `assets/papier.css` und `assets/papier.js` neu).
6. Commit message: `Website Fassung 6`. **Commit directly to the main branch** lassen. Dann **Commit changes**.
7. Oben auf **Actions**: warten, bis der grüne Haken da ist (1–2 Minuten). Dann https://thenia.de öffnen und einmal neu laden.

Gleichnamige Dateien werden ersetzt. Die Datei `CNAME` (deine Domain) bleibt unberührt, sie ist nicht im Paket.

**Optional aufräumen:** `assets/img/stift.webp` wird nicht mehr benutzt. Im Repository auf die Datei klicken → **…** → **Delete file** → **Commit changes**. Nötig ist das nicht.

**Prüfen nach dem Hochladen:** Startseite (Icon oben, beim Scrollen fliegt es auseinander), Support, Impressum, Datenschutz, Nutzungsbedingungen. Die Adressen für App Store Connect bleiben gleich.

## Später etwas ändern
- **Einzelne Datei ersetzen:** Ins Repository gehen, **Add file → Upload files**, die neue Datei mit gleichem Namen und im gleichen Ordner hineinziehen, dann **Commit**.
- **Ganze neue Fassung:** Den ganzen Inhalt von `ZUM-HOCHLADEN` wieder hineinziehen. Gleichnamige Dateien werden ersetzt.

## Für App Store Connect
- Support-URL: https://thenia.de/support/
- Datenschutzrichtlinie-URL: https://thenia.de/datenschutz/

Diese Adressen funktionieren erst, wenn Schritt 4 durch ist. Zum Testen vorher geht die `github.io`-Adresse.

## Vor dem Hochladen
- **c/o-Zeile im Impressum:** Prüfe „c/o Adressgeber #2408“ gegen die Freischalt-E-Mail von Adressgeber.
- **Datenschutz Teil A** nennt GitHub als Hoster. Ich bin kein Anwalt; lass die Rechtstexte im Zweifel prüfen.
