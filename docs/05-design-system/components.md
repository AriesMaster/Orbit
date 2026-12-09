# Orbit UI components — v0.1.0

Use [design tokens](README.md) rather than per-component colors. Use native HTML controls and Angular CDK where appropriate. Prefer clear visible actions over hidden menus. These are implementation specifications, not claims of completed components.

| Component | Variants and states | Interaction and accessibility |
| --- | --- | --- |
| Button | Primary, secondary, text, destructive; default, hover, focus, disabled, busy | Native button, visible focus, loading label, prevent duplicate submission |
| Text input | Default, focused, invalid, disabled, read-only | Explicit label; hint and error association; preserve input on failure |
| Select / filter | Single, multi, clearable; empty, open, disabled | Native select where practical; keyboard navigation for custom controls |
| Status / priority | To do, in progress, blocked, done; low, medium, high | Always text; muted visual treatment, semantic colors only where useful |
| Metric card | Default, loading, unavailable | Real value and label, text alternative for trends; no false precision |
| Project / task card | Default, selected, hover, moving | Explicit open and change-status actions; drag is optional |
| Data table | Sorting, filtering, empty, loading, error | Semantic table, header scope, sort state; responsive list alternative |
| Navigation | Default, active, focus, collapsed | aria-current, skip link, clearly named destinations |
| Dialog / drawer | Open, closing, confirm, error | Focus management, Escape, return focus, background inert where appropriate |
| Toast / inline feedback | Success, error, info | Polite announcements for routine feedback; errors remain actionable |
| Skeleton / empty state | Loading, no records, no results, service unavailable | Keep layout stable; clear explanation and recovery action |
| AI panel | Idle, streaming, complete, cancelled, error, proposed changes | Cancel/retry, linked records, explicit approval before applying edits |

## Layout and interaction

- Use 8–16 px radii, a 4 px spacing grid, modest borders and minimal shadow. No decorative gradients or glow.
- Keep primary actions visible. Blue identifies primary actions, links, selection and keyboard focus; neutral colors dominate.
- Aim for 44 px touch targets when practical, and meet WCAG 2.2 AA target-size requirements and exceptions.
- Use semantic headings, native form elements and keyboard alternatives. Use reduced-motion preferences.
- On narrow screens: single-column cards, accessible navigation drawer, task list instead of a wide board by default.

## Illustration style

Use small, restrained sketch-style SVG illustrations for empty and onboarding states where they help explain the next step. Use theme tokens for neutral strokes and optional blue highlights. Keep functional icons consistent and conventional, with clear labels where needed. No decorative artwork in dense data views.

## Implementation sequence

1. Angular shell, global token stylesheet, navigation and theme preference.
2. Buttons, inputs, status and metric cards.
3. Dashboard using consistent synthetic records and derived metrics.
4. Project directory, board/list and task details.
5. Search, analytics, settings and AI workflows.
6. Storybook stories, interaction tests, responsive checks and accessibility review throughout.

Each implemented component needs a clear typed API, relevant state coverage and tests. No dependency on Figma availability.
