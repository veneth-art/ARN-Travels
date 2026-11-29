# Accessibility audit — ARN Travels website

**Scope:** `src/content.mjs`, `src/pages.mjs`, `src/components.mjs`, `src/main.js`, `src/styles.css`, `build.mjs`, `tests/check.mjs`
**Standard:** WCAG 2.1 / 2.2 Level AA
**Result:** Strong foundation — most criteria pass. Gaps are minor and mostly about screen-reader announcements and dynamic content.

---

## Executive summary

The site is built as plain HTML with progressive-enhancement JavaScript, so nearly every interaction works without JS. Key strengths: skip link, light/dark themes, forced-colors support, reduced-motion support, `aria-hidden` decorative icons, labelled form fields with hint text and error messages, `aria-invalid` management, live regions for form status and seat-finder announcements, native `<details>` FAQ accordion, popover menu (works without JS), responsive comparison table with `data-label`, 44px+ touch targets, and `prefers-reduced-motion` honoured.

Tests (`tests/check.mjs`) already cover: horizontal overflow, viewport clipping, axe WCAG2A/AA + best-practice rules across 7 viewports × light/dark, h1 count, duplicate ids, broken links, keyboard menu open/close, skip link first in tab order, finder works with/without JS, form validation and error focus, 200% text-size reflow, and short-screen menu reachability.

**Major gaps:** no `aria-expanded` on FAQ details/summary (custom "+" marker not announced), no screen-reader announcement when the calculator result appears, and no `prefers-contrast: more` support (only `forced-colors`). These are quick wins.

---

## Per-criterion findings

| # | Criterion | Status | Evidence | Recommendation |
|---|-----------|--------|----------|----------------|
| 1.4.3 | Contrast (minimum) | **Pass** | `docs/DESIGN-SUMMARY.md` reports text/background 13.8:1, muted 6.3:1, button on sunset 5.5:1, ocean links 7.0:1 (all ≥ 4.5:1). Light and dark token pairs defined in `src/styles.css:34-82`. | Verify dark-mode contrast visually after any colour change. |
| 1.4.10 | Reflow | **Pass** | `tests/check.mjs:163-184` tests 200% text size at 320–1366px widths, checking no overflow or clipping. `.wrap` uses `min(100% - ..., 76rem)` (`components.mjs` / `styles.css:123`). | Keep using `rem`-based sizing; body is `0.9375rem` so it scales with browser font size. |
| 1.4.11 | Non-text contrast | **Pass** | Button borders use `--c-control` / `--c-line`; focus outline is 3px `--c-ocean` (`styles.css:118`); disabled buttons at 0.6 opacity (`styles.css:162`). | None. |
| 1.4.13 | Reflow (400% zoom) | **Pass** | `styles.css:426-431` unpins header/dock on short screens (`max-height: 30em`); `html { scroll-padding-block: 1rem }`. | None. |
| 2.1.1 | Keyboard | **Pass** | Skip link first in tab order (`tests/check.mjs:108-109`); menu opens on Enter, closes on Escape (`tests/check.mjs:100-104`); `:focus-visible` 3px outline (`styles.css:118`); popover menu (`components.mjs:66-67`). | None. |
| 2.1.4 | Character key shortcuts | **Pass** | No accesskey or custom keyboard shortcuts used. | None. |
| 2.4.1 | Bypass blocks | **Pass** | Skip link `<a class="skip" href="#main">` in `build.mjs:64`, visible on focus (`styles.css:137-138`), `#main` has `tabindex="-1"` (`build.mjs:65`). | Add `aria-label="Skip to main content"` to the skip link for clarity. |
| 2.4.4 | Link purpose | **Pass** | Links have visible text; `aria-label` on WhatsApp float button (`components.mjs:211`) and social links (`components.mjs:85`); `rel="noopener"` + `target="_blank"` on external links; `sr-only "(opens in a new tab)"` where icons lack text. | None. |
| 2.4.6 | Headings and labels | **Pass** | Single h1 per page (tested `tests/check.mjs:76`); logical h2/h3 hierarchy via `pageIntro` (`components.mjs:200-207`) and section h2s; form `<label for="">` (`components.mjs:241`). | None. |
| 2.4.7 | Focus visible | **Pass** | `:focus-visible` outline 3px `--c-ocean` offset 3px (`styles.css:118`); `.btn:active` scale feedback; chip focus outline (`styles.css:223`); float-wa focus outline (`styles.css:454`). | None. |
| 2.5.3 | Label in name | **Pass** | Visible labels match accessible names: `<label for>` wraps inputs; button text content matches `aria-label`/inner text; menu items show visible text. | None. |
| 3.1.1 | Language of page | **Pass** | `<html lang="en-IN">` (`build.mjs:41`). | None. |
| 3.3.2 | Labels or instructions | **Pass** | Every field has `<label>` (`components.mjs:241`); optional fields marked `(optional)` (`components.mjs:241`); hints via `aria-describedby` (`components.mjs:245`); `placeholder` on calculator inputs (`pages.mjs:392, 396`). | None. |
| 3.3.3 | Error suggestion | **Pass** | Errors have `data-message` (`components.mjs:246`), shown via JS with `aria-invalid` and `aria-describedby` (`main.js:101-110`); invalid field receives focus on submit (`main.js:153`); `form-status` live region announced (`main.js:135-145`). | None. |
| 3.3.4 | Error prevention (legal/financial) | **Partial** | Booking form states "Sending an enquiry does not confirm a booking." (`pages.mjs:271`); no explicit confirmation step or review page before submission (enquiry is non-binding, so low risk). | Add a summary/confirmation line before the submit button if a `formEndpoint` is ever configured. |
| 4.1.2 | Name, role, value | **Pass** | Icons `aria-hidden="true" focusable="false"` (`components.mjs:12`); seat graphics `role="img" aria-label` (`components.mjs:122`); `<details>`/`<summary>` native accordion; form controls have associated labels; select options have visible text. | Add `aria-expanded` to FAQ `summary` elements (custom "+" marker not announced as expanded/collapsed). |
| 4.1.3 | Status messages | **Partial** | `form-status` live region (`components.mjs:288`, `main.js:135-145`) and `finder-status` (`components.mjs:169`, `main.js:51`) use `role="status"`. Calculator result appears without announcement (`pages.mjs:403-414`, `main.js:233-234`). | Announce calculator result to screen readers (e.g. set `form-status`-style text or `aria-live="polite"` on the result block). |

### Criteria not directly applicable (no such content)

- 1.2.1–1.2.5 (audio/video): no media
- 1.3.4 (orientation): site works in portrait/landscape
- 1.3.5 (identify input purpose): `autocomplete="name"`, `autocomplete="tel"` used (`components.mjs:273-274`)
- 1.3.6 (identify purpose): icons are decorative, `aria-hidden`
- 2.2.1–2.2.6 (timeouts): no time limits
- 2.3.1 (three flashes): no flashing content
- 2.5.1–2.5.5 (pointer gestures, motion actuation, etc.): no drag, shake, or motion-based actions
- 2.5.6 (concurrent input): no input modality restrictions
- 4.1.1 (parsing): valid HTML output from build; no duplicate ids (tested)

---

## Priority action items

| Priority | Fix | Files | Effort |
|----------|-----|-------|--------|
| 1 | Add `aria-expanded="false/true"` to FAQ `<summary>` elements, toggled by native `<details>` `toggle` event, so the custom "+" marker is announced as expanded/collapsed. | `src/pages.mjs` (faqPage), `src/main.js` | Low |
| 2 | Announce the calculator result to screen readers when it appears (currently `.scrollIntoView()` only moves visual focus). Reuse the `say()` pattern from `main.js` or add `aria-live="polite"` to `#calc-result`. | `src/main.js` | Low |
| 3 | Add `aria-label="Skip to main content"` to the skip link in `build.mjs:64`. | `build.mjs` | Trivial |
| 4 | Consider `prefers-contrast: more` media query alongside existing `forced-colors: active` block (`styles.css:558-563`). | `src/styles.css` | Low |
| 5 | If `formEndpoint` is configured, add a booking review/confirmation step before submission (error prevention for financial transactions). | `src/pages.mjs`, `src/main.js` | Medium |

---

## Already covered by `tests/check.mjs`

The following are verified by the browser test suite and do not need separate audit action: h1 count, duplicate ids, broken links, horizontal overflow, viewport clipping, axe WCAG violations across 7 viewports × light/dark, keyboard menu open/close, skip link first in tab order, finder works with and without JS, form validation + error focus, WhatsApp message composition (no HTML injection), endpoint success/failure status, map loads on request, 200% text-size reflow, short-screen menu reachability, capacity note, past-date rejection, phone formatting, and menu closes on window widen.

---

## Notes on `CONFIRM` business facts (affects accessibility of contact info)

Per `docs/CONTENT-GAPS.md`, confirm before launch: WhatsApp number (+91 88832 99000), customer care (+91 99629 91166), landline (04562 22 66 00), social links, and map pins. Incorrect phone numbers are an accessibility barrier for users who rely on tel: links.
