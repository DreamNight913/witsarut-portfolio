---
version: "2.0"
name: "Editorial Evidence Portfolio"
description: "A recruiter-first editorial portfolio system for Witsarut Pawanna."
sourceVisual: "Product Design ideation option 1"
---

# Editorial Evidence Design System

The system combines a near-black personal-brand stage with warm editorial case-study surfaces. Its main job is to let a recruiter understand role fit quickly, then see real interface evidence without wading through process-heavy copy.

## Design tokens

The implementation source of truth is [`src/app/design-tokens.css`](src/app/design-tokens.css).

### Color

| Token | Value | Use |
| --- | --- | --- |
| `--color-ink` | `#111110` | Hero, process, contact, case-study dark sections |
| `--color-paper` | `#F3EFE7` | Main editorial surface |
| `--color-paper-strong` | `#E7DDCF` | Alternate editorial section |
| `--color-white` | `#F7F7F2` | Primary text on dark |
| `--color-muted` | `#8A847B` | Supporting text on light |
| `--color-muted-on-dark` | `#B8B3AA` | Supporting text on dark |
| `--color-accent` | `#D86645` | Primary action, eyebrow, active detail |
| `--color-accent-dark` | `#B84F34` | Primary action hover |

Use clay orange as the only strong interaction color. Do not introduce purple/blue gradients, decorative blobs, or glass effects into the portfolio shell.

### Typography

- Family: Kanit, Thai and Latin subsets.
- Display: `--type-display`
- Case title: `--type-h1-case`
- Section title: `--type-h2`
- Subsection title: `--type-h3`
- Body: `--type-body`
- Large body: `--type-body-lg`
- Eyebrow/metadata: `--type-small`

Display headings use 600 weight with tight line height. Body text uses 300–400 weight and a maximum readable width of `--reading-max`.

### Spacing and layout

- Base unit: 8px.
- Scale: `--space-1` through `--space-16`.
- Responsive page inset: `--page-x`.
- Content maximum: `--content-max`.
- Maximum corner radius: 8px.
- Prefer spacing, alignment, typography, and thin dividers before adding surfaces or borders.

## Reusable patterns

The implementation lives in [`src/components/portfolio-patterns.tsx`](src/components/portfolio-patterns.tsx).

### EditorialHeader

Brand at left, Work/About language controls at right. It sits on the dark stage and collapses to brand + language control on mobile.

### EditorialButton and ArrowLink

- Primary: clay fill, white label.
- Secondary: transparent, one-pixel outline.
- Text: clay label with underline and directional icon.
- All actions use a visible focus ring and at least a 56px target height.

### ProjectMedia

One real project image, optional project-number label, square edges, no device-placeholder boxes. Project images are stored under `public/image/projects/`.

### FeaturedCase

Editorial split with concise problem/role/outcome evidence and an oversized product visual. Used for MeVote on the homepage.

### ProjectRow

Number, category, title, summary, case-study action, and one real project visual. Used for Hospital, Singer CRM, and Other Projects.

### CaseStudyPage

Shared route template in [`src/components/case-study-page.tsx`](src/components/case-study-page.tsx):

1. Dark numbered project introduction.
2. Oversized project visual.
3. Role/surface/focus facts.
4. Overview and challenge.
5. Four-step editorial timeline.
6. Deliverables.
7. Reflection and contact.

All case content lives in [`src/lib/case-studies.ts`](src/lib/case-studies.ts), so adding or updating a project does not require duplicating the page structure.

## Responsive rules

- Desktop: split hero and large evidence imagery.
- Tablet: stack major editorial splits while preserving generous spacing.
- Mobile: hide secondary header links, stack actions, remove multi-column fact layouts, and keep all controls at practical touch sizes.
- Honor `prefers-reduced-motion`.

## Asset guidance

- Use real or generated interface evidence; never use blank placeholders.
- Preserve the warm, practical, implementation-ready art direction.
- Avoid decorative assets that do not explain the work.
- Keep project visual crops sharp and readable at the consuming component’s aspect ratio.
