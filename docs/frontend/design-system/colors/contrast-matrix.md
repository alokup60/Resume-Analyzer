# Contrast matrix

Ratios below are calculated using the WCAG relative-luminance contrast formula. Values are rounded to two decimal places. Always validate the final rendered state, including hover, focus, disabled, and theme variants.

## Light theme combinations

| Foreground | Background | Ratio | Use / result |
|---|---|---:|---|
| White `#FFFFFF` | Brand blue `#106EBE` | 5.26:1 | Normal button text — AA pass |
| Brand blue `#106EBE` | Canvas `#F6FAFD` | 5.01:1 | Link/brand text — AA pass |
| Ink `#102A43` | Mint `#0FFCBE` | 10.94:1 | Text on mint — AAA pass |
| Ink `#102A43` | Soft mint `#D9F8EF` | 12.98:1 | Text on soft mint — AAA pass |
| Secondary `#42596B` | White `#FFFFFF` | 7.31:1 | Supporting text — AAA pass |
| Muted `#526A7C` | Canvas `#F6FAFD` | 5.39:1 | Muted text — AA pass |
| Control border `#718697` | White `#FFFFFF` | 3.78:1 | Non-text boundary — 3:1 pass |
| Mint `#0FFCBE` | White `#FFFFFF` | 1.34:1 | **Fail; do not use as text/icon** |
| White `#FFFFFF` | Mint `#0FFCBE` | 1.34:1 | **Fail; prohibited** |
| Mint `#0FFCBE` | Blue `#106EBE` | 3.93:1 | Not for normal text; graphic/large text only if otherwise suitable |

## Dark theme combinations

| Foreground | Background | Ratio | Use / result |
|---|---|---:|---|
| Primary `#F4F8FC` | Canvas `#0B1724` | 16.93:1 | Primary text — AAA pass |
| Secondary `#C3D2E0` | Surface `#122638` | 10.01:1 | Supporting text — AAA pass |
| Muted `#A5B7C7` | Surface `#122638` | 7.50:1 | Muted text — AAA pass |
| Link `#75C2FF` | Raised `#1A3449` | 6.69:1 | Link text — AA/AAA pass |
| Control border `#6F879A` | Raised `#1A3449` | 3.44:1 | Non-text boundary — 3:1 pass |
| Mint `#0FFCBE` | Surface `#122638` | 11.53:1 | Accent graphic/background; product rule still prohibits mint text |
| Ink `#102A43` | Mint `#0FFCBE` | 10.94:1 | Text on mint action — AAA pass |

## Thresholds

- WCAG AA normal text: at least 4.5:1.
- WCAG AA large text: at least 3:1.
- WCAG AA non-text UI components and meaningful graphics: at least 3:1 against adjacent colours where the criterion applies.

## Notes

- Contrast depends on the exact foreground/background pair. Do not label an entire colour as accessible or inaccessible in isolation.
- Disabled controls and decorative graphics have specific WCAG exceptions, but our product should still favour legibility.
- The ratios are computed for the exact HEX combinations listed above, not opacity blends, gradients, images, or hover states.
