"use client";

import { useQuery } from "@tanstack/react-query";

import { api } from "@/services/api";

export const useCrus = () => useQuery({ queryKey: ["crus"], queryFn: api.getCrus });
export const useCru = (slug: string) =>
  useQuery({ queryKey: ["crus", slug], queryFn: () => api.getCru(slug) });
export const useJournal = () => useQuery({ queryKey: ["journal"], queryFn: api.getJournal });
