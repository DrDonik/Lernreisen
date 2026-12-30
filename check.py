"""Prüft vor dem Veröffentlichen, ob alles zusammenpasst. Aufruf: python3 check.py

Braucht nur Python und Node. Geprüft wird:
- wald/index.html entspricht dem, was wald/build.py erzeugt
- jeder gesprochene Text der Waldreise hat einen Clip, jedes Tier ein Bild
- jede fest verlinkte lokale Datei ist vorhanden (Gross-/Kleinschreibung zählt)
- das JavaScript hat keine Syntaxfehler
- jede falsche Antwort in den Rätseln der Stromreise hat einen Hinweis
- jeder Satz des Waschbären in der Stromreise hat einen Clip

Pfade, die das JavaScript erst beim Ausführen zusammensetzt, prüft das Skript nicht.
"""
import json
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


# Listet Sätze aus szenen.js ohne Eintrag in stimme.js und danach alle Clipnamen
VOICE = """
const [scenes, voice, stations] = JSON.parse(require('fs').readFileSync(0, 'utf8'));
const g = new Proxy({}, { get: () => ['', '', ''] }), d = new Proxy({}, { get: () => () => '' });
const { SZENEN, STIMME, REDEN, SCHILD, ST } = new Function('STROM', stations + scenes + voice + ';return { SZENEN, STIMME, REDEN, SCHILD, ST }')({ D: d, G: g, zelle: () => '' });
const said = Object.values(SZENEN).flatMap(z => [z.satz, ...z.schritte.map(q => q.t), z.ende]).concat(Object.values(REDEN).flat().map(q => q[1]),
  // Schilder der Übersicht: höchstens acht Stationen in einem Raum
  Array.from({ length: 8 }, (_, i) => SCHILD.hebel(i + 1)), SCHILD.vorhang, SCHILD.tiere, ST.map(s => s.name));
console.log(JSON.stringify([[...new Set(said)].filter(t => !STIMME[t]), Object.values(STIMME)]));
"""


def check_voice():
    sources = [(ROOT / "strom" / name).read_text(encoding="utf-8") for name in ("szenen.js", "stimme.js", "stations.js")]
    result = subprocess.run(["node", "-e", VOICE], input=json.dumps(sources), capture_output=True, text=True, encoding="utf-8")
    if result.returncode:
        errors.append(f"Sätze des Waschbären nicht lesbar:\n{result.stderr.strip()}")
        return
    missing, clips = json.loads(result.stdout)
    errors.extend(f"Waschbär: kein Clip für «{text}» in strom/stimme.js" for text in missing)
    errors.extend(f"strom/audio/{clip}.mp3 fehlt oder ist leer" for clip in clips if not nonempty(ROOT / "strom" / "audio" / f"{clip}.mp3"))


# Führt den Anfang von app.js mit einer Attrappe der Seite aus, weil die Bautexte erst dort entstehen
READING = """
const [stations, app, reading] = JSON.parse(require('fs').readFileSync(0, 'utf8'));
const head = app.split('/* ---------- Grundbild ---------- */');
if (head.length !== 2) throw new Error('Marke «Grundbild» fehlt in strom/app.js');
const { ST, LOOK, LOOKM, LUPE, LESEN, texte } = new Function('document', 'matchMedia',
  stations + reading + head[0].replace('{', '') + ';return { ST, LOOK, LOOKM, LUPE, LESEN, texte }')({ getElementById: () => ({}) }, () => ({}));
// Sätze, die im Ablauf selbst stehen
const fixed = ['Gebaut!', 'Geschafft!', 'Frei spielen', 'Lupe', 'Von vorn?', 'Schau genau hin!', 'Du hattest recht!', 'Überraschung!', 'Tippe auf ein Teil. Dann siehst du es ganz gross.',
  'Was möchtest du nochmals machen?', 'Der Magnet ist schon da. Das reicht nicht.', 'Jetzt ist die Klammer ein schwacher Magnet.'];
const changed = fixed.filter(t => !app.includes(t));
const read = new Set([...ST.flatMap(texte), ...[...LOOK, ...LOOKM, ...Object.values(LUPE)].flatMap(q => [q.h, q.t].filter(Boolean)), ...fixed]);
console.log(JSON.stringify([[...read].filter(t => !LESEN[t]), Object.keys(LESEN).filter(t => !read.has(t)), Object.values(LESEN), changed]));
"""


def check_reading():
    sources = [(ROOT / "strom" / name).read_text(encoding="utf-8") for name in ("stations.js", "app.js", "lesen.js")]
    result = subprocess.run(["node", "-e", READING], input=json.dumps(sources), capture_output=True, text=True, encoding="utf-8")
    if result.returncode:
        errors.append(f"Texte der Stationen nicht lesbar:\n{result.stderr.strip()}")
        return
    missing, unused, clips, changed = json.loads(result.stdout)
    errors.extend(f"Vorlesen: kein Clip für «{text}» in strom/lesen.js" for text in missing)
    errors.extend(f"Vorlesen: «{text}» in strom/lesen.js kommt in keiner Station vor" for text in unused)
    errors.extend(f"Vorlesen: «{text}» steht nicht mehr in strom/app.js" for text in changed)
    folder = ROOT / "strom" / "vorlesen"
    errors.extend(f"strom/vorlesen/{clip}.mp3 fehlt oder ist leer" for clip in clips if not nonempty(folder / f"{clip}.mp3"))
    errors.extend(f"strom/vorlesen/{clip.name} wird nicht verwendet" for clip in folder.glob("*.mp3") if clip.stem not in clips)


def check_hints():
    code = (ROOT / "strom" / "stations.js").read_text(encoding="utf-8")
    result = subprocess.run(["node", "-e", HINTS], input=code, capture_output=True, text=True, encoding="utf-8")
    if result.returncode:
        errors.append(f"Rätsel der Stromreise nicht lesbar:\n{result.stderr.strip()}")
    errors.extend(result.stdout.splitlines())


check_wald()
check_hints()
check_voice()
check_reading()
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
