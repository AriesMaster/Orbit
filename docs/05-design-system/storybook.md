# Storybook component catalog

The Angular/Vite Storybook setup is isolated from Orbit's production application. It loads the same SCSS design tokens and selected NG-ZORRO styles. Stories live under angular-app/.storybook/stories to avoid inclusion in the Angular application compilation.

Initial catalog: metric cards (normal, attention, zero and large values), primary/secondary/destructive/disabled buttons, semantic color tokens and typography. Theme toolbar supports light, dark and system. Accessibility addon is configured for inspection; this does not constitute a passed accessibility audit.

From angular-app: npm ci, npm run storybook (development), npm run build-storybook (static output). CI builds the catalog separately from the application. A deployment for the catalog is not yet configured.

See https://storybook.js.org/docs/get-started/frameworks/angular-vite and https://storybook.js.org/docs/writing-tests/accessibility-testing.
