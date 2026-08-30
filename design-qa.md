# Design QA — Swiss Editorial Portfolio Redesign

## Evidence

- Source visual truth: `C:\Users\Dreamth\.codex\generated_images\01a051de-3ff1-71d3-b8d6-d58ad5ed02b7\exec-f8314659-7c8a-4ad9-a024-1f73ce9cb470.png`
- Source pixels: 1122 × 1402.
- Desktop implementation: `D:\witsarut-portfolio\.codex-qa\home-desktop-redesign.png`
- Desktop implementation pixels: 1425 × 3966; CSS viewport: 1440 × 1000; device scale factor: 1.
- Desktop MeVote implementation: `D:\witsarut-portfolio\.codex-qa\mevote-desktop-redesign.png`
- Mobile implementation: `D:\witsarut-portfolio\.codex-qa\home-mobile-redesign.png`
- Mobile MeVote implementation: `D:\witsarut-portfolio\.codex-qa\mevote-mobile-redesign.png`
- Mobile CSS viewport: 390 × 844; rendered document width: 375 CSS px; device scale factor: 1.
- Normalized comparison: `D:\witsarut-portfolio\.codex-qa\home-comparison.png`
- State: Thai, unauthenticated public portfolio, homepage and MeVote case study.

## Full-view comparison evidence

The full desktop and mobile captures were inspected for composition, hierarchy, content density, wrapping, image treatment, blank evidence slots, and document overflow. The homepage and MeVote page both render without horizontal overflow. The MeVote page exposes five intentional media slots and no confidential product imagery.

## Focused comparison evidence

`home-comparison.png` places the selected mockup beside the implementation. The source was normalized to 900 × 1125; the implementation was cropped to its first 1780 px and normalized to 900 × 1125. This covers the header, hero, portrait, metadata, and featured MeVote composition at a readable scale.

## Findings

- No P0, P1, or P2 visual mismatch remains.
- Typography: Noto Sans Thai provides consistent Thai/Latin coverage. Display weight, tight Swiss-style hierarchy, line height, and wrapping remain legible at desktop and 375 CSS px.
- Spacing and layout: the implementation preserves the source's asymmetric hero, ruled metadata, generous white space, and editorial evidence table. The selected-work index from the source is intentionally removed per user direction.
- Colors and tokens: UI is restricted to black, white, and neutral gray. The portrait remains in color. No orange UI accent, gradients, rounded cards, or shadows remain.
- Image quality: the existing portrait is sharp and deliberately cropped. Product imagery is intentionally replaced with labeled blank evidence slots at the user's request; each slot states the artifact and disclosure constraint.
- Copy and content: the Thai state uses Thai interface labels throughout, except proper names and professional abbreviations such as MeVote and UX/UI. Claims match the confirmed role, collaboration model, timeline, deliverables, review process, and current pre-launch status. No fabricated metric is present.
- Interaction and accessibility: language switching, mobile navigation, homepage-to-case navigation, hidden-project redirects, focusable controls, accessible labels, reduced-motion handling, and mail/LinkedIn destinations were verified. Browser console errors and warnings: 0.

## Comparison history

1. Selected visual feedback identified two required changes before implementation: remove section 02 and reduce the MeVote product image. Both were incorporated into the revised visual target.
2. The first coded comparison intentionally replaced the product screenshot with an evidence slot and localized the content. A language review found remaining English descriptive terms in the Thai state.
3. The Thai copy, evidence labels, footer navigation, role description, process, and deliverables were localized. Final desktop and mobile captures show no actionable P0/P1/P2 issue.

## Follow-up polish

- P3: Replace each evidence slot only after an approved public-facing screen is supplied.
- P3: Add the Resume action after the final PDF is available.
- P3: Add post-launch outcomes after reliable product data exists.

## Implementation checklist

- [x] Remove section 02 and hide unfinished projects.
- [x] Implement browser-language detection with persisted manual override.
- [x] Build Thai and English states.
- [x] Add detailed MeVote narrative and evidence plan.
- [x] Verify desktop, mobile, navigation, locale switching, redirects, console, lint, UI policy, and production build.

final result: passed
