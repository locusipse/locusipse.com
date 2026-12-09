# Deploying

[.github/workflows/deploy-pages.yml](../../.github/workflows/deploy-pages.yml)
builds and publishes the site to GitHub Pages on every push to `main`
([ADR-0002](../adr/0002-deploy-to-github-pages-on-every-push-to-main.md)).
In the repository settings, set Pages to deploy from GitHub Actions.
[static/CNAME](../../static/CNAME) points the site at locusipse.com.

What a deploy does, step by step, is in
[the architecture](../architecture.md#build-and-deploy); the publishing
contract is in [the spec](../spec.md#publishing).
