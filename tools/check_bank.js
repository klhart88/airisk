// Structural checks for every unit's content (plan v0.5 rules). Usage: node tools/check_bank.js [unitId ...]
const fs = require("fs"), path = require("path"), vm = require("vm");
const root = path.join(__dirname, "..");
const ctx = { console, window: {} }; ctx.window = ctx; vm.createContext(ctx);
const run = f => vm.runInContext(fs.readFileSync(path.join(root, f), "utf8"), ctx, { filename: f });
run("js/core.js"); run("content/artifacts.js");
fs.readdirSync(path.join(root, "content")).filter(f => f.endsWith(".js") && f !== "artifacts.js").sort().forEach(f => run("content/" + f));
const P = ctx.PROGRAM, C = ctx.UNIT_CONTENT, A = ctx.ARTIFACTS, R = ctx.READINESS, want = process.argv.slice(2);
const comps = new Set(P.bok.flatMap(d => Object.keys(d.comps))), concerns = new Set(Object.keys(P.concerns));
let problems = 0, seenIds = new Set();
const bad = (u, msg) => { problems++; console.log(`  ✗ ${u} ${msg}`); };
for (const meta of P.units) {
  const u = C[meta.id]; if (!u) { if (!want.length || want.includes(meta.id)) console.log(`${meta.code}: no content yet`); continue; }
  if (want.length && !want.includes(meta.id)) continue;
  const before = problems; const tag = meta.code;
  if (!u.focus) bad(tag, "no focus"); if (!Array.isArray(u.objectives) || u.objectives.length !== 3) bad(tag, "needs 3 objectives");
  if (!Array.isArray(u.primer) || u.primer.length < 3) bad(tag, "primer needs at least 3 sections");
  (u.primer || []).forEach((s, i) => { if (!s.h || !s.body || s.body.length < 200) bad(tag, `primer ${i} too thin`); });
  for (const L of [1, 2, 3]) { const n = u.quiz.filter(q => q.lv === L).length; if (n !== 8) bad(tag, `L${L} pool has ${n} questions (want 8)`); }
  u.quiz.forEach((q, i) => {
    const t = q.id || `#${i}`;
    if (!q.id || !q.id.startsWith(meta.id + "-")) bad(tag, `${t} id should start with ${meta.id}-`);
    if (seenIds.has(q.id)) bad(tag, `${t} duplicate id`); seenIds.add(q.id);
    if (!Array.isArray(q.opts) || q.opts.length !== 4) bad(tag, `${t} needs 4 options`);
    if (new Set(q.opts).size !== q.opts.length) bad(tag, `${t} duplicate options`);
    if (!(q.a >= 0 && q.a < 4)) bad(tag, `${t} answer index out of range`);
    if (!q.term || !q.def || !q.why) bad(tag, `${t} missing term/def/why`);
    if (q.sec == null || !u.primer[q.sec]) bad(tag, `${t} sec ${q.sec} is not a primer section`);
    if (!comps.has(q.bok)) bad(tag, `${t} BoK code "${q.bok}" unknown`);
    (q.c || []).forEach(c => { if (!concerns.has(c)) bad(tag, `${t} concern ${c} unknown`); });
    if (q.twin) { const o = u.quiz.find(x => x.id === q.twin); if (!o) bad(tag, `${t} twin of missing ${q.twin}`); else if (o.lv !== q.lv) bad(tag, `${t} twin at a different level`); }
    if (q.ds && (!/^\d{4}-\d{2}-\d{2}$/.test(q.ds.review || "") || !q.ds.src)) bad(tag, `${t} date-sensitive tag needs review date and source`);
    const lens = q.opts.map(o => o.length), right = lens[q.a], longest = Math.max(...lens);
    if (right === longest && right > 1.9 * (lens.reduce((a, b) => a + b, 0) - right) / 3) console.log(`  · ${tag} ${t}: correct option is much longer than the others (a give-away?)`);
  });
  for (const L of [1, 2, 3]) {
    const pool = u.quiz.filter(q => q.lv === L), pairs = pool.filter(q => q.twin).length;
    if (pool.length - pairs < 4) bad(tag, `L${L} can't draw 4 without a twin pair`);
    const spread = [0, 1, 2, 3].map(k => pool.filter(q => q.a === k).length); if (Math.max(...spread) > 4) bad(tag, `L${L} answer positions lopsided ${JSON.stringify(spread)}`);
  }
  const codes = new Set(u.quiz.map(q => q.bok)); meta.bok.forEach(b => { if (!codes.has(b)) bad(tag, `no question tagged with the unit's BoK code ${b}`); });
  if (!Array.isArray(u.keyQs) || u.keyQs.length < 6) bad(tag, "needs at least 6 questions to ask"); else u.keyQs.forEach((k, i) => { if (!k.lv || !k.q || !k.when || !["vendor", "owner", "leadership"].includes(k.who)) bad(tag, `keyQ ${i} incomplete`); });
  const sc = u.scene;
  if (!sc) bad(tag, "no scene"); else {
    const pi = sc.beats.findIndex(b => b.pause), aids = new Set(), cast = new Set(sc.cast.map(c => c.id));
    if (!sc.beats[0] || !sc.beats[0].intro) bad(tag, "scene should open with an intro beat");
    if (!cast.has("you")) bad(tag, "scene cast needs 'you'");
    if (pi < 0) bad(tag, "scene has no pause"); else { const opts = sc.beats[pi].options; if ([1, 2, 3].some(L => !opts.find(o => o.lv === L))) bad(tag, "pause needs one option per level"); opts.forEach(o => { if (!o.note || !o.outcome || !o.outcome.startsWith(`Your L${o.lv}`) || !Array.isArray(o.branch) || !o.branch.length) bad(tag, `option L${o.lv} incomplete (outcome must start "Your L${o.lv}")`); }); }
    const end = sc.beats.find(b => b.end); if (!end || !end.takeaway) bad(tag, "scene has no end beat with a takeaway"); else if (end.sec != null && !u.primer[end.sec]) bad(tag, "end beat sec invalid");
    sc.beats.concat(pi >= 0 ? sc.beats[pi].options.flatMap(o => o.branch) : []).forEach((b, i) => { if (b.who && !cast.has(b.who)) bad(tag, `beat ${i} speaker "${b.who}" not in cast`); if (b.action) { if (aids.has(b.action.aid)) bad(tag, `duplicate action ${b.action.aid}`); aids.add(b.action.aid); if (!b.action.label || !b.action.a) bad(tag, `action ${b.action.aid} incomplete`); } });
  }
  const parts = [].concat(u.build || []); if (!parts.length) bad(tag, "no build step");
  parts.forEach((p, i) => {
    const art = A[p.art]; if (!art) { bad(tag, `build ${i} artifact ${p.art} unknown`); return; }
    if (p.rows) { const cols = new Set(art.columns.map(c => c[0])); (p.cols || []).forEach(c => { if (!cols.has(c)) bad(tag, `build ${i} column ${c} not in ${p.art}`); if (!(p.guide || {})[c]) bad(tag, `build ${i} column ${c} has no field guide`); if (!(p.prompt || {})[c]) bad(tag, `build ${i} column ${c} has no prompt`); }); }
    else { const fields = new Set(art.sections.flatMap(s => s.fields.map(f => f[0]))); if (art.subjects && !art.subjects[p.subject || "docassist"]) bad(tag, `build ${i} subject ${p.subject} unknown`); (p.fields || []).forEach(f => { if (!fields.has(f)) bad(tag, `build ${i} field ${f} not in ${p.art}`); if (!(p.guide || {})[f]) bad(tag, `build ${i} field ${f} has no field guide`); if (!(p.prompt || {})[f]) bad(tag, `build ${i} field ${f} has no prompt`); }); }
  });
  // Scene notes: keys on beats must be Build fields ("a1:docassist:field") or rows parts ("rows:a2").
  const noteKeys = new Set(); parts.forEach(p => { if (p.rows) noteKeys.add("rows:" + p.art); else (p.fields || []).forEach(f => noteKeys.add(`${p.art}:${p.subject || "docassist"}:${f}`)); });
  let placed = new Set();
  if (sc) { const pi2 = sc.beats.findIndex(b => b.pause); sc.beats.concat(pi2 >= 0 ? sc.beats[pi2].options.flatMap(o => o.branch) : []).forEach(b => (b.note || []).forEach(k => { if (!noteKeys.has(k)) bad(tag, `scene note "${k}" is not a Build field of this unit`); else placed.add(k); })); }
  u._notes = `${placed.size}/${noteKeys.size}`;
  if (!Array.isArray(u.criteria) || u.criteria.length < 3) bad(tag, "needs at least 3 criteria");
  if (P.parts.some(p => p.end === meta.id) && !u.briefPrompt) bad(tag, "last unit of a Part needs a briefPrompt");
  if (!Array.isArray(u.terms) || u.terms.length < 4) bad(tag, "needs at least 4 terms");
  const lv = [1, 2, 3].map(L => u.quiz.filter(q => q.lv === L).length).join("/");
  console.log(`${tag} ${meta.title}: pool ${lv}, twins ${u.quiz.filter(q => q.twin).length}, BoK ${[...codes].join(" ")}, scene notes ${u._notes}${problems === before ? "  ✓" : ""}`);
}
if (!want.length || want.includes("readiness")) {
  const before = problems, per = {};
  R.forEach((q, i) => { const t = q.id || `R#${i}`; if (seenIds.has(q.id)) bad("readiness", `${t} duplicate id (or reused from a module quiz)`); seenIds.add(q.id);
    if (!P.bok.find(d => d.id === q.domain)) bad("readiness", `${t} domain ${q.domain} unknown`); if (!comps.has(q.bok) || !q.bok.startsWith(q.domain + ".")) bad("readiness", `${t} BoK ${q.bok} doesn't match domain`);
    if (!Array.isArray(q.opts) || q.opts.length !== 4 || new Set(q.opts).size !== 4 || !(q.a >= 0 && q.a < 4) || !q.why) bad("readiness", `${t} malformed`); per[q.domain] = (per[q.domain] || 0) + 1; });
  console.log(`Readiness bank: ${R.length} items ${JSON.stringify(per)}${problems === before ? "  ✓" : ""}`);
}
console.log(problems ? `\n${problems} problem(s)` : "\nAll checks pass");
process.exitCode = problems ? 1 : 0;
