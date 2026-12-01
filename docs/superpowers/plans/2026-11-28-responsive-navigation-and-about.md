# Responsive Navigation And About Copy Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Keep one booking call-to-action in the navigation, prevent intermediate-width menu collisions, and publish the exact approved About copy as readable paragraphs.

**Architecture:** Preserve the existing React component structure and static SCSS. Move booking ownership exclusively to `Navbar`, switch Header/Navbar/About to their existing responsive layouts through `1280px`, and represent the About copy as semantic paragraphs inside the current description container.

**Tech Stack:** React 18, Create React App 5, Redux, Jest, React Testing Library, Sass, headless Google Chrome, GitHub Pages

## Global Constraints

- Keep `Записатися` only in the top navigation and preserve its current booking URL and Redux behavior.
- Remove the hero booking call-to-action without changing the hero heading, description, background, dimensions, or alignment.
- Use hamburger navigation and the centered responsive logo through `1280px`; restore desktop navigation above `1280px`.
- Render the approved About copy as nine exact, ordered paragraphs.
- Use the existing single-column About treatment through `1280px`, with unchanged `600px` and `480px` typography rules.
- Preserve button artwork, colors, typography, service prices, dependencies, generated assets, and unrelated sections.

---

### Task 1: Add Failing Content And Responsive Regressions

**Files:**
- Create: `src/components/Header/Header.test.jsx`
- Create: `src/components/About/About.test.jsx`
- Create: `src/components/responsive-layout.test.js`

**Interfaces:**
- Consumes: `Header`, `Hero`, `About`, the shared Redux `store`, and the three existing SCSS files.
- Produces: focused regression coverage for CTA ownership, ordered About copy, and the `1280px` responsive contract.

- [ ] **Step 1: Add the CTA ownership regression**

Create `src/components/Header/Header.test.jsx`:

```jsx
import { render, within } from '@testing-library/react';
import { Provider } from 'react-redux';
import { store } from '../../reducers';
import Header from './Header';
import Hero from '../Hero/Hero';

test('keeps the booking call to action only in navigation', () => {
    const { container } = render(
        <Provider store={store}>
            <Header />
            <Hero />
        </Provider>
    );
    const header = container.querySelector('.header');
    const hero = container.querySelector('.hero');

    expect(header).not.toBeNull();
    expect(hero).not.toBeNull();
    expect(within(header).getAllByText('Записатися')).toHaveLength(1);
    expect(within(hero).queryByText('Записатися')).toBeNull();
});
```

- [ ] **Step 2: Add the exact About-copy regression**

Create `src/components/About/About.test.jsx`:

```jsx
import { render } from '@testing-library/react';
import About from './About';

const expectedParagraphs = [
    'Привіт!',
    'Ми довго думали, що написати в цьому розділі, але зрештою вирішили не вигадувати зайвого.',
    'З 1997 року ми пройшли довгий шлях. За цей час було багато всього: віскі, реклама, сотні різних ідей, справ і дрібниць. Але досвід навчив нас однієї простої речі: найважливіше в барбершопі — вміти добре стригти.',
    'Тому наш концепт простий: ми вміємо стригти, цінуємо свою справу і слухаємо тільки правильний саунд.',
    'Нам подобається, коли люди почуваються вільно, невимушено і просто залишаються собою. Це створює ту саму атмосферу, заради якої хочеться повертатися.',
    'Ми поважаємо тебе, твій час і твій особистий простір. І, звісно, розраховуємо на взаємну повагу.',
    'Ми не намагаємося бути наймоднішим, найдивнішим чи найособливішим місцем у місті. Ми просто робимо те, що вміємо найкраще.',
    'Тож заходь. Пострижися, послухай музику і почувайся як удома.',
    'Без зайвого пафосу. Просто хороший барбершоп.'
];

test('renders the approved About copy as ordered paragraphs', () => {
    const { container } = render(<About />);
    const paragraphs = [...container.querySelectorAll('.about__descr > p')].map(
        (paragraph) => paragraph.textContent
    );

    expect(paragraphs).toEqual(expectedParagraphs);
});
```

- [ ] **Step 3: Add the responsive breakpoint regression**

Create `src/components/responsive-layout.test.js`:

```js
import fs from 'fs';
import path from 'path';

const responsiveStyles = [
    'Header/header.scss',
    'Navbar/navbar.scss',
    'About/about.scss'
];

test.each(responsiveStyles)('%s uses the 1280px responsive breakpoint', (relativePath) => {
    const source = fs.readFileSync(path.join(__dirname, relativePath), 'utf8');

    expect(source).toMatch(/@media screen and \(max-width:\s*1280px\)/);
    expect(source).not.toMatch(/@media screen and \(max-width:\s*1024px\)/);
});
```

- [ ] **Step 4: Run the focused suite and verify RED**

Run:

```bash
CI=true npm test -- --watchAll=false --runTestsByPath src/components/Header/Header.test.jsx src/components/About/About.test.jsx src/components/responsive-layout.test.js
```

Expected: FAIL for three independent reasons: Hero still contains `Записатися`, About has no child paragraphs with the approved copy, and all three stylesheets still use `1024px`.

### Task 2: Implement The Approved UI Change

**Files:**
- Modify: `src/components/Hero/Hero.jsx:1-18`
- Modify: `src/components/About/About.jsx:18-31`
- Modify: `src/components/About/about.scss:41-49`
- Modify: `src/components/Header/header.scss:59`
- Modify: `src/components/Navbar/navbar.scss:104`

**Interfaces:**
- Consumes: the existing navigation booking link and current mobile/tablet layout rules.
- Produces: one navigation CTA, nine semantic About paragraphs, and synchronized responsive breakpoints; no new exports or runtime state.

- [ ] **Step 1: Remove the duplicate hero CTA**

In `src/components/Hero/Hero.jsx`, remove `Button` from the components import:

```jsx
import React from 'react';
import './hero.scss';
```

Remove the complete `hero__btn` anchor and its `Button`, leaving the description as the last child of `hero__wrapper`:

```jsx
                <p className="hero__descr">це поєднання старої школи, невимушеної атмосфери <br/> з
                    ретельно складеним саундтреком.</p>
```

- [ ] **Step 2: Replace the About description with exact paragraphs**

Replace the current `about__descr` paragraph in `src/components/About/About.jsx` with:

```jsx
                    <div className="about__descr">
                        <p>Привіт!</p>
                        <p>Ми довго думали, що написати в цьому розділі, але зрештою вирішили не вигадувати зайвого.</p>
                        <p>З 1997 року ми пройшли довгий шлях. За цей час було багато всього: віскі, реклама, сотні різних ідей, справ і дрібниць. Але досвід навчив нас однієї простої речі: найважливіше в барбершопі — вміти добре стригти.</p>
                        <p>Тому наш концепт простий: ми вміємо стригти, цінуємо свою справу і слухаємо тільки правильний саунд.</p>
                        <p>Нам подобається, коли люди почуваються вільно, невимушено і просто залишаються собою. Це створює ту саму атмосферу, заради якої хочеться повертатися.</p>
                        <p>Ми поважаємо тебе, твій час і твій особистий простір. І, звісно, розраховуємо на взаємну повагу.</p>
                        <p>Ми не намагаємося бути наймоднішим, найдивнішим чи найособливішим місцем у місті. Ми просто робимо те, що вміємо найкраще.</p>
                        <p>Тож заходь. Пострижися, послухай музику і почувайся як удома.</p>
                        <p>Без зайвого пафосу. Просто хороший барбершоп.</p>
                    </div>
```

- [ ] **Step 3: Add paragraph spacing and synchronize breakpoints**

In `src/components/About/about.scss`, extend `about__descr` and change its main media query:

```scss
    &__descr {
        margin-top: 1rem;

        & p + p {
            margin-top: 1.5rem;
        }
    }

    @media screen and (max-width: 1280px) {
```

Change only the existing `1024px` media queries in `src/components/Header/header.scss` and `src/components/Navbar/navbar.scss` to `1280px`.

- [ ] **Step 4: Run the focused suite and verify GREEN**

Run:

```bash
CI=true npm test -- --watchAll=false --runTestsByPath src/components/Header/Header.test.jsx src/components/About/About.test.jsx src/components/responsive-layout.test.js
```

Expected: all five parameterized/focused tests pass: one CTA test, one About test, and three stylesheet cases.

### Task 3: Verify Layout And Prepare Publication

**Files:**
- Verify: all files changed in Tasks 1 and 2
- Generate locally only: `build/`

**Interfaces:**
- Consumes: the implemented source, existing local diagnostic helper `../check-barbershop-mobile.mjs`, and the existing GitHub Pages deployment flow.
- Produces: a verified source commit ready for `client-branch` push and `gh-pages` deployment after explicit confirmation.

- [ ] **Step 1: Run complete automated verification**

Run:

```bash
CI=true npm test -- --watchAll=false
npm run build
git diff --check
```

Expected: eight total tests pass, the production build succeeds, and the diff check prints no errors. Existing non-failing Browserslist and watchman warnings are acceptable.

- [ ] **Step 2: Verify real responsive layout in Chrome**

Start the development server in a separate shell:

```bash
PORT=3001 HOST=127.0.0.1 BROWSER=none npm start
```

From the repository parent, run the existing diagnostic helper against the local page:

```bash
node ../check-barbershop-mobile.mjs 432 http://127.0.0.1:3001/barbershopRK/
node ../check-barbershop-mobile.mjs 1025 http://127.0.0.1:3001/barbershopRK/
node ../check-barbershop-mobile.mjs 1280 http://127.0.0.1:3001/barbershopRK/
node ../check-barbershop-mobile.mjs 1281 http://127.0.0.1:3001/barbershopRK/
```

Expected at `432`, `1025`, and `1280`: `.navbar__hamburger.display` is `block`, `.navbar__wrapper` is off-canvas while closed, and document `scrollWidth` equals `clientWidth`. Expected at `1281`: `.navbar__hamburger.display` is `none` and the desktop navigation remains within the viewport.

- [ ] **Step 3: Inspect the complete source change**

Run `git status --short --branch`, `git diff`, and `git log --oneline -10`. Confirm only the two new tests, responsive test, Hero/About production files, three SCSS files, and this implementation plan are pending. Do not stage `build/`, screenshots, temporary diagnostics, or cache files.

- [ ] **Step 4: Commit only after the message confirmation gate**

Propose `fix: improve responsive navigation and About copy`. After user confirmation, stage only the intended authored files, inspect `git diff --cached`, run `git diff --cached --check`, and create the commit.

- [ ] **Step 5: Publish only after explicit push/deploy confirmation**

After user confirmation, push `client-branch`, run `npm run deploy`, wait for the GitHub Pages build to report `built`, and verify the public page returns one `Записатися` CTA plus all nine About paragraphs.
