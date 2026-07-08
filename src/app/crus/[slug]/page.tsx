"use client";

import { use } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { useCru, useCrus } from "@/hooks/use-api";
import { Reveal } from "@/components/shared/reveal";
import { formatEur } from "@/lib/utils";

export default function CruPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const { data: cru, isLoading } = useCru(slug);
  const { data: all } = useCrus();

  if (isLoading) {
    return (
      <div className="mx-auto max-w-7xl px-6 pt-36">
        <div className="h-96 animate-pulse bg-creme/5" />
      </div>
    );
  }

  if (!cru) {
    return (
      <div className="mx-auto max-w-3xl px-6 pb-40 pt-48 text-center">
        <h1 className="font-display text-4xl text-creme">Cru introuvable</h1>
        <Link href="/crus" className="mt-6 inline-block text-or hover:underline">
          ← Retour à la collection
        </Link>
      </div>
    );
  }

  const index = (all ?? []).findIndex((c) => c.slug === cru.slug);
  const next = all && all.length ? all[(index + 1) % all.length] : undefined;

  return (
    <article className="pt-24">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <Link
          href="/crus"
          className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.25em] text-creme/45 hover:text-or"
        >
          <ArrowLeft className="size-3.5" /> La collection
        </Link>
      </div>

      <div className="mx-auto mt-8 grid max-w-7xl gap-12 px-6 md:px-10 lg:grid-cols-2 lg:items-center">
        {/* Visuel */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          className="relative aspect-4/5 overflow-hidden"
        >
          <div className="absolute inset-0" style={{ background: cru.wrapper }} aria-hidden />
          <div className="absolute inset-0 bg-gradient-to-t from-noir/50 to-transparent" />
          <span aria-hidden className="absolute bottom-6 right-6 font-display text-[120px] leading-none text-outline">
            {cru.cocoaPercent}
          </span>
        </motion.div>

        {/* Détails */}
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-or">{cru.region}</p>
          <h1 className="mt-4 font-display text-6xl leading-none text-creme md:text-7xl">{cru.name}</h1>

          <div className="mt-6 flex items-center gap-6">
            <span className="font-display text-2xl text-or">{formatEur(cru.priceEur)}</span>
            <span className="text-xs uppercase tracking-[0.2em] text-creme/40">Tablette 80 g</span>
          </div>

          <p className="mt-8 leading-loose text-creme/70">{cru.description}</p>

          {/* Intensité */}
          <div className="mt-8">
            <p className="text-[10px] uppercase tracking-[0.25em] text-creme/40">Intensité</p>
            <div className="mt-2 flex gap-1.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <span
                  key={i}
                  className={i < cru.intensity ? "h-1.5 w-10 bg-or" : "h-1.5 w-10 bg-creme/12"}
                />
              ))}
            </div>
          </div>

          {/* Notes */}
          <div className="mt-8">
            <p className="text-[10px] uppercase tracking-[0.25em] text-creme/40">Notes de dégustation</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {cru.notes.map((note) => (
                <span key={note} className="border border-or/30 px-4 py-1.5 text-xs uppercase tracking-wider text-or">
                  {note}
                </span>
              ))}
            </div>
          </div>

          <p className="mt-8 text-xs uppercase tracking-[0.15em] text-creme/40">{cru.harvest}</p>
        </div>
      </div>

      {/* Histoire */}
      <section className="mx-auto mt-28 max-w-3xl px-6 md:px-10">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.3em] text-or">L&apos;histoire</p>
          <p className="mt-6 font-display text-2xl leading-relaxed text-creme/85 md:text-3xl">
            {cru.story}
          </p>
        </Reveal>
      </section>

      {/* Cru suivant */}
      {next && next.slug !== cru.slug && (
        <Link href={`/crus/${next.slug}`} className="group mt-28 block border-t border-or/12">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6 px-6 py-16 md:px-10">
            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-creme/40">Cru suivant</p>
              <p className="mt-2 font-display text-4xl text-creme transition-colors group-hover:text-or md:text-6xl">
                {next.name}
              </p>
            </div>
            <span className="flex size-16 items-center justify-center border border-or/40 text-or transition-all group-hover:bg-or group-hover:text-noir">
              <ArrowRight className="size-6" />
            </span>
          </div>
        </Link>
      )}
    </article>
  );
}
