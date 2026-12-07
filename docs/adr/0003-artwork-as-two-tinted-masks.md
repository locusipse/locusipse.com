# ADR 0003 — Project artwork as two masks coloured by CSS

**Status** · Accepted by the owner on 2026-12-07, recording a decision made
on 2026-12-05 in this repository's initial commit `2490296`.

Decided: 2026-12-05, the initial commit `2490296` (scripts/engrave.py,
assets/css/main.css).

This record writes down a decision already made and recorded elsewhere in
this repository. It adds no reason the sources do not give.

## Context

A project page shows an engraving, and the site has a dark and a light
theme. One coloured image cannot match both.

## Decision

Each engraving is turned into two images that carry only an alpha channel:
an ink mask, opaque where the ink is, shown in the light theme, and a paper
mask, opaque where the paper is, shown in the dark theme. The page colours
them with CSS, so the art always matches the theme. The soft edge fade is
done in CSS too. `scripts/engrave.py`, run by `make art`, makes both masks;
it needs Pillow and NumPy.

## Consequences

- Changing a theme's colours recolours the art with no new images.
- Adding art means running `make art` once and committing both files.
- Pillow and NumPy are needed for `make art` only, not to build the site
  ([ADR-0001](0001-build-with-hugo-alone.md)).

## References

- [scripts/engrave.py](../../scripts/engrave.py), its docstring, from the
  initial commit `2490296`.
- `.engraving` in [assets/css/main.css](../../assets/css/main.css).
- [AGENTS.md](../../AGENTS.md#rules), rule "No theme or new build
  dependency" ("`make art` alone needs Pillow and NumPy").
