/** Modèles de données — miroir des futures réponses API. */

export interface Cru {
  slug: string;
  name: string;
  region: string;
  cocoaPercent: number;
  priceEur: number;
  intensity: number; // 1-5
  notes: string[];
  description: string;
  story: string;
  /** Dégradés décoratifs remplaçant les photos */
  wrapper: string;
  accent: string;
  harvest: string;
}

export interface JournalNote {
  id: string;
  title: string;
  date: string;
  category: string;
  excerpt: string;
}
