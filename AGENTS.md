# MAIN YUK! — AGENT INSTRUCTIONS

## Product

Main Yuk! by Kenalin Studio is a premium mobile-first web application that helps Indonesian parents discover screen-free play activities, play with their children, and preserve meaningful family memories.

Core experiences:

- Discover — Find suitable play activities.
- Play — Follow practical activity instructions.
- Remember — Preserve memories through Kanvas Kita.

## Visual Source of Truth

The approved Wonder homepage and design foundation are the definitive visual references.

Read docs/DESIGN_SYSTEM.md and inspect existing components before implementing any UI.

Never introduce a new visual direction without explicit approval.

Do not replace existing fonts, colors, illustrations, spacing, layout patterns, or component styles with generic alternatives.

## Design Rules

- Maintain the approved Kenalin Studio identity.
- Preserve existing illustration assets and treatment.
- Reuse design tokens.
- Reuse existing components whenever possible.
- Keep layouts clean, editorial, warm, and intentional.
- Prioritize mobile usability.
- All user-facing copy must use natural Bahasa Indonesia.
- Avoid excessive decoration, gradients, generic SaaS styling, nested cards, unnecessary badges, and AI-generated visual clutter.
- Do not redesign approved pages while implementing unrelated features.

## Product Rules

- The application is designed primarily for parents.
- Children are not required to interact with screens.
- All memory documentation is optional.
- Kanvas Kita replaces the conventional progress tracker.
- Missed play days must never reset progress.
- Never introduce guilt-based parenting messages.
- Photos, drawings, and family memories must remain private by default.

## Engineering Rules

- Inspect existing architecture before modifying files.
- Follow the existing technology stack.
- Prefer reusable, typed components.
- Separate presentation, application state, and data access.
- Avoid unnecessary dependencies.
- Do not introduce production secrets.
- Do not expose private data through public URLs.
- Clearly distinguish mock data from production integrations.

## Definition of Done

Before marking any task complete:

1. Implement all required screen states.
2. Verify responsive layouts.
3. Test navigation and interactions.
4. Check typography, spacing, colors, and component consistency.
5. Capture screenshots of the implemented screens.
6. Fix visible issues.
7. Run available lint, type checks, tests, and production build.
8. Update project documentation and task status.

Do not claim a feature is production-ready if its required backend, persistence, security, or payment integration has not been implemented and tested.

## Repository Notes

- Beranda is available at `/`. Its approved Wonder references are **Beranda** and **Main Yuk Foundations · Beranda Fix**. The checked-in export provides the current implementation reference. Document any differences when direct artboard access is available.
- Reuse the existing React components and layered CSS. Store reusable design values in `src/tokens.css` and document their source in [the design system](docs/DESIGN_SYSTEM.md).
- Use `npm ci` to install dependencies and `npm run dev` for local development. Run `npm run lint` and `npm test`. The test script runs the TypeScript check and production build first. Set `CHROMIUM_PATH` to an installed Chromium executable when Google Chrome is unavailable.
- Compare UI captures to the approved artboards at their reference sizes. For Beranda, also check the compact layout at 320 px, keyboard focus, browser storage, and image loading.
