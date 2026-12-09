# Orbit Design System — Foundations v0.2.0

## Visual direction

A minimal enterprise workspace: black, white, neutral gray and restrained blue accents. Blue marks primary actions, active navigation and focus. Reserve status colors for meaningful feedback, never decoration. No gradients, glows or decorative logo art. The ORBIT wordmark uses futuristic geometric lettering; exact vector artwork is deferred. Inter remains the working UI typeface.

## Minimal sketch accents

Use occasional hand-drawn-style technical line art to add personality without clutter. Prefer thin monochrome SVG strokes, simple schematic shapes, sparse dashed connectors and small blue accents. Use on onboarding, empty states and explanatory illustrations in the app and documentation. Keep dashboards, text, charts, controls and navigation crisp and regular; do not use handwriting for functional text, rough borders on controls, noisy textures or full-page sketch backgrounds. Decorative SVGs are hidden from assistive technology; meaningful illustrations have text alternatives. Avoid animation by default and respect reduced motion.

## Color tokens

| Role | Light | Dark |
| --- | --- | --- |
| canvas | `#F5F6F8` | `#101010` |
| surface | `#FFFFFF` | `#1B1B1B` |
| text | `#141414` | `#F5F5F5` |
| text-muted | `#515966` | `#B0B5BE` |
| border | `#D4D7DC` | `#3A3A3A` |
| primary | `#0055CC` | `#8AB8FF` |
| primary-hover | `#0046AB` | `#B2D0FF` |
| on-primary | `#FFFFFF` | `#101010` |
| accent-surface | `#EDF4FF` | `#172638` |
| success | `#16653C` | `#82E3AD` |
| warning | `#8A5008` | `#FFD08A` |
| danger | `#B42336` | `#FF9EAB` |
| info | `#0055CC` | `#8AB8FF` |
| focus | `#0055CC` | `#8AB8FF` |
| control-border | `#767D88` | `#7C838F` |

Use semantic names rather than hardcoded colors. Status must include a readable label, not only color. The border token is decorative; interactive control boundaries and focus must meet applicable contrast requirements.

## Typography

| Style | Size / line height | Weight |
| --- | --- | --- |
| display | 40 / 48 px | 700 |
| h1 | 32 / 40 px | 700 |
| h2 | 24 / 32 px | 600 |
| h3 | 20 / 28 px | 600 |
| body | 16 / 24 px | 400 |
| small | 14 / 20 px | 400 |
| label | 12 / 16 px | 500 |

Use rem equivalents in responsive implementation where appropriate and support user zoom. Spacing: 4, 8, 12, 16, 24, 32, 48, 64 px. Radius: 4, 8, 12, 16 px. Motion: 120, 200, 320 ms; honor reduced motion and avoid unnecessary motion.

## Preliminary contrast checks

WCAG relative luminance formula, selected normal-text pairs (target 4.5:1) and control/focus pairs (target 3:1):

| Pair | Light | Dark |
| --- | --- | --- |
| text on surface | 18.42:1 | 15.80:1 |
| text-muted on surface | 7.07:1 | 8.37:1 |
| success on surface | 7.09:1 | 11.11:1 |
| warning on surface | 6.50:1 | 12.01:1 |
| danger on surface | 6.49:1 | 8.80:1 |
| info on surface | 6.62:1 | 8.51:1 |
| control-border on surface | 4.15:1 | 4.51:1 |
| focus on surface | 6.62:1 | 8.51:1 |
| on-primary on primary | 6.62:1 | 9.41:1 |

These calculations are not a complete accessibility audit; hover, focus, disabled, charts, controls and actual rendered screens still need review.

## Engineering handoff

- [Machine-readable tokens](../../design/design-tokens/tokens.json)
- [SCSS/CSS custom properties](../../design/design-tokens/_tokens.scss)
- [Figma design file](https://www.figma.com/design/VdpGM8ysQlavcbE2MJqN3G)

GitHub v0.2.0 is the current source of truth. Figma still contains the earlier violet light-theme foundation due to Starter-plan limits; synchronization is pending, not required to start implementation. See [component specifications](components.md). No runtime theme verification yet.
