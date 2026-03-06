# Security Instructions (Site)

Use this file for security-sensitive site changes.

## Baseline

- Keep Content Security Policy in `base.njk`.
- Use `rel="noopener noreferrer"` for external links.
- Avoid remote scripts/fonts/trackers.

## Allowed Changes

- Tightening CSP directives.
- Improving safe defaults.
- Reducing attack surface.

## Disallowed Without Explicit Approval

- Adding third-party JavaScript.
- Inline script blocks requiring `unsafe-inline`.
- Relaxing CSP directives broadly.

## Validation

- Build succeeds.
- No new external dependencies introduced unintentionally.
