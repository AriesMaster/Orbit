# Orbit frontend stack

Decision date: 2026-12-10. The product owner approved the proposed stack. PrimeNG 22 licensing was subsequently verified; activation remains conditional on obtaining an appropriate license.

| Purpose | Technology | Status |
| --- | --- | --- |
| Framework | Angular 22, TypeScript | Installed |
| UI components | PrimeNG 22 + PrimeUI theme preset | Approved; license required before integration |
| Interaction primitives | Angular CDK 22 | Planned |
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

Keep black, white, gray and restrained blue. Use semantic status colors, clear hierarchy and minimal motion. Use PrimeNG for complex enterprise controls if licensed, CDK for drag-and-drop and accessibility primitives, and native HTML for simple controls. No second full component library. Import only used components and ECharts modules. Keep chart data accessible as text and preserve keyboard alternatives for drag and drop. Test each integration against the current dependency lockfile and production bundle budgets.

## Licensing and dependency verification

PrimeNG 22 and later use the PrimeUI license rather than MIT. Individual developers may qualify for a free Community license that requires annual renewal and a license key. Review the terms and obtain a valid key before integration; do not commit the key to the public repository. An MIT-licensed alternative, Angular Material, remains available if the owner prefers no registration or renewal. No library substitution is approved yet.

References: https://primeng.dev/installation ; https://primeui.dev/licenses/community ; https://lucide.dev/guide/angular ; https://github.com/xieziyu/ngx-echarts ; https://storybook.js.org/docs/get-started/frameworks/angular-vite

The current execution environment cannot resolve npm registry DNS. No new dependencies or lockfile changes were made. Install compatible packages in a verified npm environment, run npm ci, unit tests and production build, and commit package.json and package-lock.json together. Add libraries when a feature actually requires them rather than increasing the initial bundle unnecessarily.
