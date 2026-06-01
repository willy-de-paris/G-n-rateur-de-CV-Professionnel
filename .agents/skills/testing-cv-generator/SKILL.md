---
name: testing-cv-generator
description: Test the static CV generator (index.html/styles.css/script.js) end-to-end in the browser. Use when verifying layout, template, or preview changes.
---

# Testing the CV Generator

Pure static site — no build, no server, no secrets. Open directly in Chrome:
`file:///home/ubuntu/repos/<clone>/index.html`

## Layout / full-width or full-height changes — IMPORTANT gotcha
The `.container` historically had `max-width: 1400px`. At a 1024px browser window this cap never engages, so a change between "capped/centered" and "full-width" looks **identical** at normal zoom. To expose width differences, **zoom the browser out** (Ctrl+- a few times to ~50-67%) so the logical viewport exceeds 1400px. Then:
- Capped/centered version shows purple gradient gaps on both sides of the white card.
- Full-width version fills edge-to-edge (only the 20px body padding visible).

For before/after comparison, copy the base version out with `git show main:index.html > /tmp/before/index.html` (also styles.css, script.js) and open both files.

## Functional smoke test
- The preview (`#cvPreview`) updates **live** as you type into the form — no need to click anything to see name/title reflected.
- `#templateSelect` dropdown has 10 templates (modern…dark/"Sombre"); changing it restyles the preview immediately.
- `#generateCV` ("Générer le CV") re-renders the preview from form data.
- Check the browser console is clean after interactions.

## Devin Secrets Needed
None — fully static, runs from local files.
