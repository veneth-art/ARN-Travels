# Design summary

## Concept: coast road at dusk

A calm, cool-neutral page where colour has a job. Sunset orange means "book", ocean teal means "link or selected", earth brown marks quiet information such as price status. With no photos available, the visual centrepiece is practical: a seat finder that answers "which vehicle fits my group?" and seat graphics that make capacity comparable at a glance.

| Audience | What the design gives them |
|---|---|
| Tour and cab travellers | Seat finder in the first screen, prefilled booking links |
| Business travellers | Side-by-side comparison table, hours and phone numbers always close |
| Temple visitors | A dedicated panel with opening hours, a prefilled temple enquiry, call and WhatsApp |

## Colour

| Role | Light | Dark |
|---|---|---|
| Background | `#f3f6f5` | `#0b171b` |
| Surface | `#fcfefd` | `#122329` |
| Text | `#0f2a31` | `#e7f0ef` |
| Muted text | `#455f66` | `#a6babf` |
| Divider | `#d5e0de` | `#28414a` |
| Control border | `#668087` | `#6f8d95` |
| Ocean (links, focus, selection) | `#0a5c6b` | `#7cc9d4` |
| Ocean soft | `#dcebeb` | `#163740` |
| Sunset (booking actions) | `#b83b0b` | `#ff9561` |
| Sunset hover | `#9a3008` | `#ffab82` |
| Text on sunset | `#fffaf7` | `#231006` |
| Sunset soft | `#fbe7dc` | `#3a2218` |
| Earth | `#7b4f32` | `#dcb08e` |
| Earth soft | `#eee5dd` | `#2c261f` |
| Contact band | `#0d3a44` | `#153d47` |
| Text on band | `#f1f7f6` | `#f1f7f6` |
| Error | `#a3161a` | `#ffa7a4` |

Sample contrast (light): text on background 13.8:1, muted text 6.3:1, button label on sunset 5.5:1, ocean links 7.0:1. WCAG AA asks 4.5:1 for normal text.

## Typography

- **Bricolage Grotesque** (headings): characterful without being decorative.
- **Figtree** (body, forms, tables): open and legible on phones.
- Both are open-source variable fonts, served from the site itself. Licences are in `assets/fonts/`.

## Shape, layout and motion

- Pill buttons, 20px cards, 12px form fields.
- Mobile first. A bottom bar keeps Call, WhatsApp and Book in reach on phones, tablets and smaller laptops; it unpins on very short screens.
- Motion is limited to a short first-load sequence, seat dots filling, the menu opening, and page cross-fades where the browser supports them. It is switched off when the visitor asks for reduced motion. A travel booking site is used for quick tasks, so there are no scroll reveals or looping effects.

## Accessibility and speed

- Keyboard operable, visible focus, skip link, labelled form fields with text error messages.
- Reflows at 200% text size.
- Light and dark themes, forced-colours support.
- The site has no photographs, so there is no `img` that needs alt text. Icons are decorative and hidden from screen readers; seat graphics that carry meaning have text labels. Add alt text with every photo.
- No framework or third-party script on load. The Google map loads only when asked.
