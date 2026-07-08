"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";

import { useCrus } from "@/hooks/use-api";
import { CruCard } from "@/components/shared/cru-card";
import { Reveal, RevealLines } from "@/components/shared/reveal";

const ChocolateBar3D = dynamic(
  () => import("@/components/shared/chocolate-bar-3d").then((m) => m.ChocolateBar3D),
  { ssr: false, loading: () => <div className="size-full" /> },
);

const STEPS = [
  { n: "01", title: "La fève", text: "Nous sélectionnons à la main les cabosses des terroirs les plus rares de Madagascar." },
  { n: "02", title: "La fermentation", text: "Sept jours en caisses de bois, retournées chaque matin, pour révéler les précurseurs d'arôme." },
  { n: "03", title: "La torréfaction", text: "Longue et lente, au degré près, propre à chaque cru pour ne jamais brûler le fruit." },
  { n: "04", title: "Le conchage", text: "Soixante-douze heures de patience pour une texture soyeuse, sans un grain." },
];

export default function HomePage() {
  const { data: crus } = useCrus();
  const { scrollY } = useScroll();
  const heroTextY = useTransform(scrollY, [0, 600], [0, 140]);
  const heroOpacity = useTransform(scrollY, [0, 450], [1, 0]);

  const featured = (crus ?? []).slice(0, 4);

  return (
    <>
      {/* HERO */}
      <section className="relative flex min-h-svh items-center overflow-hidden">
        <div
          aria-hidden
          className="absolute inset-0 bg-[radial-gradient(900px_600px_at_70%_35%,rgb(201_162_75/0.14)_0%,transparent_60%)]"
        />
        {/* Tablette 3D */}
        <div className="absolute inset-y-0 right-0 w-full lg:w-[58%]">
          <ChocolateBar3D />
        </div>

        <motion.div
          style={{ y: heroTextY, opacity: heroOpacity }}
          className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-10"
        >
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-xs uppercase tracking-[0.35em] text-or"
          >
            Chocolatier bean-to-bar · Madagascar
          </motion.p>
          <h1 className="mt-6 font-display text-[16vw] leading-[0.86] text-creme sm:text-[13vw] lg:text-[9vw]">
            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ delay: 0.4, duration: 1, ease: [0.22, 1, 0.36, 1] }}
                className="block"
              >
                Le goût
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ delay: 0.55, duration: 1, ease: [0.22, 1, 0.36, 1] }}
                className="block italic text-or"
              >
                d&apos;un terroir.
              </motion.span>
            </span>
          </h1>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="mt-8 max-w-sm"
          >
            <p className="text-sm leading-relaxed text-creme/60">
              De la fève rare à la tablette d&apos;exception. Des grands crus single-origin
              qui se dégustent comme on déguste un grand vin.
            </p>
            <Link
              href="/crus"
              className="group mt-7 inline-flex items-center gap-3 border border-or/40 px-7 py-3.5 text-xs uppercase tracking-[0.25em] text-or transition-colors hover:bg-or hover:text-noir"
            >
              Découvrir les crus
              <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-creme/30"
          aria-hidden
        >
          <ArrowDown className="size-4 animate-bounce" />
        </motion.div>
      </section>

      {/* MANIFESTE */}
      <section className="mx-auto max-w-4xl px-6 py-28 text-center md:px-10 md:py-40">
        <RevealLines
          lines={[
            "Nous ne faisons pas",
            <>du chocolat. Nous <span className="italic text-or">révélons</span></>,
            "une fève.",
          ]}
          className="font-display text-4xl leading-tight text-creme md:text-6xl"
        />
        <Reveal delay={0.2}>
          <p className="mx-auto mt-10 max-w-xl text-sm leading-loose text-creme/55">
            Madagascar produit moins de 1 % du cacao mondial — mais le plus recherché.
            Sa vivacité fruitée, unique, ne se retrouve nulle part ailleurs. Notre métier :
            l&apos;écouter, et ne jamais la trahir.
          </p>
        </Reveal>
      </section>

      {/* SAVOIR-FAIRE — 4 étapes */}
      <section className="border-y border-or/12 bg-noir-profond">
        <div className="mx-auto max-w-7xl px-6 py-24 md:px-10">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.3em] text-or">Le geste</p>
            <h2 className="mt-3 font-display text-3xl text-creme md:text-5xl">
              Quatorze étapes, quatre gestes essentiels.
            </h2>
          </Reveal>
          <div className="mt-16 grid gap-px border border-or/10 bg-or/10 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s, i) => (
              <Reveal key={s.n} delay={i * 0.06}>
                <div className="group h-full bg-noir-profond p-8 transition-colors hover:bg-noir">
                  <span className="font-display text-5xl text-outline transition-colors group-hover:text-or">
                    {s.n}
                  </span>
                  <h3 className="mt-6 font-display text-2xl text-creme">{s.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-creme/50">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* LES CRUS */}
      <section className="mx-auto max-w-7xl px-6 py-28 md:px-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.3em] text-or">La collection</p>
            <h2 className="mt-3 font-display text-3xl text-creme md:text-5xl">Nos grands crus</h2>
          </Reveal>
          <Link href="/crus" className="gold-underline pb-1 text-sm text-creme/60 hover:text-creme">
            Voir toute la collection →
          </Link>
        </div>
        <div className="mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((cru, i) => (
            <CruCard key={cru.slug} cru={cru} index={i} />
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-or/12">
        <Link href="/terroir" className="group block">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6 px-6 py-24 md:px-10">
            <RevealLines
              lines={["Remontez", <span key="l" className="italic text-or">à la source.</span>]}
              className="font-display text-4xl leading-tight text-creme transition-colors md:text-6xl"
            />
            <span className="flex size-20 items-center justify-center border border-or/40 text-or transition-all group-hover:rotate-45 group-hover:bg-or group-hover:text-noir md:size-28">
              <ArrowUpRight className="size-8" />
            </span>
          </div>
        </Link>
      </section>
    </>
  );
}
