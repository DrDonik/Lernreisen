# Lernreisen

Interaktive Lernreisen für Kinder der 2. Klasse. Optimiert für das iPad. Die Waldreise wird vorgelesen. In der Stromreise spricht der Waschbär im Theater, eine zweite Stimme liest die Texte der Stationen vor.

- [Übersicht](https://drdonik.github.io/Lernreisen/)
- [Waldreise](https://drdonik.github.io/Lernreisen/wald/)
- [Stromreise](https://drdonik.github.io/Lernreisen/strom/), Begleitung zum Baukasten «Easy Elektro Start» von KOSMOS

## Aufbau

Jede Reise liegt in einem eigenen Ordner und funktioniert für sich allein. In `wald/` entsteht `index.html` aus `index.tpl.html` (Seite und Ablauf) und `content.py` (gesprochene Texte):

    python3 wald/build.py

Neue oder geänderte Texte brauchen zusätzlich einen neuen Clip in `wald/audio/`.

`strom/` braucht keinen Build: `stations.js` enthält Texte und Schaltungen, `app.js` Ablauf und Simulation, `theater.js` die Übersicht (Theater hinter der Bühne mit Finale) und `szenen.js` die gemalten Szenen vor und nach jeder Station. Wie viel Strom fliesst und damit die Anzahl der Pfeile, steht nur in `AMPERE` in `stations.js`.

## Änderungen

`main` wird automatisch veröffentlicht. Änderungen kommen über Pull Requests dorthin, der Ablauf steht in [AGENTS.md](AGENTS.md). Ob alles zusammenpasst (Build aktuell, Clips und verlinkte Dateien vorhanden, JavaScript ohne Syntaxfehler), prüft auch lokal:

    python3 check.py

## Lizenz

Waldreise und Stromreise von DrDonik, [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Die Lizenz gilt nur für die eigenen Texte, Bilder, Stimmen und den Code. Bilder und Stimmen wurden mit KI erzeugt. Ausgenommen sind:

- Versuche aus «Easy Elektro Start» und «Easy Elektro Light» und ihre Anleitungen: Sie stammen von KOSMOS.
- Tiergeräusche (`wald/audio/snd_*.mp3`): eigene Lizenzen, Urheber und Quellen stehen auf der Startseite der Waldreise unter «Für Eltern».
- Schriften Andika und Fredoka: SIL Open Font License 1.1.
