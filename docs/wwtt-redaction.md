# WWTT dashboard privacy edit

Source: the screenshot supplied by the portfolio owner in chat on 12 December 2026, with an explicit request to obscure names and include dashboard pictures.

Published asset: `public/images/wwtt-dashboard-redacted.png` (1596 × 986). The unredacted screenshot is not saved to the public directory or committed to Git. Only the sanitized derivative is used by previews, case studies, and sharing metadata.

Tool: built-in image editing (`image_gen`), not the API/CLI fallback. The generated PNG was copied into the project. It is an AI-assisted privacy edit rather than a claim of pixel-identical export; the dashboard preview caption describes it as sanitized.

## Inspection

- All seven employee-name labels in the lower-right chart are covered with opaque gray bars; no name letters remain visible.
- The 22 previous tickets, 22 current tickets, 3 total movements, 20 still active, 2 left view, 1 newly opened, and 1 existing-entered values match the source screenshot.
- Geography totals 9, 8, and 5 and assigned-bar values 5, 2, 2, 5, 3, 4, and 1 match the source.
- Dates, chart headings, and geographic group labels remain visible. The screenshot is a historical snapshot; no reconciliation or new business result is inferred from its totals.
- The PNG contains no ancillary metadata fields. Redaction is embedded in the image itself, not a removable CSS overlay.

## Final editing prompt

> EDIT TARGET: the most recent user-uploaded WWTT DAILY REPORT dashboard screenshot, originally 850 x 525 pixels. This is a privacy redaction of an existing real screenshot, NOT a redesign or recreation. Preserve every non-sensitive pixel, layout, chart, color, date, label, and number exactly as in the target. In the bottom-right chart headed 'Tickets per assigned and geography', permanently obscure ALL employee/personal names in the horizontal-bar label column, approximately x=350 through 449 and y=338 through 518 of the original image. There are seven name labels across the three geography groups. Cover each name completely using a heavy irreversible blur/pixelation or solid light-gray privacy bar; no letters of any name may remain recognizable. Do NOT obscure the chart bars, numeric bar values, group labels EMEA / Asia Pacific / North America, or headings. Preserve these KPIs exactly: Previous Tickets 22, Current Tickets 22, Total Movements 3, Still Active 20, Left Current View 2, Newly Opened 1, Existing Entered View 1. Keep geography bar counts 9, 8, 5 and assigned bar counts 5, 2, 2, 5, 3, 4, 1 unchanged. Preserve header dates and time exactly. Do not invent, regenerate, or alter any dashboard data. Return only the original screenshot with those seven employee-name labels irreversibly redacted, at the same dimensions and crop if possible.
