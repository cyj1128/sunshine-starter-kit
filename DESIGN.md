# Sunshine Starter Kit Design System

## 1. Atmosphere & Identity

Afterimage Press is a quiet monochrome archive. The signature is object-led discovery: a photographed artifact sits under controlled light, then opens into layered records that feel preserved rather than decorated.

## 2. Color

### Palette

| Role | Token | Light | Dark | Usage |
|------|-------|-------|------|-------|
| Background | `colors.bg` | n/a | `#0E0D0B` | Page background |
| Surface | `colors.surface` | n/a | `#171511` | Archive panels and stages |
| Paper | `colors.paper` | n/a | `#E8DFCF` | Primary text and active paper highlights |
| Ink | `colors.ink` | n/a | `#27231B` | Dark text on paper surfaces |
| Muted | `colors.muted` | n/a | `#9C927F` | Captions and metadata |
| Line | `colors.line` | n/a | `rgba(232,223,207,0.22)` | Dividers, focus rings, outlines |
| Overlay | `colors.overlay` | n/a | `rgba(8,7,6,0.72)` | Video and image overlays |

### Rules

- Stay monochrome and material-led; active states use paper-toned light rather than saturated accent color.
- New colors must be added to `src/data/afterimage/designTokens.json` before use.

## 3. Typography

### Scale

| Level | Size | Weight | Line Height | Tracking | Usage |
|-------|------|--------|-------------|----------|-------|
| Display | `clamp(2.6rem, 5vw, 5.8rem)` | 400 | 0.9-0.98 | -0.04em | Main archive statements |
| H1 | `clamp(2.2rem, 4.6vw, 3.8rem)` | 400 | 0.96 | -0.03em | Archive screen title |
| Body | `0.88rem-1rem` | 400 | 1.6-1.75 | 0 | Descriptions |
| Metadata | `0.64rem` | 500 | 1.4 | 0.09em | Labels, counters, status |

### Font Stack

- Display: `var(--font-display, "Cormorant Garamond", Georgia, serif)`
- Body: `var(--font-body, "IBM Plex Sans", "Helvetica Neue", sans-serif)`
- Mono: `var(--font-mono, "IBM Plex Mono", ui-monospace, monospace)`

### Rules

- Editorial serif owns large statements; mono text is reserved for archive metadata.
- Visible labels remain short and scannable.

## 4. Spacing & Layout

### Base Unit

All spacing derives from a 4px base.

| Token | Value | Usage |
|-------|-------|-------|
| `space-1` | 4px | Hairline offsets |
| `space-2` | 8px | Tight inline groups |
| `space-3` | 12px | Metadata gaps |
| `space-4` | 16px | Small panel padding |
| `space-6` | 24px | Standard padding |
| `space-8` | 32px | Section rhythm |
| `space-12` | 48px | Major vertical rhythm |

### Grid

- Max content width: `layout.maxWidth` (`1280px`)
- Media stages use stable `aspect-ratio` frames to avoid layout shift.
- Mobile collapses controls below media while preserving the artifact as the first visual.

### Rules

- Fixed-format media requires explicit dimensions or aspect-ratio containers.
- Avoid nested cards; frame only the artifact and functional panels.

## 5. Components

### Object Entry

- **Structure**: semantic page header plus one large artifact button.
- **Variants**: briefcase entry.
- **Spacing**: `space-4`, `space-6`, `space-8`.
- **States**: default, hover, active, focus.
- **Accessibility**: real button/link target with explicit Korean aria-label.
- **Motion**: transform, opacity, and filter only.

### Archive Video Gate

- **Structure**: full-viewport video stage with skip action.
- **Variants**: auto-playing transition, reduced fallback via skip/error.
- **Spacing**: full-bleed media with metadata overlay.
- **States**: playing, ended, error.
- **Accessibility**: video is muted and labeled; skip button is keyboard reachable.
- **Motion**: fade-through between video and archive page.

### Document Hotspot

- **Structure**: absolutely positioned focusable hotspots over the opened briefcase image plus metadata readout.
- **Variants**: stacked document, folder, loose note, sealed sheet.
- **States**: default, hover, focus, active.
- **Accessibility**: each document is a button with aria-label and visible focus.
- **Motion**: paper highlight uses opacity, transform, and box-shadow.

### Map Record Hotspot

- **Structure**: tight invisible button targets over printed map record markers.
- **Variants**: numbered coast records.
- **States**: default and hover remain visually unboxed; activation is indicated by the pointer cursor and the record detail panel. Keyboard focus uses a small hairline outline.
- **Accessibility**: each record marker is a button with aria-label and aria-pressed state.
- **Motion**: no layout motion on the map itself; record detail changes carry the interaction feedback.

### Record Detail Panel

- **Structure**: square archival panel opened from a record marker or record tile, with a square image bay, title, one-line body, index metadata, and previous/next/close controls.
- **Variants**: Unknown Coast records 01-04.
- **States**: open, adjacent navigation, close, keyboard escape.
- **Accessibility**: dialog role with labelled heading; close and navigation are keyboard reachable.
- **Motion**: panel appears without layout motion; the map remains visually stable underneath.

## 6. Motion & Interaction

### Timing

| Type | Duration | Easing | Usage |
|------|----------|--------|-------|
| Hover | `durations.hover` (`180ms`) | `easing.soft` | Object/document response |
| Press | `durations.press` (`120ms`) | `easing.soft` | Button press |
| Reveal | `durations.modalIn` (`260ms`) | `easing.physical` | Archive screen reveal |

### Rules

- Animate only `transform`, `opacity`, and `filter`.
- Hover interactions must have matching keyboard focus states.
- `prefers-reduced-motion` keeps controls usable without relying on animation.

## 7. Depth & Surface

### Strategy

Mixed: photographed material carries most depth; UI adds thin lines, paper-toned glow, and restrained object shadows.

| Level | Token | Usage |
|-------|-------|-------|
| Object | `shadows.object` | Main artifact frame |
| Paper | `shadows.paper` | Active document highlight |
| Modal | `shadows.modal` | Reader overlays |

### Rules

- The artifact image remains the dominant surface.
- Highlights must reveal documents without flattening the photograph.
