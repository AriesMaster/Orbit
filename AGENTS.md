# Orbit engineering instructions

- Use simple professional English in UI and documentation. Explain technical terms when necessary.
- Follow the official Angular style guide and AI guidance: https://angular.dev/style-guide and https://angular.dev/ai.
- Use strict TypeScript, standalone Angular components, feature-oriented organization, Signals for local reactive state and RxJS when useful.
- Use semantic HTML, SCSS design tokens, accessible keyboard alternatives and visible focus. Respect reduced motion. Target WCAG 2.2 AA; do not claim compliance without evidence.
- Preserve clear navigation and visible key information. Use the existing wireframes and component specifications as design references. GitHub tokens v0.2.0 supersede earlier violet Figma variables; continue implementation when Figma is unavailable. Use minimal black, gray, white and blue with semantic status colors only. Avoid decorative gradients, glows and logo illustrations.
- Use fictional data only. Never commit secrets or expose private AI keys. Require approval before AI changes data.
- The Angular CLI workspace lives in `angular-app/`; retain its generated lockfile and Angular-specific AGENTS.md. Use Node 24 LTS in cloud builds.
- Add tests for behavior, run checks when available, and report unverified results honestly.
- Use small feature branches and descriptive commits; document decisions and update the case study alongside implementation.
