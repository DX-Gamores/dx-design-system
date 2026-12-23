# Standardize 36 screens on one shared grid

The DX Design System should treat layout as **one set of semantic size classes with two implementations**. Web uses Tailwind's default breakpoints (640/768/1024/1280/1536), because shadcn/ui and most Next.js code already assume them. Native uses Material 3's window classes (600/840/1200/1600 dp). Both resolve to the same compact, medium, expanded and large names. On top of that sit a 4/8/12-column grid, **16/24/32px page margins**, a **256px sidebar** that collapses to a **48px icon rail** on web and a **288px drawer** on phones, **64/56px headers**, and **44pt/48dp hit areas** that clear WCAG 2.2's 24px floor with room to spare. Native frames have moved: the mainstream iPhone is now **402×874pt with a 62pt top inset and 34pt home-indicator inset**. Material 3 Expressive shrank the Android navigation bar from **80 to 64dp** and deprecated the navigation drawer, and Android 16 removes the edge-to-edge opt-out. The ~30 requested screen types expand naturally to **36 showcase screens in nine families**. Each one rests on specific evidence: Baymard's checkout and filter benchmarks, NN/g's tables, wizards, dashboards and hidden-navigation studies, GOV.UK's error and question-page patterns, and Apple's and Microsoft's AI guidance. WCAG 2.2's six new A/AA criteria land on predictable screens. Authentication must pass 3.3.8, kanban, calendar and file managers must pass 2.5.7, and every sticky bar must pass 2.4.11. Most numbers below come straight from sources. Form-field spacing, vertical rhythm, density row heights and the gap between sidebar and content are house decisions; no system publishes them, and they are flagged as such.

## Three labels separate sourced numbers from house decisions

Every numeric recommendation in this report carries a basis label. **Sourced** means a primary design-system document, standard or research study states the value. **Sourced (2°)** means the value comes only from secondary reimplementations or measurements, usually because the primary page (m3.material.io, atlassian.design) renders client-side and couldn't be fetched, or because Apple no longer publishes the figure. **Synth** means the value is a house decision reconciled from several systems; no source publishes it. **Conflict** means sources disagree; the table in the conflicts section gives the resolution. Several gaps can't be closed from public sources. Apple's current HIG Layout page no longer includes its per-device dimension table, so all iPhone safe-area figures are Simulator measurements ([Use Your Loaf](https://useyourloaf.com/blog/iphone-17-screen-sizes/)). Atlassian's per-tier breakpoint pixels and M3's rail and drawer pages were also unreadable to the researchers.

## Nine systems converge on four breakpoints and a 4px base

The systems disagree on detail but agree on structure. Breakpoints cluster at **~600–640px** (phone to small tablet), **768px** (tablet), **1024–1056px** (laptop) and **1280–1440px** (wide desktop). Columns run **4 → 8 → 12**, with Carbon's 16 as the outlier. Outer margins are **16px on phones and 24px or more from tablet up**. Spacing scales sit on a **4px or 8px base**, and only GOV.UK uses multiples of 5. No system adds a dedicated gap between sidebar and content. The content region's own margin provides the separation, and Atlassian, Carbon and Material all **exclude side navigation from the column grid** ([Atlassian Applying grid](https://atlassian.design/foundations/grid-beta/applying-grid); [Carbon 2x Grid](https://carbondesignsystem.com/elements/2x-grid/overview/)).

| System | Breakpoints (px/dp) | Columns · gutter · outer margin | Sidebar expanded / collapsed / mobile | App header | Spacing base | Dialog widths |
|---|---|---|---|---|---|---|
| **Material 3** | Compact <600 · Medium 600–839 · Expanded 840–1199 · Large 1200–1599 · XL ≥1600 ([Android WSC](https://developer.android.com/develop/adaptive-apps/guides/use-window-size-classes)) | 4/8/12 (2°, M2-derived) · 16/24 · margins **16 compact, 24 medium+**, pane spacer 24 ([M3 Breakpoints](https://m3.material.io/foundations/layout/breakpoints/medium)) | Rail **80dp** baseline ([MDC NavigationRail](https://github.com/material-components/material-components-android/blob/0803a22e44af6b5e4c12c8d808367be798e727bb/docs/components/NavigationRail.md)); M3E rail 96 collapsed / 220–360 expanded (2°, [navigation_rail_m3e](https://pub.dev/documentation/navigation_rail_m3e/0.3.4)); drawer deprecated in M3E | Small app bar **64dp** ([AppBarSmallTokens](https://android.googlesource.com/platform/frameworks/support/+/androidx-main/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/AppBarSmallTokens.kt)) | 4dp | Basic dialog **280–560dp**, 24dp padding ([M3 Dialogs](https://m3.material.io/components/dialogs/specs)) |
| **Apple HIG** | Size classes compact/regular; all portrait iPhones are compact width ([HIG Layout](https://developer.apple.com/design/human-interface-guidelines/layout.md)) | No column grid; layout margins (16/20pt unverified) | iPadOS tab bar can convert to a sidebar ([HIG Tab bars](https://developer.apple.com/design/human-interface-guidelines/tab-bars.md)) | Nav bar **44pt** (2°, [thoughtbot](https://thoughtbot.com/blog/migrating-to-native-stack-navigation-with-a-surprise-from-ios-26)) | — | Sheets with medium/large detents ([HIG Sheets](https://developer.apple.com/design/human-interface-guidelines/sheets.md)) |
| **IBM Carbon** | sm 320 · md 672 · lg 1056 · xlg 1312 · max 1584 | 4/8/16/16/16 · 32 total gutter (16 padding each side) · margin 0/16/16/16/24 ([2x Grid](https://carbondesignsystem.com/elements/2x-grid/overview/)) | **256 / 48** ([UIShell](https://svelte.carbondesignsystem.com/components/UIShell); 2° for 48) | **48px** ([UI shell header](https://carbondesignsystem.com/components/UI-shell-header/style/)) | 2/4/8 mini-unit ([Spacing](https://carbondesignsystem.com/elements/spacing/overview/)) | xs 420 · sm 576 · md 768 ([Modal v10](https://v10.carbondesignsystem.com/components/modal/style/)) |
| **Atlassian** | 6 tiers; XXS–S 320–1023, M–XL 1024+ (exact px not retrievable) ([Applying grid](https://atlassian.design/foundations/grid-beta/applying-grid)) | 12 col (2°) · fluid or fixed-narrow/fixed-wide | **320** default, resizable and collapsible ([navigation-system](https://cdn.jsdelivr.net/npm/@atlaskit/navigation-system@9.2.1/constellation/layout/usage.mdx)) | not verified (`TOP_NAVIGATION_HEIGHT` var deprecated) | 8px; space.100 = 8 ([Spacing](https://atlassian.design/foundations/spacing)) | not retrieved |
| **Shopify Polaris** | xs 0 · sm 490 · md 768 · lg 1040 · xl 1440 ([v10 migration](https://github.com/Shopify/polaris-react-archive/blob/main/documentation/guides/migrating-from-v9-to-v10.md)) | No published column grid | **240** (older Frame, [issue #3212](https://github.com/Shopify/polaris/issues/3212)) | not verified | 4px tokens (2°) | not retrieved |
| **Fluent 2** | 320 · 480 · 640 · 1024 · 1366 · 1920 ([Fluent 2 Layout](https://fluent2.microsoft.design/layout)) | 12 common; gutters a multiple of 4; no per-breakpoint values | not published | not published | 4px; ramp 0–56 incl. 2/6/10 ([Layout](https://fluent2.microsoft.design/layout)) | not retrieved |
| **GOV.UK** | mobile 320 · tablet 641 · desktop 769 ([Sass API](https://frontend.design-system.service.gov.uk/sass-api-reference/)) | Fractions (2/3 + 1/3) · gutter **30** · margin **15 / 30** ([toolkit](https://github.com/alphagov/govuk_frontend_toolkit/blob/master/stylesheets/_grid_layout.scss)) | n/a (content site) | ~61 measured (2°) | Multiples of 5, responsive units ([2°](https://open-design.ai/design-system/gov-uk/)) | n/a |
| **shadcn/ui** | Inherits Tailwind | Inherits Tailwind | **256 (16rem) / 48 (3rem) / 288 (18rem) mobile Sheet**; variants sidebar/floating/inset ([Sidebar](https://ui.shadcn.com/docs/components/radix/sidebar); 48 via [2°](https://exawizards.com/exabase/design/docs/components/sidebar/)) | not specified | Tailwind | not retrieved |
| **Tailwind v4** | sm 640 · md 768 · lg 1024 · xl 1280 · 2xl 1536, mobile-first min-width ([Responsive design](https://tailwindcss.com/docs/responsive-design)) | No grid opinion | — | — | not verified | — |

Two numbering philosophies follow from this. **Material's 600/840/1200/1600** fits a library that has to drive Android, iPad and web from one model. **Tailwind's 640/768/1024/1280/1536** is what Next.js teams already write. Redefining Tailwind's tokens to Material values would break shadcn's assumptions, so the recommendation is semantic names with platform-native values (Synth). On rails, the split is between **dense web** (48px icon rail in Carbon and shadcn) and **touch-first** (80dp M3 baseline, 96dp in M3 Expressive). DX needs both. Bootstrap 5.3 (576/768/992/1200/1400, 24px gutter, containers to 1320px) adds no new convention ([Bootstrap Grid](https://getbootstrap.com/docs/5.3/layout/grid/); [Containers](https://getbootstrap.com/docs/5.3/layout/containers/)).

## Recommended web defaults: 256px sidebar, 16/24/32 margins, 1280px page

The table below is the source for the "Layout & Spacing" Figma page on web. The grid applies to the **main region only**. The sidebar sits outside it, and the sidebar's border or surface change, plus the main region's page margin, is the entire separation between them. No system defines a sidebar-to-content gap token, so the recommendation is **0px extra gap** (Synth). If the shadcn `inset` variant is used, its roughly 8px inset around the rounded content panel is a shell detail, separate from page margin (that inset value is unverified).

| Token / item | Compact (<640) | Medium (640–1023) | Expanded (1024–1279) | Large (≥1280) | Basis |
|---|---|---|---|---|---|
| Figma frames | **390×844** | **768×1024** | **1024×768** (check) | **1440×900** (primary), 1280 check | Synth from breakpoints |
| Columns | 4 | 8 | 12 | 12 | Sourced (Material/Bootstrap/Fluent) |
| Gutter | 16 | 24 | 24 | 24 | Sourced (M2/M3, Bootstrap 1.5rem, SharePoint 16/24) |
| Page margin = content padding of main region | **16** | **24** | **32** | **32** (40 optional ≥1536) | Synth (M3 16/24; Carbon effective 32 at md–xlg, 40 at max) |
| Sidebar | Off-canvas drawer **288** (max 320, never full width) + scrim | Icon rail **48**, expands as overlay | Expanded **256** persistent, user-collapsible to 48 | Expanded **256** (token range 240–320) | Sourced widths (shadcn/Carbon/Polaris/Atlassian); breakpoint behaviour Synth |
| Sidebar → content gap | 0 | 0 | 0 | 0 | Synth (no system defines one) |
| App header height | **56** | 56 | **64** | 64 (dense variant **48**) | Sourced (M3 64, Carbon 48); 56 compact Synth |
| Max widths | Full | Full | reading **65ch ≈ 680** · form **640** · settings detail **720** · page **1280** | same; full-bleed opt-out for tables, dashboards, boards, calendars | Reading Sourced (50–75 cpl); others Synth |
| Dialog | Full-screen | S **400** · M **560** · L **800**; min 280; padding **24** | same | same | Sourced range (M3 280–560; Carbon 420/576/768); 3 sizes Synth |
| Right side panel / sheet | Full-screen sheet | Bottom or full sheet | **360** | **400–420** | Sourced (2°, M3 fixed pane 360/412) |
| AI assistant side panel | Full-screen | Full-screen sheet | **360–480**, docked right | 400–480 | Synth |
| Touch/click target | ≥**44** (24 absolute floor) | ≥44 | ≥24 visual, 32–40 controls | same | Sourced (WCAG 2.5.8 / 2.5.5) |
| Control height | 44–48 (touch) | 40 | **40** comfortable · **32** compact | same | Synth (Carbon 32/40/48 sizes) |
| Table row | 56–72 list rows | 48 | **48** comfortable · **32–36** compact | same | Synth |
| Card padding | **16** | 24 | 24 | 24 | Sourced (2°, Atlassian space.200/300) |
| Card / tile gap | 16 | 24 | 24 | 24 (= gutter) | Synth |
| Form: label → input | **8** | 8 | 8 | 8 | Synth (no primary value found) |
| Form: input → hint/error | **4–8** | 4–8 | 4–8 | 4–8 | Synth |
| Form: field → field | **16** | 24 | 24 | 24 | Synth (GOV.UK 20→30 between groups) |
| Form: fieldset → fieldset | **32** | 32 | 40 | 40 | Synth |
| Form: last field → actions | **24** | 32 | 32 | 32 | Synth (M3 dialog body→actions 24) |
| Section gap (vertical rhythm) | **24** | **32** | **40** | **48** | Synth (Carbon spacing-07..09 = 32/40/48) |
| Page title → content | 16 | 24 | 24 | 32 | Synth |
| Spacing ramp | **0, 2, 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96** | | | | Sourced as superset of Carbon/Atlassian/Fluent/Polaris |
| Body / input text | 16px; inputs **≥16px** (prevents iOS zoom) | 16 | 14–16 | 14–16 | Sourced ([Rick Strahl](https://weblog.west-wind.com/posts/2023/Apr/17/Preventing-iOS-Textbox-Auto-Zooming-and-ViewPort-Sizing)) |

Several of these rows rest on specific evidence. Reading width follows Baymard's **50–75 characters per line** for body text ([Baymard](https://baymard.com/blog/line-length-readability)), and a summary of M3 guidance warns against lines past ~80 characters on ultra-wide screens. The page cap of 1280 sits between Polaris's docs site at 1240 ([Polaris #7966](https://github.com/Shopify/polaris-react/issues/7966)) and Bootstrap's 1320 xxl container, while GOV.UK runs a deliberately narrow **960px** content site ([Sass API](https://frontend.design-system.service.gov.uk/sass-api-reference/)). M3's basic dialog, with **24dp padding, 16dp title→body, 24dp body→actions and 8dp between buttons**, is the only primary source for internal spacing, which is why form-to-actions spacing is pegged at 24–32 ([M3 Dialogs](https://m3.material.io/components/dialogs/specs)). Density is a component-level concern. Carbon expresses it through 32px versus 48px side-nav items and through its gutter modes ([UIShell](https://svelte.carbondesignsystem.com/components/UIShell)), and Polaris through table props. DX should apply a comfortable/compact toggle to control and row heights only. Page margins stay fixed.

Navigation choice follows NN/g's hidden-navigation study (179 participants). On **desktop, hidden navigation was used 27% of the time versus 48% for visible**, and tasks were at least 39% slower. On mobile, hidden navigation reached **57% versus 86%** for combo navigation, and discoverability dropped by more than 20% ([NN/g](https://www.nngroup.com/articles/hamburger-menus/)). The rule for DX is a **visible sidebar or top nav on desktop, never a hamburger for primary navigation**. On phones, show up to four or five destinations in a bottom bar, or a labelled "Menu" plus in-page links when the browser chrome makes a bottom bar awkward.

## Native frames now start at 402pt with a 62pt top inset

Mobile changed more in 2025–26 than web did. Apple's iOS 26 tab bar **floats on Liquid Glass**, can minimize on scroll, and can carry a trailing search tab ([HIG Tab bars](https://developer.apple.com/design/human-interface-guidelines/tab-bars.md)). Large titles now live in the scroll view instead of the bar ([Apple Forums 787767](https://developer.apple.com/forums/thread/787767)). Material 3 Expressive made **64dp** the navigation bar's `ContainerHeight` and turned the old 80dp into `TallContainerHeight` ([NavigationBarTokens](https://android.googlesource.com/platform/frameworks/support/+/androidx-main/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/NavigationBarTokens.kt)). It also deprecated the navigation drawer in favour of an expanded rail ([9to5Google](https://9to5google.com/2025/05/14/material-3-expressive-navigation/)). Android 15 made edge-to-edge the default for SDK 35, and **Android 16 removed the opt-out** ([Android 15](https://d.android.com/about/versions/15/behavior-changes-15); [Android 16](https://developer.android.google.cn/about/versions/16/behavior-changes-16?hl=en)). React Native 0.81 deprecated core `SafeAreaView` in favour of `react-native-safe-area-context`, whose hooks **return zero on web**, where CSS `env(safe-area-inset-*)` takes over ([Expo docs](https://docs.expo.dev/versions/v59.0.0/sdk/safe-area-context.md)).

| Item | iOS native (RN) | Android native (RN) | Mobile web | Basis |
|---|---|---|---|---|
| Primary frame | **402×874pt** (iPhone 16 Pro/17/17 Pro/18 Pro) | **412×915dp** (Pixel 8); 412×924 Pixel 9/10 | **390×844 CSS px** | Sourced (2°) ([Use Your Loaf](https://useyourloaf.com/blog/iphone-17-screen-sizes/); [madegooddesigns](https://madegooddesigns.com/tools/screen-sizes/)) |
| Check frames | 375×667 (SE), 390×844, 440×956 (Pro Max) | 360-wide small Android (no primary source) | 360 and 430 wide | Sourced (2°) / Synth |
| Tablet frames | **744×1133** iPad mini; **820×1180** iPad/Air 11" | 600–839dp = medium class → nav rail | 768×1024 | Sourced (2°) / Sourced |
| Top inset | **62pt** (402-wide); 59 (393-wide); 47 (390-wide); 68 (Air) | Status bar, transparent, device-dependent (draw ~24–48dp) | Browser chrome; `env(safe-area-inset-top)` | Sourced (2°); Android height unverified |
| Bottom inset | **34pt** home indicator | Gesture inset, transparent; no targets under it ([edge-to-edge](https://developer.android.com/design/ui/mobile/guides/layout-and-content/edge-to-edge)) | `env(safe-area-inset-bottom)`; size with `svh`/`dvh`, never `100vh` ([web.dev](https://web.dev/blog/viewport-units)) | Sourced |
| Top bar | **44pt** nav bar; large title scrolls with content | **64dp** small app bar; medium-flexible 112/136; large-flexible 120/152 ([tokens](https://android.googlesource.com/platform/frameworks/support/+/androidx-main/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/AppBarMediumFlexibleTokens.kt)) | **56** sticky header | Sourced (2° iOS); web Synth |
| Bottom navigation | Floating glass tab bar, ~**49pt + 34pt inset ≈ 83pt** (developer report); 3–5 tabs; single-word labels | **64dp** nav bar (80 "tall" legacy); 3–5 destinations | Optional sticky bottom bar padded by safe-area inset; else header + labelled Menu | Sourced; iOS geometry is a user report ([Forums 796986](https://developer.apple.com/forums/thread/796986)) |
| Side margins | **16pt** (20 on Max-class, unverified) | **16dp** | **16px** | Sourced (M1 keylines, [legacy](https://m1.material.io/layout/metrics-keylines.html)); iOS Synth |
| Hit target | **44×44pt** (28 min); ~12pt padding around bezelled elements ([HIG Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility.md)) | **48×48dp** | **≥44** recommended; 24 AA floor ([WCAG 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum)) | Sourced |
| Gap between adjacent targets | ≥8 | ≥8 | ≥8 | Synth (common practice, unverified) |
| List rows | ≥44pt; grow with Dynamic Type | **56 / 72 / 88dp** (1/2/3-line); dense 48/64/80 | 48–56 min | Sourced (2°) ([Koder](https://kds.koder.dev/es-ES/reference/components-lists.html)) |
| Sheets | Medium (~½) + large detents, grabber, swipe to dismiss, Cancel leading / Done trailing | Modal bottom sheet **max width 640dp**, 48dp drag-handle target ([Kotlin Slack](https://slack-chats.kotlinlang.org/t/10112703/modalbottomsheet-is-now-forced-to-a-maximum-width-of-640dp-i)) | Bottom sheet ≤640 or centred dialog | Sourced |
| FAB | Not native; use a toolbar button | **56dp**, bottom-right, 16dp above nav bar ([FabBaselineTokens](https://android.googlesource.com/platform/frameworks/support/+/androidx-main/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/FabBaselineTokens.kt)) | Avoid | Sourced size; offset Synth |
| Snackbar / toast | Bottom banner above tab bar; no auto-dismiss for important info | **48dp** (68 large), above nav bar ([SnackbarTokens](https://android.googlesource.com/platform/frameworks/support/+/androidx-main/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/SnackbarTokens.kt)) | Bottom-centre above safe area | Sourced / Synth placement |
| Body text | **17pt** (11 min); support **200%** Dynamic Type | 16sp (unverified) | 16px; inputs ≥16px | Sourced (iOS, web) |
| Back | Edge swipe + chevron | Predictive back, default for API 36 targets ([predictive back](https://developer.android.com/design/ui/mobile/guides/patterns/predictive-back)) | Browser back must work; in-app back link | Sourced |
| Dialogs | Alert / action sheet for confirmations | Basic dialog for decisions; full-screen dialog or sheet for forms | Full-screen dialog <640 | Sourced (M3) / Synth |

Reachability research shapes where elements go inside these frames. Hoober's street observations of 1,333 people found **49% holding the phone one-handed, 36% cradled and 15% two-handed** ([UXmatters 2013](https://uxmatters.com/mt/archives/2013/02/how-do-users-really-hold-mobile-devices.php)). His later analysis of more than 120M touch events found people touch and look most accurately at the **centre**, so key actions belong in the middle and secondary paths along the top and bottom ([UXmatters 2017](https://www.uxmatters.com/mt/archives/2017/07/design-for-fingers-touch-and-people-part-3.php)). Rage-tap analysis suggests edge targets of roughly **11–12mm (≈31–34pt)** versus 7mm in the centre ([Smashing](https://www.smashingmagazine.com/2023/04/accessible-tap-target-sizes-rage-taps-clicks)). For the Figma template, draw the status-bar and home-indicator zones as **variable insets**, let backgrounds run under them, and keep interactive content out. Draw platform differences (back chevron vs arrow, pull-down menu vs ⋮ overflow, action sheet vs dialog, segmented control vs tabs) as **swappable component variants**. Separate screens per platform aren't needed.

## Cross-cutting rules every screen inherits

Four rule sets apply to every showcase page, so each screen card below points back to them. Repeating them per screen would add bulk without information.

**Navigation by size class.** Android maps the components directly: **compact <600 gets a bottom nav bar, medium 600–839 a rail, and expanded ≥840 a rail or persistent drawer**, with list-detail switching from one pane to two at expanded ([Android responsive navigation](https://developer.android.com/develop/ui/views/layout/build-responsive-navigation); [Canonical layouts](https://developer.android.com/develop/ui/compose/layouts/adaptive/canonical-layouts)). Android also advises against reusing the same bottom bar across sizes. M3 Expressive deprecates the drawer, but web sidebars persist everywhere else (Carbon, Atlassian, shadcn). DX should keep the web sidebar and use the expanded rail on native tablets (see the conflicts table).

**Feedback by severity.** Carbon defines seven notification types. Its **banners sit below the header, are never sticky, and only one shows at a time**, and timed auto-dismiss is never used for critical messages ([Carbon Notification pattern](https://carbondesignsystem.com/patterns/notification-pattern)). Material allows **one snackbar at a time with at most one action** ([Material Snackbars](https://material.io/components/snackbars)). Apple asks designers to minimize auto-dismissing elements ([HIG Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility.md)).

| Need | Component | Duration | Focus | ARIA |
|---|---|---|---|---|
| Confirm user's own low-risk action | Snackbar/toast, ≤1 action (e.g. Undo) | Auto-dismiss only if no action | No move | `role="status"` |
| Field or section problem | Inline message | Until resolved | `aria-describedby` | Polite / on submit |
| Page or system state | Banner, 1 at a time, top of content | Until dismissed/resolved | No move | `status`, or `alert` if urgent |
| Async history | Notification centre | User-opened | — | — |
| Must decide before continuing | Dialog | Until action | Trap, return on close | `dialog` / `alertdialog` |

**Loading thresholds.** NN/g's limits are **0.1s** (instant), **1s** (flow of thought) and **10s** (attention) ([NN/g Response times](https://www.nngroup.com/alertbox/response-times.html)). For DX, that means no indicator under ~1s, a skeleton for 1–10s loads with known layout, an inline spinner for small regions, and determinate progress with cancel and background completion past 10s. NN/g says frame-only skeletons are "essentially equivalent to a spinner", so skeletons must mirror the real content geometry ([NN/g Skeleton screens](https://nngroup.com/articles/skeleton-screens/)). Evidence that skeletons improve perceived speed is contested. Delaying a spinner by 300–500ms to avoid flashes is common practice with no source behind it (Synth).

**WCAG 2.2 baseline.** WCAG 2.2 became a W3C Recommendation on 5 Oct 2023. It added nine criteria, six at A/AA: **2.4.11 Focus Not Obscured, 2.5.7 Dragging Movements, 2.5.8 Target Size 24×24, 3.2.6 Consistent Help, 3.3.7 Redundant Entry, 3.3.8 Accessible Authentication**. It also removed 4.1.1 Parsing ([W3C](https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/)). The 2026 WebAIM Million found **95.9% of home pages failing**, with low-contrast text on **83.9%**, missing alt text on 53.1%, missing form labels on 51%, empty links on 46.3% and empty buttons on 30.6%. Pages using ARIA averaged **59.1 errors versus 42** without ([WebAIM Million](https://webaim.org/projects/million/)). For a component library, this means every icon-only button ships with a required accessible name, every input has a visible label, muted text tokens must hit 4.5:1, and native HTML comes before ARIA. 3.2.6 also implies a **fixed "Help" slot**, in the header utility area or footer, that keeps its relative position on sign-in, checkout, settings, wizard and error pages.

## Per-screen templates, grouped into nine showcase families

Each card uses the same eight rows so the Figma pages can mirror them. "Anatomy" lists required elements top to bottom. "H#" refers to Nielsen's ten heuristics ([NN/g](https://www.nngroup.com/articles/ten-usability-heuristics/)): H1 system status, H2 real-world match, H3 control and freedom, H4 consistency, H5 error prevention, H6 recognition over recall, H7 flexibility, H8 minimalism, H9 error recovery, H10 help. The heuristic mappings are the researchers' analysis; NN/g does not publish them per screen.

### Family 1 — Authentication (6 screens)

#### 1.1 Sign in
| Row | Spec |
|---|---|
| Purpose | Return a known user to their account with the least cognitive effort |
| Anatomy | Logo/service name → H1 "Sign in" → passkey/SSO buttons (or passkey autofill on identifier) → divider → email (`autocomplete="username"`) → password (`current-password`) with Show toggle → "Forgot password?" → primary "Sign in" → "Create an account" → help slot |
| Evidence | Use real `<form>/<label>/<button>`, labels above fields, no placeholder-as-label, button says "Sign in" not "Submit", don't disable the button pre-input ([web.dev](https://web.dev/articles/sign-in-form-best-practices.md.txt)). Allow **≥10 attempts** before lockout and never reveal whether the username or password was wrong ([GOV.UK Passwords](https://design-system.service.gov.uk/patterns/passwords)). FIDO's passkey patterns come from 4 rounds of 60–90-minute sessions, including VoiceOver/TalkBack users ([Passkey Central](https://www.passkeycentral.org/design-user-journeys)). H3, H5, H6, H7, H9 |
| Desktop web | Centred card at form max width 400–440 (Synth) on a neutral page; optional split layout with brand panel at ≥1024 |
| Mobile web | Single column; identifier, password and button must sit above the keyboard; `enterkeyhint`; inputs ≥16px |
| Native | OS passkey sheet and password autofill; Apple calls linking out to a browser for sign-in a "poor user experience" ([Apple](https://developer.apple.com/support/offering-account-deletion-in-your-app)) |
| WCAG 2.2 | **3.3.8**: paste and password managers must work. `autocomplete="off"` and paste-blocking are the common failures. Puzzle/math CAPTCHAs fail; WebAuthn and email links (G218) pass ([W3C 3.3.8](https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum.html)). 3.2.6 help slot |

#### 1.2 Sign up / create account
| Row | Spec |
|---|---|
| Purpose | Create an account only when the product genuinely needs one |
| Anatomy | H1 "Create an account" → why an account is needed → passkey/SSO → email → "Create a password" (rules shown up front, Show toggle, `new-password`) → optional consents → "Create account" → "Already have an account? Sign in" → verify-email step (reuses 1.6) |
| Evidence | "The best sign-up form is no sign-up form"; don't double up inputs ([web.dev Sign-up](https://web.dev/articles/sign-up-form-best-practices)). Accounts are "a barrier" that raises drop-out; use "Create a password" labels ([GOV.UK Create accounts](https://design-system.service.gov.uk/patterns/create-accounts)). **18%** of US shoppers abandoned because a site wanted an account ([Baymard](https://baymard.com/blog/cart-abandonment-rate)). H2, H5, H6, H8 |
| Desktop web | Same shell as Sign in; value panel optional at ≥1024 |
| Mobile web | Show toggle replaces "confirm password" |
| Native | iOS apps that allow account creation must also allow in-app deletion (see 5.3) |
| WCAG 2.2 | 3.3.8 covers password creation (paste and generation must work); 3.3.7 no re-entry |

#### 1.3 Forgot password (request)
| Row | Spec |
|---|---|
| Purpose | Start recovery without leaking whether an account exists |
| Anatomy | Back link → H1 "Reset your password" → email (prefilled from sign-in) → "Send reset link" → help slot |
| Evidence | Clearly visible link and easy reset ([web.dev](https://web.dev/articles/sign-in-form-best-practices.md.txt)). Keep the flow secure, "particularly when helping users reset a password" ([GOV.UK](https://design-system.service.gov.uk/patterns/passwords)). H3, H5 |
| Desktop / mobile / native | Identical single-field layout; native uses the email keyboard |
| WCAG 2.2 | 3.3.7: prefill the email |

#### 1.4 Check your email (link sent / magic link)
| Row | Spec |
|---|---|
| Purpose | Confirm the action and set expectations while the user switches context |
| Anatomy | H1 "Check your email" → "If an account exists for x@y, we've sent a link" → expiry time → Resend (with cooldown) → Change email → "Open email app" (native) → help slot |
| Evidence | Email links satisfy 3.3.8 via G218 ([W3C](https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum.html)). Enumeration-safe copy follows GOV.UK. Expiry and cooldown durations are unsourced (Synth). H1, H3 |
| Desktop / mobile / native | Same content; native can deep-link to the mail app |
| WCAG 2.2 | Resend button ≥24px; announce "Email sent" via a status message |

#### 1.5 Create new password (reset)
| Row | Spec |
|---|---|
| Purpose | Set a new credential and get the user back in |
| Anatomy | H1 "Create a new password" → new password (`new-password`, Show toggle, rules) → "Save password" → success and sign-in → offer to create a passkey |
| Evidence | Use `new-password` for the new value and `current-password` for the old ([web.dev](https://web.dev/articles/sign-in-form-best-practices.md.txt)). Block common passwords and don't force periodic changes ([GOV.UK](https://design-system.service.gov.uk/patterns/passwords)). FIDO: prompt passkey creation alongside account tasks ([FIDO patterns](https://fidoalliance.org/design-guidelines/patterns/?lang=ko)). H1, H5 |
| Desktop / mobile / native | Same; native offers system strong-password generation |
| WCAG 2.2 | 3.3.8 paste and generation |

#### 1.6 Two-factor / OTP verification
| Row | Spec |
|---|---|
| Purpose | Verify possession of a second factor quickly and accessibly |
| Anatomy | H1 "Enter the code" → "We sent a 6-digit code to •••• 534" → **one** input `type="text" inputmode="numeric" autocomplete="one-time-code"` → "Verify" → "Resend code" (cooldown shown) → "Use another method" (authenticator, passkey, backup code) → "Remember this device" → help slot |
| Evidence | A single input is "MANDATORY"; don't use `type="number"` ([Chrome](https://developer.chrome.com/docs/modern-web-guidance/guides/forms/sms-otp-form?hl=en)). SMS ends with `@domain #code`, ≤140 characters, for Safari autofill and Android WebOTP. SMS OTP isn't phishing-resistant, so prefer WebAuthn ([web.dev OTP](https://web.dev/articles/sms-otp-form.md.txt)). H1, H3, H5, H7, H9 |
| Desktop web | Safari on macOS fills codes received on the user's iPhone |
| Mobile web | Android uses WebOTP (`navigator.credentials.get`), not `autocomplete` |
| Native | iOS one-time-code content type / Android SMS Retriever (not researched) |
| WCAG 2.2 | **Split digit boxes fail 3.3.8 if pasting fills only the first box**. F109 bans forcing a different format ([W3C F109](https://www.w3.org/WAI/WCAG22/Techniques/failures/F109)). Draw the "boxes" look as CSS on a single input |

### Family 2 — Onboarding and first run (3 screens + component)

#### 2.1 Welcome
| Row | Spec |
|---|---|
| Purpose | State the value and route to Get started or Sign in |
| Anatomy | Illustration (optional) → headline value proposition → one-line support → primary "Get started" → secondary "Sign in". **No carousel by default** |
| Evidence | NN/g: skip onboarding whenever possible. Deck-of-cards tutorials **did not improve task performance**. Onboarding is justified only to collect needed information, personalize, or explain novel features ([NN/g](https://www.nngroup.com/articles/mobile-app-onboarding/)). Apple: "fast, fun, and optional" ([HIG Onboarding](https://developer.apple.com/design/human-interface-guidelines/onboarding.md)). H8, H3 |
| Desktop web | Usually replaced by the marketing site or an empty-state first run |
| Mobile web / native | Full-screen; if a carousel is unavoidable, use a highly visible Skip, few cards and one concept each |
| WCAG 2.2 | Skip/Close keyboard-reachable; pagination dots meet 2.5.8 or act as non-interactive indicators; sticky Next mustn't obscure focus (2.4.11) |

#### 2.2 Permission priming (just-in-time)
| Row | Spec |
|---|---|
| Purpose | Explain the benefit right before the one-shot OS permission dialog |
| Anatomy | Illustration → benefit-led headline → one-line reason → "Continue" (triggers the OS dialog) → "Not now". Variant: permission-denied recovery with "Open Settings" |
| Evidence | "Avoid requesting permission at launch unless the data or resource is required"; write clear purpose strings ([HIG Privacy](https://developer.apple.com/design/human-interface-guidelines/privacy.md)). Web push: never prompt on page load; use a double permission and explain how to turn it off ([web.dev Permission UX](https://web.dev/articles/push-notifications-permissions-ux.md)). H2, H3 |
| Desktop / mobile web | Inline pre-prompt card or sheet, followed by the browser prompt |
| Native | Bottom sheet; a custom button must not mimic the system "Allow" |
| WCAG 2.2 | Sheet focus management; 2.5.8 targets |

#### 2.3 Personalization step(s)
| Row | Spec |
|---|---|
| Purpose | Collect preferences that change what the user sees |
| Anatomy | Progress ("Step 1 of 3") → question → selectable chips/cards → Continue → Skip |
| Evidence | Content preferences are fine at first run, but visual customization should wait, and the app should explain why it wants the data ([NN/g](https://www.nngroup.com/articles/mobile-app-onboarding/)). H1, H3 |
| Desktop / mobile / native | Chips wrap on mobile; card grid at ≥768 |
| WCAG 2.2 | Selected state shown by more than colour; chips ≥24px |
| Component | **Coach mark / contextual tip**: NN/g prefers contextual help at the moment of use over upfront tutorials |

### Family 3 — Home and overview (2 screens)

#### 3.1 Home / feed
| Row | Spec |
|---|---|
| Purpose | Consumption-first landing for content apps |
| Anatomy | Header (search, notifications) → optional filter tabs → card stream → "N new posts" pill → end-of-feed marker. States: skeleton, refreshing, empty/cold-start (follow suggestions), offline (cached content and banner), per-card error |
| Evidence | Android's adaptive codelab turns the feed into a grid with stacked cards at medium width ([codelab](https://developer.android.com/codelabs/adaptive-material-guidance)). Skeletons must mirror the layout ([NN/g](https://nngroup.com/articles/skeleton-screens/)). Infinite scroll can leave the footer unreachable and break the scroll bar ([NN/g](https://www.nngroup.com/articles/infinite-scrolling/)). H1, H3 |
| Desktop web | 2–3 column grid or a centred column at reading width with side rails |
| Mobile web | Single column; explicit refresh; "Load more" if a footer exists |
| Native | Pull-to-refresh (platform guidance not fetched); tapping the active tab scrolls to top ([M1 bottom nav](https://m1.material.io/components/bottom-navigation.html)) |
| WCAG 2.2 | Announce new posts via 4.1.3 status; don't shift the reading position; feed cards need accessible names |

#### 3.2 Dashboard
| Row | Spec |
|---|---|
| Purpose | A "single-page view that imparts at-a-glance information on which users can act quickly" ([NN/g](https://www.nngroup.com/articles/dashboards-preattentive/)) |
| Anatomy | Page header (title, date range, "last updated") → KPI row of **3–6 cards** (value, delta, sparkline; Synth) → primary bar/line chart → secondary table or "top N"/alerts. Operational dashboards put alerts first; analytical ones put trends first |
| Evidence | Encode with length and position. Avoid pie, donut, gauge, radar and 3D charts. Use colour as a secondary cue only, since **~8% of men and 0.5% of women** have a colour-vision deficiency ([NN/g](https://www.nngroup.com/articles/dashboards-preattentive/)). There's no evidence-based KPI count. H1, H4, H6, H8 |
| Desktop web | 12-col grid, full-bleed width; supporting insights pane **70/30** at expanded ([Canonical layouts](https://developer.android.com/develop/ui/compose/layouts/adaptive/canonical-layouts)) |
| Tablet | 50/50 supporting pane |
| Mobile web / native | One column of KPI cards, then full-width charts; supporting pane moves below or into a bottom sheet |
| WCAG 2.2 | Colour-only series fail; legend toggles and range chips ≥24px; draggable widgets need a non-drag "Move" (2.5.7) |

### Family 4 — Data and records (6 screens)

#### 4.1 List / data table
| Row | Spec |
|---|---|
| Purpose | Support NN/g's four tasks: find, compare, view/edit one row, act on records ([NN/g](https://nngroup.com/articles/data-tables)) |
| Anatomy | Page header (title, primary Create, overflow) → toolbar (search, Filter, saved views/tabs, sort, columns, density) → applied-filter chips → table (sticky header, checkbox column, human-readable identifier first, numbers right-aligned) → contextual bulk bar replacing the toolbar on selection → pagination with rows per page |
| Evidence | Freeze headers; show hidden-column state ("15 columns hidden"); prefer a non-modal side panel for editing; inline row actions for 1–2 actions only ([NN/g](https://nngroup.com/articles/data-tables)). "Load more" beat pagination for browsing and infinite scroll for attention, but **>90%** of implementations broke Back ([Smashing/Baymard](https://smashingmagazine.com/2016/03/pagination-infinite-scrolling-load-more-buttons)). GitLab: consider pagination above 20 items ([Pajamas](https://design.gitlab.com/components/infinite-scroll)). H1, H3, H6, H7, H8 |
| Desktop web | Full-bleed (no 1280 cap); rows 48 comfortable / 32–36 compact (Synth) |
| Tablet | Fewer default columns; list-detail at ≥1024 |
| Mobile web / native | 2–3-line list rows; Filter opens a bottom sheet; "Select" mode for bulk; lock the identifier column if the table must scroll horizontally ([NN/g Mobile tables](https://www.nngroup.com/articles/mobile-tables/)). Polaris renders tables as lists on small screens and condenses bulk actions below **490px** ([Polaris](https://polaris-react.shopify.com/components/tables/index-table)) |
| WCAG 2.2 | Drag-to-reorder columns needs a menu (2.5.7); sticky header and bulk bar vs focus (2.4.11); checkboxes and icon actions ≥24px; hover-only actions fail keyboard and touch |

#### 4.2 Detail / record view
| Row | Spec |
|---|---|
| Purpose | Show one record completely and let the user act on it |
| Anatomy | Breadcrumb/back → title, status badge, key metadata ("last changed"), primary action and overflow → tabs (distinct facets) **or** stacked sections with an in-page index → optional supporting pane (activity, comments, related) |
| Evidence | "Persistently highlight the current selection"; set pane min/max widths; offer several ways to reveal hidden panes; 1pt divider ([HIG Split views](https://developer.apple.com/design/human-interface-guidelines/split-views.md)). Supporting pane **70/30 expanded, 50/50 medium**, bottom sheet on compact ([Canonical layouts](https://developer.android.com/develop/ui/compose/layouts/adaptive/canonical-layouts)). H1, H3, H4, H6 |
| Desktop web | Three variants: full page, list-detail split (fixed list ~360, flexible detail), detail with supporting pane |
| Mobile web | Push navigation; Back restores the list scroll position |
| Native | iPad split view in regular width only; on Android, Back from detail-only returns to the list; resizing preserves the selection |
| WCAG 2.2 | Divider drag needs collapse buttons or preset widths (2.5.7); sticky record header vs focus |

#### 4.3 Create / edit form
| Row | Spec |
|---|---|
| Purpose | Capture or change structured data with minimal errors |
| Anatomy | Title → optional intro → fieldsets with headings → single column (max **640**) → label above → hint → input → inline error → required asterisk plus "(optional)" markers → primary action left-aligned under the last field, Cancel beside it → error summary at top on submit → unsaved-changes guard |
| Evidence | Carbon uses only top-aligned labels ([Carbon Forms](https://carbondesignsystem.com/patterns/forms-pattern/)); single column is research-backed ([web.dev](https://web.dev/learn/forms/design-basics)). Mark required **and** optional fields ([NN/g](https://nngroup.com/articles/required-fields)); only **14%** of sites do ([Baymard](https://baymard.com/research-articles/required-optional-form-fields)). Validate on blur, clear errors on correction, show positive validation ([Baymard Inline validation](https://baymard.com/research-articles/inline-form-validation)). **89%** of users enter numbers in varied formats, so accept them; 10–15+ visible fields intimidate ([Baymard Input fields](https://baymard.com/learn/input-fields)). H1, H3, H5, H6, H9 |
| Desktop web | Page form, or a side panel for quick edits; spacing per the web table (8 label gap, 24 between fields, 40 between fieldsets, 32 before actions) |
| Mobile web | Correct `type`/`inputmode`; inputs ≥16px; sticky action bar only with scroll padding |
| Native | "Native mobile always uses top-aligned labels" ([Workday Canvas](https://canvas.workday.com/v8/patterns/forms)); platform date pickers; full-screen dialog/sheet with Cancel/Save in the bar |
| WCAG 2.2 | Sticky save bar vs focus (2.4.11); 3.3.7; visible labels placed per G162 |

#### 4.4 Multi-step wizard
| Row | Spec |
|---|---|
| Purpose | Guide novices through an infrequent, sequential, dependent task |
| Anatomy | Variant A (GOV.UK): Back link → H1 = question → field → "Continue". Variant B (app stepper): "Step 2 of 4: Billing" → content → footer with Back, Save draft and a descriptive Next. Mobile: "Step n of N" text plus a thin progress bar |
| Evidence | Show steps and position, mark completed steps, label Next descriptively, allow save-and-resume, put help beside the wizard rather than over it ([NN/g Wizards](https://www.nngroup.com/articles/wizards/)). Avoid wizards for frequent or expert tasks. GOV.UK removed a 12-step indicator from Carer's Allowance **with no change in completion**, so test without one first ([GOV.UK Question pages](https://design-system.service.gov.uk/patterns/question-pages/)). "One wizard, one task" ([Microsoft](https://learn.microsoft.com/en-ie/Windows/Win32/uxguide/win-wizards)). H1, H3, H5, H6 |
| Desktop web | Centred form column at 640 with the step list on the left or top at ≥1024 |
| Mobile web | One thing per page; browser Back must work except after payment |
| Native | Push navigation; system back = Previous |
| WCAG 2.2 | 3.3.7 auto-populate; 3.2.6 help in the same place each step; question as `h1` avoids a double announcement |

#### 4.5 Review / check answers (wizard and checkout end)
| Row | Spec |
|---|---|
| Purpose | Let users verify everything before an irreversible submit |
| Anatomy | H1 "Check your answers" → summary list grouped by step, each row with a "Change" link → declaration (if needed) → "Submit" / "Place order" → confirmation page |
| Evidence | GOV.UK links "Check answers" from question pages ([GOV.UK](https://design-system.service.gov.uk/patterns/question-pages/)). Baymard finds **72%** of sites fail to collapse completed accordion steps into summaries ([Baymard 2026](https://baymard.com/blog/current-state-of-checkout-ux)). H3, H5, H6 |
| Desktop / mobile / native | Same; "Change" returns to the step and then back to review |
| WCAG 2.2 | "Change" links need context ("Change delivery address") |

#### 4.6 Search results and filters
| Row | Spec |
|---|---|
| Purpose | Find and narrow items with a recoverable query |
| Anatomy | Open search field **≥27 characters wide** with autocomplete → results header (editable query echo, count, sort) → filters (sidebar or bar on desktop; "Filters" sheet with a "Show N results" button on mobile) → applied-filter chips with "Clear all" → results → no-results recovery |
| Evidence | Keep an open text field on desktop and tablet; an icon alone is less noticeable ([NN/g](https://www.nngroup.com/articles/magnifying-glass-icon/)). Autocomplete: **≤10 suggestions on desktop, 4–8 on mobile**, keyboard navigation; only **19%** of sites get every detail right ([Baymard](https://baymard.com/research-articles/autocomplete-design)). Show applied filters explicitly, not just "Filter (3)" ([Baymard](https://baymard.com/research-articles/how-to-design-applied-filters)). Nearly **50%** of sites lack no-results recovery ([Baymard](https://baymard.com/research-articles/no-results-page)). **78%** of mobile sites rate poor to mediocre for filtering ([Baymard 2025](https://baymard.com/research-articles/current-state-product-list-and-filtering)). Load 25–75 results; avoid infinite scroll. H1, H3, H5, H6, H7, H9 |
| Desktop web | Persistent filter sidebar ~256 (Synth) or horizontal bar |
| Mobile web | Full-height filter sheet; horizontally scrolling chip row with a truncated last chip |
| Native | Sheet in compact, popover in regular ([SAP Fiori iOS](https://www.sap.com/design-system/fiori-design-ios/v24-12/foundations/adaptive-layout/multi-column-layout)); trailing search tab on iOS 26 |
| WCAG 2.2 | Chip "×" ≥24px; announce result counts; price sliders need text input (2.5.7) |

### Family 5 — Account and settings (3 screens)

#### 5.1 Settings
| Row | Spec |
|---|---|
| Purpose | Change infrequent preferences; settings aren't the place for frequent actions |
| Anatomy | Top bar (title, search, help) → optional entity header → grouped sections with dividers → rows showing title **and current value**, with chevron, switch or checkbox → "Advanced" disclosure → footer explanation |
| Evidence | AOSP: show a good overview, put frequent items at the top, and treat **more than 10–15 items as overwhelming**. Use "Advanced" only when it hides ≥3 items. Avoid vague titles like "General" ([AOSP](https://source.android.com/docs/core/settings/settings-guidelines?hl=en)). Don't duplicate device settings or put account management inside settings ([Android Settings](https://developer.android.com/design/ui/mobile/guides/patterns/settings)). H1, H4, H6, H8 |
| Desktop web | Two-pane: category nav (~240, Synth) and detail at max **720**; toggles auto-apply; multi-field cards have their own Save |
| Tablet | Split view |
| Mobile web / native | Drill-down lists; link to OS Settings for privacy permissions |
| WCAG 2.2 | Full-row hit areas; help in a consistent place across sub-screens (3.2.6); switch state exposed programmatically |

#### 5.2 Profile / account
| Row | Spec |
|---|---|
| Purpose | View and edit identity, security, billing and data |
| Anatomy | Header (avatar with "Change photo", name, email) → Personal details as summary rows with "Change" → Sign-in & security (password, passkey cards, 2FA, sessions) → Subscription/billing → Privacy & data (download) → danger zone "Delete account" |
| Evidence | Make account details easy to reach and password change obvious ([web.dev](https://web.dev/articles/sign-up-form-best-practices)). Show passkeys as cards with meaningful content and allow removal ([FIDO](https://fidoalliance.org/design-guidelines/patterns/?lang=ko)). Android keeps account management out of settings. H3, H4, H6 |
| Desktop web | Single column at 720 or a settings-style two-pane |
| Mobile web / native | Native photo picker (no full-library permission); grouped list |
| WCAG 2.2 | 3.3.7 prefill; 3.3.8 on re-authentication; avatar alt text from the user's name |

#### 5.3 Delete account flow
| Row | Spec |
|---|---|
| Purpose | Fully delete the account, which is mandatory for iOS apps that allow sign-up |
| Anatomy | Consequences (what's deleted, what's kept and why, timing, subscription warning with Manage link) → re-authenticate → explicit confirmation → "Deletion requested/complete" |
| Evidence | App Store 5.1.1(v) requires initiating **full deletion in-app**; deactivation alone isn't enough. Re-auth is allowed, but call/email/chat requirements aren't (except regulated industries). Must be available in all regions ([Apple](https://developer.apple.com/support/offering-account-deletion-in-your-app)). H1, H3, H5 |
| Desktop / mobile web | Same flow; deep-linkable URL |
| Native | `showManageSubscriptions`; revoke Sign in with Apple tokens |
| WCAG 2.2 | Cancel at every step; confirmation must not rely on typed recall alone if it acts as authentication |

### Family 6 — Communication and AI (4 screens)

#### 6.1 Notifications centre
| Row | Spec |
|---|---|
| Purpose | A durable, revisitable record of system events; it doesn't replace in-context feedback |
| Anatomy | Header + "Mark all as read" → tabs (All / Unread / Mentions) → groups (Today / Earlier) → rows (source icon, title, body, relative time, unread dot, action, overflow) → empty state → link to notification settings |
| Evidence | Carbon's notification panel lists items chronologically, optionally grouped by source or urgency ([Carbon](https://carbondesignsystem.com/patterns/notification-pattern)). Ask for push in context after value is clear ([web.dev](https://web.dev/articles/push-notifications-permissions-ux.md)). Badge cap "99+" is convention (Synth). H1, H6, H8 |
| Desktop web | Popover or right panel (~400, Synth) from the bell in the top bar |
| Mobile web | Full-screen route |
| Native | Tab or top-bar destination plus OS push |
| WCAG 2.2 | Unread shown with dot + bold + accessible text; badge "Messages, 3 unread"; bell has an accessible name |

#### 6.2 Inbox (conversation list)
| Row | Spec |
|---|---|
| Purpose | Find and resume conversations |
| Anatomy | Search → filters → rows (avatar, name, snippet, time, unread count, muted/pinned) → New message |
| Evidence | Make the list one tab stop with arrow keys, Home/End and typeahead ([Smashing 2026](https://smashingmagazine.com/2026/11/making-immersive-llm-chat-experiences-more-accessible/)). On small screens the list becomes a dialog or a separate screen ([MUI X Chat](https://mui.com/x/react-chat/accessibility/)). H1, H6 |
| Desktop web | List pane (~320–360, Synth) beside thread and optional details pane (2–3 panes) |
| Mobile web / native | Separate screens with back; swipe actions duplicated as buttons |
| WCAG 2.2 | Swipe-only archive fails (2.5.7/2.5.1); unread not by colour alone |

#### 6.3 Chat thread
| Row | Spec |
|---|---|
| Purpose | Read and send messages in real time |
| Anatomy | Header (participant, presence, actions) → `role="log"` message list with date separators and per-message hidden headings ("Alex said:") → states (sending, sent, delivered, read, failed + Retry) → composer (labelled textarea, attach, emoji, send) pinned above the keyboard |
| Evidence | `role="log"` = polite, non-atomic live region ([W3C ARIA23](https://w3.org/WAI/WCAG22/Techniques/aria/ARIA23.html)). VoiceOver interrupts with aria-live typing updates while NVDA doesn't, so debounce them ([GOV.UK](https://accessibility.blog.gov.uk/2016/12/09/patterns-for-accessible-webchats/)). Keep focus in the composer after send. H1, H3, H9 |
| Desktop web | Thread at reading width within its pane |
| Mobile web | Scroll the latest message into view on keyboard open; use `dvh` |
| Native | Keyboard-avoiding composer; haptics on send |
| WCAG 2.2 | Icon buttons (send, attach) are the "empty button" failure; targets ≥24px; composer must not obscure focus (2.4.11) |

#### 6.4 AI assistant (full page + side-panel variant)
| Row | Spec |
|---|---|
| Purpose | Let users accomplish tasks through natural-language requests with trust and control |
| Anatomy | Header (assistant name, **AI label**, model/settings, New chat) → optional history sidebar → **empty state**: capability statement + 3–4 example prompts near the input → message log → **generating**: specific progress text and Send→**Stop** → **response**: content, numbered citations and source list, copy/regenerate/edit/thumbs → follow-up suggestions → blocked (coaching copy), error (Retry), rate-limit (reset time), offline (non-AI fallback) → confirmation before agentic or irreversible actions → footer "AI can make mistakes" |
| Evidence | HAX's 18 guidelines (G1 "Make clear what the system can do", G9 efficient correction, G11 explain why, G17 global controls), validated with 49 practitioners against 20 products ([MSR](https://www.microsoft.com/en-us/research/blog/guidelines-for-human-ai-interaction-design/)). Apple: disclose AI, offer curated suggestions, use specific progress text over "Processing…", make outputs easy to refine or revert, ask permission before irreversible tasks, keep feedback voluntary ([HIG Generative AI](https://developer.apple.com/design/human-interface-guidelines/generative-ai.md)). Users "often ignore" prompt suggestions placed badly ([NN/g](https://www.nngroup.com/articles/prompt-suggestions/)). Vague greetings leave users guessing ([NN/g](https://nngroup.com/articles/ai-chatbots-design-guidelines)). Carbon's AI label opens an explainability popover and mustn't be used as decoration ([Carbon](https://carbondesignsystem.com/components/ai-label/usage/)). H1, H3, H5, H6, H9, H10 |
| Desktop web | Full page with history sidebar 256; side panel **360–480** docked right sharing page context (Synth) |
| Mobile web | Full screen; side-panel variant becomes a full-height sheet |
| Native | Platform sheet; disclose on-device versus server processing |
| WCAG 2.2 | **Announce the completed reply, not streamed chunks**; announce "Loading" ~5s after submit and every 5s; keep focus in the input; verbosity controls; respect reduced motion ([Smashing 2026](https://smashingmagazine.com/2026/11/making-immersive-llm-chat-experiences-more-accessible/)). Single consistent assistant entry point (3.2.6) |

### Family 7 — Productivity (3 screens)

#### 7.1 Calendar
| Row | Spec |
|---|---|
| Purpose | See and schedule time-bound events |
| Anatomy | Toolbar (Today, Prev/Next, date label, Day/Week/Month/Agenda switch, time-zone indicator) → left rail (mini-month, calendar list) → grid → event popover or side panel → create form with pickers |
| Evidence | In a UCL controlled study, list view was **faster for finding dates across month breaks**, while the grid was faster for weekdays ([Clinch et al.](https://discovery.ucl.ac.uk/id/eprint/1408077/1/Revised%20Aug%202013.pdf)). M3 offers docked, modal and modal-input date pickers ([Android](https://developer.android.com/develop/ui/compose/components/datepickers)). H1, H2, H5, H6, H7 |
| Desktop web | Week default; full-bleed; popover range picker (double month) ([eBay](https://playbook.ebay.com/design-system/components/date-picker)) |
| Mobile web | Agenda or day default with a collapsible week strip expanding to month (inferred from the UCL study and SAP Fiori); full-screen picker dialog |
| Native | OS pickers; FAB/"+" to create |
| WCAG 2.2 | Drag-to-create/resize needs tap-and-form (2.5.7); swipe-only month change fails 2.5.1, so add Prev/Next; month cells ≥24px |

#### 7.2 Kanban board
| Row | Spec |
|---|---|
| Purpose | Visualize and move work through stages |
| Anatomy | Board header (title, filters, swimlanes, Board/List/Calendar switch) → horizontally scrolling columns (name, count, WIP limit, Add card) → cards (title, metadata, assignee, **"…" menu with "Move to ▸ column" and Move up/down/top/bottom**) |
| Evidence | A kanban board with no single-pointer move is W3C failure **F108** ([W3C F108](https://www.w3.org/WAI/WCAG22/Techniques/failures/F108.html)). Atlassian recommends menus and buttons **over arrow-key drag modes**, restoring focus after a move, and announcing e.g. 'Task "Clean dishes" moved to list "Doing" from "Todo"' ([Atlassian PDnD](https://atlassian.design/components/pragmatic-drag-and-drop/accessibility-guidelines/)). GitHub calls drag-and-drop a "high-risk pattern" ([GitHub](https://github.blog/engineering/user-experience/exploring-the-challenges-in-creating-an-accessible-sortable-list-drag-and-drop/)). H1, H3, H4, H7 |
| Desktop web | Full-bleed; column width ~272–320 (Synth) |
| Mobile web / native | One column per screen with segmented tabs; "Move to…" sheet; List view as the accessible default (Synth; no platform guidance exists) |
| WCAG 2.2 | 2.5.7 (F108); swipe-only alternative fails 2.5.1; drag handles ≥24px; sticky column headers vs focus |

#### 7.3 File manager
| Row | Spec |
|---|---|
| Purpose | Browse, upload, organize and preview files |
| Anatomy | Locations sidebar (≤2 levels) → toolbar (breadcrumb, search, New/Upload, list/grid toggle, sort) → list (name, owner, modified, size, checkbox) or grid (thumbnail, name, checkbox visible on hover **and** focus) → selection bar (Download, Move to…, Share, Delete, count) → preview pane → drop-zone overlay → upload panel (per file: progress, cancel, retry, error) |
| Evidence | Carbon: button upload plus drop zone; per-file loading/success/error with stated size and format limits; sizes 48/40/32 ([Carbon](https://carbondesignsystem.com/components/file-uploader/usage)). Drag-and-drop must never be the only upload path ([QLD Health](https://www.design-system.health.qld.gov.au/components/file-upload/tabs/accessibility)). Use list view for spec-heavy items; **23%** of sites misuse grids ([Baymard](https://baymard.com/research-articles/ecommerce-quick-views)). Show at most two sidebar levels ([HIG Sidebars](https://developer.apple.com/design/human-interface-guidelines/sidebars.md)). H1, H3, H5, H6, H9 |
| Desktop web | Three panes at ≥1280; preview collapses at 1024 |
| Mobile web / native | Back + folder title instead of breadcrumb; "+" opens a picker sheet (Files, Photos, Camera); "Select" mode; button-only upload ([Visa](https://design.visa.com/patterns/file-upload)) |
| WCAG 2.2 | Drag-to-folder needs "Move to…" and marquee select needs checkboxes (2.5.7); announce upload progress |

### Family 8 — Commerce (3 screens)

#### 8.1 Pricing
| Row | Spec |
|---|---|
| Purpose | Help users match feature requirements to a plan |
| Anatomy | H1 + value line → Monthly/Annual segmented control (savings in currency) → 2–4 plan cards (name, audience, price and billing basis, CTA, 3–6 features, one "Recommended" badge) → full comparison matrix (grouped, sticky headers) → FAQ → Contact sales |
| Evidence | Baymard's SaaS study (253+ sessions, 196 guidelines) ([Baymard](https://baymard.com/blog/new-research-digital-subscription-services)): matrices average **40 features**. Group and order them, keep plan headers and prices sticky, don't let wide screens stretch the label-to-checkmark gap, and use row separators or zebra rows ([Baymard](https://baymard.com/blog/saas-scannability-plan-matrix)). Users expect free on the left and enterprise on the right ([Smashing](https://smashingmagazine.com/2022/07/designing-better-pricing-page)). No primary evidence exists for "recommended" badges or an annual default. H1, H2, H6, H8 |
| Desktop web | Matrix capped at the 1280 page width, columns kept tight |
| Mobile web / native | Stacked cards; matrix as per-plan accordion or a 2-plan picker with sticky header; **no 4-column horizontal scroll**; native in-app purchase uses StoreKit/Play Billing sheets |
| WCAG 2.2 | Sticky headers vs focus; toggle state exposed; checkmarks need text ("Included") |

#### 8.2 Checkout
| Row | Spec |
|---|---|
| Purpose | Convert intent into a completed order with minimal friction |
| Anatomy | Reduced header (logo, secure indicator, help; no nav) → steps/accordion → **Guest checkout as the primary option**, express wallets on top → Shipping (address lookup with manual fallback, "Address line 2" behind a link, phone with "why we need this", delivery **dates**) → Payment (autoformatted card, numeric keyboard, billing = shipping checked) → Review → Place order. Order summary in the right column on desktop, collapsible top bar on mobile with the total always visible |
| Evidence | Average cart abandonment **70.22%**; better checkout design could lift conversion **35.26%**. Top reasons: extra costs **40%**, slow delivery 20%, trust 19%, forced account **18%**, too long **17%** ([Baymard](https://baymard.com/blog/cart-abandonment-rate)). Average checkout is **5.1 steps and 11.3 fields**, and fields matter more than steps ([Baymard](https://baymard.com/blog/checkout-flow-ecommerce)). Mark required and optional fields; **32%** missed a required field when only optional ones were marked. **68%** are reluctant to give a phone number ([Baymard 2026](https://baymard.com/blog/current-state-of-checkout-ux)). **9%** of orders had address typos ([Baymard](https://baymard.com/blog/address-validator)). H1, H3, H5, H7, H8, H9 |
| Desktop web | Two columns: form at 640 and summary at ~360 (Synth); single-column form fields (16% of sites wrongly use multi-column fields) |
| Mobile web | The keyboard covers ~50% of the screen in portrait; never use placeholder labels; use single full-name/phone/ZIP fields ([Baymard](https://baymard.com/blog/mobile-checkout)) |
| Native | Apple Pay / Google Pay sheets first |
| WCAG 2.2 | 3.3.7 (billing = shipping, saved addresses); sticky "Place order" vs focus (2.4.11); help in the same place on every step (3.2.6); Cancel and Submit not crowded (2.5.8) |

#### 8.3 Order / subscription confirmation
| Row | Spec |
|---|---|
| Purpose | Confirm success and set expectations; this is the right moment to offer an account |
| Anatomy | Success H1 → order number → delivery date → summary → "Create account (just add a password)" → next steps / help |
| Evidence | Save account creation for the confirmation step; **56%** of sites don't ([Baymard 2026](https://baymard.com/blog/current-state-of-checkout-ux)). H1 |
| Desktop / mobile / native | Same; native adds a wallet/pass if relevant |
| WCAG 2.2 | Move focus to the H1 or announce success |

### Family 9 — System states (7 screens/components)

#### 9.1 404 Page not found
| Row | Spec |
|---|---|
| Purpose | Recover from a bad URL without blame |
| Anatomy | H1 "Page not found" → "If you typed the web address, check it is correct" / "If you pasted… check you copied the entire address" → link to home/search → optional contact |
| Evidence | Avoid "404", "oops", humour, red text and breadcrumbs ([GOV.UK](https://design-system.service.gov.uk/patterns/page-not-found-pages)). NN/g's error-message rubric covers visibility, communication and efficiency ([NN/g](https://www.nngroup.com/articles/error-message-guidelines/)). H2, H9 |
| Desktop / mobile web | Content column at reading width inside the normal shell |
| Native | Deep-link failure state ("This item is no longer available") with Back |
| WCAG 2.2 | Help link keeps its usual position (3.2.6); return HTTP 404 |

#### 9.2 500 Problem with the service
| Row | Spec |
|---|---|
| Purpose | Acknowledge an unexpected failure and say what happened to the user's data |
| Anatomy | H1 "Sorry, there is a problem with the service" → "Try again later" → data status ("We saved your answers… 30 days" / "We have not saved your answers") → alternative route/contact |
| Evidence | One page for all unexpected errors; show it only briefly ([GOV.UK](https://design-system.service.gov.uk/patterns/problem-with-the-service-pages)). Exclude anything that needs the service running: feedback banner, chat widget, footer nav ([DfE](https://becoming-a-teacher.design-history.education.gov.uk/find-teacher-training/updating-error-pages)). H1, H2, H9 |
| Desktop / mobile / native | Static page; native full-screen state with Retry |
| WCAG 2.2 | Use a static contact link where a chat widget would normally sit, to keep 3.2.6 |

#### 9.3 Offline
| Row | Spec |
|---|---|
| Purpose | Explain lost connectivity and preserve work |
| Anatomy | Partial: inline banner "You're offline – changes will sync when you reconnect" over cached content. Full: illustration-free message + Retry |
| Evidence | Workday: "You're offline. Check your Wifi or data connection." + Refresh ([Canvas](https://canvas.workday.com/v9/patterns/errors-and-alerts)). Spectrum: phrase it neutrally ("Your computer appears to be offline"), not accusingly ([Spectrum](https://spectrum.adobe.com/page/writing-for-errors)). H1, H9 |
| Desktop web / PWA | Banner below the header |
| Mobile / native | Banner or full-screen state; queued actions shown as "Pending" |
| WCAG 2.2 | Announce the state change via `role="status"`; banner not sticky over focus |

#### 9.4 Permission denied / restricted
| Row | Spec |
|---|---|
| Purpose | Explain missing access and how to get it |
| Anatomy | App-level: "You don't have access to [resource]" → owner/admin name → Request access → Switch account. OS-level: benefit explanation → "Open Settings" deep link |
| Evidence | UK services use "Restricted" and "Account not authorised" pages ([TNA](https://design-system.nationalarchives.gov.uk/patterns/error-pages/)); iOS permissions change in Settings > Privacy. H3, H9 |
| All | Return HTTP 403 on web |
| WCAG 2.2 | Request button ≥24px; no colour-only meaning |

#### 9.5 Empty states (component with four presets)
| Row | Spec |
|---|---|
| Purpose | Turn "nothing here" into status, learning and a next action |
| Anatomy | (a) First use: headline describing what will appear → benefit → primary Create/Import → Learn more. (b) No results: "No results for 'x'" → suggestions → Clear filters. (c) All done: "You're all caught up", no CTA. (d) Error/permission: cause + fix. Small containers: text + link, no illustration |
| Evidence | NN/g: communicate system status, increase learnability, give direct paths to key tasks ([NN/g](https://www.nngroup.com/videos/empty-states-in-application-design-guidelines/)). Carbon: left-align as a block except in small tiles ([Carbon](https://carbondesignsystem.com/patterns/empty-states-pattern/)). Fiori: avoid several illustrations on one screen ([SAP](https://www.sap.com/design-system/fiori-design-web/v1-136/foundations/best-practices/global-patterns/designing-for-empty-states)). H1, H3, H8, H10 |
| All | Same component; illustration only at ≥medium container size |
| WCAG 2.2 | Decorative illustrations get `alt=""`; CTA has a descriptive label |

#### 9.6 Maintenance (503) and status banners
| Row | Spec |
|---|---|
| Purpose | Communicate planned or ongoing unavailability with exact times |
| Anatomy | Page: service name → H1 "Sorry, the service is unavailable" → **day, date, time** of return (or "later") → saved-data status → alternative. Banners: scheduled (info; start and end with time zone; status link), incident (warning; what's affected; "last updated") |
| Evidence | Avoid "maintenance" and "improvements"; return 503 ([GOV.UK](https://design-system.service.gov.uk/patterns/service-unavailable-pages)). Example: "This service will be unavailable from 8am to 6pm on Tuesday 16 May 2023" ([HMRC](https://design.tax.service.gov.uk/patterns-hmrc-govuk-team/service-availability-and-service-issues)). H1, H2, H3 |
| Desktop / mobile web | Banner below the header, one at a time |
| Native | Remote-config full-screen block, or banner + Retry (Synth) |
| WCAG 2.2 | Banner not sticky over focus (W3C's own 2.4.11 failure example); dismiss control ≥24px |

#### 9.7 Loading (skeleton / progress) — state set for every screen
| Row | Spec |
|---|---|
| Purpose | Show system status during waits |
| Anatomy | Skeleton matching the final geometry; inline spinner; determinate bar with cancel for >10s |
| Evidence | NN/g 0.1/1/10s limits; frame-only skeletons equal spinners (see cross-cutting rules). H1 |
| WCAG 2.2 | `aria-busy` on the region and a status announcement on completion; respect reduced motion |

## Per-screen heuristic checklist for design review

Each line is a pass/fail gate for the showcase pages. Checks come from the cards above; the H-mapping is analytical.

| Screen | Must pass |
|---|---|
| Sign in | Paste and password managers work (3.3.8) · generic credential error (H9) · ≥10 attempts (H5) · Show toggle (H3) · help slot fixed (3.2.6) |
| Sign up | Guest/no-account path considered (H8) · password rules visible before typing (H5) · no confirm fields (H8) · `new-password` (H6) |
| Forgot / check email / reset | Enumeration-safe copy (H5) · email prefilled (3.3.7) · resend + change email (H3) · expiry shown (H1) |
| 2FA / OTP | Single pasteable input (3.3.8) · destination masked and shown (H1) · alternative method (H3) · expired vs wrong code messages (H9) |
| Welcome / onboarding | Skippable (H3) · no default carousel (H8) · progress shown (H1) |
| Permission priming | Asked at moment of need (H2) · "Not now" (H3) · denied state links to Settings (H9) |
| Home / feed | Skeleton mirrors layout (H1) · new content doesn't shift position (H3) · offline shows cached content (H1) |
| Dashboard | "Last updated" visible (H1) · no pie/gauge/3D (H8) · units and comparison period labelled (H6) · colour + shape, never colour alone (NN/g) |
| List / table | Identifier first, sticky header (H6) · active filters and selection count visible (H1) · bulk undo (H3) · non-drag column reorder (2.5.7) |
| Detail | Selection highlighted in list (H1) · Back restores position (H3) · same header anatomy across record types (H4) |
| Form | Top labels, single column (H6) · required and optional marked (H5) · on-blur validation (H5) · error summary + inline (H9) · unsaved-changes guard (H3) |
| Wizard / review | Position shown or deliberately omitted after testing (H1) · Back works (H3) · Check answers before submit (H5) · no re-entry (3.3.7) |
| Search & filters | Open field ≥27ch (H6) · applied chips + Clear all (H3) · no-results recovery (H9) · result count announced (4.1.3) |
| Settings | Current values shown (H1) · ≤10–15 items per screen (H8) · toggles apply immediately, forms have Save (H4) |
| Profile / delete | Prefilled edits (3.3.7) · deletion fully in-app with consequences (H5) · cancel at each step (H3) |
| Notifications | Unread not colour-only (H1) · mark all read (H7) · settings link (H10) · permission asked in context (H2) |
| Inbox / chat | `role="log"` thread (4.1.3) · message status in text (H1) · Retry on failure (H9) · swipe has button equivalent (2.5.7) |
| AI assistant | Capabilities and limits stated (H10) · specific progress + Stop (H1/H3) · edit/regenerate/undo (H3) · confirm irreversible actions (H5) · completed reply announced once (4.1.3) |
| Calendar | Today/now indicator (H1) · Prev/Next buttons, not swipe-only (2.5.1) · tap-to-create alternative (2.5.7) · time zone shown when it differs (H2) |
| Kanban | "Move to…" menu on every card (2.5.7/F108) · move announced and focus restored (H1) · undo move (H3) |
| File manager | Button upload (2.5.7) · per-file progress/error (H1/H9) · "Move to…" (2.5.7) · trash/undo delete (H3) |
| Pricing | Sticky plan headers (H6) · grouped features (H8) · total price incl. fees clear (H1) |
| Checkout | Guest primary (H8) · costs early (H1) · billing = shipping default (3.3.7) · data retained after error (H9) · sticky bar doesn't hide focus (2.4.11) |
| 404 / 500 / 503 | Plain language, no codes (H2) · data-saved status (H1) · alternative route (H3) · no service-dependent widgets |
| Offline / permission / empty | Cause stated (H1) · one recovery action (H9) · one illustration max (H8) |

## Source conflicts and unverified values to resolve consciously

| Topic | Disagreement | Resolution for DX |
|---|---|---|
| Breakpoint set | M3 600/840/1200/1600 vs Tailwind 640/768/1024/1280/1536 vs Carbon 672/1056/1312 vs Fluent 480/640/1024/1366/1920 | Semantic names; Tailwind values on web, M3 on native (Synth) |
| Android bottom nav height | 80dp (pre-Expressive M3, [flex_color_scheme](https://pub.dev/documentation/flex_color_scheme/7.3.0/flex_color_scheme/FlexSubThemesData/navigationBarHeight.html)) vs **64dp** (M3E tokens) | 64dp; 80 only for legacy parity |
| Rail width | 48px (Carbon, shadcn) vs 80dp (M3 baseline) vs 96dp (M3E, secondary) | 48 web; 80 native tablet (96 if adopting M3E fully) |
| Navigation drawer | Deprecated in M3E vs Android's adaptive guide still listing a persistent drawer for many items at expanded; web systems all use sidebars | Keep web sidebar; native tablets use expanded rail |
| Expanded sidebar | 240 Polaris · 256 Carbon/shadcn/M2 · 320 Atlassian · M3E rail 220–360 | 256 default, token range 240–320 |
| iOS touch target | HIG 44×44pt vs web.dev's "Apple suggests 48×48 px" | Follow HIG: 44pt |
| iOS tab bar geometry | No Apple figure; 49+34pt from a developer forum report | Treat as estimate; take dimensions from Apple Design Resources |
| iOS layout margins | 16/20pt widely used; no primary source found | 16pt default (Synth) |
| Mobile body text | 16px norm vs web.dev's ~20px suggestion for Chrome Android readability | 16px body, inputs ≥16px; test 17–18 for reading-heavy screens |
| Cart-abandonment reasons | Older Baymard figures (48% costs / 24–26% account / 22% too long) still widely quoted vs live page 40/18/17 | Cite the live page |
| Guest checkout failure rate | 62% (2025 edition) vs 47% (older article) | Cite by benchmark year |
| Inline validation absence | 31% vs 32% within the same Baymard article | Use 31% |
| Applied-filter overview | 28% vs 20% of sites lacking it | Cite by page and date |
| WebAIM element growth | 14.3% (primary) vs 22.5% (secondary summary) | 14.3% |
| Confirm-password field | Common practice vs web.dev "don't double up inputs" | Show toggle instead |
| Wizard progress indicator | NN/g: show steps and position vs GOV.UK: test without one | Show "Step n of N" in app steppers; omit in GOV.UK-style flows unless reliable |
| Keyboard drag on boards | Jira Server's Space + arrow model vs Atlassian PDnD's recommendation against arrow-key drag | Menus and buttons first; arrow keys optional extra |
| Skeleton effectiveness | Viget test found no perceived-speed gain vs academic study finding gains (both secondary) | Use skeletons only when geometry matches |
| Polaris breakpoints | v10 tokens (490/768/1040/1440) vs pre-v10 (560/768/1008/1776); Polaris React now deprecated | Reference only |
| Unverified (Synth) | Form spacing, section rhythm, density row heights, 8px inter-target gap, FAB 16dp offset, spinner delay, badge "99+", AI panel width, resend cooldown/expiry | Document as house decisions on the Layout page and revisit after usability testing |

## Conclusion

Few of the risky decisions in this library concern pixels. The spacing systems agree closely enough that DX can pick 16/24/32 margins and a 256px sidebar and move on. The decisions that carry risk are the ones that silently fail standards or research. Split OTP boxes break paste (3.3.8). Kanban boards without a "Move to" menu are a named W3C failure (F108). Sticky checkout bars hide focus (2.4.11). Hamburger-only navigation cut discoverability by more than 20% in NN/g's testing. So the showcase pages should present **state sets and interaction alternatives** (empty, loading, error, offline, non-drag, keyboard) as first-class frames alongside the happy path. Agency clients will copy the happy path, and only the library can make the accessible alternative the default.

The platform baseline is also moving faster than most design-system documentation. iOS 26's floating glass bars, M3 Expressive's 64dp nav bar and deprecated drawer, Android 16's mandatory edge-to-edge and predictive back, the 402pt iPhone width, and Baymard's checkout retest due in Q2 2027 have all landed or been announced within roughly the last two years. Several key dimensions exist only as secondary measurements. Each value on the "Layout & Spacing" page should therefore carry its basis label and a per-value "last verified" date, matching the per-page "last changed" stamp. Synthesized values (form spacing, rhythm, density) should be marked as house decisions that usability testing can overturn, and they shouldn't be presented as industry standards.
