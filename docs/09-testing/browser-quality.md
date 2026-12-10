# Browser quality gates

Playwright tests exercise the production build over a local HTTP server with SPA routing. Desktop Chromium and mobile Chromium are configured. Tests cover project search, task status persistence, CRUD, global search, analytics, appearance and demo reset. Axe scans the seven main routes against WCAG 2.2 AA-related rules; automated checks are only a subset of accessibility validation.

Run from angular-app: npm ci; npm run build; npx playwright install chromium; npm run test:e2e. The CI workflow stores browser reports and failure traces. No live AI credentials or external provider calls are needed. Safari, Firefox, manual keyboard/assistive technology tests, actual drag gestures and real-device review remain future checks. Do not claim full WCAG compliance from axe alone.
