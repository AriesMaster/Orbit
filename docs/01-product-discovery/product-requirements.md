# Orbit — Product Requirements Document

Version 0.2.0 | Draft | 9 December 2026 | Product owner: Thabo Mavundza

## Problem statement

Teams often use different tools to manage tasks, track progress and communicate. This makes it difficult to find important information, keep track of deadlines and identify problems early.

Some project management tools also have complicated interfaces and too many notifications, making everyday work harder than it needs to be.

## Proposed solution

Orbit brings project and task management into one workspace. Teams can organize their work, track progress, manage deadlines and use AI to find useful insights and plan their next steps. The interface will be clear, accessible and easy to navigate.

## Product vision

Make complex team workflows easier to manage through simple design, powerful features and useful AI assistance.

## Intended users

Project managers track deadlines and risks; team members manage their tasks; team leads monitor workloads and remove blockers. These are provisional personas, not validated research.

## Competitor desk research

Linear: keyboard commands and customizable views (https://linear.app/docs/custom-views). Asana: timeline-based planning (https://help.asana.com/s/article/plan-and-execute-projects-with-timeline). Notion: connected project information and AI (https://www.notion.com/product/projects). Direction: visible navigation, consistent task data and contextual AI.

## MVP requirements

| ID | Feature | Acceptance criteria |
| --- | --- | --- |
| FR-01 | Overview | Show active projects, overdue tasks, completion and activity from shared data. |
| FR-02 | Projects | Open projects from navigation and direct URLs. |
| FR-03 | Tasks | Create, edit and move tasks; validate inputs and persist changes. |
| FR-04 | Board and list | Both views reflect shared state; keyboard and pointer status controls. |
| FR-05 | Search and filters | Search and filter tasks; show empty results and reset. |
| FR-06 | Analytics | Derive metrics from workspace data; provide text alternatives. |
| FR-07 | AI Copilot | Ground insights in workspace records; require approval before changes; core workflows work without AI. |
| FR-08 | Responsive themes | Desktop, tablet, mobile; light, dark and system themes; persist preferences. |

## Quality requirements

WCAG 2.2 AA target; manual and automated checks. Strict TypeScript, reusable components and documented tokens. Lighthouse performance 95+ and accessibility 100 targets under documented conditions; LCP <= 2.5 s, INP <= 200 ms, CLS <= 0.1 field goals. Unit, interaction and end-to-end tests. AI keys server-side, validated responses and cancellation/error handling. Synthetic data only; no production tenancy, billing or real multi-user synchronization in MVP.

## Technical direction and later scope

Angular 22, SCSS, CDK, Signals, RxJS as appropriate, Storybook, Playwright, GitHub Actions and Netlify; mock data and local persistence. Secure serverless AI adapter proposed. Later: Gantt, calendar, command palette, generative UI, undo/redo and configurable dashboards.

## Open decisions

Final branding, AI provider, chart library, persistence and mobile navigation. No implementation, user validation, compliance or performance results claimed.
