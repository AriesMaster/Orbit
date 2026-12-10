# Orbit generative AI integration

Local Copilot remains available to every visitor. The optional Gemini briefing is deliberately owner-restricted, disabled by default, and read-only. It sends only seven numeric task counts and a fixed focus value. Task titles, descriptions, owner names and arbitrary prompts are not sent.

## Architecture

Angular Copilot -> POST /.netlify/functions/copilot -> request validation and access-token check -> Node.js native fetch to Gemini REST API -> Gemini -> plain text briefing. The browser never receives the Gemini API key. The access token is entered for a single request and is not persisted. A five-request-per-minute IP/domain rate-limit rule is configured; confirm enforcement on deployed Netlify functions before enabling. Provider quotas and billing controls are also necessary. This is a restricted portfolio demo, not a multi-user production authorization system.

## Activation (owner only)

In Google AI Studio create a restricted Gemini API key and review model availability, quotas and billing. In Netlify project environment variables, set these values for Functions scope and production deploy context only. Never commit real values or paste them into a chat.

- GEMINI_API_KEY: provider key
- ORBIT_AI_ACCESS_TOKEN: random secret of at least 32 characters (recommend 32 random bytes encoded as hex)
- ORBIT_AI_ENABLED: true, only after smoke tests and quota controls
- ORBIT_GEMINI_MODEL: optional; default gemini-flash-lite-latest. Pin a verified stable model for repeatable evaluations.

Keep the enable flag unset or false until authorization, rate limiting and provider settings are verified. Redeploy as necessary. Confirm unauthenticated requests cannot invoke the provider. An authorized request sends a numeric snapshot and may incur provider charges. Rotate the access token if shared or exposed. Do not enable public unauthenticated generation.

## Verification

npm run test:server uses Node's test runner with a mock model to verify disabled mode, authorization, input validation, data minimization, error handling and cache controls. Angular CI verifies frontend compilation and unit tests. Neither mock tests nor a frontend build verify deployed function bundling, rate-limit enforcement or live provider connectivity. These require a Netlify deploy and owner smoke test. Genkit 1.44.0 introduced 66 audit findings, including six high-severity findings and production transitive dependencies without automatic fixes. The integration now uses native Node.js fetch and no new runtime npm packages. Lockfile regeneration, a clean install, full dependency audit and regression tests are required before merge. See the [original audit](https://github.com/AriesMaster/Orbit/actions/runs/48528651033).

Official references:
- https://ai.google.dev/api/generate-content
- https://docs.netlify.com/build/functions/api/
- https://docs.netlify.com/manage/security/secure-access-to-sites/rate-limiting/
