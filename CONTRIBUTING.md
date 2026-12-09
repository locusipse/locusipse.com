# Contributing to locusipse.com

The organization's code of conduct and security policy apply; GitHub links
them from this repository.

## Prerequisites

[Hugo](https://gohugo.io), version 0.171.1 extended. The version the deploy
uses is pinned in `HUGO_VERSION` in
[.github/workflows/deploy-pages.yml](.github/workflows/deploy-pages.yml).
The site builds with Hugo alone. Only `make art` needs more: Python 3 with
Pillow and NumPy.

## Build and test

Run the checks at the end of [AGENTS.md's rules](AGENTS.md#rules) before
pushing: `make build` must end without errors or warnings, and the changed
pages are looked at with `make serve`. They are the gate: CI does not run by
itself on a pull request.

## Pull requests

- One logical change per pull request, on a branch named by intent
  (`feat/`, `fix/`, `ref/`, `docs/`, `test/`, `build/`).
- Give the result of `make build` in the pull request.
- Every push to `main` deploys the site, so changes go through a draft pull
  request and the owner merges.
- A change to pages, front-matter fields, themes, templates or the deploy
  updates [docs/spec.md](docs/spec.md) or
  [docs/architecture.md](docs/architecture.md) in the same change; a new
  build dependency, theme or deploy change gets an ADR
  ([docs/adr/](docs/adr/README.md)).
- Everything here is public. Describe what each project does today and
  label planned work as planned.

## Reporting bugs

Open an issue with the page's address, your browser and what you saw.
Report security issues privately, as the security policy says, not in an
issue.
