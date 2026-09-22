# Summit BWT — Website

Marketing site and client portal for Summit Building Wash Technologies.
Built with Vite, React 19, React Router and Tailwind CSS v4, deployed on Vercel.

See [ARCHITECTURE.md](ARCHITECTURE.md) for how the app is laid out and
[ENVIRONMENTAL_CALCULATIONS.md](ENVIRONMENTAL_CALCULATIONS.md) for the figures
behind the environmental impact numbers.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server on http://localhost:3000 |
| `npm run build` | Production build to `dist/`, then writes per-route metadata (see below) |
| `npm run preview` | Serves the built `dist/` locally |
| `npm run images` | Regenerates the resized photo derivatives — run after adding or replacing a photo |

## Deployment

Vercel builds from source with the settings in `vercel.json`: `npm run build`
into `dist/`, everything outside `/api` rewritten to `index.html` for
client-side routing, plus caching and security headers.

The serverless functions in `/api` need environment variables set in the Vercel
project — see `.env.example` for the full list. Without them the contact form
falls back to a `mailto:` link and the portal cannot sign anyone in.

## Images

Photos live in `public/media/img` at full resolution. `npm run images` writes
width-capped WebP copies into `public/media/img/sized/` and regenerates
`src/config/imageManifest.js`. The `<Photo>` component reads that manifest to
build a `srcset`, so each photo is served at a size close to the one it is
displayed at rather than at full resolution everywhere.

The derivatives are committed, so a deploy never runs `sharp` — but the
manifest and the files on disk have to stay in step. Run `npm run images` and
commit the result whenever the photo set changes.

## Video

The Our Story header plays `public/media/video/our-story.*`. Both encodes and
the poster frame are committed; there is no video step in the build. They were
produced from the original clip with ffmpeg — audio dropped, since a hero video
has to be muted to autoplay:

```sh
ffmpeg -i source.mp4 -an -c:v libx264 -crf 30 -preset slow -profile:v main \
       -pix_fmt yuv420p -movflags +faststart our-story.mp4
ffmpeg -i source.mp4 -an -c:v libvpx-vp9 -crf 46 -b:v 0 -row-mt 1 \
       -deadline good -cpu-used 2 our-story.webm
ffmpeg -ss 2 -i source.mp4 -frames:v 1 poster.png   # then convert to WebP
```

The source is a portrait phone clip, so the header crops it to a band on wide
screens. If you replace it, check the framing at both desktop and mobile and
retune `object-position` in `StoryVideo` to keep the machine in shot.

## Metadata

`index.html` carries the site-wide metadata and structured data. Per-route
titles, descriptions, canonicals and Open Graph tags are set two ways:

- at runtime by the `<Seo>` component on each page, and
- at build time by `scripts/prerender-meta.mjs`, which writes a static HTML file
  per route so crawlers and link unfurlers that don't run JavaScript still get
  the right tags.

The copy is duplicated between the two, so **when you change a page's `<Seo>`
props, change the matching entry in `scripts/prerender-meta.mjs` too.**

The canonical domain lives in `src/config/appConfig.js` (`SITE_DOMAIN`) and is
imported by both, so the domain itself only needs changing in one place.
