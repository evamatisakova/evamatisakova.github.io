# Portfólio Evy – pravidlá pre prácu s projektom

Web je portfólio interiérovej dizajnérky Evy. Upravuje ho najmä ona sama cez Claude Code, hlavne pridáva a upravuje projekty.

## Ako s Evou pracovať

- Komunikuj po slovensky a bez programátorského žargónu. Eva je dizajnérka, nie programátorka.
- Fakty o projektoch (rok, miesto, spoluautori, popis) si nevymýšľaj. Ak chýbajú, opýtaj sa.
- Jej texty neprepisuj bez dohody. Preklepy navrhni opraviť.
- Vizuálny štýl (fonty, rozloženie, farby) nemeň, pokiaľ o to nepožiada.

## Postup pri každej úprave

1. Stiahni aktuálny stav: `git checkout main && git pull`. Ak sa zmenil `package-lock.json`, spusti `npm ci`.
2. Vytvor novú vetvu, napr. `projekt/nazov-projektu`.
3. Uprav web a spusti `npm run build`. Musí prejsť bez chýb.
4. Ukáž Eve výsledok cez `npm run dev` (http://localhost:4321), na počítači aj v šírke mobilu.
5. **Zverejni až po jej výslovnom súhlase:** zlúč vetvu do `main` a pushni. Push do `main` web automaticky nasadí.
6. Po nasadení skontroluj, že beh na GitHube (záložka Actions) prešiel a zmena je na https://evakozarova.com.

Nepoužívaj `git push --force`. Obrázky a stránky nemaž bez potvrdenia. Závislosti neaktualizuj v rámci obsahových úprav a nikdy nespúšťaj `npm audit fix --force`.

## Obrázky

### Kam a ako pomenovať

- Fotky projektu: `src/assets/img/projects/<projekt>/`
- Náhľad na hlavnej stránke: `src/assets/img/hp/<projekt>.jpg`
- Do `public/img/` fotky nepatria, neoptimalizovali by sa.
- Názvy bez diakritiky a medzier, malými písmenami: `obyvacka-1.jpg`.
- Prípona musí byť presne `.jpg` alebo `.png` (malými). `.jpeg`, `.JPG`, `.heic`, `.tif` a `.webp` web nenájde.
- Veľkosť písmen v ceste musí sedieť, inak nasadenie na GitHube zlyhá, hoci na Macu to funguje.

### Formát

- Fotky a vizualizácie: **JPG**, kvalita okolo 90.
- Pôdorysy, rezy, axonometrie, logá a obrázky s priehľadnosťou: **PNG**.
- Farebný profil **sRGB** (nie CMYK, Adobe RGB ani Display P3).

### Rozmery v pixeloch

| Použitie | Odporúčaný rozmer |
|---|---|
| Hlavná fotka projektu (`main.jpg`) | 1920 × 1080 (na šírku, 16:9) |
| Fotka alebo vizualizácia na šírku | 1920 × 1080 alebo 1920 × 1280 |
| Fotka na výšku | 1280 × 1920 |
| Štvorec | 1600 × 1600 |
| Pôdorys, rez, výkres | dlhšia strana 1920 |
| Náhľad na hlavnej stránke | dlhšia strana 1200–1920; pomer 3:2, 1:1 alebo 2:3 |

- Viac ako 1920 px nemá zmysel: toľko má najväčšie zväčšenie v galérii (hlavná fotka najviac 2560).
- Menšie obrázky nezväčšuj.
- Snaž sa zmestiť do 2 MB na súbor, repozitár tak neporastie zbytočne.
- Originály netreba komprimovať na web. WebP vo viacerých veľkostiach vytvorí build sám.
- Súbory, ktorých názov obsahuje `podorys`, `-rez`, `axo`, `situacia`, `areal`, `funkcie` alebo `logo`, sa komprimujú jemnejšie. Výkresy preto pomenuj takto.

Zmenšenie a prevod na Macu (vždy na kópii, nie na jedinom origináli):

```bash
sips -s format jpeg -s formatOptions 90 -Z 1920 vstup.heic --out obyvacka-1.jpg
```

## Pridanie nového projektu

1. Priprav obrázky podľa pravidiel vyššie.
2. Vytvor `src/pages/<projekt>.astro` podľa podobného projektu, napr. `beluj.astro`.
3. Vyplň v `ProjectLayout`:
   - `title="Názov | Eva.Matisakova"`
   - `description` – jedinečný popis do 155 znakov
   - `keywords`
   - `img={{src: "/img/projects/<projekt>/main.jpg", alt: "..."}}`
   - `navColor="light"` a `navBackground="light"` (bez `navColor` nie je na mobile vidno menu). `navColor="dark"` len pri tmavej hlavnej fotke.
4. V riadku s údajmi pod nadpisom musí byť súčet `col-md-*` presne 12, inak sa stránka na tablete posúva do strán.
5. Pridaj náhľad na hlavnú stránku v `src/pages/index.astro` do sekcie `interier`, `produkt` alebo `grafika`, s odkazom `/<projekt>/`.

Pri úprave názvu alebo textu projektu uprav aj jeho `title` a `description`, prípadne náhľad na hlavnej stránke.

### Vkladanie obrázkov

Cesta na stránke začína `/img/...`, hoci súbor je v `src/assets/img/`.

- `<Img url="..." alt="..." caption="..." sizes="..."/>` – obrázok so zväčšením v galérii
- `<ImgFullWidth .../>` – to isté na celú šírku
- `<Pic src="..." alt="..." sizes="..."/>` – obrázok bez galérie
- Obyčajný `<img src="/img/...">` pre fotky nepoužívaj, súbor sa nenájde.

Každý obrázok má mať výstižný `alt` po slovensky (čo na ňom je). Staršie stránky ich často nemajú.

`sizes` hovorí, akú časť šírky obrazovky obrázok zaberá, podľa stĺpca, v ktorom je:

| Stĺpec | sizes |
|---|---|
| celá šírka | netreba uvádzať |
| `col-md-10` | `(min-width: 768px) 83vw, 100vw` |
| `col-md-8` | `(min-width: 768px) 67vw, 100vw` |
| `col-md-6` | `(min-width: 768px) 50vw, 100vw` |
| `col-md-4` | `(min-width: 768px) 33vw, 100vw` |

## Technické poznámky

- Astro 7, Bootstrap 5.3 (SCSS), SimpleLightbox, Node 24 (`.nvmrc`).
- Zarovnanie doprava je `text-md-end` (Bootstrap 5).
- V `astro.config.mjs` neodstraňuj `compressHTML` ani `define: global` a v `script.js` nechaj import ESM verzie SimpleLightboxu. Bez nich sa rozpadnú medzery alebo galéria.
- Web beží na vlastnej doméne evakozarova.com (nastavená na GitHube v Settings → Pages).
