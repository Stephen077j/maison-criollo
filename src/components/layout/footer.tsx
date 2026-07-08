import Link from "next/link";

const COLUMNS = [
  {
    title: "La Maison",
    links: [
      { label: "Les crus", href: "/crus" },
      { label: "Terroir", href: "/terroir" },
      { label: "Savoir-faire", href: "/savoir-faire" },
    ],
  },
  {
    title: "Suivre",
    links: [
      { label: "Journal", href: "/journal" },
      { label: "Les crus", href: "/crus" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-or/15 bg-noir-profond">
      <div className="mx-auto max-w-7xl px-6 py-20 md:px-10">
        <div className="flex flex-wrap items-start justify-between gap-12">
          <div className="max-w-sm">
            <p className="font-display text-3xl text-creme">
              Maison <span className="text-or">Criollo</span>
            </p>
            <p className="mt-5 text-sm leading-relaxed text-creme/50">
              Chocolatier bean-to-bar. Nous sélectionnons les fèves les plus rares de
              Madagascar et les transformons, une par une, en grands crus d&apos;exception.
            </p>
          </div>

          <div className="flex gap-16">
            {COLUMNS.map((col) => (
              <nav key={col.title} aria-label={col.title}>
                <h3 className="text-[10px] uppercase tracking-[0.3em] text-or">{col.title}</h3>
                <ul className="mt-5 space-y-3">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <Link href={l.href} className="gold-underline pb-0.5 text-sm text-creme/60 hover:text-creme">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>

          <div className="text-xs uppercase leading-loose tracking-[0.15em] text-creme/40">
            <p>maison@criollo.mg</p>
            <p>Ambanja — Antananarivo</p>
            <p className="mt-3 text-or">Madagascar</p>
          </div>
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-3 border-t border-or/10 pt-6 text-[10px] uppercase tracking-[0.25em] text-creme/30">
          <p>© 2026 Maison Criollo</p>
          <p>Frontend de démonstration — architecture backend-ready</p>
        </div>
      </div>
    </footer>
  );
}
