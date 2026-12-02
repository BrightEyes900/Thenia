# Thenia-Website: Änderungen in Fassung 6 (gegenüber Fassung 5)

Stand 02.12.2026. Nur die Website, die App ist unverändert.

## Aussehen
- **Nur noch hell** (Salbei), auf allen Seiten. Kein dunkler Modus mehr, auch nicht auf der Fehlerseite.
- Glatter Salbei-Hintergrund mit dünner roter Randlinie links (wie bei Papier).
- Bilder lassen sich nicht mehr ziehen oder per langem Tippen speichern (nur eine Hürde, kein echter Schutz).

## Startseite
- **Oben:** statt der Notiz-Demo „Klausur erkannt“ steht rechts das App-Icon als Netzwerk aus Punkten. Es pulsiert leicht; beim Runterscrollen löst es sich langsam von außen nach innen auf und verteilt sich bis hinter „Fünf Bereiche, ein Kasten“, danach verblasst es.
- **Fünf Bereiche:** statt Tabs ein Stapel aus fünf Karteikarten (Meine Decks, Übungszettel, Notizen, Kalender, Lernzettel), je ein Bild und ein Satz. Beim Scrollen kommt Karte für Karte von unten und legt sich obenauf; beim Hochscrollen gleitet sie zurück.
- **Karte des Tages** (ersetzt die Probekarten): Überschrift, darunter das Datum, eine Frage pro Tag aus 45 (etwas anspruchsvoller). Gewählt nur nach Datum: kein Konto, keine Cookies, nichts gespeichert.
- **Stift-Abschnitt entfernt** („Rechne mit dem Stift“), ebenso der Menüpunkt „Stift“ und die Frage zur Handschrift auf der Startseite. Die Handschrift-Hilfe auf der Support-Seite bleibt.
- **Endspurt:** Bilder als Sofortbilder, kürzere Texte.
- **Tintenlinie:** Links zieht beim Scrollen ein kleiner Stift eine blaue Linie mit. Ganz unten zieht ein gelber Textmarker über „Klausur“, das Wort hüpft kurz.
- Häufige Fragen: „Wie erkennt Thenia meine Klausur?“ entfernt.
- Bei „Bewegung reduzieren“ (iPhone/Mac-Einstellung) steht alles still.

## Dateien
- Neu: `assets/papier.css`, `assets/papier.js`.
- Geändert: `index.html`, alle Unterseiten (Kopf: hell, papier.css, ohne „Stift“), `404.html`, `assets/site.css`, `assets/start.js`.
- Nicht mehr benutzt: `assets/img/stift.webp` (nicht im Paket; auf GitHub optional löschen).
- CSS/JS-Links tragen `?v=6`, damit Browser die neuen Dateien sicher laden.

## Bauprogramm (quelle/)
- Alles oben ist auch in `quelle/` übernommen (bau.py, vorlage/start-inhalt.html, vorlage/assets/), damit ein späterer Neubau es nicht überschreibt.
- Geprüft: Die Startseite aus bau.py ist identisch mit `ZUM-HOCHLADEN/index.html`. Ein kompletter Neubau mit den Rechtstexten wurde nicht getestet, weil die App-Datei nicht vorlag. Beim nächsten Neubau einmal alle Seiten ansehen.
- Neu in bau.py: `FASSUNG = "6"` (für `?v=`). Bei Fassung 7 hochzählen.

## Geprüft
- Alle Seiten auf Computer und Handy, auch unter der github.io-Adresse: keine Fehler, alle Links, Anker und Dateien vorhanden, Sicherheitsregel blockiert nichts.

## Weiterhin offen
- Impressum: „c/o Adressgeber #2408“ gegen die Freischalt-E-Mail prüfen.
- Handy-Screenshots stammen aus App v6.226 („beliebig viele Decks“) – später ersetzen.
- Kartenzahl „6.000+“ (Website) vs. „2.800“ (Store-Bilder) klären.
- Besucherzähler: nur ohne Zustimmungsbanner; noch nicht eingebaut.
