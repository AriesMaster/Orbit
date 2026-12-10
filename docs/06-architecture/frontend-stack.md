# Orbit frontend stack

Decision date: 2026-12-10. The product owner approved the proposed stack. NG-ZORRO 22 replaces PrimeNG with the owner's approval; MIT license and Angular 22 support verified.

| Purpose | Technology | Status |
| --- | --- | --- |
| Framework | Angular 22, TypeScript | Installed |
| UI components | NG-ZORRO 22 | Integration branch; verification pending |
| Interaction primitives | Angular CDK 22 | Integration branch; verification pending |
| Styling | SCSS + Orbit design tokens | Implemented |
| Icons | @lucide/angular | Planned |
| Data visualization | Apache ECharts + ngx-echarts 22 | Planned |
| State | Angular Signals, RxJS as needed | Implemented in initial shell and overview |
| Component documentation | Storybook Angular/Vite | Planned |
| Unit testing | Vitest | Installed |
| End-to-end testing | Playwright | Planned |
| AI | Gemini / Genkit via server-side adapter | Planned |
| CI and hosting | GitHub Actions + Netlify | Configured |

## Design and engineering

Keep black, white, gray and restrained blue. Use semantic status colors, clear hierarchy and minimal motion. Use NG-ZORRO for complex enterprise controls, CDK for drag-and-drop and accessibility primitives, and native HTML for simple controls. No second full component library. Import only used components and ECharts modules. Keep chart data accessible as text and preserve keyboard alternatives for drag and drop. Test each integration against the current dependency lockfile and production bundle budgets.

## Licensing and dependency verification

NG-ZORRO is MIT-licensed and supports Angular 22. PrimeNG is not part of the stack. Use selective component styles and Orbit token adapters rather than loading every component. Initial integration uses NG-ZORRO buttons in the overview and retains native progress elements. CDK will support the Kanban feature. Other approved libraries will be introduced as needed.

References: https://ng.ant.design/docs/getting-started/en ; https://ng.ant.design/docs/customize-theme/en ; https://github.com/NG-ZORRO/ng-zorro-antd ; https://lucide.dev/guide/angular ; https://github.com/xieziyu/ngx-echarts ; https://storybook.js.org/docs/get-started/frameworks/angular-vite

Dependency resolution takes place on the feature branch using GitHub Actions because the current execution environment cannot resolve npm registry DNS. Package manifest, generated lockfile, clean install, tests and production build must pass before merging. Do not use force or legacy peer dependency flags. Full component theme and visual accessibility review remain pending.
