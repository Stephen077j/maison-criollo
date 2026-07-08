"use client";

import { useJournal } from "@/hooks/use-api";
import { Reveal, RevealLines } from "@/components/shared/reveal";

function formatDate(iso: string) {
  return new Intl.DateTimeFormat("fr-FR", { day: "2-digit", month: "long", year: "numeric" }).format(new Date(iso));
}

export default function JournalPage() {
  const { data, isLoading } = useJournal();

  return (
    <div className="mx-auto max-w-4xl px-6 pb-28 pt-36 md:px-10">
      <p className="text-xs uppercase tracking-[0.3em] text-or">Le journal</p>
      <RevealLines
        as="h1"
        lines={["Carnet de Maison"]}
        className="mt-4 font-display text-6xl leading-none text-creme md:text-8xl"
      />

      <div className="mt-16 border-t border-or/12">
        {isLoading
          ? Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="h-28 animate-pulse border-b border-or/8 bg-creme/5" />
            ))
          : (data ?? []).map((note, i) => (
              <Reveal key={note.id} delay={i * 0.05}>
                <article className="group grid cursor-pointer gap-3 border-b border-or/12 py-8 md:grid-cols-[150px_1fr] md:gap-10">
                  <div>
                    <time className="text-xs uppercase tracking-[0.15em] text-creme/40">
                      {formatDate(note.date)}
                    </time>
                    <p className="mt-1 text-[10px] uppercase tracking-[0.25em] text-or">{note.category}</p>
                  </div>
                  <div>
                    <h2 className="font-display text-2xl text-creme transition-colors group-hover:text-or md:text-3xl">
                      {note.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-creme/50">{note.excerpt}</p>
                  </div>
                </article>
              </Reveal>
            ))}
      </div>
    </div>
  );
}
