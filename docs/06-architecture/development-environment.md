# Development environment

GitHub is the source of truth. The official Angular CLI workspace is in `angular-app/`. Use feature branches and review checks before merging. Keep documentation current, use synthetic data and never commit secrets.

## Local development

The starter was verified using Node 26.13.0 and npm 11.20.0. Cloud builds use Node 24 LTS.

```sh
cd angular-app
npm ci
npm start
npm run build
npm test -- --watch=false
```

## CI and hosting

- GitHub Actions: [Angular CI](../../.github/workflows/angular-ci.yml), main pushes and PRs, npm cache, clean install, tests, production build and browser output check. [First run passed](https://github.com/AriesMaster/Orbit/actions/runs/48323954463).
- Netlify: [netlify.toml](../../netlify.toml), base `angular-app`, command `npm run build`, publish `dist/orbit/browser`, SPA fallback and basic security headers. Repository connected with main as the production branch. [Live site](https://orbit-enterprise.netlify.app). Netlify builds independently of GitHub CI; deployment gating is not configured.
- Local build and two starter tests passed. Netlify production deploy from `b0ff420` published and confirmed ready on 2026-12-09. This is the Angular starter.
