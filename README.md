# photo-streams-site

Static photo-stream website built with Eleventy and hosted via GitHub Pages.

## Structure

- `streams/` source data and image assets
- `site/` Eleventy source
- `public/` generated static output

## Quick start

```powershell
cd site
npm install
npm run build
```

The site output is generated into `../public`.

## Template profiles

Eleventy reads `PHOTO_STREAMS_TEMPLATE_PROFILE` at build time and loads profile CSS from
`site/src/assets/css/profiles/{profile}.css`.

- `default` keeps the baseline look.
- `journal` applies a warmer editorial style.

## Data model

- `streams/index.json` defines stream list and ordering.
- `streams/{id}/metadata.json` defines stream content and photos.

## Security baseline

- No third-party scripts
- CSP meta policy in base layout
- External links require `rel="noopener noreferrer"`
- `.nojekyll` present at repo root

## Instructions

- Copilot: `.github/copilot-instructions.md`
- Instructions index: `docs/instructions/README.md`
- Data model rules: `docs/instructions/data-model.instructions.md`
- Eleventy guidance: `docs/instructions/eleventy.instructions.md`
- Security constraints: `docs/instructions/security.instructions.md`
- Cross-repo workflow: `docs/instructions/workspace.instructions.md`
