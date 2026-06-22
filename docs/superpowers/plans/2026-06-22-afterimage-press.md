# AFTERIMAGE PRESS Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the existing LUNAR HOTEL landing with a complete, responsive AFTERIMAGE PRESS institutional archive page.

**Architecture:** A page-specific MUI template composes semantic editorial sections from local structured data. A dedicated MUI theme owns the brand tokens, while restrained CSS and Framer Motion viewport transitions provide progressive image and text reveals with reduced-motion support.

**Tech Stack:** React 19, MUI 7, React Router 7, Framer Motion 12, Vite 7, Vitest 4, Storybook 10

---

### Task 1: Define the page contract with a failing test

**Files:**
- Create: `src/components/templates/AfterimagePressPage.test.jsx`
- Create: `src/components/templates/AfterimagePressPage.jsx`
- Create: `src/components/templates/afterimageContent.js`

- [ ] **Step 1: Write the failing semantic rendering test**

```jsx
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import AfterimagePressPage from './AfterimagePressPage';

describe('AfterimagePressPage', () => {
  it('renders the institution and every navigable archive section', () => {
    const html = renderToStaticMarkup(<AfterimagePressPage />);
    expect(html).toContain('AFTERIMAGE PRESS');
    expect(html).toContain('A Publishing House for Things That No Longer Exist.');
    ['issue', 'archive', 'journal', 'about'].forEach((id) => {
      expect(html).toContain(`id="${id}"`);
      expect(html).toContain(`href="#${id}"`);
    });
  });
});
```

- [ ] **Step 2: Run the test and verify RED**

Run: `pnpm exec vitest run src/components/templates/AfterimagePressPage.test.jsx`
Expected: FAIL because `AfterimagePressPage.jsx` does not exist.

- [ ] **Step 3: Implement structured content and semantic page composition**

Create local arrays for archive records, fragments, and journal entries in `afterimageContent.js`. Build `AfterimagePressPage` with semantic header, main, sections, figures, headings, captions, anchor links, and footer. Use MUI primitives, a twelve-column desktop grid, and a one-column mobile reading flow.

- [ ] **Step 4: Run the test and verify GREEN**

Run: `pnpm exec vitest run src/components/templates/AfterimagePressPage.test.jsx`
Expected: 1 test passes.

### Task 2: Add the brand theme and application shell

**Files:**
- Create: `src/styles/themes/afterimage.js`
- Create: `src/styles/themes/afterimage.test.js`
- Modify: `src/styles/themes/index.js`
- Modify: `src/App.jsx`
- Modify: `src/index.css`
- Modify: `index.html`

- [ ] **Step 1: Write the failing theme token test**

```js
import { describe, expect, it } from 'vitest';
import afterimageTheme from './afterimage';

describe('afterimageTheme', () => {
  it('exposes the approved archival palette and square geometry', () => {
    expect(afterimageTheme.palette.background.default).toBe('#F4F4F1');
    expect(afterimageTheme.palette.text.primary).toBe('#0A0A0A');
    expect(afterimageTheme.shape.borderRadius).toBe(0);
  });
});
```

- [ ] **Step 2: Run the test and verify RED**

Run: `pnpm exec vitest run src/styles/themes/afterimage.test.js`
Expected: FAIL because `afterimage.js` does not exist.

- [ ] **Step 3: Implement and wire the theme**

Create the approved monochrome palette, editorial serif and neutral sans stacks, fluid heading scale, zero-radius geometry, visible focus styling, and baseline overrides. Export it through the theme registry and render `AfterimagePressPage` from the root route. Update global scroll/reduced-motion rules and brand metadata.

- [ ] **Step 4: Run the test and verify GREEN**

Run: `pnpm exec vitest run src/styles/themes/afterimage.test.js`
Expected: 1 test passes.

### Task 3: Synchronize Storybook and remove LUNAR HOTEL

**Files:**
- Create: `src/components/templates/AfterimagePressPage.stories.jsx`
- Delete: `src/components/templates/Lunar*.jsx`
- Delete: `src/components/card/RoomCard.jsx`
- Delete: `src/components/card/RoomCard.stories.jsx`
- Delete: `src/components/dynamic-color/StarfieldScroll.jsx`
- Delete: `src/components/dynamic-color/StarfieldScroll.stories.jsx`
- Delete: `src/components/motion/ConstellationCursor.jsx`
- Delete: `src/components/motion/ConstellationCursor.stories.jsx`
- Delete: `src/components/scroll/ParallaxLayer.jsx`
- Delete: `src/components/scroll/ParallaxLayer.stories.jsx`
- Delete: `src/styles/themes/lunar.js`
- Modify: `.claude/skills/component-work/resources/components.md`
- Modify: `.agents/skills/component-work/resources/components.md`

- [ ] **Step 1: Add a full-page Storybook story**

Export a `Page/AfterimagePress` story using `AfterimagePressPage`, `ThemeProvider`, `CssBaseline`, and the AFTERIMAGE theme with a fullscreen layout.

- [ ] **Step 2: Remove every LUNAR-specific implementation and story**

Delete only files identified by the dependency scan as part of the LUNAR HOTEL experience.

- [ ] **Step 3: Update the component registry**

Replace the LUNAR template entries with AFTERIMAGE page, content data, and reveal behavior documentation. Keep the starter kit's documented-but-unimplemented generic entries unchanged.

- [ ] **Step 4: Prove the old brand is gone**

Run: `grep -RInE 'LUNAR HOTEL|LunarHotel|lunarTheme|RoomCard|StarfieldScroll|ConstellationCursor|ParallaxLayer' src .claude/skills/component-work/resources/components.md .agents/skills/component-work/resources/components.md`
Expected: no output.

### Task 4: Verify the complete experience

**Files:**
- Modify only files implicated by verification failures.

- [ ] **Step 1: Run automated checks**

Run: `pnpm exec vitest run`
Expected: all tests pass.

Run: `pnpm lint`
Expected: exit 0.

Run: `pnpm build`
Expected: exit 0.

Run: `pnpm build-storybook`
Expected: exit 0.

- [ ] **Step 2: Run browser verification**

Start Vite, inspect desktop and mobile widths, exercise all section links, and confirm no overflow, broken images, console errors, or illegible focus states.

- [ ] **Step 3: Review scope and diff**

Run: `git diff --check`
Expected: no whitespace errors. Confirm unrelated `.gitignore`, project skill, and project-planning changes remain untouched.
