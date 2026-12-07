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
- `src/assets/img/` – fotky a vizualizácie (originály v plnej kvalite)
- `public/img/` – ikony a šípky v SVG

## Obrázky

Originál (JPG alebo PNG, ideálne šírka okolo 1920 px, sRGB) patrí do `src/assets/img/`. Pri builde z neho vzniknú WebP verzie v niekoľkých veľkostiach.
Na stránke sa používa cesta `/img/...`:

```astro
<Img url="/img/projects/projekt/kuchyna.jpg" alt="Kuchyňa" caption="Kuchyňa" sizes="(min-width: 768px) 50vw, 100vw"/>
```

`Img` pridá aj zväčšenie v galérii, samotný obrázok bez galérie zobrazí `Pic`. Hodnota `sizes` hovorí, akú časť šírky obrazovky obrázok zaberá.

Titulok a popis stránky pre vyhľadávače sa nastavujú cez `title`, `description` a `keywords` na danej stránke.

## Nasadenie

Každý push do vetvy `main` spustí `.github/workflows/deploy.yml`, ktorý web zostaví a nasadí na GitHub Pages.
