"use client";

import { Reveal, RevealLines } from "@/components/shared/reveal";

const STEPS = [
  { n: "01", title: "Sélection", text: "À la cabosse, terroir par terroir. Moins de 3 % des récoltes passent nos critères." },
  { n: "02", title: "Écabossage", text: "Les fèves sont extraites à la main, le jour même de la cueillette." },
  { n: "03", title: "Fermentation", text: "Sept jours en caisses de bois, retournées chaque matin. Le cœur de l'arôme naît ici." },
  { n: "04", title: "Séchage", text: "Trois semaines au soleil, sur claies surélevées, retournées à la pelle de bois." },
  { n: "05", title: "Tri", text: "Fève par fève, on écarte tout défaut. Rien ne passe qui ne mérite le nom de grand cru." },
  { n: "06", title: "Torréfaction", text: "Longue, lente, propre à chaque cru. Le degré près, jamais un de trop." },
  { n: "07", title: "Concassage", text: "La fève devient grué, sa coque envolée au vannage." },
  { n: "08", title: "Conchage", text: "Soixante-douze heures de mouvement continu pour une texture soyeuse, sans un grain." },
  { n: "09", title: "Tempérage", text: "La courbe de cristallisation exacte, pour un cassé net et un brillant profond." },
  { n: "10", title: "Moulage", text: "Coulée à la main, tablette par tablette, dans nos moules signature." },
];

export default function SavoirFairePage() {
  return (
    <>
      <section className="mx-auto max-w-7xl px-6 pt-36 md:px-10">
        <p className="text-xs uppercase tracking-[0.3em] text-or">Le savoir-faire</p>
        <RevealLines
          as="h1"
          lines={["De la fève", <span key="l" className="italic text-or">à la tablette.</span>]}
          className="mt-4 font-display text-6xl leading-[0.95] text-creme md:text-8xl"
        />
      </section>

      <section className="mx-auto max-w-4xl px-6 pb-28 pt-16 md:px-10">
        <ol>
          {STEPS.map((s) => (
            <Reveal key={s.n} delay={0.04}>
              <li className="group grid gap-4 border-t border-or/12 py-10 last:border-b md:grid-cols-[120px_180px_1fr] md:items-baseline md:gap-8">
                <span className="font-display text-5xl leading-none text-outline transition-colors group-hover:text-or">
                  {s.n}
                </span>
                <h2 className="font-display text-2xl text-creme">{s.title}</h2>
                <p className="text-sm leading-loose text-creme/55">{s.text}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </section>
    </>
  );
}
