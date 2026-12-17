# Hapag: Pinoy meal planner

An offline-first progressive web app (PWA) for planning Filipino meals day by day, week by week and month by month.

- 120 built-in Filipino dishes. The ingredient lists are standard, the cooking steps are written for Hapag, and each recipe links to Panlasang Pinoy for the full original with photos.
- 240 easy, lazy, budget and mostly under-30-minute dishes from around the world, with a deep Asian section (Japan, South Korea, China, Taiwan, Hong Kong, Southeast and South Asia) plus the Middle East, Africa, Europe and the Americas. Each shows its country, can be filtered with "World dishes" or searched by country, and links to a web search for more versions.
- Planner with day, week and month views, four meal slots per day, and "copy last week".
- "Ano'ng ulam?" random picker with filters (easy, lazy, under 30 min, budget, veggie, favorites, skip dishes already planned this week).
- Shopping list built from any date range, totaled and grouped by aisle, with check-off and extra items.
- Your own recipes, with an optional photo.
- All data is stored on the device in IndexedDB. Back up and restore from the Today screen.
- Works fully offline after the first visit, and can be installed to the home screen.

## Tech

Vite, Preact, `vite-plugin-pwa` (Workbox) and `idb-keyval`. There is no backend: the build is a static site.

## Run locally

```powershell
npm install
npm run dev
```

To test offline behavior, use the production build. The service worker only runs there.

```powershell
npm run build
npm run preview
```

Then open http://localhost:4173.

> On this computer, `C:\Users\admin\AppData\Local\Temp\package.json` is not valid JSON, and the service-worker step trips over it. Until that file is fixed or removed, build with a project-local temp folder:
> ```powershell
> $env:TEMP="$PWD\.tmp"; $env:TMP="$PWD\.tmp"; npm run build
> ```

## Deploy to Cloudflare Pages

1. Push this folder to a GitHub or GitLab repository.
2. In the Cloudflare dashboard, go to **Workers & Pages → Create → Pages → Connect to Git** and pick the repository.
3. Use these build settings:
   - Framework preset: **None** (or Vite)
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Environment variable: `NODE_VERSION` = `22` (or newer)
4. Click Deploy.

Without Git, you can build locally and upload `dist`:

```powershell
npx wrangler pages deploy dist --project-name hapag
```

`public/_headers` makes sure the service worker and manifest are never cached stale, while hashed assets are cached long-term. Users get updates automatically on their next visit.

## Project layout

```
src/
  data/recipes-a.js … recipes-d.js  the 120 Filipino dishes
  data/recipes-e.js … recipes-h.js  120 world dishes (Asia; South Asia, Middle East, Africa; Europe; Americas)
  data/recipes-i.js … recipes-l.js  120 more Asian dishes (Japan; South Korea; China, Taiwan, Hong Kong; Southeast and South Asia)
  data/recipes.js                    merges the data, plus meal, tag and slot definitions
  lib/store.js                       IndexedDB store: plan, favorites, custom recipes, shopping list
  lib/dates.js, format.js, categorize.js, router.js
  components/                        tiles, sheets, dish picker, day meals, icons
  screens/                           Today, Plan, Pick, Recipes, RecipeDetail, RecipeForm, ShoppingList
public/                              icons, favicon, Cloudflare _headers
```

## Adding built-in dishes

Add Filipino dishes to `src/data/recipes-d.js` and world dishes to the regional file in `recipes-e.js` … `recipes-h.js`, with an `origin` country. Recipes without `origin` count as Filipino and link to Panlasang Pinoy. Ingredients use `[quantity, unit, name, category]`, where category is `m` meat, `s` seafood, `p` produce, `d` eggs and dairy, `k` pantry, `o` other. The "Under 30 min" tag is worked out from `prep + cook`.

## Content note

The cooking steps are original text. Panlasang Pinoy's instructions and photos are copyrighted and are not copied. Every built-in Filipino recipe links to a Panlasang Pinoy search for that dish, so readers can find the original. World dishes link to a general web search.
