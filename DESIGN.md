# AFTERIMAGE PRESS Design System

## 1. Atmosphere & Identity

AFTERIMAGE PRESS feels like a quiet preservation institution whose website has been assembled from a printed exhibition catalogue, a reading-room desk, and an archival finding aid. The signature is **uneven publication rhythm**: some sections are almost empty, some are dense with records, some are only image and caption, and each transition feels like discovering another page rather than scrolling through a landing page.

## 2. Color

### Palette

| Role | Token | Light | Dark | Usage |
|------|-------|-------|------|-------|
| Surface/primary | `--aip-paper` | `#F4F1EA` | `#0B0A08` | Main printed paper canvas |
| Surface/secondary | `--aip-paper-aged` | `#E8E2D6` | `#161411` | Inset archive surfaces |
| Surface/elevated | `--aip-paper-warm` | `#D8D0C2` | `#211E19` | Drawers, labels, selected records |
| Text/primary | `--aip-ink` | `#0B0A08` | `#F4F1EA` | Headlines, body |
| Text/secondary | `--aip-ash` | `#5C5850` | `#BDB6A8` | Captions, notes |
| Text/tertiary | `--aip-dust` | `#8F887B` | `#8F887B` | Faint metadata |
| Border/default | `--aip-rule` | `#1E1B17` | `#D8D0C2` | Structural hairlines |
| Border/subtle | `--aip-rule-faint` | `rgba(30, 27, 23, 0.16)` | `rgba(244, 241, 234, 0.18)` | Quiet separators |
| Accent/primary | `--aip-stamp` | `#8A8172` | `#C7BCA8` | Stamps, recovered status, focus |
| Status/restricted | `--aip-restricted` | `#2C2924` | `#E8E2D6` | Restricted records |

### Rules

- Warm black, paper white, ash gray, and dust gray make up nearly all visible color.
- Beige and warm gray appear only as aged paper, stamp, or preservation-state cues.
- No saturated UI color, no decorative gradients, no product-style accent system.

## 3. Typography

### Scale

| Level | Size | Weight | Line Height | Tracking | Usage |
|-------|------|--------|-------------|----------|-------|
| Display | `clamp(4.4rem, 15vw, 15rem)` | 300 | 0.82 | 0 | Monumental editorial statements |
| H1 | `clamp(3rem, 8vw, 8.5rem)` | 300 | 0.9 | 0 | Page and issue titles |
| H2 | `clamp(2.1rem, 5vw, 5.5rem)` | 300 | 0.95 | 0 | Section titles |
| H3 | `clamp(1.5rem, 3vw, 2.8rem)` | 400 | 1.05 | 0 | Record titles |
| Body/lg | `1.18rem` | 400 | 1.72 | 0 | Leads, editorial notes |
| Body | `1rem` | 400 | 1.72 | 0 | Paragraphs |
| Body/sm | `0.875rem` | 400 | 1.55 | 0 | Secondary text |
| Caption | `0.72rem` | 500 | 1.45 | 0.08em | Labels and metadata |
| Micro | `0.625rem` | 500 | 1.35 | 0.11em | Archive IDs, cursor labels |

### Font Stack

- Display/serif: `"Cormorant Garamond", "Times New Roman", serif`
- Body/UI: `"IBM Plex Sans", "Helvetica Neue", Arial, sans-serif`
- Mono/meta: `"IBM Plex Mono", "SFMono-Regular", Consolas, monospace`

### Rules

- Typography is the interface: controls are mostly text, rules, and metadata.
- Large type can feel fragile; small type must stay legible and tabular.
- Letter spacing stays `0` for body text and Korean. Tracking is reserved for uppercase metadata.

## 4. Spacing & Layout

### Base Unit

All spacing derives from a 4px base.

| Token | Value | Usage |
|-------|-------|-------|
| `--space-1` | `4px` | Hairline offsets |
| `--space-2` | `8px` | Label gaps |
| `--space-3` | `12px` | Tight metadata groups |
| `--space-4` | `16px` | Mobile padding |
| `--space-6` | `24px` | Default cluster gap |
| `--space-8` | `32px` | Archive row padding |
| `--space-12` | `48px` | Major internal spacing |
| `--space-16` | `64px` | Section breathing room |
| `--space-24` | `96px` | Publication page breaks |
| `--space-32` | `128px` | Large negative space |

### Grid

- Max content width: `1680px`.
- Desktop: 12-column editorial grid with intentionally changing spans.
- Tablet: 6-column grid with preserved asymmetry where possible.
- Mobile: one reading column with strong section breaks and no horizontal overflow.

### Rules

- Empty space is content. Some sections intentionally leave 60-70% of the viewport quiet.
- Repetition is avoided: no repeated landing-page card grids.
- Images use stable aspect ratios and square corners.

## 5. Components

### Institutional Header
- **Structure**: sticky header with wordmark, collection status, section links.
- **States**: default, hover underline, active text shift, focus outline.
- **Accessibility**: semantic `header` and `nav`; touch targets at least 44px.
- **Motion**: none beyond opacity/color transitions.

### Archive Record
- **Structure**: button-like row with archive ID, classification, title, condition, source.
- **States**: default, hover reveals faint note, active opens drawer, focus outline, restricted tonal state.
- **Accessibility**: real `button`; expanded state reflected with `aria-expanded`.
- **Motion**: drawer opens with opacity and transform only.

### Archive Drawer
- **Structure**: fixed side panel on desktop, full-width bottom sheet on mobile.
- **States**: open, closing, empty.
- **Accessibility**: dialog semantics, close button, escape not custom-managed for now.
- **Motion**: slides like a physical flat file drawer.

### Plate Figure
- **Structure**: image, archive label, caption, condition metadata.
- **States**: hover reveals inspection label; focusable when opening larger view.
- **Accessibility**: descriptive alt text; no image-only controls.
- **Motion**: slow opacity and mask reveal.

### Opening Issue Cover
- **Structure**: black archive field with a single centered vertical paper cover; cover contains top imprint metadata, one framed grayscale road image, issue title, collection metadata, and subject taxonomy.
- **States**: first viewport default, focusable navigation above, scroll continues into the collection index.
- **Accessibility**: semantic first section with a descriptive image alt and readable metadata order in the DOM.
- **Motion**: cover image develops quietly with the existing `afterimage-image-develop` treatment.

### Footnote
- **Structure**: numbered microtext attached to sections.
- **States**: scroll reveal, hover darkens rule.
- **Accessibility**: readable text, no hidden essential content.
- **Motion**: subtle fade/translate.

## 6. Motion & Interaction

### Timing

| Type | Duration | Easing | Usage |
|------|----------|--------|-------|
| Micro | `140ms` | `ease-out` | Link, record hover |
| Standard | `280ms` | `ease-in-out` | Drawer open/close |
| Emphasis | `900ms` | `cubic-bezier(0.16, 1, 0.3, 1)` | Image development, section reveal |

### Rules

- Scroll is exploration; section entries are quiet discoveries.
- Click is record reading; archive rows open detail drawers.
- Hover is hidden record discovery; labels and captions can surface additional meaning.
- Custom cursor labels use `READ`, `OPEN`, `INSPECT`, `COLLECT`, `ARCHIVE`, and `VIEW`.
- Respect `prefers-reduced-motion`; no essential meaning depends on animation.

## 7. Depth & Surface

### Strategy

Mixed, but paper-first: hairline rules, tonal shifts, and very light print texture carry depth. Shadows are used only for the archive drawer and must be broad and low contrast.

| Level | Treatment | Usage |
|-------|-----------|-------|
| 0 | Text on paper | Default sections |
| 1 | `1px` hairline | Editorial dividers |
| 2 | Tonal paper shift | Records, notes |
| 3 | Inset paper texture | Large archive panels |
| 4 | Soft drawer shadow | Open archive drawer only |

Texture comes from subtle grain, dust, scan marks, and compression-like noise. It should be felt before it is noticed.
