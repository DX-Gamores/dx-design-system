// DX Design System · Figma release audit (13 checks) — Phase 4 · A4, 23 Dec 2026
//
// Read-only. Run it through the Figma MCP `use_figma` tool (Claude) or any plugin runner, one batch of
// pages per call (Figma loads pages on demand; ~20 pages per call stays fast). Paste the page ids into PAGE_IDS
// and set PART to "components" or "pages". Results come back as counts plus up to 8 examples per check.
//
// PART "components"  → C1 raw colours in components · C2 text without a style in components ·
//                       C3 descriptions (summary + "———" + spec) · N1 Hover/Focus/Pressed variants in use ·
//                       N2 prototype links resolve and avoid removed variants · N3 page stamps
// PART "pages"       → raw colours and unstyled text on every layer (legacy "Documentation" sections counted apart) ·
//                       broken instances · private parts (_ or . components) inside published ones ·
//                       garbled descriptions (&quot; &amp; …) · Focus instances whose ring a clipping parent would cut
// Checks not in this file: +40% text (pseudo-locale pass on templates), contrast (npm run brands + tests/tokens.spec.ts),
// data-viz themes. See docs/WORKFLOW.md → Release steps.
const PAGE_IDS = []; // e.g. ["4:172", "27:2"]
const PART = "components";
if (PART === "components") { return await (async () => {
const STATE_GONE = new Set(["Hover", "Focus", "Pressed"]);
const res = { pages: [], c1_unboundColor: [], c2_noTextStyle: [], c3_description: [], n1_stateUsage: {}, n2_reactions: [], n3_pageHygiene: [], counts: {} };
const inc = (k, n = 1) => res.counts[k] = (res.counts[k] || 0) + n;
const ex = (arr, v) => { if (arr.length < 8) arr.push(v); };
function insideInstance(n, stop) { let p = n.parent; while (p && p !== stop) { if (p.type === "INSTANCE") return true; p = p.parent; } return false; }
function hasBoundColor(n, key) { const b = n.boundVariables && n.boundVariables[key]; return Array.isArray(b) && b.length > 0; }
for (const pid of PAGE_IDS) {
  const page = await figma.getNodeByIdAsync(pid); await page.loadAsync();
  const stamp = page.children.find(n => n.type === "INSTANCE" && n.name === "Page Stamp");
  if (!stamp && page.children.length) ex(res.n3_pageHygiene, page.name + ": no Page Stamp");
  if (!page.children.length) ex(res.n3_pageHygiene, page.name + ": empty page");
  const comps = page.findAllWithCriteria({ types: ["COMPONENT", "COMPONENT_SET"] });
  for (const c of comps) {
    const isVariant = c.type === "COMPONENT" && c.parent && c.parent.type === "COMPONENT_SET";
    // C3 descriptions: published, top-level components / sets only
    if (!isVariant && !/^[._]/.test(c.name)) { inc("c3_checked"); const md = c.descriptionMarkdown || ""; if (!md.trim()) { inc("c3_fail"); ex(res.c3_description, c.name + ": no description"); } else if (c.name.indexOf("Screen Kit/") !== 0 && md.indexOf("\n———\n") < 0) { inc("c3_fail"); ex(res.c3_description, c.name + ": no summary/spec divider"); } }
    if (c.type === "COMPONENT_SET") continue;
    if (/^[._]/.test(c.name) || (isVariant && /^[._]/.test(c.parent.name))) continue; // private / doc / screen bodies
    for (const n of [c, ...c.findAll(() => true)]) {
      if (n !== c && insideInstance(n, c)) continue;
      // C1 colours
      for (const key of ["fills", "strokes"]) { const ps = n[key]; if (!Array.isArray(ps)) continue; ps.forEach((p, i) => { if (p.type !== "SOLID" || p.visible === false) return; inc("c1_checked"); if (!(p.boundVariables && p.boundVariables.color) && !hasBoundColor(n, key)) { inc("c1_fail"); ex(res.c1_unboundColor, (isVariant ? c.parent.name + " / " + c.name : c.name) + " › " + n.name + " (" + key + ")"); } }); }
      // C2 text styles
      if (n.type === "TEXT") { inc("c2_checked"); if (!n.textStyleId || typeof n.textStyleId !== "string") { inc("c2_fail"); ex(res.c2_noTextStyle, (isVariant ? c.parent.name + " / " + c.name : c.name) + " › " + n.name); } }
    }
  }
  // N1 usage of variants that step B removes (outside their own component sets)
  for (const i of page.findAllWithCriteria({ types: ["INSTANCE"] })) {
    const m = i.mainComponent; if (!m || !m.parent || m.parent.type !== "COMPONENT_SET") continue;
    const st = m.variantProperties && m.variantProperties.State; if (!STATE_GONE.has(st)) continue;
    let p = i.parent, inSet = false; while (p && p.type !== "PAGE") { if (p.type === "COMPONENT_SET") { inSet = true; break; } p = p.parent; } if (inSet) continue;
    inc("n1_fail"); const k = page.name; res.n1_stateUsage[k] = (res.n1_stateUsage[k] || 0) + 1;
  }
  // N2 reactions resolve and do not point at Hover/Focus/Pressed variants
  for (const n of page.findAll(x => "reactions" in x && x.reactions.length > 0)) {
    for (const r of n.reactions) for (const a of (r.actions || (r.action ? [r.action] : []))) { if (!a || a.type !== "NODE") continue; inc("n2_checked"); const d = a.destinationId && await figma.getNodeByIdAsync(a.destinationId);
      if (!d) { inc("n2_fail"); ex(res.n2_reactions, n.name + ": destination missing"); } else if (d.variantProperties && STATE_GONE.has(d.variantProperties.State)) { inc("n2_fail"); ex(res.n2_reactions, n.name + " → " + d.name + " (removed in B)"); } }
  }
  res.pages.push(page.name);
}
return res;
})(); }
return await (async () => {
const r = { counts: {}, ex: {} };
const inc = (k, n = 1) => r.counts[k] = (r.counts[k] || 0) + n;
const ex = (k, v) => { (r.ex[k] ||= []); if (r.ex[k].length < 6) r.ex[k].push(v); };
function inInst(n) { let p = n.parent; while (p && p.type !== "PAGE") { if (p.type === "INSTANCE") return true; p = p.parent; } return false; }
function inLegacyDocs(n) { let p = n; while (p && p.type !== "PAGE") { if (p.type === "SECTION" && /^Documentation/.test(p.name)) return true; p = p.parent; } return false; }
for (const pid of PAGE_IDS) {
  const page = await figma.getNodeByIdAsync(pid); await page.loadAsync();
  for (const n of page.findAll(x => !inInst(x))) {
    const legacy = inLegacyDocs(n) ? "_legacyDocs" : "";
    if (n.type !== "SECTION") for (const key of ["fills", "strokes"]) { const ps = n[key]; if (!Array.isArray(ps)) continue; for (const p of ps) { if (p.type !== "SOLID" || p.visible === false) continue; inc("rawColour_checked"); const bound = (p.boundVariables && p.boundVariables.color) || (n.boundVariables && Array.isArray(n.boundVariables[key]) && n.boundVariables[key].length); const styled = key === "fills" ? (typeof n.fillStyleId === "string" && n.fillStyleId) : (typeof n.strokeStyleId === "string" && n.strokeStyleId); if (!bound && !styled) { inc("rawColour" + legacy); ex("rawColour" + legacy, page.name + " › " + n.name); } } }
    if (n.type === "TEXT") { inc("text_checked"); if (!(typeof n.textStyleId === "string" && n.textStyleId)) { inc("textNoStyle" + legacy); ex("textNoStyle" + legacy, page.name + " › “" + n.characters.slice(0, 32) + "”"); } }
    if (n.type === "INSTANCE") { inc("inst_checked"); const m = n.mainComponent; if (!m) { inc("brokenInst"); ex("brokenInst", page.name + " › " + n.name); continue; }
      if (m.variantProperties && m.variantProperties.State === "Focus") { let p = n.parent, inSet = false; while (p && p.type !== "PAGE") { if (p.type === "COMPONENT_SET") inSet = true; p = p.parent; }
        if (!inSet) { inc("focus_inst_checked"); const b = n.absoluteBoundingBox; let q = n.parent; while (q && q.type !== "PAGE") { if (q.clipsContent && q.absoluteBoundingBox) { const c = q.absoluteBoundingBox; if (b.x - c.x < 4 || b.y - c.y < 4 || c.x + c.width - (b.x + b.width) < 4 || c.y + c.height - (b.y + b.height) < 4) { inc("silentRing"); ex("silentRing", page.name + " › " + n.name + " in " + q.name); } break; } q = q.parent; } } } }
  }
  for (const c of page.findAllWithCriteria({ types: ["COMPONENT", "COMPONENT_SET"] })) {
    const isVariant = c.type === "COMPONENT" && c.parent.type === "COMPONENT_SET"; const top = isVariant ? c.parent : c;
    if (/^[._]/.test(top.name)) continue;
    if (!isVariant) { inc("desc_checked"); if (/&(quot|amp|#39|lt|gt);/.test(c.descriptionMarkdown || "")) { inc("garbled"); ex("garbled", c.name); } }
    if (c.type === "COMPONENT") for (const i of c.findAllWithCriteria({ types: ["INSTANCE"] })) { const m = i.mainComponent; const mn = m && (m.parent && m.parent.type === "COMPONENT_SET" ? m.parent.name : m.name); if (mn && /^[._]/.test(mn)) { inc("privateParts"); ex("privateParts", top.name + " › " + mn); } }
  }
}
return r;
})();
