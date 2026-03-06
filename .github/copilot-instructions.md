# Copilot Instructions — photo-streams-site

## Scope

This repository contains:

- stream data (`streams/index.json`, `streams/{id}/metadata.json`)
- Eleventy source (`site/`)
- generated output (`public/`)

## Primary Rules

1. Keep the site static-first and dependency-light.
2. Do not introduce server-side components.
3. Preserve data model compatibility with `PhotoStreamsPublisher`.
4. Prefer small, targeted changes over broad refactors.
5. Keep external resources to zero unless explicitly requested.

## Data Contract Requirements

- Stream IDs must be URL-safe.
- Photo IDs must be stable and URL-safe.
- Dates must use `YYYY-MM-DD`.
- `photos` arrays are newest-first.
- `file` paths are relative to stream folder.

## Template and CSS Rules

- Use Nunjucks templates and existing layout structure.
- Keep CSS modular (`reset/tokens/layout/components/utilities`).
- Use system fonts only.
- Maintain responsive behavior and accessibility basics.

## Security Rules

- Preserve CSP and safe link attributes.
- Avoid inline scripts when possible.
- Do not add third-party analytics/scripts without explicit approval.

## Validation Before Handoff

- Run from `site/`:
  - `npm run build`
- Confirm generated files in `public/` are produced without errors.
