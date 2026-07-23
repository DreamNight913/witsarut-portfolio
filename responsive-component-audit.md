# Component & Responsive Audit

Audit date: 23 July 2026  
Surface: `http://localhost:3000/`  
Scope: Components, all routes, Thai/English, responsive behavior, accessibility risks, browser console, lint, TypeScript, and production build

## Overall result

The component architecture and case-study reuse are healthy. Desktop at 1440 px and common mobile widths from 360 px upward render without document-level overflow. Two responsive defects remain:

1. All routes overflow horizontally at a 320 px browser viewport.
2. The home hero clips or covers headline text between 768 px and approximately 1080 px. English also creates document-level horizontal overflow at 768 px.

Audit result before migration: **responsive fixes were required**.

## Resolution update

Resolved by the Tailwind + shadcn migration:

- Removed the `body` 320 px minimum width that produced horizontal scrolling.
- Moved the split home hero to the `xl` breakpoint.
- Allowed headline wrapping below 1360 px.
- Added shadcn Sheet navigation on mobile.
- Persisted the selected language through a shared locale hook.
- Verified every route at 320, 360, 768, 1024, and 1440 px with no horizontal overflow.

## Step 1 — Home at 320 px

Health: Failing

![Home at 320px](.codex-audit-responsive/01-home-320.png)

- A horizontal scrollbar is visible.
- Browser measurements: `clientWidth: 305`, `scrollWidth: 320`.
- The issue occurs on all five routes.
- Root cause: `body { min-width: 320px; }` is wider than the content area when the browser reserves 15 px for its vertical scrollbar.

## Step 2 — Home at 768 px, Thai

Health: Failing

![Home at 768px](.codex-audit-responsive/02-home-768.png)

- The page switches from the single-column mobile layout to the split hero at 761 px.
- The portrait column starts before the no-wrap headline has enough room.
- At 768 px all three headline lines extend beyond the copy column; the portrait covers the overflow.
- The third Thai headline line remains wider than the copy column through 1024 px.
- Root cause: the mobile breakpoint ends at 760 px, while the 1080 px rule still reserves at least 24 rem for the portrait and the headline spans retain `white-space: nowrap`.

## Step 3 — Hospital case study at 768 px

Health: Good

![Hospital at 768px](.codex-audit-responsive/03-hospital-768.png)

- Header, title, summary, CTA, and project image remain inside the viewport.
- No horizontal overflow.
- The shared case-study template handles this tablet size correctly.

## Step 4 — Home at 1440 px

Health: Good

![Home at 1440px](.codex-audit-responsive/04-home-1440.png)

- No horizontal overflow.
- Hero split, portrait crop, CTA hierarchy, and selected-work transition render correctly.
- All key content remains visible.

## Step 5 — Home at 768 px, English

Health: Failing

![Home English at 768px](.codex-audit-responsive/05-home-768-en.png)

- English headline lines are visibly cut by the portrait.
- Document measurements: `clientWidth: 753`, `scrollWidth: 787`.
- The longest headline span has a 750 px scroll width inside a 300 px heading box.
- The language toggle itself works, but the selected language resets to Thai after navigating to `/mevote`.

## Responsive matrix

| Width | Home | Case studies | Notes |
|---:|---|---|---|
| 320 px | Fail | Fail | Horizontal overflow on all routes |
| 360 px | Pass | Pass | No horizontal overflow |
| 375 px | Pass | Pass | No horizontal overflow |
| 760 px | Pass | Pass | Single-column mobile layout |
| 768 px | Fail | Pass | Home hero headline clipped; English also overflows |
| 820 px | Fail | Pass | Thai first/third lines exceed the copy column |
| 900 px | Partial | Pass | Third Thai line remains covered |
| 1024 px | Partial | Pass | Third Thai line remains covered |
| ~1100 px | Pass | Pass | Headline fits the split layout |
| 1440 px | Pass | Pass | Desktop layout healthy |

## Component architecture

Health: Good with one maintainability opportunity

Shared components already created:

- `EditorialHeader`
- `ProjectMedia`
- `ArrowLink`
- `ContactLink`
- `EditorialFooter`
- `CaseStudyPage`

Reuse confirmed:

- `/mevote`, `/hospital`, `/singer-crm`, and `/others` all render the shared `CaseStudyPage`.
- Case-study copy and media data are centralized in `src/lib/case-studies.ts`.
- Design tokens are centralized in the Tailwind v4 `@theme` block in `src/app/globals.css`.

Opportunity:

- `src/app/page.tsx` remains a 258-line page component. Hero, Featured Case, Project Index, Process, Capabilities, and Contact could be extracted into section components.
- No automated component, interaction, or visual regression tests are configured.

## UX and accessibility findings

1. High — Fix the 768–1080 px home hero breakpoint and wrapping behavior.
2. High — Remove the 320 px document overflow on every route.
3. Medium — Persist the selected language across route navigation.
4. Medium — Mobile hides both Work and About links at 760 px and below; the long home page has no alternative menu.
5. Medium — Small orange text on cream measures approximately 3.10:1 contrast, below the 4.5:1 target for normal-size text.
6. Medium — Every page currently uses the same document title and metadata.
7. Low — Add a skip-to-content link and complete assistive-technology testing.
8. Low — Next.js reports the missing `data-scroll-behavior="smooth"` declaration because smooth scrolling is set on `<html>`.

## Technical verification

- Routes tested: `/`, `/mevote`, `/hospital`, `/singer-crm`, `/others`
- HTTP status: 200 on every route
- Responsive widths tested: 320, 360, 375, 760, 768, 820, 900, 1024, 1100, 1200, 1280, and 1440 px
- Images: descriptive alt text present; route images load successfully
- Language toggle: works within the current page
- Language persistence: fails across route navigation
- Browser console errors: 0
- Browser console warnings: 1 Next.js smooth-scroll declaration warning
- ESLint: passed
- TypeScript: passed
- Next.js production build: passed
- Static prerendering: passed for all five requested routes

## Evidence limits

- This audit does not claim full WCAG compliance.
- Screen-reader behavior, 200–400% zoom, real iOS/Android browsers, and real touch hardware still require device-level testing.
- Email and LinkedIn destinations were inspected but not opened because they leave the local portfolio flow.

No production source code was changed during this audit.
