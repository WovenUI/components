# Changelog

All notable changes to `@wovenui/components` are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.4.4] - 2026-12-08

### Fixed

- `wu-avatar` `data-status="away"`: the presence fill and edge use the `text-warning` token, so the marker reaches 3:1 against the surface (WCAG 1.4.11).
- `wu-table` sort button: the unsorted arrow is `text-muted` mixed toward transparent (90% light, 80% dark) instead of `text-subtle`, about 4.5:1 on the surface in both themes (WCAG 1.4.11). The arrows are 7px by 10.5px, sorted arrows to scale.
- `wu-data-table`: sort arrows come from `wu-table`, the same size as the plain table, instead of a larger copy.
- `wu-segmented`: fits its container on narrow screens. The control is never wider than its parent, labels wrap onto more lines and the height grows from the control height (WCAG 1.4.10). The tray corner is `radius-lg`, so the thumb corner is 8px.
- Toasts: `danger` toasts stay until dismissed by default, from `toast()` and from markup without `data-duration` (WCAG 2.2.1). Other variants keep the 5000 ms default.

### Documentation

- Modal and drawer: a scrolling body with no focusable control takes `tabindex="0"`, `role="region"` and a label, so keyboard users can focus and scroll it (WCAG 2.1.1).
- `text-subtle` is decorative only: it is below 4.5:1 on surfaces and is not used for text that carries meaning.

## [1.4.3] - 2026-12-06

### Added

- `wu-field-message` `warning`: warning text with a triangle marker and an exclamation mark.
- `wu-table` `stacked`: below the `sm` breakpoint each body row is a card and each cell a line. New parts `wu-table-label` (the column name, shown only in stacked rows) and `wu-table-actions` (row action buttons, moved to the card's first line).
- `wu-table` part `wu-table-empty`: a muted dash for a cell with no value. In `stacked` rows a cell holding only it and its label hides; the table layout still shows the dash.

### Changed

- `sass` and `sass-embedded` are both optional peer dependencies (`>=1.79.0 <2`): install either one. The README install line uses `sass-embedded`.

### Fixed

- `wu-badge` `solid` without a role: the fill and text follow the theme (`text-regular` on `text-inverted`), the inverse of the page; it was a fixed gray in both themes.
- `wu-accordion` and `wu-sidebar`: the `@supports` test for the animated open lists `selector(::details-content)` first, so CSS pipelines that parse the reversed order (Next.js with webpack) build again.
- `wu-table`: a `sm` input, select or textarea in a cell, such as an inline editor, keeps the row height, and its focus ring draws inside its edge so a clipping cell no longer cuts it.
- `wu-segmented` `animated`: in a group of checkboxes, every checked segment shows the raised look. The sliding thumb follows a checked radio only; before, it sat on one checked checkbox and the others looked unselected.

## [1.4.2] - 2026-12-05

### Added

- `wu-segmented` `fit`: each segment is as wide as its label. Equal widths stay the default.

### Changed

- `wu-badge`: regular font weight.
- `wu-field`: the `live` modifier is renamed `reserve-space`; markup using `live` must switch.
- `wu-segmented` `animated`: the thumb is anchored on the checked segment, so it fits equal and `fit` segments at any count. Without anchor positioning there is no thumb and the checked segment keeps its own raised look.

### Fixed

- `wu-breadcrumb-link` on a `button`: an action crumb no longer takes the core button height, padding or fill, and looks like a link crumb.

## [1.4.1] - 2026-12-03

### Changed

- `wu-modal` `full`: an 8px gap on all sides and the `radius-lg` corner, so it opens as a sheet. It filled the viewport with no radius or margin.

## [1.4.0] - 2026-12-03

Requires `@wovenui/core` 2.5.0 or later.

### Changed

- Edges: fields share the soft button edge at rest and on hover. Inside `wu-field`, `wu-field-row` and `wu-field-group`, fields and the plain buttons beside them take the hard edge; a `wu-toolbar` stays soft, and a form in a dialog or popover stays hard.
- Neutral hover, open and pressed fills share one gray: `text-regular` over the control's own surface at 4%, 8% and 12%. They are stronger under `data-contrast="high"` and show in forced colors. Table row hover is 4%, or 8% in striped tables. Interactive role tags keep their tint on hover.
- Focus: one ring at offset 0 on every standalone control, inside the edge for rows in clipped containers. `--wu-border-focus-offset` no longer moves kit rings. Brand and danger fills, the current page and checked controls show a thin line inside the ring.
- `wu-segmented`: borderless tray with a raised thumb, no tint or brand ring.
- `wu-btn-group`: a pressed toggle is a gray fill with regular text, unpressed toggles are muted, and one line parts two neighbors.
- `wu-btn`: no block padding; a disabled button keeps its edge while the fill and content fade.
- `wu-select` draws the caret chevron; `--wu-select--ArrowColor` defaults to the text color.
- `wu-toolbar`: input groups size to their content; `boxed` takes a 4% text tint, 12px corners, 3px padding and a lighter segmented tray; the separator is 2px.
- Section lines are 2px: `wu-divider`, and `divided` on `wu-page-header` and `wu-form-actions`.
- Shadows: cards, overlays and raised thumbs share one five-level scale, tuned for light and dark, with a lighter top edge in dark. Link card hover uses `border-strong`. `wu-drawer` `bottom` casts its shadow upward, and `wu-toast-region` leaves room for toast shadows.
- `wu-tag` remove and `wu-input-clear`: thinner cross, 8% hover fill, even gaps.

### Fixed

- A hidden `wu-sidebar-list`, input prefix or input suffix stays hidden.
- `wu-input-clear` no longer stretches to the field height, and focusing it no longer rings the whole field.
- A `wu-select` in `wu-input-group` has square inner corners, and the small and affix select arrow sits at the control padding.
- The animated segmented thumb keeps the system highlight in forced colors, and the toolbar separator shows there.

## [1.3.0] - 2026-11-18

Requires `@wovenui/core` 2.5.0 or later.

### Changed

- `wu-code-block` takes its default font from the core `--wu-font-family-mono` token; `--wu-code-block--FontFamily` still overrides it.

## [1.2.0] - 2026-11-12

Requires `@wovenui/core` 2.4.0 or later.

### Added

- `wu-field-row`: a row of fields that wrap and share a size (`sm`, `lg`), with `--wu-field-row--MinWidth`.
- `wu-field-label-row` (label and a help button at the inline end) and `wu-field-help`, the small round help button.
- `wu-field` modifier `live`: reserves one message line, and the error replaces the hint while the control is invalid.
- `wu-field-label` modifier `visually-hidden`: hides the text and keeps its line, for a control in a row of labeled ones.
- The legend of a `wu-field-group` gets the required marker when a required control sits in the group outside a `wu-field`.
- File input styling: `wu-input` with `type="file"` draws the field edge, hover and focus ring around the browser's file button.
- `wu-modal` modifier `full`: fills the viewport with no radius or margin; the header and footer stay and the body scrolls.
- `wu-tag` role colors `brand`, `success`, `danger`, `warning` and `info` for status words.
- A toast slides in once; moving the region into or out of a dialog does not replay the entrance.

### Changed

- Plain buttons, tags and the `wu-segmented` segments use the `border-strong` edge.
- Fields take 14 px type at `md`, 12 px at `sm` and 16 px at `lg` (input, textarea, select).
- The checked segment of `wu-segmented` takes the button group pressed look: selected tint, brand text and an inner brand ring.
- Inputs and selects size to their content in `wu-toolbar` and `wu-pagination`, up to 16rem.
- `wu-pagination` `sm` and `lg` reach the page size select and the total text.
- Checkbox, radio and toggle text follow the input sizes, and take the size of a `wu-field-row`.
- `wu-avatar-group` overlaps avatars by a fifth of their size and draws the ring in the page background (`bg-base`); set `--wu-avatar--RingColor` on a card.
- The panel of `wu-tabs` `card` is framed and takes the surface background.
- Toasts render as a plain column; the scaled stack that fanned out on hover is removed.
- `toast()` moves the region into the topmost open modal dialog, so its toasts stay clickable and announced, and moves it back when the dialog closes.
- Modal, drawer, dropdown and popover rest at `scale: none` and `translate: none`.
- Modal and drawer examples recommend `closedby="closerequest"` for dialogs that hold a form, and the docs note that a menu, popover or toast used in a modal must be inside the dialog element.
- `wu-badge` is documented as the count pill; `wu-tag` is the word chip.
- Close buttons keep a square hit area.
- The pressed check of `wu-tag` uses the shared check mark of the kit.
- Autofilled fields keep the surface background, including invalid ones.

## [1.1.0] - 2026-11-11

Requires `@wovenui/core` 2.3.0.

### Added

- Drawer size modifiers `sm` (18rem) and `lg` (32rem) for side drawers; the default stays 24rem.

### Changed

- The status dot, the avatar offline ring, timeline markers and the breadcrumb underline use `border-control`, so they keep 3:1 contrast.
- Button, tag and card hover edges use `border-control`, one step stronger than their `border-regular` resting edge.

### Fixed

- The checked segment of `wu-segmented` uses `bg-raised` (was `bg-surface`), so it stands out from the track in dark theme.
- The warning fill of `wu-progress`, `wu-progress-circle` and the `wu-timeline-item` marker uses `text-warning`, so it keeps 3:1 contrast against its track and the page in light theme (was 1.11 to 1.63:1).
- The `wu-autocomplete-empty` message is a live region (`role="status"`, set by the script and shown in the example markup), so screen readers announce "No matches".

## [1.0.0] - 2026-11-08

First release.

### Added

- HTML and CSS components with `wu-` classes, built on the `@wovenui/core` design tokens and themes (light, dark, high contrast and inverse).
- Buttons, cards, forms, tables, modals, drawers, dropdowns, tabs, toasts, alerts, navigation and more, grouped on the [components page](https://wovenui.com/components/docs/).
- Native HTML behavior: modals and drawers as `<dialog>` elements, dropdowns and popovers on the `popover` attribute, accordions as `<details>` elements.
- Right-to-left support through logical properties, with no separate build.
- An optional script with no dependencies for tabs, toasts, autocomplete, data table sorting, table row selection and the input clear button.
- SCSS entries to compile the full kit or load one component at a time.
