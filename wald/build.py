"""Erzeugt index.html aus index.tpl.html und content.py. Aufruf: python3 build.py"""
import json
from pathlib import Path

from content import ANIMALS, CLIPS

here = Path(__file__).parent
dump = lambda d: json.dumps(d, ensure_ascii=False)
html = (here / "index.tpl.html").read_text(encoding="utf-8")
html = html.replace("/*CLIPS*/", dump(CLIPS)).replace("/*ANIMALS*/", dump({k: v[0] for k, v in ANIMALS.items()}))
(here / "index.html").write_text(html, encoding="utf-8")
