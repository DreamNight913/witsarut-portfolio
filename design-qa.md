# Baan Prong Design QA

## Evidence

- Source visual truth:
  - `C:\Users\Dreamth\AppData\Local\Temp\codex-clipboard-4bbe6823-0902-4525-8f5c-bc19dd835ac8.png` — user-reported Baan Prong card state with the image area's top and side borders missing.
  - `D:\Figma\bangephong01.png` — 6000 × 6000 px, transparent PNG.
  - `C:\Users\Dreamth\AppData\Local\Temp\codex-clipboard-7b73b74f-091b-49aa-96e0-0351074c001f.png` — 780 × 439 px.
  - `C:\Users\Dreamth\AppData\Local\Temp\codex-clipboard-0b528af9-090d-49cd-8075-dfcdfe9522b4.png` — 758 × 576 px.
- Browser-rendered implementation:
  - `D:\witsarut-portfolio\design-qa-border-fixed.png` — 885 × 7771 px full-page capture after restoring the shared project-media card border.
  - `D:\witsarut-portfolio\design-qa-border-fixed-focused.png` — 885 × 700 px focused capture confirming the Baan Prong image area's top and side borders.
  - `D:\witsarut-portfolio\design-qa-border-fixed-card.png` — 885 × 700 px focused capture confirming the image-to-caption divider, caption side borders, and bottom border.
  - `D:\witsarut-portfolio\design-qa-implementation-mobile.png` — 358 × 7067 px full-page capture at the in-app browser's default 358 px CSS viewport.
  - `D:\witsarut-portfolio\design-qa-implementation-desktop.png` — 1425 × 5580 px full-page capture with a 1440 × 1000 CSS viewport override; the 15 px width difference is the browser scrollbar.
- Combined comparison evidence:
  - `D:\witsarut-portfolio\design-qa-artifacts\hero-comparison.png`
  - `D:\witsarut-portfolio\design-qa-artifacts\flow-comparison.png`
- State: Thai locale, default page state. English locale was toggled on successfully and Thai was restored.
- Density normalization: browser and comparison captures use device scale factor 1. The 6000 px source artwork was downsampled only in the comparison canvas; the implementation uses the original asset through Next Image.

## Full-view comparison

The desktop and mobile full-page captures preserve the portfolio's existing Swiss editorial system. The supplied phone composition appears intact on the site's background color, the transparent source has no black bounding box, and the two flow boards remain legible as process evidence without changing their original content. Responsive stacking is correct at 358 px and the two-column layout is correct at 1440 px.

## Focused comparison

- Hero: the source phone angles, relative scale, color, and transparent edge treatment are preserved. `object-contain` avoids cropping on both breakpoints.
- User flow: both source boards are shown in full, with no crop or distortion. Captions clarify what each board demonstrates while keeping the source imagery untouched.

## Required fidelity surfaces

- Fonts and typography: the new captions and headings reuse the existing portfolio roles, weights, line heights, and Thai fallback. No clipping, unintended truncation, or broken wrapping was observed.
- Spacing and layout rhythm: the hero, process list, evidence section, cards, and captions use the existing page, section, block, component, and border tokens. Mobile and desktop spacing remain consistent.
- Colors and visual tokens: all surrounding surfaces use `bg-background`, `bg-card`, `bg-secondary`, `border-border`, and the existing foreground tokens. Project imagery retains its original color as requested.
- Image quality and asset fidelity: the 6000 px transparent hero is sharp and free from halos. The supplied flow screenshots are lower resolution by source, but are displayed without upscaling beyond their evidence-card context or replacing any content.
- Copy and content: Thai is the default and all new UI copy is fully Thai. English equivalents appear after the locale toggle. Captions accurately describe the supplied screens without claiming unverified outcomes.

## Findings

The user-reported missing card outline was reproduced and fixed. No remaining actionable P0, P1, or P2 mismatch was found after the fix.

- P2 (resolved): `ProjectMedia` applied `border-0`, which overrode the default shadcn `Card` border and left only the separately styled caption border visible. Removing that override restores one continuous token-based outline around the image and caption without changing imagery, copy, spacing, or responsive behavior.

- P3: the flow-board source screenshots are inherently low resolution when inspected at large desktop sizes. This is acceptable for the current evidence view; exporting higher-resolution Figma boards later would improve close inspection.

## Interaction and console checks

- Locale toggle: Thai → English → Thai passed.
- Primary navigation and case-study content were present in the accessibility tree.
- Browser console errors and warnings: none.

## Comparison history

- Pass 1: no P0/P1/P2 findings. No visual fix iteration was required after the combined hero and flow comparisons.
- Pass 2: the user screenshot identified a missing outline on the Baan Prong project-media surface. The shared `ProjectMedia` card border was restored and visually checked at a 900 × 700 CSS viewport. Top, left, right, image-caption divider, and bottom borders now render continuously; the same shared component also restores the MeVote card outline.

## Implementation checklist

- [x] Replace the temporary hero with the supplied Baan Prong artwork.
- [x] Keep the artwork background transparent over the website background.
- [x] Add both supplied user-flow boards after the process narrative.
- [x] Preserve responsive behavior and bilingual content.
- [x] Verify lint, production build, responsive browser rendering, locale toggle, and console output.
- [x] Restore the shadcn `Card` border on shared project-media cards and verify all four sides plus the caption divider.

final result: passed

## Extended responsive audit — all visible sections

- P1 (resolved): the Home Baan Prong media card and content column were wider than the mobile viewport. `ProjectMedia` had a shared `min-h-72`; combined with the card's 8:5 aspect ratio, it implied a 461 px minimum width inside a 375 px viewport. The body hid horizontal overflow, so text was visibly clipped even though `scrollWidth` did not report page overflow. Minimum heights now start at `sm`.
- P2 (resolved): the Home portrait had the same aspect-ratio/min-height interaction and extended slightly beyond the mobile content area. Its minimum height now also starts at `sm`.
- P2 (resolved): proportional label columns continued to consume more space as the desktop viewport grew. Desktop label-and-heading rows now use a fixed `10rem / 1fr` grid, preserving the editorial label column while returning unused width to headings.
- P2 (resolved): the MeVote product-overview image used an aspect ratio with a mobile minimum height that could imply excess width. Its minimum height now begins at `sm`.
- Body-copy line length remains intentionally constrained for readability; it was not expanded merely to force paragraphs onto one line.
- Verified `/`, `/mevote`, and `/ban-prong` at 1920, 1440, 768, and 390 px. No remaining oversized element, horizontal overflow, missing image alt text, or heading-level skip was found.
- Verified redirects: `/hospital` → `/ban-prong`; `/others` and `/singer-crm` → `/#work`.

final result: passed

---

# Responsive Typography QA — 2026-09-17

## Scope and evidence

- User reference: `C:\Users\Dreamth\AppData\Local\Temp\codex-clipboard-9dd2a929-78b4-4451-a687-757288544c0d.png`
- Routes checked: `/`, `/mevote`, `/ban-prong`
- Viewports checked: 1920 × 1080, 1440 × 1000, and 390 × 844 CSS px
- Browser captures: `D:\witsarut-portfolio\design-audit-typography\final-1440-*.png` and `final-mobile-*.png`

## Findings and fixes

- P2 (resolved): fixed character-based heading widths forced avoidable wraps on wide screens. Large headings now release their `max-width` at `xl`.
- P2 (resolved): short section labels reserved too much of the desktop grid. Label-and-heading rows now use `0.35fr / 1.65fr` at `xl`, while tablet and mobile ratios remain unchanged.
- P2 (resolved): fluid heading tokens grew to roughly 70 px at 1440 px but dropped to 56 px at 1920 px. Desktop typography is now consistently restrained from 1280 px upward; ultra-wide spacing remains scoped to 1920 px.
- P3 (accepted): headings that remain on two lines do not have enough rendered width for a single line. They are no longer constrained by an artificial character cap.

## Verification

- The reported heading `ออกแบบไปพร้อมกับการทำให้โจทย์ชัดขึ้น` changed from two lines to one at both 1440 px and 1920 px.
- No horizontal overflow was detected on any checked route at 1920, 1440, or 390 px.
- Mobile headings retain natural wrapping and the original readable text scale.
- Full-page visual review found no clipping, overlap, or broken section rhythm.
- `pnpm lint`: passed.
- `pnpm build`: passed.
- `git diff --check`: passed (line-ending notices only).

final result: passed
