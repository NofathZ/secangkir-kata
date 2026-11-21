# Design reference

Where the visual design of Secangkir Kata (formerly "words when") lives, and what was decided. Read `VALUES.md` for the "why" behind it.

## Live canvas

https://claude.ai/artifact/TNDkYZJhbt716EqCP8ZLrA

Private to the owner's Claude account, so others cannot open it unless it is shared. Its retention is not guaranteed, so everything needed is also saved here under `boards/`.

## Decisions

| Area | Decision |
| --- | --- |
| Direction | **Meadow** (board 15): Sage palette with firm borders and rounded corners from the Sticker style |
| Logo | **Teacup** (board 17, idea 9 "Secangkir Hangat"): a blush cup with two leaves as steam |
| Page transition | Steam veil rises from bottom to top, then lifts away once the next page is ready |
| Language | Indonesian only for now |

## Meadow tokens

Defined in `app/globals.css`.

| Token | Value | Use |
| --- | --- | --- |
| `ground` | `#f4f1e2` | Page background |
| `ink` | `#1f3629` | Text and every 2px border |
| `band` / `chip` | `#dce9d3` | Topic band, chips |
| `leaf` | `#8dbb8f` | Illustration, logo |
| `butter` | `#f7de7b` | Primary buttons, highlights |
| `blush` | `#f5c9b8` | Tags, warm notes |
| `accent` | `#2f6b46` | Links |

- Fonts: Bricolage Grotesque (headings, bold) and DM Sans (body and reading text). No serif and no italics. The boards in `boards/` still show the earlier DM Serif Display, so treat the app and this file as current.
- Shape: 2px `ink` borders, radius 28px or more, hard offset shadow (`5px 5px 0`), no soft blur.
- Buttons are butter with ink text. Keep text contrast at WCAG AA or better.

## Boards

Source files for the Claude design canvas, saved in `boards/`. They are not standalone pages, so open the live canvas to see them rendered. `boards/canvas.json` holds the layout.

| # | File | What it is |
| --- | --- | --- |
| 1 | `Main`, `Reading`, `Mobile` | Sticker: home, reading detail, mobile |
| 2 | `Blob` | Organic shapes and round font |
| 3 | `Sunrise` | Sunrise gradient hero |
| 4 | `Zine` | Magazine layout |
| 5 | `Dusk` | Warm dark mode |
| 6 | `Letter` | Letter on lined paper |
| 7 | `Chat` | Conversation layout |
| 8 | `Shelf` | Topics as book spines |
| 9 | `Scrapbook` | Polaroids and tape |
| 10 | `Sage` | Green palette, soft cards |
| 11 | `Lilac` | Lavender and peach |
| 12 | `Sky` | Sky blue and cloud cards |
| 13 | `Rose` | Rose and wine, arch window hero |
| 14 | `Teal` | Teal and terracotta |
| 15 | `Meadow` | **Chosen.** Sage + firm borders |
| 16 | `Logo` | Logo ideas 1 to 6 |
| 17 | `Logo2` | Logo ideas 7 to 12 (teacup is 9) |
| - | `ValuesSticker`, `ValuesBlob` | "Nilai kami" page in two styles |

Finalists after Meadow were 2 Blob, 10 Sage, and 13 Rose.

## Logo files

- `logo-teacup.svg`: the mark alone.
- `logo-teacup-icon.svg`: the mark on a butter tile, same as `app/icon.svg`.
- In code: `components/LogoMark.tsx`.

## Not done yet

- Reading detail, About, and search pages follow Meadow through shared tokens and components, but were never designed as boards.
- PWA icons (PNG) and `apple-icon`.
- A designed version of the "Nilai kami" page for the app.
