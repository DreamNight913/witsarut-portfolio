# Full Website Audit

Audit date: 23 July 2026  
Surface: `http://localhost:3000/`  
Mode: Combined UX, visual, responsive, accessibility-risk, and technical audit

## Overall verdict

The site is visually coherent and technically healthy. All five routes render, all internal pages return HTTP 200, the Thai/English switch works, images load, there is no horizontal overflow at the tested desktop and mobile sizes, the browser console is clean, and both ESLint and the production build pass.

The most valuable remaining improvements are mobile navigation, persistent language state, per-page metadata, and contrast for small orange text on the cream background. The case-study content would also be more persuasive with concrete outcomes and additional process evidence.

## Audit steps

### 1. Home — desktop

Health: Good

![Home desktop](.codex-audit-current/01-home-desktop.png)

Strengths:

- Strong visual hierarchy and close alignment with the selected editorial direction.
- Primary and secondary actions are easy to distinguish.
- The portrait and featured project establish both personality and product focus immediately.

Risks and opportunities:

- The orange eyebrow text on cream uses approximately 3.10:1 contrast. At its current small size it is below the WCAG AA 4.5:1 target for normal text.
- The home page becomes very long on mobile; clearer persistent navigation would help users move between work, about, and contact.
- The featured-case claims are clear, but measurable outcomes would make the portfolio more credible.

### 2. MeVote case study — desktop

Health: Good

![MeVote desktop](.codex-audit-current/02-mevote-desktop.png)

Strengths:

- Clear case number, category, title, summary, and route back to selected work.
- Heading structure is logical and the page uses a reusable case-study pattern.
- Project image has descriptive alternative text.

Risks and opportunities:

- The page has no next/previous project navigation, so exploring another case requires returning to the home project list.
- The story uses one composite product visual. Adding workflow artifacts, key states, and before/after decisions would better support the claims.
- The browser title is the same generic portfolio title used on every route.

### 3. Hospital case study — desktop

Health: Good

![Hospital desktop](.codex-audit-current/03-hospital-desktop.png)

Strengths:

- The longest project title remains readable and does not overflow.
- The healthcare context and surface are communicated quickly.
- The hero-to-project-image transition is consistent with the other case studies.

Risks and opportunities:

- No concrete success metric or observed outcome is shown.
- Evidence of accessibility or kiosk field testing would strengthen this case substantially.
- Like the other cases, it relies on one composite image rather than showing the service flow and key decisions.

### 4. Singer CRM case study — desktop

Health: Good

![Singer CRM desktop](.codex-audit-current/04-singer-desktop.png)

Strengths:

- The title, product category, and CRM context scan quickly.
- Layout and typography remain consistent with the shared system.
- The content clearly explains adaptation of an existing product.

Risks and opportunities:

- The case would benefit from explicit reuse-versus-new decisions and one or two annotated screens.
- The outcome is described qualitatively; a measurable result or delivery impact is missing.

### 5. Other Projects — desktop

Health: Good

![Other Projects desktop](.codex-audit-current/05-others-desktop.png)

Strengths:

- The archive is visually consistent with the main case studies.
- It communicates breadth without introducing another design language.

Risks and opportunities:

- The category is broad. Separating campaign work, UI support, and design QA into named mini-projects would make it easier to evaluate.
- A single collage gives limited context about ownership, constraints, and final impact.

### 6. Home — mobile

Health: Good with navigation risk

![Home mobile](.codex-audit-current/06-home-mobile.png)

Strengths:

- No horizontal overflow at a 390 × 844 browser viewport.
- Buttons stack cleanly and remain easy to tap.
- The headline, supporting copy, and actions keep a clear reading order.

Risks and opportunities:

- Work and About links are hidden in the mobile header, leaving only the brand and language switch. On a page over 8,000 px tall this creates avoidable navigation friction.
- The large headline dominates most of the first screen and delays the portrait and project evidence.
- There is no skip link for keyboard or assistive-technology users.

### 7. Hospital case study — mobile

Health: Good

![Hospital mobile](.codex-audit-current/07-hospital-mobile.png)

Strengths:

- The longest title reflows without clipping or horizontal scrolling.
- The back action remains visible and has a generous touch target.
- Project media scales correctly.

Risks and opportunities:

- The decorative case number competes slightly with the eyebrow at narrow widths.
- Project-to-project navigation is still absent on mobile, where returning to the long home page is more costly.

### 8. Home contact and footer — mobile

Health: Good

![Home mobile footer](.codex-audit-current/08-home-mobile-footer.png)

Strengths:

- Contact actions are large, clear, and visually distinct.
- Email, LinkedIn, and back-to-top destinations are present.
- All lazy-loaded project images completed successfully after scrolling.

Risks and opportunities:

- Footer links are visually compact and should be verified with real keyboard and touch-device testing.

## Highest-impact findings

1. High — Restore useful mobile navigation. Keep at least Work and Contact visible, or add an accessible menu.
2. Medium — Persist the chosen language across route changes. The current local state resets each page to Thai.
3. Medium — Add route-specific metadata for title, description, and social sharing on all four case studies.
4. Medium — Increase contrast for small orange text on cream. Current measured contrast is about 3.10:1; target at least 4.5:1 for the current size.
5. Medium — Add next/previous case navigation to improve portfolio exploration.
6. Medium — Strengthen each case with concrete outcomes, annotated decisions, and more than one visual artifact.
7. Low — Add a skip-to-content link and verify the complete keyboard focus order in a production browser.
8. Low — Slightly reduce the mobile hero headline or surface the portrait/project evidence earlier.

## Technical verification

- Routes tested: `/`, `/mevote`, `/hospital`, `/singer-crm`, `/others`
- HTTP status: 200 on every route
- Desktop viewport: 1440 × 1000
- Mobile viewport: 390 × 844
- Horizontal overflow: none on any tested route
- Thai/English switch: passed
- Image loading and alt text: passed
- Browser console errors: 0
- Browser console warnings: 0
- ESLint: passed
- TypeScript and Next.js production build: passed
- Static prerendering: passed for all five requested routes

## Evidence limits

- This is not a claim of full WCAG compliance.
- Screenshots and DOM inspection cannot replace testing with VoiceOver, NVDA, TalkBack, browser zoom at 200–400%, or real touch devices.
- Email and LinkedIn destinations were inspected but not opened because they leave the local portfolio flow.
- Performance, production hosting headers, analytics, and real network conditions were not in scope for the local audit.

Audit result: healthy with targeted improvements recommended.
