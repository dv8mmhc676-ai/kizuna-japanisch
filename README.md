# Kizuna · Japanisch

Japanisch-Lern-App zum Lehrwerk „Kizuna" (Lektion 0a, 0b, 1–3): Lektionen, Vokabeln, Grammatik und Karteikarten. Läuft als Offline-Web-App.

**App:** https://dv8mmhc676-ai.github.io/kizuna-japanisch/

## Auf dem iPhone installieren
1. Link in **Safari** öffnen.
2. Teilen-Knopf → **Zum Home-Bildschirm**.
3. Die App einmal mit Internet starten. Danach läuft sie auch offline.

Der Lernfortschritt wird auf dem Gerät gespeichert.

## Aufbau
- `index.html`, `sw.js`, `manifest.json`, Icons: die fertige App (wird von `quelle/build.py` erzeugt)
- `quelle/`: Vorlage `app.html` und Build-Skript. Das Skript liest die Markdown-Dateien des Lehrwerks ein.

Kartendaten: [Natural Earth](https://www.naturalearthdata.com/) (gemeinfrei).
