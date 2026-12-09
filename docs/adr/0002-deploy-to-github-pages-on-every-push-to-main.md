# ADR 0002 — Deploy to GitHub Pages on every push to main

**Status** · Accepted by the owner on 2026-12-07, recording a decision made
on 2026-12-05 in this repository's initial commit `2490296`.

Decided: 2026-12-05, the initial commit `2490296`
(.github/workflows/deploy-pages.yml, README.md); recorded in AGENTS.md on
2026-12-06 (`cde1ecd`, PR #1).

This record writes down a decision already made and recorded elsewhere in
this repository. It adds no reason the sources do not give.

## Context

The built site needs a host and a way to get there.

## Decision

A GitHub Actions workflow builds the site with Hugo and publishes it to
GitHub Pages on every push to `main`, and can also be run by hand. Pages is
set to deploy from GitHub Actions, and `static/CNAME` points it at
locusipse.com. Because every push to `main` deploys, changes go through a
branch and a draft PR, and the owner merges.

## Consequences

- Merging is publishing: whatever lands on `main` is live on the next run.
- A change that touches nothing published, such as these documents, still
  starts a deploy (the workflow's push trigger has no path filter,
  [deploy-pages.yml](../../.github/workflows/deploy-pages.yml)).
- Deploys run one at a time (concurrency group `pages`), and a running one
  is not cancelled.

## References

- [.github/workflows/deploy-pages.yml](../../.github/workflows/deploy-pages.yml), its
  header comment and triggers, from the initial commit `2490296`.
- The README's section "Deploying", now [docs/guides/deploying.md](../guides/deploying.md).
- [AGENTS.md](../../AGENTS.md#rules), rule "Every push to main deploys",
  added in `cde1ecd` and merged in PR #1.
