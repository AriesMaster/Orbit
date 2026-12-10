# Orbit frontend stack

Decision date: 2026-12-10. The product owner approved the proposed stack. NG-ZORRO 22 replaces PrimeNG with the owner's approval; MIT license and Angular 22 support verified.

| Purpose | Technology | Status |
| --- | --- | --- |
| Framework | Angular 22, TypeScript | Installed |
| UI components | NG-ZORRO 22.2.1 | Installed and merged after CI |
| Interaction primitives | Angular CDK 22.3.2 | Installed and merged after CI |
| Styling | SCSS + Orbit design tokens | Implemented |
| Icons | @lucide/angular 1.89.0 | Project directory and Kanban CI passed and merged |
| Data visualization | Apache ECharts 6.1.0 + ngx-echarts 22.0.0 | Merged after CI |
| State | Angular Signals, RxJS as needed | Implemented in initial shell and overview |
| Component documentation | Storybook Angular/Vite | Planned |
| Unit testing | Vitest | Installed |
| End-to-end testing | Playwright | Planned |
| AI | Gemini REST via native Node.js fetch | Local Copilot merged; restricted Gemini REST adapter implemented; security re-verification pending |
| CI and hosting | GitHub Actions + Netlify | Configured |

## Design and engineering

Keep black, white, gray and restrained blue. Use semantic status colors, clear hierarchy and minimal motion. Use NG-ZORRO for complex enterprise controls, CDK for drag-and-drop and accessibility primitives, and native HTML for simple controls. No second full component library. Import only used components and ECharts modules. Keep chart data accessible as text and preserve keyboard alternatives for drag and drop. Test each integration against the current dependency lockfile and production bundle budgets.

## Licensing and dependency verification

NG-ZORRO is MIT-licensed and supports Angular 22. PrimeNG is not part of the stack. Use selective component styles and Orbit token adapters rather than loading every component. Initial integration uses NG-ZORRO buttons in the overview. Project directory branch adds NG-ZORRO tables, list/card views, search, status filters and Lucide navigation icons; verification pending. Native progress elements are retained. CDK now supports a task board with drag-and-drop and native select-based keyboard alternatives on the Kanban feature branch. A shared Signals store updates project and overview metrics and persists status changes in browser storage. Kanban CI passed and merged; manual interaction review pending. Task management branch extends this store with validated CRUD, priority, descriptions, deadlines and full-record browser persistence, including migration from status-only data. NG-ZORRO drawer and form integration passed CI and merged. Analytics uses a lazy-loaded route, selective pie/bar chart modules and SVG rendering, with textual data alternatives, project filtering, theme and reduced-motion support. No historical trends inferred from current snapshot. Search and settings passed CI and merged. Copilot uses deterministic local recommendations with direct links to task records; no external model calls or automatic task edits. Latest analytics initial bundle measured 528.63 kB raw / 107.24 kB estimated transfer; exceeds 500 kB warning budget, optimization pending. Other approved libraries will be introduced as needed.

References: https://ng.ant.design/docs/getting-started/en ; https://ng.ant.design/docs/customize-theme/en ; https://github.com/NG-ZORRO/ng-zorro-antd ; https://lucide.dev/guide/angular ; https://github.com/xieziyu/ngx-echarts ; https://storybook.js.org/docs/get-started/frameworks/angular-vite

Dependency resolution completed in GitHub Actions on the integration branch. The generated lockfile is committed; clean install, five unit tests and production build passed in run [48523367377](https://github.com/AriesMaster/Orbit/actions/runs/48523367377). Initial production bundle: 340.18 kB raw / 85.10 kB estimated transfer; lazy overview chunk: 86.82 kB raw / 24.76 kB estimated transfer. The temporary lockfile workflow has been removed. Standard pull request CI is required before merging. Do not use force or legacy peer dependency flags. Full component theme and visual accessibility review remain pending.

See [AI integration](ai-integration.md) for configuration, data minimization and test boundaries.

Genkit was removed from the AI feature branch because the production dependency audit reported 66 findings (6 high, 60 moderate), with no automatic fixes for several affected packages. The direct Gemini REST adapter retains the same authorization and data-minimization controls without new runtime npm dependencies.
