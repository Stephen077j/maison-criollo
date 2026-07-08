"use client";

import { Reveal, RevealLines } from "@/components/shared/reveal";

const REGIONS = [
  { name: "Sambirano", detail: "Vallée volcanique du nord-ouest. Le terroir le plus réputé — vivacité fruitée incomparable.", gradient: "linear-gradient(150deg,#7a2f22,#2a0f0a)" },
  { name: "SAVA — Andapa", detail: "Au pied de Marojejy, forêts primaires. Cacao profond, tannique, presque minéral.", gradient: "linear-gradient(150deg,#3a241a,#120b08)" },
  { name: "Vatovavy", detail: "Côte est battue par les alizés. Douceur naturelle, idéale pour nos lactés.", gradient: "linear-gradient(150deg,#b07a4a,#5c3a20)" },
  { name: "Diana — Ambanja", detail: "Berceau du cacao malgache. Nos éditions les plus confidentielles.", gradient: "linear-gradient(150deg,#2a1a12,#0d0705)" },
];

export default function TerroirPage() {
  return (
    <>
      <section className="mx-auto max-w-7xl px-6 pt-36 md:px-10">
        <p className="text-xs uppercase tracking-[0.3em] text-or">Le terroir</p>
        <RevealLines
          as="h1"
          lines={["Une île,", <span key="l" className="italic text-or">mille nuances.</span>]}
          className="mt-4 font-display text-6xl leading-[0.95] text-creme md:text-8xl"
        />
        <Reveal delay={0.15}>
          <p className="mt-8 max-w-2xl text-sm leading-loose text-creme/60">
            Madagascar n&apos;est pas un terroir, mais une constellation de micro-terroirs. Le sol,
            l&apos;altitude, la pluie, le vent : chaque vallée imprime sa signature dans la fève.
            Nous parcourons l&apos;île pour ne garder que les plus singulières.
          </p>
        </Reveal>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24 md:px-10">
        <div className="grid gap-px border border-or/10 bg-or/10 md:grid-cols-2">
          {REGIONS.map((r, i) => (
            <Reveal key={r.name} delay={(i % 2) * 0.08}>
              <div className="group relative h-full overflow-hidden bg-noir p-10">
                <div
                  aria-hidden
                  className="absolute inset-0 opacity-40 transition-opacity duration-500 group-hover:opacity-60"
                  style={{ background: r.gradient }}
                />
                <div className="relative">
                  <h2 className="font-display text-3xl text-creme md:text-4xl">{r.name}</h2>
                  <p className="mt-4 max-w-sm text-sm leading-relaxed text-creme/70">{r.detail}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
