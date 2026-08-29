# Xtreme Energy Drink — 3D landing page

A single-page product site for **Xtreme Energy Drink (Classic)**, built with
Next.js, Tailwind, GSAP and React Three Fiber. The can is a real 3D model that
floats, spins and skydives as you scroll.

> Concept work for a portfolio. Not affiliated with any drinks company.

## Running it

```bash
npm install
npm run next:dev
```

Then open http://localhost:3000.

`npm run dev` also boots Slice Machine alongside Next, which is only useful if
you reconnect the site to a CMS (see below).

## How the content works

All copy lives in [`src/content/site.ts`](src/content/site.ts) — headings, body
text, the button, the SEO metadata and the brand colour tokens. Edit that file
and the page updates; no CMS account or environment variables required.

The page was originally driven by Prismic, and the structure is still intact:
the slice components and their generated types are unchanged, and the content
objects in `site.ts` are shaped exactly like a Prismic API response. To go back
to the CMS, swap the local import in `src/app/page.tsx` for a
`createClient().getByUID("page", "home")` call — nothing else needs to change.

## Where the brand lives

| What | Where |
| --- | --- |
| Copy, colour tokens, SEO | `src/content/site.ts` |
| Tailwind palette (`xtreme-blue`, `xtreme-red`, …) | `tailwind.config.js` |
| Wordmark | `src/components/XtremeLogo.tsx` |
| Spinning roundel | `src/components/CircleText.tsx` |
| Can wrap texture (1086 × 583) | `public/labels/classic.png` |
| Product photo used on mobile | `public/images/xtreme-can.png` |
| Favicon | `src/app/icon.svg` |

The can texture is a flat cylindrical wrap. Anything you draw at roughly
`x ≈ 100–350` ends up facing the camera; the seam sits at the far edge.

## Sections

1. **Hero** — five cans fly in, then settle as the page scrolls.
2. **SkyDive** — the can falls through clouds while the tagline rushes past.
3. **Alternating text** — Focus, Endurance, Recovery, with the can tracking the copy.
4. **Showcase** — arrows spin the can through what's inside it.
5. **Big text** — full-bleed type outro.

## Notes

- The 3D model is Draco-compressed; the decoder is fetched from Google's CDN at
  runtime, so the canvas needs network access on first load.
- Drei's `<Cloud>` pulls its sprite from a CDN for the same reason.
"# portfolio104" 
