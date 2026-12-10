# Ivan Jayme — Data Analytics Portfolio

A personal portfolio centered on practical reporting automation, supported by seven detailed, accurately attributed case studies and nine original geographic map exports. Built in the existing `portfolio-J` repository; no deployment or Git push has been performed.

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

## Add the missing assets

1. Place the approved résumé at `public/ivan-jayme-resume.pdf`, then set `site.resume` to `/ivan-jayme-resume.pdf`. The résumé link switches from an email request to a real download when configured.
2. Set `site.onlineJobs` to the verified profile URL. It will then appear in the footer.
3. An initials treatment is currently used for the personal section. The old portfolio is private, and its binary headshot was not available through the connected text-only GitHub tools or local Git credentials. Add an approved headshot if desired.
4. Add WWTT screenshots only after they are sanitized and approved for public use. The current illustration contains no company records.

## Hosting, when requested

The project is suitable for Vercel's Next.js Git integration. No hosting configuration or deployment is needed for local review. When a real domain or deployment URL is chosen, set `NEXT_PUBLIC_SITE_URL` in the hosting environment and rebuild. The production Vercel URL is also recognized through `VERCEL_PROJECT_PRODUCTION_URL`. Canonical URLs and sitemap entries deliberately stay unset without a verified public base URL.

Before publishing, confirm résumé/contact details, education status, credentials, public source-repository visibility, and the internship narrative. The brief supplies no certificate verification links or résumé, so the two named DataCamp credentials are presented as user-supplied claims without invented dates, badges, or verification URLs.

Fonts are locally hosted Manrope and Newsreader under the SIL Open Font License; licenses are in `app/fonts/`. Frontend design and review skills are stored in `.agents/skills/`, with their original licenses. Dashboard imagery comes from the owner's repositories; no dashboards or findings were generated.
