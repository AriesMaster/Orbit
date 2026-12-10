# Orbit — Case study

## Overview

Orbit is an intelligent enterprise workspace designed to demonstrate advanced frontend engineering, UI/UX, accessibility, design systems and AI integration.

## Problem

Teams use different tools to manage work, which makes deadlines and project risks harder to track. Complicated interfaces add unnecessary effort.

## Approach

Define requirements, map user flows, create wireframes in Figma, build a design system, implement in Angular, integrate AI and test quality. Use simple English and technical terms where needed.

## Evidence and progress

- Product requirements and initial UX specification: draft.
- Wireframes: [initial SVG concepts](../03-wireframes/README.md) committed; ten editable [Figma wireframes](https://www.figma.com/design/VdpGM8ysQlavcbE2MJqN3G) created and visually reviewed. Eight reusable wireframe components support consistent layouts. The core screen inventory is drafted; responsive variants, prototypes and usability validation remain pending.
- Design foundations: [v0.2.0 light/dark tokens](../05-design-system/README.md) reflect the approved minimal black, gray, white and blue direction. [Component specifications](../05-design-system/components.md) document behavior and states. Earlier violet Figma variables need synchronization; tool call limit blocks this. Final wordmark artwork deferred to prioritize development.
- Angular CLI 22.2.6 initialization in `angular-app/`: local Node 26.13.0, npm 11.20.0, strict TypeScript, routing, SCSS and Angular AI configurations. Starter production build passed in 2.573 seconds; two starter unit tests passed; initial bundle 219.15 kB raw / 60.13 kB estimated transfer. Evidence: commit `b5a35e5`. These are starter measurements, not finished product metrics.
- First [Angular CI run](https://github.com/AriesMaster/Orbit/actions/runs/48323954463) passed. Netlify production deployment from `b0ff420` confirmed ready on 2026-12-09: [live starter](https://orbit-enterprise.netlify.app). Application features and accessibility audit pending.
- Responsive shell and synthetic-data overview merged after successful pull request CI. Initial NG-ZORRO 22.2.1 / CDK 22.3.2 integration passed dependency installation, five unit tests and production build on a feature branch ([run](https://github.com/AriesMaster/Orbit/actions/runs/48523367377)); initial bundle 340.18 kB raw / 85.10 kB estimated transfer. Standard PR checks and visual review remain pending.
- No claims of user research or measured product outcomes yet.

Update this case study alongside each milestone with actual design links, decisions and verified results.
