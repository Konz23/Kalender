import type { TaskCategory } from "../types";

interface OrderRule {
  keywords: string[];
  rank: number;
}

// Reihenfolge orientiert sich an der üblichen, effizientesten Abfolge
// von Haushaltstätigkeiten (z.B. erst Staubsaugen, dann Wischen).
const HAUSHALT_RULES: OrderRule[] = [
  { keywords: ["lüften", "fenster öffnen"], rank: 10 },
  { keywords: ["aufräumen", "ordnung", "wegräumen", "sachen wegräumen"], rank: 20 },
  { keywords: ["bett machen", "bett beziehen"], rank: 30 },
  { keywords: ["staub wischen", "staub abwischen", "abstauben", "entstauben"], rank: 40 },
  { keywords: ["oberflächen", "möbel abwischen"], rank: 50 },
  { keywords: ["staubsaugen", "saugen", "staubsauger"], rank: 60 },
  { keywords: ["wischen", "boden wischen", "feucht wischen", "aufwischen", "bodenwischen"], rank: 70 },
  { keywords: ["bad putzen", "badezimmer", "toilette", "dusche putzen", "wc putzen"], rank: 80 },
  { keywords: ["spiegel putzen", "fenster putzen"], rank: 90 },
  { keywords: ["müll", "abfall rausbringen", "mülleimer"], rank: 100 },
  { keywords: ["wäsche waschen", "waschmaschine"], rank: 110 },
  { keywords: ["wäsche aufhängen", "trockner", "wäsche in den trockner"], rank: 120 },
  { keywords: ["wäsche zusammenlegen", "wäsche falten", "wäsche einräumen"], rank: 130 },
  { keywords: ["bügeln"], rank: 140 },
  { keywords: ["pflanzen gießen", "gießen"], rank: 150 },
];

const KUECHE_RULES: OrderRule[] = [
  { keywords: ["einkaufen", "einkaufsliste", "lebensmittel besorgen"], rank: 10 },
  { keywords: ["zutaten vorbereiten", "vorbereiten", "schnippeln", "mise en place"], rank: 20 },
  { keywords: ["kochen", "zubereiten", "braten", "backen"], rank: 30 },
  { keywords: ["tisch decken"], rank: 40 },
  { keywords: ["essen", "frühstück", "mittagessen", "abendessen"], rank: 50 },
  { keywords: ["abräumen", "tisch abräumen"], rank: 60 },
  { keywords: ["abwasch", "spülen", "geschirrspüler", "geschirr spülen"], rank: 70 },
  { keywords: ["küche aufräumen", "küche putzen", "arbeitsfläche abwischen"], rank: 80 },
];

const SPORT_RULES: OrderRule[] = [
  { keywords: ["aufwärmen", "warm up", "aufwärmtraining"], rank: 10 },
  { keywords: ["training", "workout", "laufen", "joggen", "krafttraining", "sport"], rank: 20 },
  { keywords: ["cool down", "abkühlen", "dehnen", "stretching"], rank: 30 },
  { keywords: ["duschen"], rank: 40 },
];

const ERLEDIGUNGEN_RULES: OrderRule[] = [
  { keywords: ["planen", "liste schreiben", "vorbereiten"], rank: 10 },
  { keywords: ["post", "briefkasten", "bank", "behörde", "amt"], rank: 20 },
  { keywords: ["besorgen", "abholen", "einkaufen"], rank: 30 },
];

const RULES_BY_CATEGORY: Record<TaskCategory, OrderRule[]> = {
  haushalt: HAUSHALT_RULES,
  kueche: KUECHE_RULES,
  sport: SPORT_RULES,
  erledigungen: ERLEDIGUNGEN_RULES,
  arbeit: [],
  sonstiges: [],
};

function normalize(text: string): string {
  return text.trim().toLowerCase();
}

/** Liefert den Regel-Rang für einen Aufgabentitel innerhalb seiner Kategorie, oder null wenn keine Regel passt. */
export function matchRank(title: string, category: TaskCategory): number | null {
  const rules = RULES_BY_CATEGORY[category];
  if (!rules || rules.length === 0) return null;
  const normalized = normalize(title);
  for (const rule of rules) {
    if (rule.keywords.some((kw) => normalized.includes(kw))) {
      return rule.rank;
    }
  }
  return null;
}
