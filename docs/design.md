# Ivan Jayme: design direction

Audience: remote hiring managers and clients who need reliable reporting, BI, and analytics. The core story is practical operations experience, supported by honest early-career project work.

## Foundations

- Paper `#f8f7f3`: warm, quiet page background.
- Ink `#252b29`: charcoal text.
- Teal `#244d46`: actions and the reporting automation feature.
- Sage `#dfe8de`: subtle analytical graphics and image backgrounds.
- Stone `#dddcd4`: structure and separators.
- Muted `#626862`: secondary text, with readable contrast.
- Manrope: navigation, body, labels, and numbers; Newsreader: generous display headings. Both are locally hosted, with SIL licenses retained.
- Content width: 1200px. An 8px spacing rhythm, with larger spaces around editorial sections. Left-aligned type and asymmetric columns. Readable text stays near 65 characters.

## Architecture and composition

Home: introduction → reporting automation feature → three visual case studies → capabilities → personal background → contact.
Seven `/work/[slug]` pages: context → evidence → problem → process → findings → limitations → source links → next project. Four featured studies stay prominent; three supporting studies cover cleaning, e-commerce, and guided sales analysis.

```
Ivan Jayme                       Work   Expertise   About   Contact

Large, clear headline            A reporting sheet: 180 minutes → 5
Short introduction               Before/after interaction
Explore work / contact           A real process, with honest attribution

Selected work                    A short statement about business value
[Wide automation feature: workflow + outcome]
[Adventure Works image]          [Manufacturing image]
[LA notebook output]             [LA project context]

Capabilities                     Three practical service areas
Portrait + personal context      Experience / education / credentials
Contact                          Email, LinkedIn, GitHub
```

## Decisions against the brief

Warm paper and serif type are explicitly requested. To avoid an interchangeable editorial template, the distinctive visual is a reporting worksheet whose 180 minute cells collapse to five; it derives from Ivan's own professional result. The rest of the page stays restrained. No technology icon cloud, skills percentages, carousel, decorative counters, or animation library. Two dashboard screenshots use their original colors and remain uncropped. Native details provide the mobile menu; a small client component handles the before/after graphic and accessible image enlargement.

## Reuse

Shared header/footer, project preview, screenshot viewer, and one case-study template. Project content lives in one typed data file. CSS variables carry the small design system; no UI component framework is needed.

## Honesty

The WWTT time comparison is approximately 180 to 5 minutes, reported by Ivan. Its hero worksheet is a process illustration; the featured project now separately shows the owner's name-redacted dashboard preview. Guided and competition work are labeled. Crime analysis is exploratory, with source and reproducibility caveats. The supplied CV is downloadable; the OLJ link remains unset.

## Project and background additions

Supporting case studies use an editorial list under the featured work, keeping the professional automation story first. SQL cleaning uses an authentic code excerpt rather than an invented dashboard. The LA page offers the nine working Folium outputs inside collapsed, sandboxed frames; this keeps external map scripts out of the initial reading experience. Employer, university, and credential-provider logos appear beside their labels at natural aspect ratios, using original colors. Lexmark retains the full wordmark on white. The existing palette and typography are unchanged.

Supporting editorial rows now include uncropped visual thumbnails. On mobile the image spans the row before its description, preserving legibility. The WWTT feature uses the sanitized dashboard as evidence, with the time improvement beneath it. Case-study figures reuse the existing accessible enlargement viewer.
