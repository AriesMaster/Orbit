# Orbit — UX design specification

Version 0.1.0 | Draft | 9 December 2026

## Principles

Clarity, consistency, accessibility, responsiveness, performance, feedback and user control. Important information should be visible without complicated navigation. AI suggestions require review before changes.

## User flows

| Goal | Flow | Success |
| --- | --- | --- |
| Find risk | Overview → overdue/blocked work → project → task | Identify and act on a task. |
| Create task | Project → New task → enter details → Save | Appears in both views; confirmation announced. |
| Move task | Board → task → drag or keyboard/menu status change | Persists and syncs across views. |
| Search | Search → query → filter → open task | Find a task directly. |
| AI insights | Copilot → question → linked records → suggestion → approve or dismiss | No data change without approval. |

## Information architecture

Overview; My tasks; Projects (board/list); Analytics; Settings; contextual Orbit AI. Calendar, timeline and team management are later enhancements.

## Screen inventory

Overview, project directory, project board, task detail, My tasks, analytics, AI panel and settings. Design loading, empty, error, validation, success, keyboard focus, streaming and cancellation states as relevant.

## Responsive behavior

Desktop: persistent sidebar and optional AI panel. Tablet: collapsible sidebar and overlay panel. Mobile: navigation drawer, single-column content, list view by default. Exact breakpoints will be tested. Keep important actions visible.

## Acceptance checks

Users can identify project risks, create/update tasks without dragging, complete essential flows with keyboard and on narrow screens, see consistent data across views and review AI suggestions before changes.

[Low-fidelity wireframes](../03-wireframes/README.md) are versioned in the repository. Five editable [Figma wireframes](https://www.figma.com/design/VdpGM8ysQlavcbE2MJqN3G) are available: desktop and mobile overview, project board, task details and Orbit AI. Remaining screens, interactive states and usability validation are pending.
