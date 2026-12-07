# Agent Guidelines for Open Science Catalogue (OSC) Frontend

This document provides repository-specific architecture, constraints, and workflow rules for AI coding agents working on `ESA-EarthCODE/open-science-catalog-frontend`.

---

## 1. Project Overview & Architecture
- **Production URL:** [https://opensciencedata.esa.int](https://opensciencedata.esa.int)
- **Stack:** 100% Vanilla JavaScript + standard `HTMLElement` Web Components + Vite 6 + `@eox/esa-ui` + embedded `<stac-browser>` Web Component + Playwright E2E tests.
- **No Framework Wrappers:** Do **not** introduce Vue, React, or Lit wrappers here. All custom widgets in `src/widgets/` (`<osc-product-header>`, `<osc-data-access>`, `<osc-fair-assessment>`, `<osc-forum-topics>`) are pure Vanilla Web Components (`customElements.define`).
- **Build-Time Assets (`npm run prepare:assets`):**
  - `scripts/download-cdns.js` caches EOx Web Components (`@eox/itemfilter`, `@eox/map`, `@eox/timecontrol`, `@eox/chart`) into `public/eox/` (gitignored).
  - `scripts/build-stac-browser.js` builds/copies `<stac-browser>` into `public/stac-browser/` (gitignored).

---

## 2. Public Repository Privacy Constraint
- This repository is **PUBLIC on GitHub**.
- **NEVER** include internal Testing or Staging URLs/domains, internal cluster hostnames, or private GitLab URLs in workflows, PR comments, commit messages, `README.md`, `CONTRIBUTING.md`, or `AGENTS.md`.
- Refer to the **Testing** and **Staging** environments conceptually by name only, and link exclusively to the public Production URL (`https://opensciencedata.esa.int`).

---

## 3. Local Build & Verification Rules
Before committing changes or opening a Pull Request, run:
```bash
npm ci
npm run prepare:assets
npm run build
npm test
```
- Ensure `Dockerfile` remains self-contained from a clean checkout (`npm ci` → `npm run prepare:assets` → `npm run build`), and keep `node_modules` and `dist` excluded in `.dockerignore`.

---

## 4. Branching, Commits & CI/CD Conventions
- **Single Default Branch:** All feature/fix PRs target `main`. Do not use long-lived `develop`, `staging`, or `testing` branches.
- **Conventional Commits:** Use `feat:`, `fix:`, `perf:`, `refactor:`, `docs:`, `test:`, `chore:`, or `ci:` prefixes and Squash & Merge PRs.
  - Keep `filter_unconventional = false` in `cliff.toml` so non-conventional commits are never dropped from changelogs.
- **Dependency Updates (`.github/dependabot.yml`):** Grouped low-noise Dependabot updates (`docker` weekly, `npm` minor/patch grouped monthly, `github-actions` grouped monthly).
- **Workflows (`.github/workflows/`):**
  - `ci.yml` — Runs Node 20 build + Playwright Chromium E2E tests on pushes to `main` and all PRs.
  - `security.yml` — Runs `npm audit --omit=dev --audit-level=high` and Trivy container CVE scanning against the hardened `nginx-unprivileged` runtime image (`apk upgrade --no-cache`, uploading SARIF to GitHub Code Scanning and failing on fixable `HIGH`/`CRITICAL` CVEs) on `Dockerfile`/dependency changes, weekly Mondays 06:00 UTC, and `workflow_dispatch`.
  - `deploy-testing.yml` — Triggered by adding the `deploy:testing` label on a PR (or `workflow_dispatch`). Pushes `ghcr.io/esa-earthcode/open-science-catalog-frontend:testing-<unix-timestamp>` for the shared internal Testing environment (GitHub Pages previews are not used).
  - `release.yml` — Manual `workflow_dispatch` on `main` or `hotfix/*`:
    - `mode: prerelease` cuts `vX.Y.Z-rc.N`, builds & pushes the GHCR image once, and creates a GitHub Pre-release (auto-deployed to Staging).
    - `mode: promote` performs a **zero-rebuild** OCI manifest retag (`docker buildx imagetools create`) from `vX.Y.Z-rc.N` to `vX.Y.Z`, updates `CHANGELOG.md`, and publishes the official Production GitHub Release.
