# Orbit Design System — Foundations v0.1.0

## Visual direction

A restrained enterprise workspace with deep violet accents, cool neutral surfaces, clear hierarchy and a dark theme. Keep important content visible; motion should explain changes, not distract. Inter is the selected working typeface; fall back to system fonts. The final logo is pending.

## Color tokens

| Role | Light | Dark |
| --- | --- | --- |
| canvas | `#F5F6FA` | `#10111B` |
| surface | `#FFFFFF` | `#1A1C2B` |
| text | `#181A2A` | `#F0F1F8` |
| text-muted | `#535A70` | `#A9AFC5` |
| border | `#CCD0DC` | `#42465B` |
| primary | `#5745C5` | `#B8AAFF` |
| primary-hover | `#4633AE` | `#D1C7FF` |
| on-primary | `#FFFFFF` | `#10111B` |
| accent-surface | `#ECE9FC` | `#30294C` |
| success | `#16653C` | `#82E3AD` |
| warning | `#8A5008` | `#FFD08A` |
| danger | `#B42336` | `#FF9EAB` |
| info | `#2359B4` | `#9AC1FF` |
| focus | `#5745C5` | `#B8AAFF` |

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

WCAG relative luminance formula, selected normal-text pairs (target 4.5:1):

| Pair | Light | Dark |
| --- | --- | --- |
| text on surface | 17.21:1 | 14.98:1 |
| text-muted on surface | 6.85:1 | 7.73:1 |
| success on surface | 7.09:1 | 10.88:1 |
| warning on surface | 6.50:1 | 11.76:1 |
| danger on surface | 6.49:1 | 8.62:1 |
| info on surface | 6.65:1 | 9.19:1 |
| on-primary on primary | 6.86:1 | 9.15:1 |

These calculations are not a complete accessibility audit; hover, focus, disabled, charts, controls and actual rendered screens still need review.

## Engineering handoff

- [Machine-readable tokens](../../design/design-tokens/tokens.json)
- [SCSS/CSS custom properties](../../design/design-tokens/_tokens.scss)
- [Figma design file](https://www.figma.com/design/VdpGM8ysQlavcbE2MJqN3G)

Figma saved 24 primitive color variables, 8 spacing and 4 radius variables, 14 light semantic color aliases and 7 text styles. The Starter plan allowed only one theme mode in the collection, then the tool call limit prevented creating the separate dark collection and specimen sheets. The GitHub token files contain both themes. Component variants, final branding, high-fidelity screens and Storybook remain pending. No Angular integration or runtime theme verification yet.
