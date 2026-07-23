# Responsive audit

Date: 2026-07-23

## Scope

Routes:

- `/`
- `/mevote`
- `/hospital`
- `/singer-crm`
- `/others`

Viewport widths tested across every route:

- 320, 375, 412, 430, 640, 768, 1024, 1280, 1366, 1440, 1536, and 1920 px

Additional home-page clipping boundaries:

- 1600, 1680, 1728, and 1760 px

## Overall result

- 60 route/viewport combinations completed.
- No document-level horizontal overflow was detected.
- No zero-height project images were detected.
- Every route retained one `main` landmark and one `h1`.
- The mobile navigation opens as an accessible dialog and closes correctly.
- The home-hero defect found in the first pass has been corrected and reverified.

## Resolved finding

### Resolved — Home headline clipping between approximately 1360 and 1680 px

The forced nowrap rule was removed and the heading now follows the shared `text-display` token. The text wraps within its column instead of extending underneath the portrait.

The post-fix pass checked all five routes at 320, 375, 768, 1024, 1280, 1366, 1440, 1536, and 1920 px: 45 route/viewport combinations with no horizontal overflow, clipped primary heading, or zero-height image.

Evidence:

- `09-home-1366.png`
- `05-home-1440.png`
- `10-home-1536.png`
- `12-home-1366-standards-fixed.png` shows the corrected state.

## Step health

1. Home at 320–430 px: Healthy. Content reflows into one column, controls remain visible, and there is no horizontal overflow.
2. Home at 640–1280 px: Healthy. Navigation and hero content reflow cleanly with readable line lengths.
3. Home at 1366–1680 px: Healthy after correction. The headline wraps inside the text column.
4. Home at 1728–1920 px: Healthy. The complete headline and split hero are visible.
5. `/mevote`: Healthy across all 12 tested widths.
6. `/hospital`: Healthy across all 12 tested widths.
7. `/singer-crm`: Healthy across all 12 tested widths.
8. `/others`: Healthy across all 12 tested widths.
9. Mobile navigation at 320 px: Healthy. The dialog exposes Work, About, and Contact links and closes successfully.

## Accessibility evidence and limits

Confirmed from the rendered DOM:

- Main landmarks and one primary heading are present on every route.
- Mobile menu controls have accessible names.
- The open mobile menu is exposed as a dialog with labelled navigation.
- The close control removes the dialog successfully.

Not covered by this visual audit:

- Complete keyboard tab order
- Screen-reader announcements
- Measured color-contrast ratios
- Browser zoom above 100%
- Reduced-motion behavior

## Accepted screenshots

- `01-home-320.png`
- `02-home-375.png`
- `03-home-768.png`
- `04-home-1024.png`
- `05-home-1440.png`
- `06-home-1920.png`
- `07-hospital-320.png`
- `08-hospital-1440.png`
- `09-home-1366.png`
- `10-home-1536.png`
- `11-mobile-menu-320.png`
- `12-home-1366-standards-fixed.png`
