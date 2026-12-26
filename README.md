# Corniche website

A fully static, bilingual website (Indonesian at `/`, English at `/en/`) built with
[Astro](https://astro.build), TypeScript and plain CSS. No backend, database or paid services.

## Run it

Needs Node.js 22.12 or newer.

```bash
npm install
npm run dev       # work on the site at http://localhost:4321
npm run build     # check the code and create the finished site in dist/
npm run preview   # look at the finished site from dist/
```

## Where to change things

| What | Where |
|---|---|
| Shopee, Instagram, TikTok and store links | `src/config/site.ts` |
| Website address (domain) | `SITE_URL` in `src/config/site.ts` |
| Indonesian text, image descriptions, SEO text | `src/i18n/id.ts` |
| English text, image descriptions, SEO text | `src/i18n/en.ts` |
| Which photo appears where | `src/config/gallery.ts` (hero: `Hero.astro`, story: `Story.astro`) |
| Colours, type sizes, spacing | top of `src/styles/global.css` |
| Fonts (Newsreader, DM Sans) | `src/assets/fonts`, set up in `astro.config.mjs` |
| Shopee logo in the hero | `src/assets/brand/shopee.png` |

Every text exists in both language files. `npm run build` stops with an error if one is missing.

## Photos

**Replace a photo:** save the new JPG over the old one in `src/assets/photos`, keeping the file
name. Then update its description in both language files.

**Add a photo:** put the JPG in `src/assets/photos`, add its file name (without `.jpg`) and a
description under `photos` in both language files, then use that name in `src/config/gallery.ts`.

The build creates the smaller AVIF, WebP and JPG sizes. The fabric close-ups in `src/assets/details`
are crops of the same photos. Photos 2000 px wide or larger will look sharper on large screens;
if you add larger ones, also add bigger numbers to `widths` in `src/components/Photo.astro`.

**Link a garment to its Shopee page:** add `shopeeUrl: 'https://...'` to its line in
`src/config/gallery.ts`. A link then appears below that photo.

The logo in `src/config/logo.ts` was traced from the supplied `logo.jpg`. If you have the original
vector file, replace the path there. `public/` holds the favicon, sharing image and logo for search
engines.

## Publish

The site is set up for Cloudflare Workers, which hosts static files for free. `wrangler.jsonc`
holds the setup. In the Cloudflare dashboard, under Workers & Pages, create an application from this
GitHub repository with:

- Name: `corniche-website` (must match `wrangler.jsonc`)
- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`

After that, every push to `main` publishes the site. Set `SITE_URL` in `src/config/site.ts` to the
live address first.

For any other static host, run `npm run build` and upload everything inside `dist/`. To host in a
subfolder, set `BASE_PATH` to `'/folder-name/'`.

## How the languages work

First-time visitors to `/` always see Indonesian. Choosing ID or EN saves the choice in the
browser, keeps the reading position, and sends returning English readers from `/` to `/en/`.
