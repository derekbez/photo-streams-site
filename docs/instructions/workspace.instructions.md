# Workspace Integration Instructions (Site)

This repo is developed alongside `PhotoStreamsPublisher` in a multi-root VS Code workspace.

## Cross-Repo Contract

When changing stream metadata schema, update:

- site loaders/templates in this repo
- corresponding .NET models/services/tests in `PhotoStreamsPublisher`

## Handoff Checklist for Cross-Repo Changes

1. Link related app PR/commit.
2. Note schema or behavior changes in README/changelog.
3. Verify site build with sample stream data.
