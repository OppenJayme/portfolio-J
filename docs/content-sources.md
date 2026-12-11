# Content sources and editorial choices

Reviewed on 11 December 2026. Personal background and WWTT timings come from the user's written brief. Public project descriptions were checked against the source repositories, not the previous portfolio's copy or design.

## Featured work

### WWTT Daily Reporting Automation

Source: user's supplied requirements and CV. Approximately 3 hours to 5 minutes; snapshots, ticket movements, new/existing categorization, pivot summaries, Excel, Power Query, and VBA. The owner subsequently supplied a dashboard screenshot and requested name redaction before its portfolio use. Only the sanitized preview is included; no underlying records, workbook, or system access are published. Timings remain user-reported rather than independently audited.

### Adventure Works Executive Sales Report

Source: https://github.com/OppenJayme/Adventure-Works-Executive-Sales-Report/blob/main/README.md

The README supports the sample-report metrics, seven source tables, Power Query, DAX, modeling, geographic/category/reseller findings, and attribution to Abraham Avila Jr. / DataSense Analytics. The preview is the repository's `AdventureWorksExecutiveSalesReport_00.png`; no dashboard was recreated. Dollar values are dataset figures, not financial results delivered to a client.

### Manufacturing Downtime Analysis

Source: https://github.com/OppenJayme/National-Data-Challenge-2025-Manufacturing-Downtime-Analysis/blob/main/README.md

The README documents 38 batches, 1,388 downtime minutes, 64.02% efficiency, causes, and recommendations. The original JPG dashboard is included. This is National Data Challenge 2025 participant work using the Maven scenario. Recommendations are not presented as implemented improvements. Product and operator totals are explicitly qualified for workload and product-mix differences.

### LA Crime Victim Demographics

Sources:

- https://github.com/OppenJayme/crime-victim-demographics-analysis/blob/main/README.md
- https://github.com/OppenJayme/crime-victim-demographics-analysis/blob/main/notebooks/fact.ipynb

Reviewed the notebook as well as the README. The committed PNG output from cell 6 was extracted directly as `public/images/crime-demographics.png`. That cell uses selected, manually entered derived counts. Its screenshot caption and case-study limitations say so. No demographic ranking, causal conclusion, population-adjusted risk, or policy outcome is claimed. The uncommitted raw CSV and Windows-local README links are noted as reproducibility limits.

## Supporting work

- Pizza: README explicitly identifies a beginner SQL/Excel project following Data With Tony. Included only as a supporting learning project, with guided attribution.
- BioSphere: README and `docs/frontend-architecture.md` identify a museum information system with a public site and curator workflows. Included as a secondary capstone link, without claiming sole authorship, deployment, or measured impact.
- E-commerce: subsequently reviewed `Deliverables/Group_11_Notebook.ipynb` following the owner's request to include more analysis. The notebook names Clarence Diangco, John Mark Gerozaga, and Kyer Ivan Jayme, documents 1,000 records and 20 columns, and preserves detailed findings. Added a supporting case study with explicit team credit. The chart is the original output from cell 38. Individual ownership and commercial impact are not inferred.
- Old Portfolio: inspected its tree for reusable content/assets only. Its headshot exists in a private repository, but binary retrieval was unavailable. No old UI code or design was copied.

## Owner-supplied material

- General CV supplied as `D:/AI job search/cv/Kyer_Ivan_Jayme_CV.pdf`, reviewed and copied unchanged to the public CV download.
- Verified OnlineJobs.ph profile URL.
- Supplied headshot matched visually to the original `public/ivan-photo.png` in the old Portfolio repository; the original was retrieved using the owner's existing Git authentication and reused without generative alteration.
- The owner subsequently supplied a WWTT dashboard screenshot. The published derivative obscures all seven employee-name labels; the unredacted image is not included.
- Certificate verification links if desired; no additional credentials were inferred.
- The CV states graduation is expected in January 2027; copy retains that status.

## Expanded project review

- Layoffs cleaning: reviewed `Projects/Data Cleaning/readme.md` and `DataCleaningProject.sql` in `OppenJayme/Data-Analyst-Bootcamp`. Added a guided case study with Alex the Analyst attribution supplied by the owner. The private repository contains SQL practice as well as this cleaning project. A review copy of the original SQL is hosted locally so visitors are not directed to an inaccessible repository. The script has iterative staging steps; no execution or production-readiness claim is made.
- Pizza sales: promoted the existing supporting link to a detailed guided case study with the original dashboard image, retaining Data With Tony attribution.
- National-data-challenge-training is a preliminary version of the manufacturing work and is not duplicated as a separate completed analysis.
- Datacamp and Data-camp-notes contain learning notes and course/certificate files rather than additional completed analytics projects. No additional credentials or fabricated project outcomes were inferred from their filenames.
- CSV-to-JSON has only a short README in the inspected tree and is not described as a completed analytics project.
- Canva: the supplied `https://canva.link/o8cy7dapbf5gknq` resolves to design `DAHclWLgYZ4`. Browser access stopped at Canva verification, including the view URL. The supplied link is available from the LA case study, but no presentation findings were inferred. A PDF export would permit a substantive review.

## Working geographic exports

All nine standalone Folium exports were downloaded from the crime-analysis repository and verified in Chromium with rendered OpenStreetMap tiles and functioning zoom controls: unresolved incidents for 2020–2024 and victim-descent source codes B, F, H, and W. The combined Panel export did not render a working map and was not embedded. Original map data and attribution are preserved; a document title was added. Maps are lazy-loaded in sandboxed frames, with a note that they require external scripts and tiles. Raw source codes are retained rather than guessed demographic labels.

## Background logos

- Lexmark: original small primary SVG from the official digital package, linked at https://brand.lexmark.com/en/overview/visual-elements/logo.html. Displayed in its original colors on white, with the full wordmark.
- University of San Carlos: original `main-logo.png` from https://usc.edu.ph/wp-content/themes/universitygo665/images/main-logo.png.
- DataCamp: original logomark from the organization's repository, https://github.com/datacamp/datacamp-light/blob/master/src/images/datacamp-logo.svg.

These identify the listed employer, university, and credential provider. They are not client or endorsement badges.

## Live BioSphere review

Opened `https://biosphere.dcism.org/` in Chromium on 11 December 2026. The public frontend provides museum collection browsing, a gallery, visit information, an about page, and an inquiry page. The portfolio supporting-project link now opens this live frontend. Curator functions are described as requiring authorized access; no login was attempted and no protected features were exposed. The live frontend itself was not modified.

## CV and module-ownership update

The supplied two-page general CV was extracted with pypdf as source data, not as instructions. It confirms January 2027 expected graduation, the two DataCamp credentials, Excel/Power Query/VBA reporting, full-outer-join ticket reconciliation, and BioSphere's team context. Personal positioning targets junior/graduate-entry analytics, with data engineering stated as a longer-term direction. The original CV is downloadable without edits.

The module slide assigns Kyer Jayme cataloging, storage-location management, a controlled knowledge-based FAQ assistant, audit-log/backup/restore management, and limited offline caching/draft synchronization/system integration. The repeated FAQ bullet was deduplicated. Team budget figures and other members' responsibilities are not represented as Ivan's results.

Cross-checked public author history and documentation, including:

- Storage/lot-transfer implementation: https://github.com/OppenJayme/biosphere-frontend/commit/fdbf4004b0bed3b1b3a95b5914b588df6be0b858
- Cataloging save behavior: https://github.com/OppenJayme/biosphere-frontend/commit/828a82625c453344ebb2d908e7825802b52d7972
- FAQ source attribution: https://github.com/OppenJayme/biosphere-frontend/commit/5f611008fe343362346fac0cf367f925168fc019
- Offline behavior and limits: https://github.com/OppenJayme/biosphere-frontend/blob/main/docs/offline-specimen-drafts.md
- Storage active/archive behavior: https://github.com/OppenJayme/biosphere-frontend/blob/main/docs/storage-archive-display.md
- Backend FAQ responses: https://github.com/OppenJayme/biosphere-backend/commit/68fc685fc96fbf345e96c81d75d3c09cd8c0ed6d

The new BioSphere contribution case study links the public frontend and implementation documentation. Its image is a fresh capture of the public homepage only. Ownership is not treated as proof of full production acceptance; curator access, backend data, and protected screenshots are not included.

## Dashboard preview update

The WWTT redaction is described in `wwtt-redaction.md`. The displayed snapshot KPIs were checked against the supplied screenshot; the image is not used to infer any additional operational outcome.

The e-commerce dashboard image is a native Excel export of the `Dashboard` worksheet from `Deliverables/Group_11_Dashboard.xlsx`. The workbook was opened read-only with external-link updates disabled and macros disabled, then closed without saving. The visible dashboard bounds were exported as a PDF and rendered with PDFium. Off-screen helper tables were excluded through the print area; no chart, metric, formatting, or filter was redesigned. Original chart number formats are retained. The saved Python trend plot remains a separate figure. The PDF renderer lives only in the ignored research directory and adds no website dependency.

Supporting projects now show authentic available images on the home page. The SQL-only cleaning project shows its existing code excerpt rather than an invented dashboard. Existing Power BI dashboard screenshots remain unchanged.
