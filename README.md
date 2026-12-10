# Orbit — Intelligent Enterprise Workspace

Orbit brings project and task management into one workspace. Teams can organize their work, track progress, manage deadlines and use AI to find useful insights and plan their next steps.

## Project status

Angular 22 starter initialized in `angular-app/`. Initial local production build and two starter unit tests passed. First GitHub Actions run passed. Netlify production deployment verified. [Open live application](https://orbit-enterprise.netlify.app). Responsive application shell and synthetic-data overview merged after passing pull request CI. Project directory, Lucide navigation and persistent task board merged after CI. Task creation, editing, deletion and priority filtering merged after CI. Reactive analytics, global search and settings merged after CI. Local Copilot and Storybook merged after CI. Restricted Gemini REST integration and browser quality gates are on an integration branch pending combined verification. AI remains disabled by default.

## Planned technology

Angular 22, TypeScript, SCSS, Signals, Vitest and the approved UI stack: NG-ZORRO 22 and Angular CDK 22 (merged), Lucide, Apache ECharts, Storybook and Playwright. Restricted Gemini REST integration pending combined CI. Synthetic data only. See [frontend stack](docs/06-architecture/frontend-stack.md) for installation status and licensing.

## Documentation

- [Product requirements](docs/01-product-discovery/product-requirements.md)
- [Wireframes](docs/03-wireframes/README.md)
- [Design system](docs/05-design-system/README.md)
- [UX design](docs/02-ux-design/ux-design.md)
- [Frontend stack](docs/06-architecture/frontend-stack.md)
- [Development environment](docs/06-architecture/development-environment.md)
- [Case study](docs/11-case-study/README.md)

## Development

Development is directed through ChatGPT with GitHub as the source of truth. GitHub Actions validates changes; Netlify deploys from main. See the development environment guide.

```sh
cd angular-app
npm ci
npm start
# Production build: npm run build
# Unit tests: npm test -- --watch=false
```

Designed and engineered by Thabo Mavundza.
