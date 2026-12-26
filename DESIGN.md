# الملخص — design notes

A student documentary site for أكاديمية الإعلام, القاهرة. Arabic first, right to left by default,
with an English reading of every string. Built to the sitemap and functional requirements in
`SRS-Independent-Media-Platform v1.0` §4.1 and nothing beyond it: home, documentaries, one
documentary, podcasts, one episode, sketches, about, search.

## Stack

- Next.js 15 App Router, React 19. No Tailwind, no UI library, no state manager.
- One hand-written stylesheet, `app/globals.css`. All colour, type and spacing decisions live there.
- Static content in `data/works.js` (films, shows, episodes, sketches, team) and `data/ui.js`
  (every interface string in both languages). No database, no auth, no upload.
- Fonts self-hosted as woff2 in `public/fonts/`: Noto Kufi Arabic for headlines, Noto Naskh Arabic
  for body text, Archivo for the Latin reading.

## Colour

| Token | Light | Dark | Use |
|---|---|---|---|
| `--paper` | `#F7F2E9` | `#15120F` | Page. Warm newsprint, never white, never blue. |
| `--ink` | `#171410` | `#F3EDE3` | Type. |
| `--red` | `#A4341F` | `#C4503A` | The only accent: the dot in the wordmark, the play disc, the active filter, focus. |
| `--muted` | `#6B6257` | `#9A9084` | Secondary type. |
| `--wash` | `#EDE5D8` | `#1D1915` | Recessed beds: player frame, caption strips. |
| `--rule` | ink at 16% | ink at 18% | Every hairline. |

No gradients. Depth comes from hairlines and from wash against paper.

## Type and layout

Kufi headlines over naskh body at 17px/1.8, Latin switch at 16px/1.65. A 1240px wrap with a
hairline grid: the header, the section heads and the card grid all sit on the same rules, and a
4-column grid on desktop collapses to 2 and then 1. Photography is natural colour, uncropped
where the frame matters, with a duration chip in the corner of film and episode stills.

## Reading

Dark is the default, per FR-G-03; the toggle in the header switches to paper and the choice is
kept in `localStorage` (`?theme=light` also works for screenshots). Language follows the same
pattern (`?lang=en`), and the document direction flips with it.

## Search

`/search` is client-side over the static content: it scores title, subtitle, genre, director and
body text, tokenises on whitespace after stripping Arabic diacritics and tatweel, and ranks title
hits above body hits. Empty state, result count and query echo are all translated.
