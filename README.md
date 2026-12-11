# Ivan Jayme — Data Analytics Portfolio

A personal portfolio centered on practical reporting automation, supported by eight detailed, accurately attributed case studies and nine original geographic map exports. Built in the existing `portfolio-J` repository.

## Run locally

Requires Node.js 20.9 or newer and npm.

```sh
npm ci
npm run dev
```

Open http://127.0.0.1:3000. For a local production preview:

```sh
npm run build
npm run start
```

## Checks

```sh
npm run lint
npm run typecheck
npx playwright install chromium
npm test
```

Browser tests run against the production build. They cover desktop and mobile routes, small-screen overflow, the reporting comparison, mobile navigation, keyboard skip links, image dialog focus, 404s, and automated axe accessibility checks. Screenshots are saved under the ignored `test-results/` directory. Automated scans complement, rather than replace, manual accessibility review.

## Edit content

- `lib/site.ts`: personal links, résumé path, optional OnlineJobs.ph URL.
- `lib/projects.ts`: case-study copy, tools, images, source links, caveats.
- `public/visualizations/`: original standalone Folium maps, requiring external Leaflet scripts and OpenStreetMap tiles. The LA case study embeds these in sandboxed frames.
- `public/logos/`: original Lexmark, USC, and DataCamp assets; provenance is recorded in the content sources document.
- `app/page.tsx`: home page copy and background.
- `app/globals.css`: tokens, typography, spacing, and responsive styles.
- `docs/design.md`: art direction and page architecture.
- `docs/content-sources.md`: source verification and outstanding content.

The only runtime dependencies are Next.js, React, and React DOM. Local fonts, CSS, a few components, and static project data handle the site; there is no CMS, database, analytics tracker, animation package, or contact-form backend.

## Personal assets

- `public/Kyer_Ivan_Jayme_CV.pdf` is the supplied general CV, copied unchanged. `site.resume` points to it for the download link.
- `public/images/ivan-jayme.png` is the original of the headshot supplied in chat, retrieved from the old portfolio and displayed with a CSS crop.
- `site.onlineJobs` remains unset until the verified profile URL is available.
- WWTT uses the supplied dashboard preview with all seven employee-name labels obscured in the published image. The unredacted source is not in the repository. See `docs/wwtt-redaction.md` for the editing prompt and checks.

## GitHub Pages deployment

The deployment workflow in `.github/workflows/deploy-pages.yml` publishes a static export to `https://oppenjayme.github.io/portfolio-J/` on pushes to `main`, or when manually dispatched. GitHub Pages must use **GitHub Actions** as its publishing source. The workflow runs lint, builds the export, checks local links and assets, and uploads the `out/` directory through the official Pages actions. No deployment token is stored in the repository; the workflow uses GitHub's scoped token.

The workflow sets `GITHUB_PAGES=true`, `NEXT_PUBLIC_BASE_PATH=/portfolio-J`, and `NEXT_PUBLIC_SITE_URL=https://oppenjayme.github.io/portfolio-J`. Those values enable static export, trailing slashes, public-file paths, canonical metadata, sitemap entries, and static image delivery. Normal `npm run dev` / `npm run build` commands retain the local server workflow at `/`. For another host or domain, change the public URL and base path together and rebuild. `node scripts/check-export.mjs` validates a static export using `NEXT_PUBLIC_BASE_PATH`.

Contact calls to action lead to the contact section. Email, Gmail compose, and LinkedIn provide direct contact options without a form backend. BioSphere links to its live visitor-facing website; curator features require authorized access.

The supplied CV lists expected graduation in January 2027. The site therefore describes junior and graduate-entry analytics job targets without claiming a completed degree. Data engineering is a longer-term goal. Credential claims are supported by the supplied CV; no external verification badges or certificate links are invented. BioSphere contribution copy distinguishes assigned module ownership from repository evidence and avoids claiming sole authorship or complete acceptance of every module.

Fonts are locally hosted Manrope and Newsreader under the SIL Open Font License; licenses are in `app/fonts/`. Frontend design and review skills are stored in `.agents/skills/`, with their original licenses. Dashboard imagery comes from the owner's repositories; no dashboards or findings were generated.
