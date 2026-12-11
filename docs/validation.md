# Local validation

Updated 12 December 2026.

- Production build succeeded. Home, eight case studies, the 404 page, icon, robots, and sitemap routes generated successfully.
- ESLint and TypeScript checks passed.
- All 34 current Playwright checks passed against the production build: 17 checks each in desktop and mobile Chromium. This includes the real PDF download and BioSphere contribution page.
- Automated axe scans on the home page and all eight case studies found no violations under the tested WCAG A/AA tags. This is not a claim of complete accessibility certification.
- Keyboard checks cover the skip link, reporting comparison, mobile navigation, and image dialog focus restoration/Escape dismissal.
- Tested all main routes at 320px for horizontal overflow and reduced-motion behavior.
- Visually reviewed full-page desktop/mobile home screenshots, Adventure Works desktop/mobile screenshots, the automation case-study desktop screenshot, and the social preview.
- Dependency installation reported zero known vulnerabilities at the time of installation.
- The Git origin remains `https://github.com/OppenJayme/portfolio-J.git`. The portfolio baseline was pushed separately from the contact and deployment updates, as requested.
- Verified all nine original Folium exports with loaded map tiles and functioning zoom controls, then confirmed a map also renders and zooms inside its sandboxed portfolio frame. Resource checks verify all nine local HTML files and the SQL download return 200.
- Reviewed screenshots of the added project list, desktop/mobile background logos, and embedded map.

## Known limits

- Browser checks used Chromium, including a mobile viewport. Safari, Firefox, real phones, screen readers, and hosted performance measurements have not been tested.
- GitHub Pages sets the public URL and `/portfolio-J` base path through its workflow. Local development keeps the root path.
- The OLJ profile remains unset. The supplied CV and headshot are included; company screenshots are intentionally unavailable.
- Source findings and project attribution were reviewed, but the Power BI reports and full source datasets were not independently rerun. WWTT timings and credentials are supplied by the owner.
- Canva blocked automated browser access at its verification screen. No findings were inferred from that presentation. The combined Panel map export did not render and was excluded; the standalone maps work.

Local review server: `http://127.0.0.1:3000`. If it has stopped, run `npm run start` after a successful build or `npm run dev` for editing.

## GitHub Pages preparation

The production Pages export built successfully with `/portfolio-J` as its base path. The latest static export checker verified 348 local asset and navigation references. Contact actions lead to the contact section and provide email, Gmail compose, and LinkedIn choices. BioSphere's live public frontend was inspected and linked without accessing curator functions.

## CV and contribution update

Reviewed the supplied two-page CV, compared the public copy with the original SHA-256 hash, and confirmed it is unchanged. The headshot matches the supplied photo and is displayed with CSS only. Graduation remains expected in January 2027; junior analytics is the immediate target and data engineering is a longer-term goal. BioSphere module ownership was checked against the supplied slide, public repository history, and project documentation. No private curator screenshots or internal records were captured.
