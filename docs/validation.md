# Local validation

Completed 11 December 2026.

- Production build succeeded. Home, seven case studies, the 404 page, icon, robots, and sitemap routes generated successfully.
- ESLint and TypeScript checks passed.
- All 28 Playwright tests passed against the production build: 14 checks each in desktop and mobile Chromium.
- Automated axe scans on the home page and all seven case studies found no violations under the tested WCAG A/AA tags. This is not a claim of complete accessibility certification.
- Keyboard checks cover the skip link, reporting comparison, mobile navigation, and image dialog focus restoration/Escape dismissal.
- Tested all main routes at 320px for horizontal overflow and reduced-motion behavior.
- Visually reviewed full-page desktop/mobile home screenshots, Adventure Works desktop/mobile screenshots, the automation case-study desktop screenshot, and the social preview.
- Dependency installation reported zero known vulnerabilities at the time of installation.
- The Git origin remains `https://github.com/OppenJayme/portfolio-J.git`. No commit, push, hosting registration, or deployment was performed.
- Verified all nine original Folium exports with loaded map tiles and functioning zoom controls, then confirmed a map also renders and zooms inside its sandboxed portfolio frame. Resource checks verify all nine local HTML files and the SQL download return 200.
- Reviewed screenshots of the added project list, desktop/mobile background logos, and embedded map.

## Known limits

- Browser checks used Chromium, including a mobile viewport. Safari, Firefox, real phones, screen readers, and hosted performance measurements have not been tested.
- No public URL is configured. Next.js uses localhost when resolving local social image URLs; set the confirmed public URL before publishing. Canonical URLs and sitemap entries are conditional on that configuration.
- The résumé, OLJ profile, headshot, and approved internal screenshots remain owner-supplied additions. Their fallbacks are deliberate and functional.
- Source findings and project attribution were reviewed, but the Power BI reports and full source datasets were not independently rerun. WWTT timings and credentials are supplied by the owner.
- Canva blocked automated browser access at its verification screen. No findings were inferred from that presentation. The combined Panel map export did not render and was excluded; the standalone maps work.

Local review server: `http://127.0.0.1:3000`. If it has stopped, run `npm run start` after a successful build or `npm run dev` for editing.
