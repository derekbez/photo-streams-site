# Data Model Instructions (Site)

Use this file when editing stream metadata or loaders.

## Canonical Files

- `streams/index.json`
- `streams/{id}/metadata.json`
- `site/src/_data/streams.js`

## Required Invariants

- `streams/index.json` contains unique stream IDs.
- `sortOrder` controls stream ordering.
- `metadata.id` equals stream folder name.
- `coverImage` points to an existing relative image path.
- `photos` sorted descending by date.

## Defensive Practices

- Fail loudly on missing metadata files.
- Avoid silently mutating schema shape.
- Keep loader behavior deterministic.

## Compatibility

Any schema change must be coordinated with `PhotoStreamsPublisher` models and services.
