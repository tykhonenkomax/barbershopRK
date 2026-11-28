# Rock N Roll Hair GitHub Pages Publication Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Clearly identify the repository as the official Rock N Roll Hair website, publish the current source branch, and deploy the verified production build at the existing GitHub Pages URL.

**Architecture:** Keep the existing Create React App and `gh-pages` deployment flow. Change only authored identity documentation and static browser metadata, push the linear `client-branch` history, then let `gh-pages` publish a fresh generated build to the deployment branch.

**Tech Stack:** React 18, Create React App 5, Jest, React Testing Library, `gh-pages`, Git, GitHub CLI, GitHub Pages

## Global Constraints

- Keep the repository `tykhonenkomax/barbershopRK` and URL `https://tykhonenkomax.github.io/barbershopRK/` unchanged.
- Identify the business as `Rock N Roll Hair` and the browser title as `Rock N Roll Hair | Барбершоп`.
- Use `Офіційний сайт барбершопу Rock N Roll Hair: послуги, ціни, барбери та онлайн-запис.` as the browser and Open Graph description.
- Preserve page layout, styling, booking behavior, prices, dependencies, and existing commit history.
- Do not commit `build/` or tracked `node_modules/.cache` changes on `client-branch`.
- Push and deploy without rebasing, squashing, amending, or force-pushing.

---

### Task 1: Add Repository And Browser Identity

**Files:**
- Modify: `README.md`
- Modify: `public/index.html:1-25`
- Create: `docs/superpowers/plans/2026-11-28-github-pages-publication.md`

**Interfaces:**
- Consumes: the existing GitHub Pages URL and Create React App public HTML template.
- Produces: a project-specific README and static HTML metadata; no JavaScript exports or runtime APIs change.

- [ ] **Step 1: Verify the approved identity is absent (RED)**

Run:

```bash
node -e "const fs=require('fs');const html=fs.readFileSync('public/index.html','utf8');const readme=fs.readFileSync('README.md','utf8');const expected=[[html,'<html lang=\"uk\">'],[html,'Rock N Roll Hair | Барбершоп'],[html,'Офіційний сайт барбершопу Rock N Roll Hair: послуги, ціни, барбери та онлайн-запис.'],[html,'https://tykhonenkomax.github.io/barbershopRK/'],[readme,'# Rock N Roll Hair'],[readme,'https://tykhonenkomax.github.io/barbershopRK/']];for(const [content,value] of expected)if(!content.includes(value))throw new Error('Missing: '+value)"
```

Expected: FAIL with `Missing: <html lang="uk">` because the approved identity metadata has not been applied yet.

- [ ] **Step 2: Replace the starter README**

Replace `README.md` with:

````markdown
# Rock N Roll Hair

Офіційний сайт барбершопу **Rock N Roll Hair**.

**Сайт:** [tykhonenkomax.github.io/barbershopRK](https://tykhonenkomax.github.io/barbershopRK/)

На сайті доступні інформація про послуги, актуальні ціни, команда барберів та онлайн-запис.

Розробка: Max Tykhonenko.

## Локальний запуск

```bash
npm ci
npm start
```

## Перевірка

```bash
CI=true npm test -- --watchAll=false
npm run build
```

## Публікація

```bash
npm run deploy
```

Команда створює production-збірку та публікує її в гілку `gh-pages`.
````

- [ ] **Step 3: Correct the document language and browser metadata**

In `public/index.html`, replace `<html lang="en" dir="rtl">` with `<html lang="uk">`. Replace the generic description and title with this exact block while preserving the favicon and viewport tags:

```html
    <meta name="description" content="Офіційний сайт барбершопу Rock N Roll Hair: послуги, ціни, барбери та онлайн-запис."/>
    <meta property="og:type" content="website"/>
    <meta property="og:url" content="https://tykhonenkomax.github.io/barbershopRK/"/>
    <meta property="og:title" content="Rock N Roll Hair | Барбершоп"/>
    <meta property="og:description" content="Офіційний сайт барбершопу Rock N Roll Hair: послуги, ціни, барбери та онлайн-запис."/>
    <title>Rock N Roll Hair | Барбершоп</title>
```

- [ ] **Step 4: Verify the authored metadata (GREEN)**

Run:

```bash
node -e "const fs=require('fs');const html=fs.readFileSync('public/index.html','utf8');const readme=fs.readFileSync('README.md','utf8');const expected=[[html,'<html lang=\"uk\">'],[html,'Rock N Roll Hair | Барбершоп'],[html,'Офіційний сайт барбершопу Rock N Roll Hair: послуги, ціни, барбери та онлайн-запис.'],[html,'https://tykhonenkomax.github.io/barbershopRK/'],[readme,'# Rock N Roll Hair'],[readme,'https://tykhonenkomax.github.io/barbershopRK/']];for(const [content,value] of expected)if(!content.includes(value))throw new Error('Missing: '+value)"
git diff --check
```

Expected: both commands exit successfully without output.

### Task 2: Verify, Commit, And Publish The Source Branch

**Files:**
- Test: `src/components/Tabs/Tabs.test.jsx`
- Verify: `README.md`
- Verify: `public/index.html`
- Verify: `docs/superpowers/plans/2026-11-28-github-pages-publication.md`

**Interfaces:**
- Consumes: the existing Jest suite, CRA build script, linear local `client-branch`, and authenticated `gh`/Git HTTPS credentials.
- Produces: a verified commit on `origin/client-branch` plus GitHub repository description and homepage metadata.

- [ ] **Step 1: Run the complete project checks**

Run:

```bash
CI=true npm test -- --watchAll=false
npm run build
git diff --check
```

Expected: all three price regression tests pass, the production build succeeds, and the whitespace check prints no errors. Existing non-failing Browserslist and Sass deprecation warnings are acceptable.

- [ ] **Step 2: Inspect the complete pending change**

Run `git status --short --branch`, `git diff -- README.md public/index.html docs/superpowers/plans/2026-11-28-github-pages-publication.md`, and `git log --oneline -10`.

Expected: only the README, public metadata, and this implementation plan are pending. Restore any tracked `node_modules/.cache/default-development/0.pack` or `index.pack` changes from `HEAD` before staging.

- [ ] **Step 3: Commit the identity change after message confirmation**

After the user confirms `docs: identify Rock N Roll Hair website`, stage only:

```bash
git add README.md public/index.html docs/superpowers/plans/2026-11-28-github-pages-publication.md
```

Inspect `git diff --cached`, run `git diff --cached --check`, then commit with:

```bash
git commit -m "docs: identify Rock N Roll Hair website"
```

- [ ] **Step 4: Push the source branch without history rewriting**

Run:

```bash
git push origin client-branch
```

Expected: a fast-forward update of `origin/client-branch`; no force option is used.

- [ ] **Step 5: Set and verify the GitHub repository metadata**

Run:

```bash
gh repo edit tykhonenkomax/barbershopRK --description "Official website for Rock N Roll Hair barbershop" --homepage "https://tykhonenkomax.github.io/barbershopRK/"
gh repo view tykhonenkomax/barbershopRK --json description,homepageUrl,url,defaultBranchRef
```

Expected: the repository reports the exact description and Pages homepage while retaining its existing default branch.

### Task 3: Deploy And Verify GitHub Pages

**Files:**
- Generate locally only: `build/`
- Publish remotely only: `gh-pages` branch

**Interfaces:**
- Consumes: the verified source commit, `homepage` from `package.json`, and the existing `npm run deploy` script.
- Produces: a new `gh-pages` commit served at `https://tykhonenkomax.github.io/barbershopRK/`.

- [ ] **Step 1: Deploy the production build**

Run:

```bash
npm run deploy
```

Expected: `predeploy` completes the CRA production build and `gh-pages` reports `Published`.

- [ ] **Step 2: Verify remote branches and Pages configuration**

Run:

```bash
git ls-remote --heads origin client-branch gh-pages
gh api repos/tykhonenkomax/barbershopRK/pages
```

Expected: both branches resolve to commits, Pages reports the `gh-pages` source, and its URL is the approved public address.

- [ ] **Step 3: Verify the public response**

Fetch `https://tykhonenkomax.github.io/barbershopRK/` after GitHub Pages finishes publishing. Confirm HTTP success and that the returned HTML contains:

```html
<html lang="uk">
<title>Rock N Roll Hair | Барбершоп</title>
<meta property="og:url" content="https://tykhonenkomax.github.io/barbershopRK/"/>
```

Use the rendered page to confirm the Rock N Roll Hair heading and the three current price tabs remain present.

- [ ] **Step 4: Confirm the source worktree is clean**

Run `git status --short --branch`.

Expected: `client-branch` matches `origin/client-branch` and no authored or generated files are pending. If the running development server recreated tracked cache changes, restore only those cache files from `HEAD` and recheck status.
