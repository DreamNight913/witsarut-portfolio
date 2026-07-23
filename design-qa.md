# Design QA — Editorial Evidence Portfolio

## Test context

- Source visual: `C:\Users\Dreamth\.codex\generated_images\019f8d82-5a12-78a1-afdb-c22a92c021c7\call_3aQuiVndPSgBVcXcrpl30TTH.png`
- Implementation: `http://localhost:3000/`
- Reference screenshot: 1536 × 1024 px
- Implementation screenshot: 1536 × 1024 px
- Browser viewport: 1536 × 1024 CSS px, DPR 1
- State: Home, Thai locale
- Full-view comparison: `.codex-qa/reference-vs-implementation.png`
- Focused hero comparison: `.codex-qa/reference-vs-implementation-hero.png`

## Visual comparison

The implementation preserves the defining features of the selected direction: a black editorial split hero, warm portrait treatment, cream project canvas, orange-red action color, bold Thai typography, and a product-led case-study preview. The header, hero, and first project transition align closely with the reference proportions.

### Fidelity checks

- Typography: passed — Kanit is loaded and applied; headline hierarchy and three-line desktop composition match the reference intent.
- Spacing and layout: passed — 72 px header, 480 px hero, split portrait composition, and the cream work section follow the selected direction.
- Color and contrast: passed — shared tokens consistently reproduce the black, cream, white, muted gray, and orange-red palette.
- Images: passed — portrait is sharp and correctly cropped; four project visuals are high-resolution and use a consistent editorial product-mockup style.
- Copy: passed — Thai and English content is coherent across all routes and uses consistent case-study structure.
- Icons and controls: passed — Lucide icons, button treatment, focus states, and language controls are consistent.

## Functional and responsive checks

- Routes verified: `/`, `/mevote`, `/hospital`, `/singer-crm`, `/others`
- Desktop viewport verified: 1536 × 1024
- Mobile viewport verified: 390 × 844
- Horizontal overflow: none
- Language switch: verified Thai → English
- Project images: verified loaded on every case-study route
- Current browser console errors: 0
- ESLint: passed
- Next.js production build: passed; all five requested pages prerender successfully

## Comparison history

### Pass 1

- Body type fell back to Times New Roman.
- Hero was approximately 808 px tall.
- Headline wrapped to four lines.
- Secondary contact CTA incorrectly used the filled treatment.

### Fixes applied

- Bound the Next.js Kanit variable directly to the body font stack.
- Reduced the desktop hero to 480 px and header to 72 px.
- Added intentional desktop headline line spans with natural mobile wrapping.
- Added primary and secondary variants to the shared contact pattern.

### Pass 2

- No P0, P1, or P2 visual issues remain.
- A minor P3 difference remains in the exact crop of the portrait and generated dashboard content; this is acceptable because the implementation keeps the same composition and replaces placeholder UI with project-specific visuals.

final result: passed
