# 🍫 Maison Criollo — Chocolat grand cru de Madagascar

**Site en ligne : https://stephen077j.github.io/maison-criollo/**

Site vitrine premium pour une maison de chocolat bean-to-bar. Storytelling immersif,
tablette de chocolat en 3D temps réel, scroll cinématique — niveau Awwwards.

> **Design** : luxe éditorial — noir cacao `#100C0A`, crème `#F3E9DD`, or `#C9A24B`.
> **Stack** : Next.js 15 · React 19 · TypeScript strict · Tailwind CSS v4 · React Three Fiber ·
> GSAP (ScrollTrigger) · Lenis smooth scroll · Framer Motion · TanStack Query · Axios.

---

## ✨ Aperçu

**Accueil — hero avec tablette de chocolat 3D (React Three Fiber) qui suit la souris :**

![Accueil Maison Criollo](docs/screenshots/home.png)

**Fiche cru — intensité, notes de dégustation, terroir :**

![Fiche cru](docs/screenshots/cru.png)

---

## 🎬 Signatures premium

- 🍫 **Tablette de chocolat en 3D temps réel** (React Three Fiber) — 20 carreaux en relief,
  éclairage doré, rotation continue + suivi du curseur
- 🌫️ **Grain de film** subtil animé sur tout le site (texture SVG, `mix-blend-overlay`)
- 📜 **Scroll cinématique** (Lenis) + **titres révélés ligne par ligne** (GSAP ScrollTrigger)
- ✨ Parallaxe du hero, transitions de menu plein écran, filets dorés au survol
- 🍫 **4 grands crus single-origin** (Sambirano 72 %, Andapa 85 %, Mananjary lacté, Ambanja 100 %)
  avec fiche détaillée, intensité, notes de dégustation et récit de terroir

## 📄 Pages

`/` Accueil (hero 3D + manifeste + savoir-faire + collection) · `/crus` la collection ·
`/crus/[slug]` fiche cru · `/terroir` les micro-terroirs · `/savoir-faire` les 10 gestes ·
`/journal` le carnet de maison.

## 🏗️ Architecture backend-ready

```
Composants  →  hooks (TanStack Query)  →  services/api.ts  →  mock JSON ⇄ Axios (REST)
                                                              ↕
                                          NEXT_PUBLIC_API_MODE = "mock" | "live"
```

Les composants ne connaissent que les hooks. Passer à une vraie API = renseigner
`NEXT_PUBLIC_API_MODE=live` + l'URL, sans toucher à l'interface. Endpoints déclarés
dans `src/services/endpoints.ts`.

## 🧑‍💻 Démarrage

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
```

---

**Joel Stephen** — Développeur Front-End & Créatif
📧 bertin.andry@gmail.com · 🐙 [github.com/Stephen077j](https://github.com/Stephen077j)
