# Italiano passo passo

Interaktive Italienisch-Lern-App von A1 bis B2: Regeln, «Wann & warum», Übungen, Lückentexte, Spickzettel, Hören, Lesen und Verbtrainer.

## Online stellen mit GitHub Pages

1. Lade alle Dateien dieses Ordners in ein GitHub-Repository hoch. Die Datei `index.html` und der Ordner `audio` müssen dabei im obersten Verzeichnis liegen.
2. Öffne im Repository **Settings → Pages**.
3. Wähle unter «Branch» den Branch `main` und den Ordner `/ (root)` und klicke auf **Save**.
4. Nach etwa einer Minute ist die App unter `https://DEIN-NAME.github.io/REPO-NAME/` erreichbar.

## Ordner

- `index.html`: die fertige App, eine einzige Datei
- `audio/`: die eingebaute Stimme (Nicola) für alle gesprochenen Inhalte
- `quelle/`: Quelldateien zum Weiterbearbeiten. `python3 build.py` (im Ordner `quelle`) baut daraus eine neue `index.html`.

## Unterschiede zur Version in Claude

- Der Fortschritt wird im Browser gespeichert (localStorage), also pro Gerät und Browser. Er wird nicht zwischen Geräten abgeglichen.
- Die Korrektur freier Schreibaufgaben und die Schaltfläche «genauer fragen» brauchen Claude und erscheinen hier nicht oder funktionieren nicht. Die eingebauten Erklärungen («Warum ist das falsch?») funktionieren normal.
- Die Stimme kommt aus den Audiodateien im Ordner `audio`. Texte ohne Aufnahme werden mit der Stimme deines Geräts vorgelesen.
