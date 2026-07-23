# Editorial Evidence Design System

This document is the required design and implementation standard for every new page, section, and component in this portfolio.

## 1. Stack requirements

- Tailwind CSS v4 is the only application styling layer.
- Reusable interface primitives must be built from the local shadcn/ui components.
- Radix UI provides accessible behavior where a shadcn primitive requires it.
- Lucide React is the icon source.
- Noto Sans Thai, loaded through `next/font/google`, is the required Thai and Latin typeface.
- Do not add component-specific CSS files, CSS modules, inline style objects, or a second design-system library.

### Font enforcement

- `src/app/layout.tsx` must load `Noto_Sans_Thai` with Thai and Latin subsets.
- `--font-sans` must resolve to `--font-noto-sans-thai`.
- Application UI must inherit `font-sans`; `font-serif`, `font-mono`, local `font-family`, Kanit, and other font overrides are prohibited.
- A new font can be introduced only after this document, the global token, and the UI policy checker are updated together.

## 2. Token source of truth

All global design tokens live in the `@theme` block in `src/app/globals.css`.

Use semantic utilities such as `text-body`, `text-heading`, `p-component`, `px-page`, and `py-section`. Avoid arbitrary values when a semantic token already expresses the intended role.

### Color

| Role | Token | Value |
| --- | --- | --- |
| Primary surface/text | `ink` | `#111110` |
| Secondary dark surface | `ink-soft` | `#1b1a18` |
| Main light surface | `paper` | `#f3efe7` |
| Alternate light surface | `paper-strong` | `#e7ddcf` |
| Light text | `portfolio-white` | `#f7f7f2` |
| Secondary light-surface text | `muted` | `#716b62` |
| Strong secondary light-surface text | `muted-strong` | `#575149` |
| Secondary dark-surface text | `muted-dark` | `#b8b3aa` |
| Action/emphasis | `accent` | `#c95637` |
| Action hover | `accent-dark` | `#a9432d` |
| Warm portrait placeholder | `media-warm` | `#c9a47c` |
| Neutral project placeholder | `media-neutral` | `#ddd4c6` |

Do not introduce a new color until its semantic role, light/dark behavior, and contrast have been defined here.

## 3. Spacing standard

Tailwind's 4 px spacing scale is the base rhythm. Preferred raw steps are:

`4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128 px`

Semantic spacing tokens:

| Role | Utility examples | Value |
| --- | --- | --- |
| Control internal gap | `gap-control`, `mt-control` | 8 px |
| Content gap | `gap-content`, `mt-content` | 16 px |
| Component padding/gap | `p-component`, `mt-component` | 24 px |
| Related content cluster | `gap-cluster`, `mt-cluster` | 40 px |
| Compact section | `py-section-sm` | responsive 56–80 px |
| Standard section | `py-section` | responsive 72–128 px |
| Page gutter | `px-page` | responsive 24–88 px |
| Header height | `min-h-header` | 72 px |
| Portfolio content width | `max-w-portfolio` | 1536 px |

Rules:

- Use smaller spacing inside a component than between separate content groups.
- Adjacent elements with the same relationship must use the same spacing token.
- Mobile page gutters must never be smaller than 24 px.
- New section spacing must use `section-sm` or `section`; do not invent another section padding locally.
- Arbitrary spacing is allowed only for an intrinsic media dimension or a layout constraint that cannot be represented by the scale.
- Shared portfolio content and media must use `max-w-portfolio`; do not restore full-width 1920 px content containers.

### 1920 px large-screen scale

At `120rem` (1920 px) and wider, the layout uses a restrained editorial scale instead of enlarging with the viewport:

| Role | 1920 px value |
| --- | --- |
| Page gutter | 80 px |
| Compact / standard section | 64 / 96 px |
| Responsive title | 28 px |
| Section heading | 56 px |
| Home display | 60 px |
| Case-study display | 84 px |
| Decorative project number | 144 px |
| Maximum portfolio content/media width | 1536 px |

These values are global overrides in `src/app/globals.css`. Do not add page-specific `3xl:` font or spacing overrides unless a documented component constraint requires one.

## 4. Typography standard

| Role | Tailwind utility | Size / line height |
| --- | --- | --- |
| Caption / eyebrow | `text-caption` | 12 / 18 px |
| Control label | `text-label` | 14 / 21 px |
| Supporting body | `text-body-sm` | 14 / 24 px |
| Body | `text-body` | 16 / 28 px |
| Large body | `text-body-lg` | 18 / 32 px |
| Small title | `text-title-sm` | 24 / 32 px |
| Responsive title | `text-title` | 24–32 px / 1.3 |
| Section heading | `text-heading` | 40–70.4 px / 1.18 |
| Home display | `text-display` | 42.4–68 px / 1.16 |
| Case-study display | `text-case-display` | 48–105.6 px / 1.12 |
| Decorative project number | `text-project-number` | 96–192 px / 1 |

Rules:

- Body copy must use `text-body` or `text-body-lg`.
- Buttons and navigation use `text-label`.
- Eyebrows and metadata use `text-caption`.
- Every typography role owns its line height. Do not add any `leading-*` utility in pages or components.
- Use typography roles rather than raw `text-[...]` or `tracking-[...]` values.
- Thai and mixed Thai/Latin display text must use a line-height of at least 1.12 so stacked vowels and tone marks are not clipped.
- Running text uses 1.5–1.78 line-height; titles use 1.3; headings use 1.12–1.18.
- Change a line height only in `src/app/globals.css`, then update this table and `scripts/check-ui-policy.mjs` in the same change.
- Thai running text must not use positive letter spacing. Thai uses spaces between phrases rather than between every word.
- `tracking-eyebrow` is reserved for short uppercase Latin metadata.
- Display text must be allowed to wrap. Never use `whitespace-nowrap` on a multiword heading unless the complete text has been verified at 200% zoom and every supported locale.
- Keep long body copy to approximately 45–75 characters per line when the layout permits.
- Avoid light weights for small text; captions and labels use medium, semibold, or bold when contrast needs reinforcement.

## 5. Component requirements

The local shadcn registry is configured in `components.json`.

Approved primitive usage:

| Primitive | Required use | Variants / rules |
| --- | --- | --- |
| `Button` | Every button and link presented as an action | `default` for the primary action, `outline` for secondary action, `ghost` for low-emphasis chrome, and `link` only for inline navigation. Use `asChild` for links. |
| `Badge` | Status, project label, metadata, and eyebrow text | `default` for media labels, `accent` for emphasized status, `outline` for a bordered label, and `eyebrow` for section metadata. Badges are never interactive. |
| `Card` | Grouped or bordered content, project media, capability, process, and fact groups | Use `CardContent`, `CardHeader`, and `CardFooter` instead of duplicating their padding. A Card must not be used as a button. |
| `Separator` | Structural division between sections | Use instead of `<hr>`. Keep it decorative unless the separation has semantic meaning. |
| `Sheet` | Mobile navigation or a narrow secondary task | Must include a title, accessible close control, and focus-managed Radix behavior. Do not use a raw `<dialog>`. |
| `Navigation` / `NavigationLink` | Header, mobile, footer, and other navigation links | Use `brand`, `primary`, `mobile`, or `footer` variants. Never style a raw `<nav>`, `<a>`, or Next `Link` directly. |

Shared portfolio compositions:

- `EditorialHeader`
- `ProjectMedia`
- `ArrowLink`
- `ContactLink`
- `EditorialFooter`
- `CaseStudyPage`

Rules:

- New buttons, links styled as buttons, cards, badges, separators, dialogs, and mobile drawers must compose the approved primitives.
- Do not reproduce a primitive with a one-off `<div>` and local utility bundle.
- If a form control is required, install or create the corresponding local shadcn primitive before using `<input>`, `<select>`, or `<textarea>` in application code.
- Component padding must default to `p-component`.
- Interactive controls must have an accessible name, visible focus state, and a minimum 44 × 44 px pointer target.
- Decorative icons use `aria-hidden="true"`. Meaningful icon-only controls require an `aria-label`.
- Radix packages may be imported only inside `src/components/ui`.

### Automated enforcement

`pnpm lint` runs ESLint and the UI policy checker.

The checks reject:

- Raw `<button>`, `<hr>`, and `<dialog>` outside `src/components/ui`
- Raw `<nav>` and `<a>` outside `src/components/ui`
- Directly styled Next `Link` elements
- Elements that imitate controls with `role="button"`
- Direct Radix imports outside `src/components/ui`
- Kanit or another application font override
- `font-serif` and `font-mono` in application UI
- Arbitrary `text-[...]`, `leading-[...]`, or `tracking-[...]` utilities
- Hex colors outside the Tailwind `@theme` source of truth

Run `pnpm check:ui` when reviewing only design-system compliance.

## 6. Responsive requirements

Supported behavior:

- 320–767 px: single-column layout and Sheet navigation.
- 768–1279 px: expanded single-column editorial layout and desktop navigation.
- 1280 px and above: split hero and featured-case layouts.
- 1920 px and above: content remains constrained by the page and media maximum widths.

Every new page or significant component must be checked at:

`320, 375, 768, 1024, 1280, 1366, 1440, 1536, and 1920 px`

Acceptance requirements:

- No document-level horizontal overflow at 320 CSS px.
- No clipped headings, labels, buttons, or navigation at any supported width.
- Images retain a non-zero height and a deliberate crop.
- Text remains available when wrapping or when locale length changes.
- Layout remains usable at 200% text zoom.
- Content must tolerate the WCAG text-spacing override: line height 1.5, paragraph spacing 2, letter spacing 0.12em, and word spacing 0.16em without loss of content or functionality.

## 7. Locale requirements

- Thai and English use the shared `usePortfolioLocale` hook.
- The selected locale persists in `localStorage` and updates the document language.
- Both locales must use the same semantic type roles.
- Validate headings and controls using the longer locale; do not solve locale differences with clipping or fixed-width text containers.

## 8. Definition of done

Before a page or component is complete:

1. It uses the tokens in `src/app/globals.css`.
2. It composes approved shadcn primitives where applicable.
3. It contains no avoidable arbitrary typography values.
4. It has been checked in Thai and English.
5. It passes the responsive widths listed above.
6. It has no clipped content or horizontal document overflow.
7. Keyboard focus and accessible names are present for interactive controls.
8. `pnpm lint` and `pnpm build` pass.

## References

- WCAG 2.2: Reflow (1.4.10), Text Spacing (1.4.12), Resize Text (1.4.4)
- W3C Thai Layout Requirements
- Material Design 3 type scale
- Fluent 2 typography and spacing ramps
- Tailwind CSS theme and font-size variables
