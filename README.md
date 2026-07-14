# Kalender & Planer

Eine React/TypeScript-App mit zwei Ansichten:

- **Kalender** – klassische Monats-, Wochen- und Tagesansicht für Termine.
- **Planer** – Aufgaben mit Zeitangabe hinzufügen; der Planer ordnet sie
  automatisch in einer sinnvollen, effizienten Reihenfolge an (z.B.
  Staubsaugen vor Wischen) und berechnet daraus einen Tagesablauf mit
  Uhrzeiten. Aufgaben mit fester Uhrzeit werden als Fixpunkte eingeplant,
  alle anderen füllen die Zeit dazwischen lückenlos auf.

Der Kalender zeigt ausschließlich manuell angelegte Termine. Umgekehrt
fließen Kalendertermine als feste Zeitblöcke in den Tagesplan des Planers
ein – der Scheduler ordnet die Aufgaben effizient darum herum an.

Die Reihenfolge-Logik liegt in `src/lib/taskRules.ts` (Regeln je Kategorie)
und `src/lib/scheduler.ts` (Berechnung des Tagesplans). Alle Daten werden
im `localStorage` des Browsers gespeichert.

## Entwicklung

```bash
npm install
npm run dev      # Dev-Server
npm run build    # Produktions-Build (tsc + vite build)
npm run lint      # Oxlint
```

## Docker

Multi-Stage-Build: Node baut die statischen Dateien, nginx liefert sie aus.

```bash
docker compose up --build
# App läuft danach unter http://localhost:8080
```

Ohne Compose direkt mit Docker:

```bash
docker build -t kalender .
docker run --rm -p 8080:80 kalender
```

Da alle Daten im `localStorage` des Browsers liegen, ist der Container
zustandslos – es gibt kein Datenverzeichnis, das gemountet werden müsste.
