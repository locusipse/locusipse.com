# ADR 0001 — Build the site with Hugo alone, with no theme

**Status** · Accepted by the owner on 2026-12-07, recording a decision made
on 2026-12-05 in this repository's initial commit `2490296`.

Decided: 2026-12-05, the initial commit `2490296` (README.md); recorded in
AGENTS.md on 2026-12-06 (`cde1ecd`, PR #1).

This record writes down a decision already made and recorded elsewhere in
this repository. It adds no reason the sources do not give.

## Decision

The site is built with Hugo alone, against Hugo 0.171.1, with no theme
dependency. Its templates, stylesheet and script live in this repository.
A theme or a new build dependency is added only with the reason given in
the PR that adds it.

## Consequences

- Building the site needs Hugo and nothing else; `make art` alone needs
  Python with Pillow and NumPy ([ADR-0003](0003-artwork-as-two-tinted-masks.md)).
- Every template and style is maintained here.
- The Hugo version is pinned in the deploy workflow's `HUGO_VERSION`, and a
  version change is a change to that workflow.

## References

- [AGENTS.md](../../AGENTS.md#rules), rule "No theme or new build
  dependency" and the opening paragraph ("built against 0.171.1 with no
  theme dependency"), added in `cde1ecd` and merged in PR #1.
- [README.md](../../README.md), opening line ("Built with Hugo, no theme
  dependency") and "Run it locally" (now [Getting started](../../README.md#getting-started)), from
  the initial commit `2490296`.
- [.github/workflows/deploy-pages.yml](../../.github/workflows/deploy-pages.yml),
  `HUGO_VERSION: 0.171.1`.
