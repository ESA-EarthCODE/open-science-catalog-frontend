# Contributing to Open Science Catalogue (OSC) Frontend

Thank you for contributing to the **ESA Open Science Catalogue (OSC) Frontend** ([https://opensciencedata.esa.int](https://opensciencedata.esa.int))! This guide explains how to develop locally, verify changes, preview Pull Requests, and publish releases.

---

## 1. Local Development & Verification

### Prerequisites
- **Node.js 20+** and **npm**
- **Git** (required by `scripts/build-stac-browser.js` until `@radiantearth/stac-browser` v6.0.0 is published on npm)

### Commands
```bash
# 1. Install exact dependencies
npm ci

# 2. Download EOx CDN assets & build/cache <stac-browser> Web Component bundle
npm run prepare:assets

# 3. Start local Vite development server (http://localhost:8080)
npm run dev

# 4. Build the production bundle into dist/
npm run build

# 5. Install Playwright Chromium (first time only) and run End-to-End tests
npx playwright install --with-deps chromium
npm test
```

### Docker Build Verification
```bash
docker build -t open-science-catalog-frontend .
```
The multi-stage `Dockerfile` automatically runs `npm ci`, `npm run prepare:assets`, dynamic runtime-config injection, and `npm run build` inside `node:20-alpine` before copying the static bundle into `nginx-unprivileged`.

---

## 2. Pull Request Checks & Testing Previews

### A. Automated Build & Playwright E2E Checks (`CI`)
Every Pull Request automatically runs the **`CI`** workflow (`npm ci`, `npm run prepare:assets`, `npm run build`, and `npm test`). Make sure both the production build and Playwright E2E suite pass before requesting review or merging.

### B. On-Demand Preview on the Testing Environment
To deploy any Pull Request (including fork PRs) or branch to the shared internal **Testing** environment:
1. A collaborator with Triage/Write access applies the **`deploy:testing`** label to the Pull Request (or runs the **Deploy to Testing** workflow manually via `workflow_dispatch`).
2. GitHub Actions builds and pushes `ghcr.io/esa-earthcode/open-science-catalog-frontend:testing-<timestamp>` and posts a confirmation comment on the PR.
3. Within ~1 minute, the container rolls out automatically to the shared internal **Testing** environment.

> **Important:** **Testing** is a single shared preview environment. Deploying another PR or branch overwrites the active Testing preview. After pushing new commits to an already-labeled PR, **remove and re-add the `deploy:testing` label** to trigger a fresh build.

### C. Editing Static Copy vs. Catalogue Metadata
- **Static Frontend Copy (`public/index-static.html`, `src/pages/static-pages.js`):** Static pages (Landing Page, FAIR Principles, Privacy Notice) live in this repository and are updated via GitHub Pull Requests (automatically validated by `CI` and previewable via `deploy:testing`).
- **Catalogue Records (Products, Projects, Workflows, Experiments, Variables):** Scientific metadata records live in the separate OSC Metadata repository rather than this frontend repository.

---

## 3. Branching, Conventional Commits & Squash Merging

### Single Default Branch (`main`)
- `main` is the single default integration branch. There are **no** long-lived `develop`, `staging`, or `testing` branches.
- Branch off `main` using descriptive names (e.g., `feat/fair-badge`, `fix/sticky-header`, `docs/readme-update`) and open Pull Requests targeting `main`.

### Commit Messages & Squash Merging
- Follow [Conventional Commits](https://www.conventionalcommits.org/) for commits and PR titles:
  - `feat:` — New UI features or Web Component enhancements
  - `fix:` — Bug fixes
  - `perf:` / `refactor:` — Performance improvements or code refactoring
  - `docs:` — Documentation or static copy updates
  - `chore:` / `ci:` / `test:` — Tooling, CI workflows, dependencies, or Playwright tests
- Use **Squash and merge** with a clean Conventional Commit PR title. Non-conventional commits (such as quick web-editor copy updates) are still preserved automatically under **📝 Content & Other Updates** in release changelogs.

---

## 4. Release, Staging & Production Promotion Workflow

Releases to **Staging** and **Production** ([https://opensciencedata.esa.int](https://opensciencedata.esa.int)) are managed through **Actions → Release & Promote** (`.github/workflows/release.yml`):

### Step 1: Cut a Release Candidate for Staging (`mode: prerelease`)
1. Open **Actions → Release & Promote → Run workflow** on `main`.
2. Select:
   - `mode`: **`prerelease`**
   - `bump`:
     - Select `minor` or `patch` (or `major`) when starting a new RC cycle from a stable version (e.g., `4.0.1` → `4.1.0-rc.1` or `4.0.2-rc.1`).
     - Select `prerelease` when incrementing an existing RC (e.g., `4.1.0-rc.1` → `4.1.0-rc.2`).
3. The workflow commits `chore(release): vX.Y.Z-rc.N`, pushes tag `vX.Y.Z-rc.N`, builds and pushes `ghcr.io/esa-earthcode/open-science-catalog-frontend:vX.Y.Z-rc.N`, creates a **GitHub Pre-release** with full candidate release notes since the last stable release, and auto-deploys to the internal **Staging** environment.

### Step 2: Promote Approved RC to Production (`mode: promote`)
After ESA sign-off on **Staging**:
1. Open **Actions → Release & Promote → Run workflow** on `main`.
2. Select:
   - `mode`: **`promote`**
   - Leave `version_override` empty to promote the current `package.json` RC (or enter an explicit RC tag like `v4.1.0-rc.2`).
3. **Zero Docker Rebuild:** The workflow re-tags the exact approved GHCR OCI image manifest from `vX.Y.Z-rc.N` to `vX.Y.Z` (and `:latest`), updates `package.json` and `CHANGELOG.md` with consolidated release notes (ignoring intermediate `-rc.*` tags), pushes tag `vX.Y.Z`, creates the official **Latest** GitHub Release, and auto-deploys to **Production** ([https://opensciencedata.esa.int](https://opensciencedata.esa.int)).

### Hotfix Procedure (When Staging Has an Unapproved `-rc.N`)
If `main` / Staging currently holds an unapproved `v4.1.0-rc.N` and Production (`v4.0.1`) needs an urgent patch:
1. Branch from the current Production tag:
   ```bash
   git checkout -b hotfix/4.0.2 v4.0.1
   ```
2. Apply and push the fix on `hotfix/4.0.2`.
3. Run **Release & Promote** on `hotfix/4.0.2`:
   - Run `mode: prerelease` (`bump: patch`) to cut `v4.0.2-rc.1`.
   - Verify and run `mode: promote` on `hotfix/4.0.2` to publish `v4.0.2` to Production (leaving `:latest` and newer `main` release ordering intact).
4. Cherry-pick the hotfix back to `main` and cut the next `-rc` on `main`.
