# Release audit · 23 Dec 2026 · Phase 4 · A4

Run by Claude on the Figma library (`myYAMZWk4yKLQMWGBdJVJd`) with [`scripts/figma/release-audit.js`](../../scripts/figma/release-audit.js), 10:30–10:55 PHT (Asia/Manila), before step B and v4.0.0. 73 pages scanned (the empty SCREENS divider is skipped). Result: **13 / 13 checks pass** after 3 fixes made during the audit. The Governance page › 07 · Release health shows the same numbers.

## Results

| # | Check | Result | Notes |
|---|---|---|---|
| 1 | Raw colour values | **0** | 19,733 fills/strokes checked in components, visual docs and screens. 2 found and fixed (device hardware black in Screen Kit status bars, now `color/black`). 24 colour-blind simulation swatches on Data Visualization are raw on purpose. |
| 2 | Broken instances | **0** | 6,984 instances across 73 pages. |
| 3 | Private parts shipped | **0** | No `_Doc`, `_Template` or `_Screen` component inside a published one. |
| 4 | Garbled descriptions | **0** | 330 descriptions, no `&quot;` / `&amp;` / `&#39;` escapes. |
| 5 | Silent focus rings | **0** | 93 Focus instances checked. 4 fixed: the "Open combobox" examples clipped the ring. |
| 6 | Described components | **71 / 71** | Every published set and standalone component has the summary + `———` + spec format. Icons are tracked apart: 0 / 259 have search keywords (see open items). |
| 7 | Text without a style | **0** | 896 text layers in components. Docs-only: 87 labels (mostly uppercase eyebrows) in legacy "Documentation" sections, 2 in the Doc Kit template and the Cover version line use a tracking override instead of a style (see open items). The Page Stamp labels had the same issue and were fixed. |
| 8 | Screens at +40% text | **48 / 48** | Not re-run: no component layout changed since 11 Nov. |
| 9 | Contrast checks | **324 / 324** | Not re-run in the browser: no colour values changed since 11 Nov (A1 changed code syntax only). `npm run brands` re-run: Mangrove 108 / 108. |
| 10 | Data-viz themes | **12 / 12** | Unchanged since 11 Nov. |
| 11 | **New** · State variants in use | **146** (ready) | Hover / Focus / Pressed instances outside their own sets. All on doc pages (component pages, Getting Started, Content Guidelines, Cover); **0 in templates, examples or SCREENS**. This is the work list for step B. |
| 12 | **New** · Prototype links | **1,547 / 1,547** | Every click interaction resolves; none points at a variant step B removes. |
| 13 | **New** · Page stamps | **72 / 72** | Every page with content shows its last-changed date and live status. |

Also checked: all 567 variables have Web code syntax in `var(--ds-*)` form and a description, and none uses "all scopes". 16 text styles and 4 effect styles have descriptions. Parity: 63 / 63 coded, 11 / 11 checks.

### State variants in use, by page (input for step B)

Button 22 · Combobox 13 · Tooltip 12 · Date Picker 11 · Menu 10 · Select 9 · Radio 7 · Checkbox 6 · Accordion 6 · Tabs 5 · Link 4 · Text Field 4 · Textarea 4 · Search Field 4 · Chip 4 · Navigation 4 · Segmented Control 4 · Toggle 3 · Slider 3 · Getting Started 2 · Content Guidelines 2 · Dialog 2 · Lists & Tables 2 · Cover 1 · File Upload 1 · Starter & Empty States 1.

## Fixed during the audit

1. Screen Kit › iOS Status Bar and Android Status Bar: hardware black bound to `color/black`.
2. Combobox page: 4 "Open combobox" example frames no longer clip the focus ring.
3. `_Doc/Page Stamp`: the three small labels use Label/Small again (the tracking override had detached the style).

## Open items (not release blockers)

- **Icon keywords:** 259 icons have no description, so Figma's asset search only matches their names. Proposal: generate a one-line description per icon (synonyms + "24 px, outline") before v4.0.0.
- **Eyebrow labels:** about 90 small uppercase labels in legacy doc sections use Label/Small plus 8% letter spacing as an override. Proposal: add a `Label/Eyebrow` text style and apply it. That is a new token, so it needs Gab's OK.
- **Cover:** the version line still says v3.2.0; it changes with the v4.0.0 release (step D).
