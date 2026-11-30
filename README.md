# Vatra & Sol — Moderna Kuhinja & Vinski Bar

Dvojezična (hrvatski / engleski) web aplikacija za restoran **Vatra & Sol** u Zagrebu, izrađena u Reactu, TypeScriptu i Tailwind CSS-u s Viteom.

A bilingual (Croatian default / English toggle) web application for the **Vatra & Sol** contemporary fire-kissed dining restaurant in Zagreb, built with React, TypeScript, Tailwind CSS, and Vite.

## Značajke / Features

- **Rute / Routes**: `/` (Početna / Home), `/jelovnik` (Jelovnik / Menu), `/o-nama` (O nama / About Us), `/kontakt` (Kontakt / Contact)
- **Dvojezičnost / Bilingual UI**: Hrvatski (`hr`, zadano) i engleski (`en`) s pohranom u `localStorage`
- **Interaktivni tokovi / Interactive Flows**: Košarica (`CartDrawer`), rezervacija stola (`ReservationModal`), prijava (`AuthModal`), pretraga i filtriranje jelovnika, detalji jela, interaktivna vremenska crta

## Lokalno pokretanje / Local Setup

```bash
npm install
npm run dev
```

Provjera tipova i produkcijska gradnja / Typecheck & production build:

```bash
npx tsc --noEmit
npm run build
npm run preview
```

## Objava na Vercelu / Deploying to Vercel

Projekt sadrži [`vercel.json`](./vercel.json) sa SPA rewrite pravilom tako da izravno otvaranje ili osvježavanje ruta `/jelovnik`, `/o-nama` i `/kontakt` radi bez 404 greške.

1. Povežite repozitorij (`vatra-sol-repo`) u Vercel nadzornoj ploči (*Add New → Project*).
2. Framework Preset: **Vite**
3. Build Command: `npm run build`
4. Output Directory: `dist`
5. Kliknite **Deploy**.

Alternativno putem CLI-ja / Or via Vercel CLI:

```bash
npx vercel --prod
```
