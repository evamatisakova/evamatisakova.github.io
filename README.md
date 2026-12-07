# Portfólio – Eva Matišáková

Statický web s portfóliom interiérového, produktového a grafického dizajnu:
<https://evamatisakova.github.io>

## Technológie

Astro, SCSS, Bootstrap 5 a SimpleLightbox. Potrebný je Node 24 (pozri `.nvmrc`).

## Lokálne spustenie

```bash
npm ci
```

```bash
npm run dev
```

Web beží na <http://localhost:4321>. Produkčný build vytvorí `npm run build` do priečinka `dist/`.

## Štruktúra

- `src/pages/` – homepage (`index.astro`) a jedna stránka na každý projekt
- `src/layouts/`, `src/components/` – spoločné rozloženie, navigácia, pätička, obrázky
- `src/scss/` – štýly
- `public/img/` – obrázky

Titulok a popis stránky pre vyhľadávače sa nastavujú cez `title`, `description` a `keywords` na danej stránke.

## Nasadenie

Každý push do vetvy `main` spustí `.github/workflows/deploy.yml`, ktorý web zostaví a nasadí na GitHub Pages.
