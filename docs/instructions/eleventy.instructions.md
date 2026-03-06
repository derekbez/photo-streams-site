# Eleventy Instructions (Site)

Use this file when editing Eleventy config, templates, or build flow.

## Directories

- Input: `site/src`
- Output: `public`
- Stream assets source: `streams/`

## Configuration Expectations

- Passthrough copy for assets and streams data/images.
- Keep build deterministic (same input => same output).
- Avoid introducing plugin complexity unless required.

## Template Guidelines

- Base layout remains the single HTML shell.
- Home page lists streams by `sortOrder`.
- Stream pages list photos newest-first.
- Favor semantic HTML and accessible markup.

## Build Verification

- Run `npm run build` and confirm no warnings/errors that impact output.
- Confirm generated home + stream pages exist.
