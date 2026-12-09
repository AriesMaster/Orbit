# Development environment

## Phone-first workflow

ChatGPT is the primary development interface. The product owner can direct work from a phone or laptop. GitHub is the source of truth; Figma holds editable designs. GitHub Actions will build and test changes, and Netlify will deploy previews after setup. No Codespaces or local terminal is required for routine changes.

## Working agreement

Make changes on feature branches and review pull requests with checks before merging. Keep documentation and the case study current. Never commit API keys or other secrets. Use only synthetic data.

## Local development (optional)

Node 24 is the proposed runtime; once the Angular project and lockfile exist, use npm ci and the documented package scripts. Local development is optional, not a dependency of the workflow.

## Status

GitHub writes are verified. Angular initialization, CI, Netlify, Figma design and end-to-end phone-only workflow validation remain pending.
