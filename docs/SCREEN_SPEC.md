# Beranda screen specification

**Route** `/`

**Reference** Wonder’s Beranda, as exported in [PR #1](https://github.com/dendramaulana/mainyuk/pull/1)

## Reading order and behavior

1. **Header** shows Main Yuk! and a circular Profil button. Profil opens a local account summary.
2. **Play filters** provide energy selection and native duration and child-age controls. The initial values are “Semua waktu” and “Semua umur,” with no energy selected. “Ide lain” rotates through all ideas until an energy is selected. Selecting the same energy again clears it. Age and duration add guidance when a specific option is chosen. Supported browsers style the open dropdown with the existing paper, sage, and forest tokens.
3. **Activity flashcard** shows the illustration, favorite toggle, “Ide main hari ini” annotation, title and description. The card reserves the combined height of two title lines and three description lines. A 4 px gap follows the visible title, and any extra space sits below the description to keep the card and actions in place. Longer text ends in an ellipsis. “Mulai bermain” opens the detail page for the displayed idea and carries the selected duration and age into its play guidance. “Ide lain” moves the current card right and down, progressively uncovering the next card in the selected energy group. Focus stays on the control, and reduced motion switches the idea immediately. Completing play records one day per local calendar date and offers an optional memory.
4. **Kenangan Bermain** shows three dated memory tiles. Each opens a detail dialog. “Lihat semua” opens the album.
5. **Bottom navigation** stays at the bottom of the mobile shell. Beranda scrolls to the top. Aktivitas opens its own page. Favorit and Progres open dialogs. Dialogs support the close control and Escape.

The exported 480 px shell and 365 px compact breakpoint apply to the entire page. For desktop the implementation centers the same single column and retains the bottom navigation. Verify whether Wonder specifies a different desktop composition when the reference becomes available.

## Quality checks

Capture full-page screenshots at the reference viewport sizes after fonts and assets load. Check the hierarchy, alignment, spacing, proportions, asset crops and sticky navigation. Exercise the 320 px compact case, keyboard focus, favorite persistence, activity switching, completion and album access. See [TASKS.md](TASKS.md) for current evidence.

## Aktivitas

The bottom navigation opens `/aktivitas` and marks Aktivitas as the current page. The route supports direct entry, reload, and browser back and forward.

The uploaded [Wonder frame export](https://app.wonder.so/share/dendra/files/01a27876-bb65-750e-9d21-b538f372037f/branches/main/pages/01a27876-bb68-74b9-9cd9-c9b2e55837e8?nodeId=2fc3c0dc-9473-5e6d-9f79-3d00e2266adf) provides the profile control, search field, energy buttons, duration and age filters, sorting control, and two-column grid. The first four cards use the exported illustrations, order, titles and metadata. Six additional cards follow in the same grid.

Search matches titles. Energy toggles the selected category, duration sets the maximum activity length, and age matches activities covering the selected range. Filters open unselected so all ten catalog cards are visible initially. The live catalog shows a message when no cards match. Sorting supports collection order, shortest duration and alphabetical order.

Opening a card navigates to its own activity detail route. The heart button toggles the shared local favorite. Browser safe areas replace the handset status bar and home indicator in the exported mockup. Wider screens use the existing centered shell.

## Detail aktivitas

The dedicated route is `/aktivitas/:slug`. The [Wonder detail export](https://app.wonder.so/share/dendra/files/01a27876-bb65-750e-9d21-b538f372037f/branches/main/pages/01a27876-bb68-74b9-9cd9-c9b2e55837e8?nodeId=ad286abe-8323-5123-a171-bced5b1c61c5) supplies the Piknik example. The detail shows the illustration, energy, duration, age, supplies, numbered instructions, benefits and safety. All ten catalog entries share this layout. The detail header returns to Beranda or the collection according to the entry point and toggles the shared favorite. The two original Aktif suggestions exclusive to Beranda also have detail pages. The dedicated screen uses its own controls and omits collection tabs.

The completion control stays at the bottom of the detail viewport, including while the instructions scroll, and supports dragging, tapping and keyboard activation. Completion records the local play day and opens a sheet with “Tambah kenangan” and “Nanti saja.” A successful save or “Nanti saja” opens a celebration of the play session. The celebration stays open until the parent chooses “Kembali ke Beranda” or presses Escape. Both actions return to Beranda. The illustration stays still when reduced motion is enabled. The optional editor can save a title, note, portrait photo and stamps. The current activity illustration is centered until a photo is added. The cover image and Foto tab open a bottom sheet for choosing an image or requesting the rear camera. The Stempel tab offers twelve rubber-ink motifs that the parent can apply by tapping the cover. Previously saved drawings remain visible. It keeps its draft while the parent returns to the sheet in the same visit. Saved memories appear in Beranda and the memory album. Photos are resized inside the browser and saved with the other memory data in browser storage. A save failure keeps the draft available and shows an error.
