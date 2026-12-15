# Main Yuk! design foundation

The approved sources are Wonder’s **Beranda** and **Main Yuk Foundations · Beranda Fix**. [PR #1](https://github.com/dendramaulana/mainyuk/pull/1) attributes the palette and typography to the Foundation and the flashcard geometry to Beranda. The values below are verified in the Wonder export at `0a8bcebbdf507ee68cd7cac6042cf159574d75ca`. Direct artboard inspection is pending, including token labels, variant completeness and desktop approval.

## Color

| Token | Value | Use in export |
| --- | --- | --- |
| Forest | `#294D3B` | Brand, headings, controls, outline and focus |
| Cream | `#F8F5EB` | App background |
| Paper | `#FFFFFF` | Flashcard, photo frames, navigation and favorite control |
| Mustard | `#E5B94E` | Primary action, active navigation, backing card and tape |
| Orange | `#D98650` | Declared palette value |
| Sage | `#DDE7D5` | Circular controls, energy option and backing card |
| Ink | `#26332B` | Body text and text on colored fills |
| Secondary | `#687569` | Declared palette value |
| Line | `#E6E5DC` | Filter divider and navigation border |
| Butter | `#FCF0D1` | Second energy option |
| Peach | `#FBE7D9` | Third energy option |
| Favorite | `#AF4334` | Saved heart |
| Navigation muted | `#566158` | Inactive tabs |
| Dialog backdrop | `#26332B70` | Modal scrim |

## Type

Variable fonts are bundled through Fontsource. Values below are weight, size and line height in px.

| Use | Family | Weight | Size / line height |
| --- | --- | --- | --- |
| Body | Plus Jakarta Sans | 500 | 15 / 22 |
| Wordmark | Fraunces | 700 | 26 / 36 |
| Activity and dialog heading | Fraunces | 600 | 28 / 36, 24 / 36 at compact widths |
| Memories heading | Plus Jakarta Sans | 700 | 16 / 22 |
| Default controls | Plus Jakarta Sans | 700 | 14 / 20 |
| Primary control | Plus Jakarta Sans | 700 | 16 / 20, 14 / 20 at compact widths |
| Energy controls | Plus Jakarta Sans | 700 | 14 / 20, 13 / 20 at compact widths |
| Filter | Plus Jakarta Sans | 600 | 14 / 20 |
| Album link | Plus Jakarta Sans | 600 | 13 / 20 |
| Bottom tabs | Plus Jakarta Sans | 500, active 700 | 13 / 20 |
| Feature annotation | Caveat | 600 | 22 / 26 |
| Photo date | Caveat | 600 | 17 / 19, 15 / 19 at compact widths |
| Dialog photo caption | Caveat | 600 | 22 / normal |

Fraunces headings use -1 px tracking. The memories heading uses -0.4 px.

## Layout and surfaces

- Single-column shell capped at 480 px and centered at wider widths. Standard page inset is 20 px, reduced to 12 px at `max-width: 365px`. The safe-area-aware top inset is at least 16 px. No separate desktop grid appears in the export.
- Horizontal rows use equal-width energy and album items, plus equal-width navigation items. Standard energy gap is 8 px. The filter row uses a 20 px gap, reduced to 10 px at compact widths. Card actions use a 12 px gap, reduced to 8 px at compact widths. Album gap is 12 px, reduced to 6 px.
- Header height is 56 px. Memories begin 22 px below the flashcard. Controls have a 44 px minimum height. Energy and main action buttons are 52 px tall or have a 52 px minimum, respectively.
- Default controls, illustration and active-tab indicator use a 12 px radius. Circular controls use 50%. Flashcard and backing sheets use 18 px. Photo frames use 5 px. Dialogs use 21 px.
- The flashcard illustration uses a 320:176 aspect ratio. Card padding is 10 px top and sides and 16 px bottom. Mustard and sage backing sheets translate down 4 px and 5 px, with -2.8° and 2.4° rotation. Shadows are `0 2px 7px #302c1b29` on the face, `0 5px 10px #4a361721` on the mustard sheet, and `0 3px 6px #32321f1f` on the sage sheet.
- Memory thumbnails use 50 px-tall image areas, alternating angled paper frames and `0 2px 5px #302c1b2b` shadows. The main area and flashcard carry separate paper and grain textures.
- The secondary action uses a 1 px forest outline. The bottom navigation uses a 1 px top rule and the filters use a 1 × 20 px divider.

## Components and states

- `PlayFilters` uses three illustrated energy buttons with tinted fills. The selected state uses an inset 2 px forest ring. Its reusable `Filter` renders an icon, the current value, a chevron, and a native select.
- `ActivityFlashcard` combines the stacked surface, illustration, a round favorite toggle, handwritten annotation, display heading, and action row. The primary action uses mustard with ink text. The secondary action uses a forest outline. The favorite uses a forest outline icon that fills in red when saved. The same primary treatment is used for play completion. “Ide lain” lifts the current card, moves it right and down over 420 ms while the next card settles beneath it. The preview card stays outside the keyboard and screen reader order until it becomes the main card. Card actions pause during the transition, and reduced-motion users get an immediate swap.
- Buttons use 75% opacity while active. Keyboard focus uses a 3 px forest outline with 2 px offset. The repository does not define custom hover or disabled variants.
- `Memories` uses a row of dated photo buttons and an album link. `MobileNavigation` uses a sticky, safe-area-aware bottom strip with four icon-and-label actions. The current tab uses a 44 × 28 px mustard icon background. Beranda and Aktivitas are pages. Favorit and Progres open dialogs.
- Functional icons come from Lucide, typically 16–22 px with a 1.8 stroke width. Energy artwork uses 32 px cat, sun and kite SVGs. Activity illustrations, paper, grain, painted accent, drawing and photo assets live in `public/`.

The export emphasizes the activity first, with navigation and memories lower in the hierarchy. Cream paper, muted botanical colors, warm yellow, serif headings, handwritten notes and tilted photographs give it the feel of a playful family scrapbook.

Shared values live in `src/tokens.css`. Component styles and the compact breakpoint live in `src/style.css`. Component geometry that represents a specific composition stays in its component layer. Pending direct verification includes approved responsive rules, complete component states and original asset provenance.

## Aktivitas collection

The uploaded Wonder export confirms a 48 px search control, a two-column grid with 12 px column and 16 px row gaps at 390 px, and a 16 px card radius. Cards use a 201 px minimum height, an 86 px illustration with a 10 px radius, a 44 px favorite target, and a `0 3px 8px rgb(48 44 27 / 13%)` shadow. Card titles use Fraunces 600 at 19/22 px with −0.55 px tracking. Metadata uses Plus Jakarta Sans 600 at 12/18 px. The section title uses Plus Jakarta Sans 700 at 18/27 px. The exact paper texture and four card illustrations are in `public/aktivitas/`.

## Detail and memory editor

The supplied Detail Aktivitas prototype uses the 18 px flashcard radius and shadow, a 176 px hero at the reference width, 28/36 px Fraunces titles and 19/26 px Plus Jakarta Sans section titles. Materials are 40 px-tall colored paper labels. The play guide uses 28 px mustard step markers. The completion control is 52 px tall with a 44 px forest thumb. The completion sheet uses 28 px top radii. The memory editor uses the existing Caveat and Fraunces roles, the shared paper frame treatment and the supplied crayon palette.
