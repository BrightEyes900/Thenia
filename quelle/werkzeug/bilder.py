"""Erzeugt die festen Bilder der Website aus Dateien in vorlage/assets:
   - img/teilen.png      1200×630  Vorschau beim Teilen (WhatsApp, iMessage, …)
   - img/apple-touch-icon.png  180×180  Icon für den Home-Bildschirm
Aufruf: python3 werkzeug/bilder.py   (aus dem Ordner quelle/)"""
import asyncio, os, pathlib
from playwright.async_api import async_playwright
A = pathlib.Path(__file__).resolve().parent.parent / "vorlage" / "assets"
TEILEN = f"""<!DOCTYPE html><html lang="de"><head><meta charset="utf-8"><style>
@font-face{{font-family:Inter;font-weight:100 900;src:url({(A/'fonts/inter-var.woff2').as_uri()})}}
@font-face{{font-family:Newsreader;font-weight:200 800;src:url({(A/'fonts/newsreader-var.woff2').as_uri()})}}
@font-face{{font-family:Newsreader;font-style:italic;font-weight:200 800;src:url({(A/'fonts/newsreader-var-italic.woff2').as_uri()})}}
*{{box-sizing:border-box;margin:0}}
body{{width:1200px;height:630px;overflow:hidden;background:radial-gradient(900px 500px at 75% -10%,#F2F6EF,transparent 70%),#E3E8E1;color:#1E2622;font-family:Inter;position:relative}}
.links{{position:absolute;left:76px;top:70px;width:640px}}
.marke{{display:flex;align-items:center;gap:16px;font:600 34px Newsreader;letter-spacing:-.01em}}
.marke img{{width:58px;height:58px;border-radius:14px}}
h1{{font:600 66px/1.06 Newsreader;letter-spacing:-.02em;margin-top:58px}}
h1 em{{color:#24466E}}
mark{{background:#FFE04A;color:#1E2230;border-radius:8px;padding:0 .12em}}
p{{font:400 25px/1.45 Inter;color:#5A5F6E;margin-top:28px;width:600px}}
.tel{{position:absolute;right:84px;top:64px;width:300px;height:650px;border-radius:44px;background:#1E2622;padding:11px;box-shadow:0 30px 60px rgba(30,34,48,.22)}}
.tel img{{width:100%;height:100%;object-fit:cover;object-position:top;border-radius:34px}}
</style></head><body>
<div class="links"><div class="marke"><img src="{(A/'img/icon.svg').as_uri()}">Thenia</div>
<h1>Schreib <mark>Klausur</mark> in deine Notiz. Thenia plant <em>den Rest.</em></h1>
<p>Karteikarten, Übungszettel, Notizen und Lernzettel in einer App.</p></div>
<div class="tel"><img src="{(A/'img/decks.webp').as_uri()}"></div>
</body></html>"""
ICON = f"""<!DOCTYPE html><html><body style="margin:0;background:#1F3A66"><img src="{(A/'img/icon.svg').as_uri()}" style="display:block;width:180px;height:180px"></body></html>"""
async def main():
    async with async_playwright() as p:
        br = await p.chromium.launch(args=["--allow-file-access-from-files"])
        for html, w, h, ziel in [(TEILEN, 1200, 630, "img/teilen.png"), (ICON, 180, 180, "img/apple-touch-icon.png")]:
            tmp = A.parent / ("_tmp_%s.html" % w); tmp.write_text(html, encoding="utf-8")
            pg = await br.new_page(viewport={"width": w, "height": h}, device_scale_factor=1)
            await pg.goto(tmp.as_uri()); await pg.evaluate("document.fonts.ready"); await pg.wait_for_timeout(400)
            await pg.screenshot(path=str(A / ziel)); tmp.unlink(); print("geschrieben:", ziel)
        await br.close()
asyncio.run(main())
