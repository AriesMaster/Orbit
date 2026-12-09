# Development environment

## Cloud-first workflow

GitHub is the source of truth. GitHub Codespaces provides a Linux development container and browser IDE. Figma holds designs; GitHub Actions and Netlify will provide automated checks and previews once the Angular app exists.

## Open a Codespace

Open https://github.com/AriesMaster/Orbit, select Code → Codespaces → Create codespace on main. Choose a 2-core machine if available. Check `node -v` and `npm -v` in the terminal. Angular 22 supports Node 24.15.0 or newer within major 24: https://angular.dev/reference/versions.

The container installs Node 24 and forwards ports 4200 and 6006. The Angular project and lockfile are not present yet, so no dependencies are installed on first startup.

## Laptop and phone

Commit and push changes before switching devices. On mobile, use ChatGPT with GitHub for edits and browser previews for review; Codespaces is a backup IDE and mobile usability must be tested. Stop the Codespace when idle; storage can still count toward usage. Never add credentials to the public repository.

## Status

Configuration is committed; a real Codespace, Angular CLI scaffold, CI and Netlify deployment are not yet verified.
