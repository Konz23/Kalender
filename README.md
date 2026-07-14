# Kalender & Planer

Eine React/TypeScript-App mit zwei Ansichten:

- **Kalender** – klassische Monats-, Wochen- und Tagesansicht für Termine.
- **Planer** – Aufgaben mit Zeitangabe hinzufügen; der Planer ordnet sie
  automatisch in einer sinnvollen, effizienten Reihenfolge an (z.B.
  Staubsaugen vor Wischen) und berechnet daraus einen Tagesablauf mit
  Uhrzeiten. Aufgaben mit fester Uhrzeit werden als Fixpunkte eingeplant,
  alle anderen füllen die Zeit dazwischen lückenlos auf.

Termine und Aufgaben landen gemeinsam im Kalender: Planer-Aufgaben werden
dort automatisch als Zeitblöcke angezeigt.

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
