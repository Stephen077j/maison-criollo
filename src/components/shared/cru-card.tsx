"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

import { formatEur } from "@/lib/utils";
import type { Cru } from "@/types";

export function CruCard({ cru, index }: { cru: Cru; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6 }}
    >
      <Link href={`/crus/${cru.slug}`} className="group block">
        <div className="relative aspect-3/4 overflow-hidden">
          <div
            className="absolute inset-0 transition-transform duration-700 group-hover:scale-105"
            style={{ background: cru.wrapper }}
            aria-hidden
          />
          <div className="absolute inset-0 bg-gradient-to-t from-noir/60 via-transparent to-transparent" />
          <span
            aria-hidden
            className="absolute right-4 top-4 font-display text-5xl leading-none text-outline"
          >
            {cru.cocoaPercent}
          </span>
          <span className="absolute bottom-4 left-4 flex size-11 items-center justify-center border border-creme/30 text-creme opacity-0 transition-all duration-300 group-hover:border-or group-hover:bg-or group-hover:text-noir group-hover:opacity-100">
            <ArrowUpRight className="size-4" />
          </span>
        </div>
        <div className="mt-4 flex items-baseline justify-between">
          <div>
            <h3 className="font-display text-2xl text-creme transition-colors group-hover:text-or">
              {cru.name}
            </h3>
            <p className="mt-0.5 text-xs uppercase tracking-[0.15em] text-creme/40">
              {cru.region}
            </p>
          </div>
          <span className="shrink-0 text-sm text-or">{formatEur(cru.priceEur)}</span>
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {cru.notes.map((note) => (
            <span key={note} className="border border-creme/15 px-2.5 py-0.5 text-[10px] uppercase tracking-wider text-creme/50">
              {note}
            </span>
          ))}
        </div>
      </Link>
    </motion.article>
  );
}
