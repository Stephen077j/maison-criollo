"use client";

import { useCrus } from "@/hooks/use-api";
import { CruCard } from "@/components/shared/cru-card";
import { RevealLines } from "@/components/shared/reveal";

export default function CrusPage() {
  const { data: crus, isLoading } = useCrus();

  return (
    <div className="mx-auto max-w-7xl px-6 pb-28 pt-36 md:px-10">
      <p className="text-xs uppercase tracking-[0.3em] text-or">La collection</p>
      <RevealLines
        as="h1"
        lines={["Les grands crus"]}
        className="mt-4 font-display text-6xl leading-none text-creme md:text-8xl"
      />
      <p className="mt-6 max-w-lg text-sm leading-relaxed text-creme/55">
        Chaque tablette est une signature de terroir. Un cacao, une région, une torréfaction
        pensée pour lui seul.
      </p>

      <div className="mt-16 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
        {isLoading
          ? Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="aspect-3/4 animate-pulse bg-creme/5" />
            ))
          : (crus ?? []).map((cru, i) => <CruCard key={cru.slug} cru={cru} index={i} />)}
      </div>
    </div>
  );
}
