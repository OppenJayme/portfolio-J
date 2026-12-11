# Local validation

Updated 12 December 2026.

- Production build succeeded. Home, eight case studies, the 404 page, icon, robots, and sitemap routes generated successfully.
- ESLint and TypeScript checks passed.
- All 36 current Playwright checks passed against the production build: 18 checks each in desktop and mobile Chromium. This includes the real PDF download, BioSphere contribution page, dashboard previews, and the additional analysis figure.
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
- The OLJ profile remains unset. The supplied CV and headshot are included; only the name-redacted WWTT preview is published, with no underlying company records.
- Source findings and project attribution were reviewed, but the Power BI reports and full source datasets were not independently rerun. WWTT timings and credentials are supplied by the owner.
- Canva blocked automated browser access at its verification screen. No findings were inferred from that presentation. The combined Panel map export did not render and was excluded; the standalone maps work.

Local review server: `http://127.0.0.1:3000`. If it has stopped, run `npm run start` after a successful build or `npm run dev` for editing.

## GitHub Pages preparation

The production Pages export built successfully with `/portfolio-J` as its base path. The latest static export checker verified 357 local asset and navigation references. Contact actions lead to the contact section and provide email, Gmail compose, and LinkedIn choices. BioSphere's live public frontend was inspected and linked without accessing curator functions.

## CV and contribution update

Reviewed the supplied two-page CV, compared the public copy with the original SHA-256 hash, and confirmed it is unchanged. The headshot matches the supplied photo and is displayed with CSS only. Graduation remains expected in January 2027; junior analytics is the immediate target and data engineering is a longer-term goal. BioSphere module ownership was checked against the supplied slide, public repository history, and project documentation. No private curator screenshots or internal records were captured.

## Dashboard visuals update

The WWTT screenshot was privacy-edited with the built-in image tool. All seven employee-name labels are obscured in the PNG itself; the original image is not committed. The displayed KPI and bar values were compared visually with the supplied screenshot. The redacted derivative has no PNG metadata fields. The exact editing prompt and limitations are recorded in `wwtt-redaction.md`.

The e-commerce Dashboard worksheet was exported through native Excel in a macro-disabled, read-only session, limited to the visible dashboard area. The PDF export was rendered to PNG with PDFium, preserving the saved data, formats, and filter state. The workbook was closed without saving. The original Python trend image remains an additional figure. The project previews now show the authentic available dashboards and visuals, while SQL-only work retains a code excerpt.

Visual review caught an overlapping CSS rule that narrowed preview descriptions. The selector was corrected and a bounding-box regression was added: thumbnails remain beside readable descriptions on desktop and span the row above descriptions on mobile. The focused desktop/mobile checks passed after this correction.
