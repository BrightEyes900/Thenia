#!/usr/bin/env python3
"""Baut die Webseite thenia.de aus der aktuellen App-Datei.

Aufruf:  python3 bau.py <karteikasten-...-vX.html> <zielordner> [codeberg|github|ionos]

Ohne dritte Angabe werden zwei Fassungen gebaut: <zielordner>/codeberg und <zielordner>/github.
Sie unterscheiden sich nur in Datenschutz Teil A (wer die Seite ausliefert) und in der
Pfaden: Alle Links sind relativ, damit die Seite auch unter NAME.github.io/REPO/ läuft.
Die eigene Domain trägt man bei GitHub unter Settings → Pages ein (keine CNAME-Datei nötig).

Impressum, Datenschutzerklärung und Nutzungsbedingungen kommen 1:1 aus der App
(Menü → Rechtliches, Fassung für iPhone/iPad), damit App und Webseite immer dasselbe sagen.
Fassung 6: nur hell, Gestaltung "Papier und Tinte" (vorlage/assets/papier.css + papier.js).
Neu dazu kommen nur: die Startseite (Vorlage: vorlage/start-inhalt.html, Gestaltung: vorlage/assets/),
die Support-Seite und Teil A der Datenschutzerklärung (was die Webseite selbst tut: Hosting, keine Cookies, E-Mail).
"""
import sys, os, re, html, shutil, datetime
from bs4 import BeautifulSoup, Comment

QUELLE, ZIEL_OBEN = sys.argv[1], sys.argv[2]
WAHL = sys.argv[3:] or ["codeberg", "github"]
HIER = os.path.dirname(os.path.abspath(__file__))
DOMAIN = "thenia.de"

# ── Angaben, die nicht aus der App kommen ────────────────────────────────────────────────
CO = "c/o Adressgeber #2408"                       # Zeile aus der Freischalt-E-Mail von Adressgeber (genau so übernehmen)
# Wo die Webseite liegt. Das E-Mail-Postfach bleibt in jedem Fall bei IONOS.
HOSTER = {
 "codeberg": dict(name="Codeberg e.V.", adr="Arminiusstraße 2–4, 10551 Berlin",
    text="Codeberg ist ein gemeinnütziger Verein mit Sitz in Berlin und betreibt seine Server in der EU.",
    link="https://codeberg.org/Codeberg/org/src/branch/main/PrivacyPolicy.md"),
 "github": dict(name="GitHub, Inc. (GitHub Pages)", adr="88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA",
    text="GitHub speichert nach eigenen Angaben die IP-Adresse von Besuchern einer GitHub-Pages-Seite aus Sicherheitsgründen. "
         "Dabei können Daten in die USA übermittelt werden. Für diese Übermittlung stützt sich GitHub auf die Garantien, die in seiner Datenschutzerklärung beschrieben sind.",
    link="https://docs.github.com/de/site-policy/privacy-policies/github-general-privacy-statement"),
 "ionos": dict(name="IONOS SE", adr="Elgendorfer Str. 57, 56410 Montabaur", text="", link=""),
}
MAILHOSTER = ("IONOS SE", "Elgendorfer Str. 57, 56410 Montabaur")
APP_STORE_URL = ""                                 # nach der Freigabe den Link zur App eintragen, dann erscheint der Knopf
STAND = datetime.date.today().strftime("%d.%m.%Y")
FASSUNG = "6"                                      # Website-Fassung; hängt an CSS/JS-Links (?v=6), damit Browser neue Dateien laden

s = open(QUELLE, encoding="utf-8").read()
ver = (re.findall(r"v6\.\d{3}", os.path.basename(QUELLE)) or ["?"])[0]

# Impressum-Daten aus der App
m = re.search(r"const IMPRESSUM_DATEN = \{(.*?)\};", s, re.S)
D = dict(re.findall(r'(\w+):\s*"([^"]*)"', m.group(1)))
if "beispiel:    false" not in m.group(1) and "beispiel: false" not in m.group(1):
    sys.exit("IMPRESSUM_DATEN enthält noch Beispieldaten – abgebrochen.")
for k in ("name", "strasse", "ort", "email", "kontakt2"):
    if not D.get(k): sys.exit("Impressum: " + k + " fehlt in der App.")

# Rechtstexte aus der App
i = s.find('<section class="seitenteil" id="sb-recht"'); j = s.find("</section>", i) + 10
soup = BeautifulSoup(s[i:j], "html.parser")

def ios(el):
    """Fassung für iPhone/iPad, wie die App sie dort zeigt."""
    for e in el.select("[data-ios]"):
        v = e.get("data-ios"); e.clear()
        if v: e.append(v)
        del e["data-ios"]
    for e in el.select(".nurcrew, .crewspaeter, .nurentwurf, .impbeispiel"): e.decompose()
    for c in el.find_all(string=lambda t: isinstance(t, Comment)): c.extract()
    for e in el.select("[data-imp]"):
        k = e.get("data-imp"); w = D.get(k, "").strip()
        if k == "strasse" and w: w = CO + ", " + w
        e.replace_with((e.get("data-imp-davor") or "") + w if w else "")
    for e in el.select("[data-imp-block]"):
        if not e.get_text(strip=True).replace("Rechtsform:", "").replace("Vertretungsberechtigt:", "").replace("Register:", "").replace("USt-IdNr.:", "").strip():
            e.decompose()
    for e in el.find_all(True):
        for a in list(e.attrs):
            if a not in ("href",): del e[a]
    return el

def inhalt(pid):
    el = ios(soup.find(id=pid))
    h = "".join(str(c) for c in el.contents).strip()
    # Verweise innerhalb der App → Links auf der Webseite
    h = h.replace("(Reiter „Datenschutz“)", '(<a href="/datenschutz/">Datenschutzerklärung</a>)')
    h = h.replace("Reiter „Datenschutz“", '<a href="/datenschutz/">Datenschutzerklärung</a>')
    h = h.replace("Reiter „Nutzungsbedingungen“", '<a href="/nutzungsbedingungen/">Nutzungsbedingungen</a>')
    h = h.replace("Reiter „Impressum“", '<a href="/impressum/">Impressum</a>')
    h = h.replace("wie im Impressum", 'wie im <a href="/impressum/">Impressum</a>')
    h = re.sub(r"\s+\n", "\n", h)
    return h

IMP, DS, NB = inhalt("rp-impressum"), inhalt("rp-datenschutz"), inhalt("rp-bedingungen")
# Anschrift im Impressum auf eigene Zeilen
IMP = IMP.replace(D["name"] + "<br/>" + CO + ", " + D["strasse"], D["name"] + "<br/>" + CO + "<br/>" + D["strasse"])
if CO not in IMP: sys.exit("Impressum: c/o-Zeile nicht eingesetzt.")

E = html.escape
MAIL = D["email"]

# ── Seitenrahmen ─────────────────────────────────────────────────────────────────────────
SEITEN = [("/", "Start"), ("/support/", "Support"), ("/impressum/", "Impressum"), ("/datenschutz/", "Datenschutz"), ("/nutzungsbedingungen/", "Nutzungsbedingungen")]

# Sicherheitsregel: nur Dateien von der eigenen Seite. (style 'unsafe-inline' wegen einzelner style-Attribute;
# frame-ancestors und HSTS gehen per meta nicht, GitHub Pages erlaubt keine eigenen HTTP-Header.)
CSP = ("default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; "
       "font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'none'; form-action 'none'")

NAV = [("/#bereiche", "Bereiche"), ("/#endspurt", "Endspurt"), ("/#preise", "Preise"), ("/support/", "Support")]

def seite(pfad, titel, beschreibung, body, start=False):
    nav = "".join('<a href="%s"%s%s>%s</a>' % (p, ' class="immer"' if p == "/support/" else "", ' aria-current="page"' if p == pfad else "", n) for p, n in NAV)
    fuss = "".join('<a href="%s">%s</a>' % (p, n) for p, n in SEITEN[1:])
    inhalt_ = body if start else '<div class="wrap doc">\n' + body + '\n</div>'
    skript = (f'\n<script src="/assets/start.js?v={FASSUNG}" defer></script>\n<script src="/assets/papier.js?v={FASSUNG}" defer></script>') if start else ""
    return f"""<!DOCTYPE html>
<html lang="de" data-theme="light">
<head>
<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="{CSP}">
<meta name="referrer" content="strict-origin-when-cross-origin">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{E(titel)}</title>
<meta name="description" content="{E(beschreibung)}">
<link rel="canonical" href="https://{DOMAIN}{pfad}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Thenia">
<meta property="og:locale" content="de_DE">
<meta property="og:url" content="https://{DOMAIN}{pfad}">
<meta property="og:title" content="{E(titel)}">
<meta property="og:description" content="{E(beschreibung)}">
<meta property="og:image" content="https://{DOMAIN}/assets/img/teilen.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Thenia: Schreib Klausur in deine Notiz. Thenia plant den Rest.">
<meta name="twitter:card" content="summary_large_image">
<link rel="apple-touch-icon" href="/assets/img/apple-touch-icon.png">
<meta name="color-scheme" content="light">
<meta name="theme-color" content="#E3E8E1">
<link rel="icon" href="/assets/img/icon.svg" type="image/svg+xml">
<link rel="preload" href="/assets/fonts/inter-var.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/newsreader-var.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/site.css?v={FASSUNG}">
<link rel="stylesheet" href="/assets/papier.css?v={FASSUNG}">{skript}
</head>
<body>
<header><div class="wrap">
  <a class="logo" href="/"><img src="/assets/img/icon.svg" alt="" width="34" height="34">Thenia</a>
  <nav aria-label="Seite">{nav}</nav>
  <a class="btn" href="/#laden">App laden</a>
</div></header>
<main id="top">
{inhalt_}
</main>
<footer><div class="wrap"><span>© {datetime.date.today().year} Thenia</span>{fuss}</div></footer>
</body>
</html>
"""

# ── Startseite ───────────────────────────────────────────────────────────────────────────
if APP_STORE_URL:
    KNOPF = f'<a class="btn" href="{E(APP_STORE_URL)}">Im App Store laden</a>'; LADEN = "Thenia gibt es im App Store für iPhone und iPad."
else:
    KNOPF = '<a class="btn" aria-disabled="true">Bald im App Store</a>'; LADEN = "Thenia erscheint bald im App Store für iPhone und iPad."
START = open(os.path.join(HIER, "vorlage", "start-inhalt.html"), encoding="utf-8").read()
START = START.replace("{{MAIL}}", E(MAIL)).replace("{{STORE_KNOPF}}", KNOPF).replace("{{LADEN_TEXT}}", LADEN)
if "{{" in START: sys.exit("Startseite: Platzhalter übrig.")

# ── Support ──────────────────────────────────────────────────────────────────────────────
FAQ = [
 ("Wie erreiche ich den Support?", f'Schreib eine E-Mail an <a href="mailto:{E(MAIL)}">{E(MAIL)}</a>. Beschreib kurz, was passiert ist, und nenn dein Gerät (z. B. iPad, iOS-Version). In der App geht das auch über „Feedback geben“.'),
 ("Wie kündige ich Thenia Pro?", "Abos aus dem App Store kündigst du bei Apple: auf dem iPhone oder iPad in <b>Einstellungen → [dein Name] → Abonnements → Thenia</b>. In der App führt „Abo verwalten“ auf der Seite Thenia Pro direkt dorthin. Kündige spätestens 24 Stunden vor Ende des Zeitraums, sonst verlängert sich das Abo."),
 ("Ich habe Pro gekauft, aber die App zeigt Free.", "Öffne in der App die Seite <b>Thenia Pro</b> und tippe auf <b>Käufe wiederherstellen</b>. Du musst mit demselben Apple Account angemeldet sein, mit dem du gekauft hast."),
 ("Wie bekomme ich mein Geld zurück?", 'Erstattungen laufen über Apple: <a href="https://reportaproblem.apple.com">reportaproblem.apple.com</a>. Der Anbieter von Thenia kann Käufe im App Store nicht selbst erstatten.'),
 ("Brauche ich ein Konto?", "Nein. Thenia funktioniert ohne Konto und ohne Internet. Deine Karten, Notizen und dein Lernstand liegen nur auf deinem Gerät."),
 ("Wie sichere ich meine Daten oder nehme sie auf ein neues Gerät mit?", "Im Menü unter <b>Alles sichern</b> erzeugt Thenia eine Datei mit deinen Decks, Notizen und deinem Lernstand. Lege sie z. B. in „Dateien“ ab und lies sie auf dem neuen Gerät wieder ein. Ohne Sicherung gehen die Daten verloren, wenn du die App löschst."),
 ("Die Handschrift wird falsch gelesen.", "Tippe die Antwort unter der Aufgabe an, dann das falsche Zeichen, und gib das richtige ein – Thenia lernt daraus. Gelesen werden Ziffern, + − = · × / ( ) , x und y. Unter <b>Einstellungen</b> des Übungsblatts kannst du „Handschrift lesen“ ausschalten oder „Gelernte Handschrift vergessen“."),
 ("Ich habe einen Fehler in einer Karte oder Aufgabe gefunden.", f'Danke! Schreib uns die Karte oder den Zettel und was falsch ist an <a href="mailto:{E(MAIL)}">{E(MAIL)}</a>.'),
]
SUPPORT = "<h1>Support</h1>\n" + '<p class="lede">Hilfe zu Thenia. Schreib uns, wir antworten in der Regel innerhalb weniger Tage.</p>\n' + \
    f'<div class="kontakt"><div><b>E-Mail</b><a href="mailto:{E(MAIL)}">{E(MAIL)}</a></div><div><b>In der App</b>über „Feedback geben“</div><div><b>Anschrift</b>siehe <a href="/impressum/">Impressum</a></div></div>\n' + \
    "<h2>Häufige Fragen</h2>\n" + "\n".join(f"<details><summary>{q}</summary><p>{a}</p></details>" for q, a in FAQ)

# ── Datenschutz Teil A: die Webseite ─────────────────────────────────────────────────────
def teil_a(h):
    H = HOSTER[h]
    extra = (" " + E(H["text"])) if H["text"] else ""
    mehr = f' Mehr dazu: <a href="{E(H["link"])}">Datenschutzhinweise von {E(H["name"].split(" (")[0])}</a>.' if H["link"] else ""
    return f"""<p class="teil">Teil A · Diese Webseite</p>
<div class="recht">
<p><b>A1. Verantwortlicher:</b> {E(D["name"])}, Anschrift und E-Mail wie im <a href="/impressum/">Impressum</a>.</p>
<p><b>A2. Hosting und Server-Protokolle:</b> Die Webseite wird von {E(H["name"])}, {E(H["adr"])}, ausgeliefert.{extra} Wenn du eine Seite aufrufst, verarbeitet der Server technisch notwendige Angaben: deine IP-Adresse, Datum und Uhrzeit, die aufgerufene Seite, die übertragene Datenmenge, die zuvor besuchte Seite und Angaben zu Browser und Betriebssystem. Das ist nötig, um die Seite auszuliefern und den Betrieb abzusichern, etwa gegen Angriffe. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO; das berechtigte Interesse liegt in einer sicheren, funktionierenden Webseite. Der Anbieter von Thenia sieht diese Angaben nicht, wertet sie nicht aus und führt sie nicht mit anderen Daten zusammen.{mehr}</p>
<p><b>A3. Keine Cookies, kein Tracking:</b> Die Webseite setzt keine Cookies, nutzt keine Analyse- oder Werbedienste und lädt keine Inhalte von anderen Servern. Auch die Schriften liegen auf dem eigenen Server. Deshalb gibt es kein Cookie-Banner.</p>
<p><b>A4. Kontakt per E-Mail:</b> Schreibst du eine E-Mail, verarbeitet der Anbieter deine Adresse und den Inhalt, um deine Anfrage zu beantworten. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO, wenn es um die Nutzung der App geht, sonst Art. 6 Abs. 1 lit. f DSGVO. Das Postfach liegt bei {E(MAILHOSTER[0])}, {E(MAILHOSTER[1])}. Die E-Mail wird gelöscht, wenn die Anfrage erledigt ist, es sei denn, gesetzliche Aufbewahrungspflichten verlangen etwas anderes.</p>
<p><b>A5. Deine Rechte:</b> Für die Webseite gelten dieselben Rechte wie für die App (Auskunft, Berichtigung, Löschung, Einschränkung, Widerspruch, Beschwerde bei einer Aufsichtsbehörde); sie sind in Teil B beschrieben.</p>
</div>
<p class="teil">Teil B · Die App Thenia</p>
<p class="stand">Derselbe Text wie in der App unter Menü → Rechtliches → Datenschutz.</p>"""

def recht(titel, intro, text):
    return f'<h1>{titel}</h1>\n<p class="stand">Stand: {STAND} · App-Fassung {ver}</p>\n{intro}\n<div class="recht">\n{text}\n</div>'

for h in WAHL:
    ZIEL = os.path.join(ZIEL_OBEN, h) if len(WAHL) > 1 else ZIEL_OBEN
    if os.path.exists(ZIEL): shutil.rmtree(ZIEL)
    shutil.copytree(os.path.join(HIER, "vorlage", "assets"), os.path.join(ZIEL, "assets"))
    def schreib(rel, inhalt_):
        # Relative Pfade: dieselben Dateien laufen unter https://thenia.de/ und unter
        # https://NAME.github.io/REPO/ (Vorschau, bevor die Domain verbunden ist).
        if rel.endswith(".html") and rel != "404.html":
            vor = "../" * rel.count("/") or "./"
            inhalt_ = re.sub(r'(href|src)="/(?!/)', lambda m: f'{m.group(1)}="{vor}', inhalt_)
        p = os.path.join(ZIEL, rel); os.makedirs(os.path.dirname(p), exist_ok=True)
        open(p, "w", encoding="utf-8").write(inhalt_)
    schreib("index.html", seite("/", "Thenia – Karteikarten & Übungen", "Thenia: Karteikarten, 191 Übungszettel, Notizen und Lernzettel in einer App. Klausur in die Notiz schreiben, Thenia plant den Endspurt. Ohne Konto.", START, start=True))
    schreib("support/index.html", seite("/support/", "Support – Thenia", "Hilfe zu Thenia: Kontakt, Abo kündigen, Käufe wiederherstellen, Daten sichern.", SUPPORT))
    schreib("impressum/index.html", seite("/impressum/", "Impressum – Thenia", "Impressum von Thenia.", recht("Impressum", "", IMP)))
    schreib("datenschutz/index.html", seite("/datenschutz/", "Datenschutzerklärung – Thenia", "Datenschutzerklärung für die Webseite thenia.de und die App Thenia.", recht("Datenschutz&shy;erklärung", teil_a(h), DS)))
    schreib("nutzungsbedingungen/index.html", seite("/nutzungsbedingungen/", "Nutzungsbedingungen – Thenia", "Nutzungsbedingungen der App Thenia.", recht("Nutzungs&shy;bedingungen", "", NB)))
    # 404 wird unter beliebigen Adressen ausgeliefert: darum ohne eigene Dateien, Links fest auf die Domain
    schreib("404.html", f"""<!DOCTYPE html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Seite nicht gefunden – Thenia</title>
<style>body{{margin:0;min-height:100vh;display:grid;place-items:center;background:#E3E8E1;color:#1E2622;font:17px/1.5 -apple-system,system-ui,"Segoe UI",sans-serif;padding:24px}}h1{{font:600 2rem Georgia,serif;margin:0 0 8px}}a{{color:#24466E}}</style></head>
<body><main><h1>Seite nicht gefunden</h1><p>Zur <a href="https://{DOMAIN}/">Startseite</a> oder zum <a href="https://{DOMAIN}/support/">Support</a>.</p></main></body></html>
""")
    if h == "ionos": schreib(".htaccess", "# Immer über HTTPS\nRewriteEngine On\nRewriteCond %{HTTPS} !=on\nRewriteRule ^ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]\nErrorDocument 404 /404.html\n")
    schreib("robots.txt", f"User-agent: *\nAllow: /\n\nSitemap: https://{DOMAIN}/sitemap.xml\n")
    heute = datetime.date.today().isoformat()
    schreib("sitemap.xml", '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
        "".join(f"  <url><loc>https://{DOMAIN}{p_}</loc><lastmod>{heute}</lastmod></url>\n" for p_, _ in SEITEN) + "</urlset>\n")
    print("gebaut:", ZIEL, "für", HOSTER[h]["name"])
print("aus", ver, "| Impressum:", D["name"], "/", CO, "/", D["strasse"], "/", D["ort"])
