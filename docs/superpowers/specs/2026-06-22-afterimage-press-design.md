# AFTERIMAGE PRESS Website Design

## Objective

Replace the existing LUNAR HOTEL experience with a single-page institutional publishing website for AFTERIMAGE PRESS. The result should feel like a rare publication and an archival institution, not a portfolio, storefront, or technology product.

## Scope

- Build one complete responsive home page.
- Represent ISSUE, ARCHIVE, JOURNAL, and ABOUT as navigable sections on that page.
- Remove all LUNAR HOTEL-specific pages, components, stories, effects, content, and theme files.
- Preserve the starter kit's general MUI, Storybook, documentation, and rule infrastructure.
- Update the browser title, description, language, and favicon treatment for AFTERIMAGE PRESS.

## Creative Direction

The chosen direction is **Institutional Archive**: restrained editorial typography, documentary imagery, record numbers, hairline rules, asymmetric grids, and substantial negative space.

The visual system uses off-white paper (`#F4F4F1`), near-black ink (`#0A0A0A`), dark and medium grays, and warm gray (`#B6B2AA`) only as a quiet accent. Display text uses an elegant editorial serif; metadata and body copy use a compact neutral sans serif. Rounded cards, bright accents, product-style calls to action, glass effects, and decorative gradients are excluded.

Images behave as evidence. Each image is desaturated, assigned an archive identifier, and paired with a concise factual caption. Remote image failure must leave a composed neutral placeholder rather than a broken layout.

## Page Structure

1. **Header**: fixed institutional wordmark, collection designation, section links, and a compact menu treatment on small screens.
2. **Hero**: the tagline at monumental scale, a vertical evidence image, issue metadata, and an understated scroll cue.
3. **Featured Issue**: Issue 001, LAST SUMMER, presented as an editorial spread with description, year, record number, and collected fragments.
4. **Latest Archive**: a browsable record index spanning Places, Conversations, Memories, Signals, Notes, and Images. It should read as a finding aid rather than a product grid.
5. **Selected Fragments**: an asymmetric sequence of photographs, quotations, captions, and field notes.
6. **Journal**: compact research notes and essays arranged as dated records.
7. **About / Closing Record**: a minimal institutional statement and the final line of the publication.
8. **Footer**: publishing details, collection status, and archival metadata.

## Component Boundaries

- `AfterimagePressPage` owns page composition and section order.
- Section components own their own content presentation and responsive behavior.
- A small shared reveal primitive handles restrained viewport entrances and reduced-motion behavior.
- Repeated archive records are rendered from local structured data rather than duplicated markup.
- The dedicated AFTERIMAGE theme owns palette, typography, global component defaults, and layout tokens.

No generic component library will be introduced. Components remain specific to this page unless genuine reuse emerges within the implementation.

## Interaction

- Header links scroll to semantic section anchors.
- Images reveal through a slow opacity and mask transition as they enter the viewport.
- Archive rows expose supporting metadata through subtle typographic and tonal changes.
- Motion remains restrained and supports `prefers-reduced-motion`.
- Keyboard focus is clearly visible, semantic landmarks are used, and image alternatives describe archival subject matter.

## Responsive Behavior

Desktop layouts use a twelve-column editorial grid with controlled asymmetry. Tablet layouts retain hierarchy while reducing offsets. Mobile layouts collapse into one reading column, keep metadata legible, avoid horizontal overflow, and replace the desktop navigation with a compact accessible treatment.

## Error Handling

The page contains no network-dependent application state. Image elements provide a styled fallback on load failure. Navigation remains usable without animation support. Content remains readable if custom web fonts are unavailable.

## Verification

- Run ESLint and the production Vite build.
- Confirm there are no remaining imports or references to LUNAR HOTEL.
- Verify desktop and mobile layouts in a browser.
- Check anchor navigation, keyboard focus, image fallbacks, and reduced-motion behavior.
- Confirm Storybook still builds after LUNAR-specific stories are removed.

## Out of Scope

- Separate route-level ISSUE, ARCHIVE, JOURNAL, or ABOUT pages.
- CMS integration, search, filtering, authentication, or commerce.
- Audio, video, WebGL, cursor trails, or dramatic scroll choreography.
