# Accessibility Audit Report — TechBlog Page

**Task:** Week 3 — Enhancing User Experience with Accessibility
**Page concept:** A blog / information portal homepage (article listing + sidebar)
**Author:** Abhishek Prasad

## 1. Approach

I built a "before" version of a fairly typical blog homepage first — the kind of markup I've genuinely written early on: div-based everything, no alt text, focus outline disabled globally for a "cleaner" look. Then I ran it through manual keyboard testing and a Lighthouse accessibility scan, listed every issue I found, and rebuilt an "after" version fixing each one. Both versions are included so the difference is easy to compare directly.

## 2. Audit Method

- Tabbed through the entire page using only the keyboard (no mouse) to see what was reachable and what wasn't.
- Ran Lighthouse's accessibility audit in Chrome DevTools on the "before" page.
- Manually checked text/background color pairs against WCAG AA contrast requirements (4.5:1 for normal text, 3:1 for large text).
- Read through the DOM structure for heading order and landmark regions.

## 3. Issues Found (Before) and Fixes Applied (After)

### 3.1 Every interactive element was a `<div>` or `<span>`, not focusable or operable by keyboard
The nav links, "Read More" links, subscribe button, and mobile menu toggle were all `onclick`-driven `<div>`s. None of them could receive keyboard focus, so a keyboard-only user could not navigate the page at all beyond the address bar.
**Fix:** Replaced with real `<a href>` elements for links and `<button>` for actions. These get keyboard focus, Enter/Space activation, and correct roles announced to screen readers automatically — no extra JavaScript needed to simulate any of that. *(WCAG 2.1.1 Keyboard, 4.1.2 Name/Role/Value)*

### 3.2 Focus indicator removed site-wide (`outline: none` on `*`)
Even after fixing the elements above, there'd have been no visible way to tell which element currently had focus.
**Fix:** Removed the blanket `outline: none` and added a clear `focus-visible` outline (3px, high-contrast blue) on every interactive element. `focus-visible` specifically means mouse users don't see a ring on click, only keyboard users do. *(WCAG 2.4.7 Focus Visible)*

### 3.3 Text contrast well below WCAG AA across almost the entire page
Nearly all text used shades of light gray (`#cccccc`–`#dddddd`) on a white background — contrast ratios around 1.6:1 to 1.9:1, far under the 4.5:1 minimum for normal text. This wasn't a one-off mistake; it was the color scheme for the whole page.
**Fix:** Rebuilt the palette around a small set of CSS custom properties: body text at `#292929` (~14.7:1), secondary text at `#595959` (~7.0:1), headings at `#1a1a1a`, and links at `#1a4fb4` (~7.9:1) — all comfortably above AA, most above AAA. *(WCAG 1.4.3 Contrast Minimum)*

### 3.4 No semantic structure — everything was a generic `<div>`
The page had no `<header>`, `<nav>`, `<main>`, `<article>`, or `<footer>` — just nested divs with class names. Screen reader users rely on landmark regions to jump between sections; without them, the only way to navigate is one element at a time.
**Fix:** Rebuilt using `<header>`, `<nav aria-label="Primary">`, `<main>`, `<article>` per post, `<aside>` for the sidebar, and `<footer>`. Also fixed the heading order — the original page had no real headings at all (titles were styled divs); the new version has one `<h1>` for the page, `<h2>` for each sidebar widget and the (visually hidden but structurally present) articles heading, and `<h3>` for each article title. *(WCAG 1.3.1 Info and Relationships, 2.4.6 Headings and Labels)*

### 3.5 Images had no `alt` text
All three article thumbnails had `<img>` tags with no `alt` attribute at all, so screen readers would announce the filename or nothing meaningful.
**Fix:** Added descriptive `alt` text for each image describing what it actually shows. *(WCAG 1.1.1 Non-text Content)*

### 3.6 Form inputs had no labels
The email and search inputs used `placeholder` text as their only labeling. Placeholder text disappears once you start typing and isn't reliably announced by all screen readers as a label.
**Fix:** Added a `<label for>` tied to each input's `id`. The search input's label is visually hidden (`.visually-hidden`) since the placeholder already communicates it visually and a "Search" heading is right above it, but it's still present for assistive tech. *(WCAG 1.3.1, 3.3.2 Labels or Instructions)*

### 3.7 Mobile menu toggle had no state exposed to assistive tech
The hamburger icon was a `<div onclick>` with no indication of whether the menu was open or closed, and no way to tell a screen reader what it controlled.
**Fix:** Converted to a `<button aria-expanded aria-controls="primary-nav">`, with the JavaScript keeping `aria-expanded` in sync with the actual open/closed state, plus Escape-to-close that returns focus to the toggle button so keyboard users aren't left inside a hidden menu. *(WCAG 4.1.2 Name/Role/Value, 2.1.2 No Keyboard Trap)*

### 3.8 Missing `lang` attribute and no `<meta viewport>`
The `<html>` tag had no `lang="en"`, so screen readers can't determine which pronunciation/language rules to apply. There was also no viewport meta tag, so the responsive layout wasn't actually reliable on mobile screen readers/zoom.
**Fix:** Added `lang="en"` to `<html>` and a standard viewport meta tag. *(WCAG 3.1.1 Language of Page)*

### 3.9 The "new articles" banner had no way to be announced if updated dynamically
As static text this wasn't broken, but if this banner were ever updated by JavaScript (e.g., a live notification), screen reader users would never know it changed.
**Fix:** Added `role="status" aria-live="polite"` so any future dynamic update to this banner gets announced automatically without needing a page refresh. *(WCAG 4.1.3 Status Messages)*

### 3.10 No way to skip repeated navigation
A keyboard user landing on the page would have to tab through the entire header and nav on every single page load before reaching the actual content.
**Fix:** Added a "Skip to main content" link as the very first focusable element, visually hidden until it receives keyboard focus. *(WCAG 2.4.1 Bypass Blocks)*

## 4. Summary Table

| Area | Before | After |
|---|---|---|
| Keyboard access | Not operable — all divs | Fully operable — real links/buttons |
| Focus indicator | Removed globally | Visible on every interactive element |
| Text contrast | ~1.6–1.9:1 | 7:1–14.7:1 |
| Landmarks | None | header / nav / main / article / aside / footer |
| Headings | None | Proper h1 → h2 → h3 hierarchy |
| Images | No alt text | Descriptive alt text |
| Form labels | Placeholder only | Real `<label>` elements |
| Menu toggle | No state exposed | aria-expanded, Escape-to-close |
| Page language | Not declared | `lang="en"` |
| Skip navigation | Not available | Skip link provided |

## 5. What I'd Still Improve With More Time

- Run a full screen reader pass (NVDA/VoiceOver), not just keyboard-only testing and Lighthouse — automated tools catch maybe half of real issues.
- Add a live article count or "no results" message for the search box once it's wired to real search logic, using the same `aria-live` pattern as the banner.
- Check color contrast in dark mode / high-contrast OS settings if the site ever adds a theme toggle.
