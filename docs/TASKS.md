# Project tasks

- [x] Locate the GitHub project and inspect its main and Wonder export branches. The homepage is on PR #1.
- [x] Audit the exported visual values, bundled assets and interaction patterns.
- [x] Centralize reusable values in CSS tokens and retain the existing homepage components.
- [x] Create the project instructions, product requirements, design audit and screen specification.
- [x] Run the homepage locally, run lint and build, and pass the browser suite covering 320, 390, 480 and 1024 px and core interactions.
- [ ] Open the approved Wonder artboards directly and confirm token provenance, states and responsive behavior.
- [ ] Compare the implementation against direct Wonder captures, resolve discrepancies and record the approved dimensions.

## Open evidence

The GitHub export identifies both Wonder artboards and reports a previous comparison at 390 px. The checkout and PR do not supply an artboard link, inspectable design file, or approved screenshots. The export can establish regression parity. Direct artboard fidelity remains pending.

## Visual regression results

Full-page Chromium PNGs were identical before and after the token refactor at 320 × 844, 390 × 844, 480 × 844, 1024 × 844 and 1440 × 900. The baseline was built from the unchanged PR head `0a8bceb`. Captures were made after fonts loaded with device scale factor 1. All images loaded and the page fit horizontally at every size.

## Aktivitas

- [x] Connect the Aktivitas bottom tab to a dedicated route.
- [x] Implement the search, filters, sorting, two-column collection and original illustrations from the uploaded Wonder export.
- [x] Verify route history, reload, responsive layout, image loading, search, filters, sorting, favorites and play instructions in Chromium.
- [x] Run lint and the production build and capture mobile and desktop screenshots.

The 390 px Wonder export is the visual baseline for this screen. Its handset chrome is represented by browser safe areas. The implementation opens with all filters cleared to expose the four reference cards and accurately indicate the active filters. There is no separate approved desktop frame in the export.

## Transisi kartu Beranda

- [x] Animate “Ide lain” as a card placed to the right and down, progressively uncovering the next idea beneath it.
- [x] Verify that keyboard focus stays on the control and that reduced motion switches the card immediately.

## Detail aktivitas

- [x] Connect catalog cards to dedicated detail routes with shared favorites, browser history, and an unknown-activity state.
- [x] Recreate the Piknik detail, completion sheet, and optional memory editor from the supplied Wonder prototype.
- [x] Verify short and complete drags, keyboard activation, skipping the editor, and saving and reopening notes, photos, and drawings locally.
- [x] Capture mobile and desktop detail screenshots plus completion and editor states. Run lint, type checks, production build, and browser tests.

The supplied export shows Piknik on a 390 px frame. The other catalog activities use the same layout with their own copy and existing illustrations. Browser safe-area insets replace the handset chrome. Memory persistence is local to the browser.

- [x] Connect all six Beranda suggestions to their corresponding detail pages and verify returning to the same card.

- [x] Celebrate completed play after saving a memory or choosing “Nanti saja.” Verify both paths and reduced motion.

- [x] Return to Beranda when the parent dismisses the celebration after saving or skipping a memory.

- [x] Open Beranda with no selected energy, all times and ages, and themed dropdowns in supporting browsers.

- [x] Add six activities across the energy categories to Beranda and the catalog, with materials, play instructions, benefits and safety notes.

- [x] Center the activity illustration on the memory cover when no photo is attached.

- [x] Add portrait photo framing, gallery and camera choices, and twelve stamps that persist on the saved cover.

- [x] Reserve two title lines and three description lines on the Beranda idea card, with ellipses for overflow and a stable height across ideas.

- [x] Keep the detail completion control visible at the bottom while the activity instructions scroll.
