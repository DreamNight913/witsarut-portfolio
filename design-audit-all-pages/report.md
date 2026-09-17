# Portfolio cross-page audit

Date: 2026-09-17

## Audit scope

- Surface: local portfolio at `http://localhost:3000`
- Goal: confirm the restored project-card outline is consistent on the home page and other routes, while checking responsive reflow, image loading, and console health.
- Viewports: desktop 1440 × 1000 and mobile 390 × 844.

## Steps and evidence

1. **Home — border healthy; desktop image loading needs attention**
   - Evidence: `desktop-home.png`, `mobile-home.png`
   - Both project-media cards use a complete token border. Mobile reflow has no horizontal overflow and both project images load. At 1440 px, the Baan Prong image remained blank after entering the viewport while its card, label, caption, and full border rendered.
2. **MeVote — healthy**
   - Evidence: `desktop-mevote.png`, `mobile-mevote.png`
   - All eight card surfaces have complete borders. Images, captions, two-column desktop layout, and stacked mobile layout render correctly.
3. **Baan Prong — healthy**
   - Evidence: `desktop-ban-prong.png`, `mobile-ban-prong.png`
   - All three card surfaces have complete borders. Hero and user-flow evidence remain contained without distortion.
4. **Hospital legacy route — healthy redirect**
   - Evidence: `desktop-hospital.png`
   - Redirects to `/ban-prong` as implemented; it does not expose a separate stale page.
5. **Singer CRM legacy route — healthy redirect**
   - Evidence: `desktop-singer-crm.png`
   - Redirects to `/#work`; hidden work is not exposed as an unfinished case study.
6. **Others legacy route — healthy redirect**
   - Evidence: `desktop-others.png`
   - Redirects to `/#work`; hidden work is not exposed as an unfinished case study.

## Strengths

- The shared `ProjectMedia` fix is consistent: 13 inspected `Card` elements across the three active pages have non-zero borders on all four sides.
- The primary pages do not overflow horizontally at 390 px.
- Thai copy remains the default, hierarchy is consistent, and project imagery keeps its original color.
- No browser console errors or warnings were observed.
- Lint, UI policy checks, TypeScript, and the production build pass.

## UX and accessibility risks

- P2: the Home-page Baan Prong image uses a 6000 × 6000 PNG (7.55 MB). In the current desktop audit it remained blank after entering the viewport, while the mobile Home capture and the dedicated Baan Prong page loaded it. Optimize the asset and re-check lazy loading before production deployment.
- Screenshot inspection confirms visible reflow and semantic heading/link presence, but does not by itself prove full keyboard navigation, screen-reader output, or WCAG contrast compliance.
- The Baan Prong home image is a large 6000 × 6000 source asset. It loaded on the verified mobile flow and on the Baan Prong route, but the desktop Home result shows this is now a user-visible loading risk rather than only a future performance improvement.

## Result

Passed for the requested cross-page card-border check. Responsive layout and console checks pass, with one P2 desktop Home image-loading issue to resolve before production deployment.
