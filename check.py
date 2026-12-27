"""Prüft vor dem Veröffentlichen, ob alles zusammenpasst. Aufruf: python3 check.py

Braucht nur Python und Node. Geprüft wird:
- wald/index.html entspricht dem, was wald/build.py erzeugt
- jeder gesprochene Text der Waldreise hat einen Clip, jedes Tier ein Bild
- jede fest verlinkte lokale Datei ist vorhanden (Gross-/Kleinschreibung zählt)
- das JavaScript hat keine Syntaxfehler
- jede falsche Antwort in den Rätseln der Stromreise hat einen Hinweis

Pfade, die das JavaScript erst beim Ausführen zusammensetzt, prüft das Skript nicht.
"""
import re
import subprocess
import sys
from pathlib import Path
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parent
WALD = ROOT / "wald"
# Ohne Pfade, an die JavaScript noch etwas anhängt ('audio/' + id)
LINK = re.compile(r"""\b(?:src|href)\s*=\s*["']([^"']*)["'](?!\s*\+)|\burl\(\s*["']?([^"')]*)["']?\s*\)""")
SCRIPT = re.compile(r"<script\b([^>]*)>(.*?)</script>", re.S | re.I)
SCRIPT_TYPE = re.compile(r"""\btype\s*=\s*["']?([^"'\s>]+)""", re.I)
INPUT_TYPES = {"text/javascript": "commonjs", "application/javascript": "commonjs", "module": "module"}

errors = []


def nonempty(path):
    return path.is_file() and path.stat().st_size > 0


def check_wald():
    sys.dont_write_bytecode = True
    sys.path.insert(0, str(WALD))
    from build import render
    from content import ANIMALS, CLIPS

    if (WALD / "index.html").read_text(encoding="utf-8") != render():
        errors.append("wald/index.html ist veraltet: python3 wald/build.py ausführen und das Ergebnis mit einchecken")

    needed = [f"audio/{clip}.mp3" for clip in CLIPS] + [f"img/a_{animal}.webp" for animal in ANIMALS]
    errors.extend(f"wald/{name} fehlt oder ist leer" for name in needed if not nonempty(WALD / name))


def check_links(source, text):
    for match in LINK.finditer(text):
        link = match[1] or match[2] or ""
        parts = urlsplit(link)
        if "${" in link or parts.scheme or parts.netloc or not parts.path:
            continue
        target = source.parent / unquote(parts.path)
        if target.is_dir():
            target /= "index.html"
        if not nonempty(target):
            errors.append(f"{source.relative_to(ROOT)} verweist auf {link}, die Datei fehlt oder ist leer")


def check_syntax(name, code, input_type="commonjs"):
    command = ["node", f"--input-type={input_type}", "--check", "-"]
    result = subprocess.run(command, input=code, capture_output=True, text=True, encoding="utf-8")
    if result.returncode:
        errors.append(f"Syntaxfehler in {name}:\n{result.stderr.strip()}")


# Listet Rätsel, bei denen auf eine falsche Antwort kein Hinweis folgt
HINTS = """
const { ST } = new Function(require('fs').readFileSync(0, 'utf8') + ';return { ST }')();
for (const s of ST) s.quiz.forEach((q, i) => (q.o || q.spots).forEach((_, k) => {
  if (k !== q.r && !(q.no || [])[k]) console.log(`Station ${s.nr}, Rätsel ${i + 1}: Hinweis zu Antwort ${k + 1} fehlt`);
}));
"""


def check_hints():
    code = (ROOT / "strom" / "stations.js").read_text(encoding="utf-8")
    result = subprocess.run(["node", "-e", HINTS], input=code, capture_output=True, text=True, encoding="utf-8")
    if result.returncode:
        errors.append(f"Rätsel der Stromreise nicht lesbar:\n{result.stderr.strip()}")
    errors.extend(result.stdout.splitlines())


check_wald()
check_hints()
for page in [ROOT / "index.html", *sorted(ROOT.glob("*/index.html"))]:
    html = page.read_text(encoding="utf-8")
    check_links(page, html)
    for attributes, code in SCRIPT.findall(html):
        found = SCRIPT_TYPE.search(attributes)
        input_type = INPUT_TYPES.get(found[1].lower() if found else "text/javascript")
        if input_type:
            check_syntax(page.relative_to(ROOT), code, input_type)
for script in sorted(ROOT.glob("*/*.js")):
    code = script.read_text(encoding="utf-8")
    check_links(script, code)
    check_syntax(script.relative_to(ROOT), code)

for error in errors:
    print("FEHLER:", error)
if errors:
    sys.exit(1)
print("Alles in Ordnung.")
