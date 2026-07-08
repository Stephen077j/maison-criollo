/**
 * Couche d'accès aux données — mode "mock" (JSON local) ⇄ "live" (Axios).
 * Bascule : NEXT_PUBLIC_API_MODE=live + NEXT_PUBLIC_API_URL=...
 */
import axios from "axios";

import crus from "@/data/crus.json";
import journal from "@/data/journal.json";
import { ENDPOINTS } from "./endpoints";
import type { Cru, JournalNote } from "@/types";

const MODE = process.env.NEXT_PUBLIC_API_MODE ?? "mock";

export const http = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL ?? "/api",
  timeout: 15_000,
});

const simulate = <T>(payload: T, ms = 380): Promise<T> =>
  new Promise((resolve) => setTimeout(() => resolve(structuredClone(payload)), ms));

export const api = {
  async getCrus(): Promise<Cru[]> {
    if (MODE === "mock") return simulate(crus as Cru[]);
    return (await http.get<Cru[]>(ENDPOINTS.crus)).data;
  },
  async getCru(slug: string): Promise<Cru | undefined> {
    if (MODE === "mock") return simulate((crus as Cru[]).find((c) => c.slug === slug));
    return (await http.get<Cru>(ENDPOINTS.cru(slug))).data;
  },
  async getJournal(): Promise<JournalNote[]> {
    if (MODE === "mock") return simulate(journal as JournalNote[]);
    return (await http.get<JournalNote[]>(ENDPOINTS.journal)).data;
  },
};
