# Lernreisen

Interaktive Lernreisen für Kinder der 2. Klasse. Alles wird vorgelesen, optimiert für das iPad.

- [Übersicht](https://drdonik.github.io/Lernreisen/)
- [Waldreise](https://drdonik.github.io/Lernreisen/wald/)

## Aufbau

Jede Reise liegt in einem eigenen Ordner und funktioniert für sich allein. In `wald/` entsteht `index.html` aus `index.tpl.html` (Seite und Ablauf) und `content.py` (gesprochene Texte):

    python3 wald/build.py

Neue oder geänderte Texte brauchen zusätzlich einen neuen Clip in `wald/audio/`.

## Lizenz

Waldreise von DrDonik, [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Bilder und Stimme wurden mit KI erzeugt. Ausgenommen sind:

- Tiergeräusche (`wald/audio/snd_*.mp3`): eigene Lizenzen, Urheber und Quellen stehen auf der Startseite der Waldreise unter «Für Eltern».
- Schriften Andika und Fredoka: SIL Open Font License 1.1.
