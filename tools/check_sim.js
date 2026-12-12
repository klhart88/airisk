// Structural checks for Simulator scenarios: every branch leads somewhere, every ending can be reached,
// every rule refers to real flags and conditions. Must end "All checks pass".
//   node tools/check_sim.js            (all scenarios in content/sim/)
//   node tools/check_sim.js s10        (one scenario)
const fs = require("fs"), path = require("path"), vm = require("vm");
const dir = path.join(__dirname, "..", "content", "sim");
const only = process.argv[2];
const ctx = { window: {} }; vm.createContext(ctx);
fs.readdirSync(dir).filter(f => f.endsWith(".js")).sort().forEach(f => vm.runInContext(fs.readFileSync(path.join(dir, f), "utf8"), ctx, { filename: f }));
// Same authoring defaults as js/simulator.js normalize().
const AREAS = ["payments", "identity", "decisions", "access", "workplace", "vendors", "lifecycle"];
(ctx.window.SIM_SCENARIOS || []).forEach(s => {
  s.start = s.start || "brief"; s.minutes = s.minutes || 30; s.rapport = s.rapport || 70; s.situation = s.situation || "new";
  s.decisionRights = Object.assign({ escalate: "unnecessary", note: "default" }, s.decisionRights || {});
  if (s.debrief) { s.debrief.lead = Object.assign({ right: 1, faith: 1, missed: 1, over: 1 }, s.debrief.lead || {}); if (s.debrief.writeUp && !s.debrief.writeUp.prompt) s.debrief.writeUp.prompt = "default"; }
});
const all = ctx.window.SIM_SCENARIOS || [];
const dupIds = all.map(s => s.id).filter((v, i, a) => a.indexOf(v) !== i), dupNums = all.map(s => s.num).filter((v, i, a) => a.indexOf(v) !== i);
if (dupIds.length || dupNums.length) { console.error("Duplicate scenario ids or numbers: " + dupIds.concat(dupNums).join(", ")); process.exit(1); }
const list = all.filter(s => !only || s.id === only);
if (!list.length) { console.error("No scenarios found" + (only ? " for " + only : "")); process.exit(1); }

const KINDS = ["strong", "adequate", "weak", "counter"], ROLES = ["right", "nice", "over", "offscope"], QUAL = ["strong", "adequate", "weak"];
const TYPES = ["risk", "low", "ack"], OUT = ["right", "faith", "over", "missed"], DECS = ["approve", "conditions", "escalate", "reject"];
const TOOLS = ["objective", "scenario", "evidence", "sowhat", "notice", "sod", "better", "ccce"];
let errors = 0, warns = 0;

for (const s of list) {
  const err = m => { errors++; console.log(`  ERROR ${s.id}: ${m}`); };
  const warn = m => { warns++; console.log(`  warn  ${s.id}: ${m}`); };
  console.log(`Scenario ${s.id} (#${s.num} ${s.title})`);
  ["id", "num", "title", "subtitle", "type", "level", "area", "tags", "cast", "intro", "nodes", "endings", "outcomes", "turningPoints", "debrief"].forEach(k => { if (s[k] == null) err(`missing ${k}`); });
  if (!TYPES.includes(s.type)) err(`type must be one of ${TYPES}`);
  if (!AREAS.includes(s.area)) err(`area must be one of ${AREAS}`);
  if (!["new", "reassess"].includes(s.situation)) err("situation must be new or reassess");
  if (!["Foundation", "Intermediate", "Advanced"].includes(s.level)) err("level must be Foundation, Intermediate or Advanced");
  const cast = new Set((s.cast || []).map(c => c.id));
  const nodes = s.nodes || {};
  if (!nodes[s.start]) err(`start node "${s.start}" not found`);
  const setFlags = new Set(), targets = [];
  const checkLine = (l, where) => {
    if (!l || !l.say) err(`${where}: line without text`);
    else if (l.who !== "_" && !cast.has(l.who)) err(`${where}: speaker "${l.who}" is not in the cast`);
    if (l && l.note && !["clue", "herring"].includes(l.note.kind)) err(`${where}: note kind must be clue or herring`);
  };
  let decNode = null;
  for (const [id, n] of Object.entries(nodes)) {
    const at = `node ${id}`;
    if (!n.phase) err(`${at}: missing phase`);
    if (n.type === "brief") {
      if (!n.items || !n.items.length) err(`${at}: brief needs items`);
      if (!n.items.some(i => i.good)) warn(`${at}: no item marked good`);
      targets.push([at, n.next]);
    } else if (n.type === "talk") {
      (n.lines || []).forEach((l, i) => checkLine(l, `${at} line ${i + 1}`));
      if (!n.prompt) err(`${at}: missing prompt`);
      if (!n.dim) err(`${at}: missing dim`);
      if (!n.choices || n.choices.length < 2) err(`${at}: needs at least 2 choices`);
      if (!(n.choices || []).some(c => c.kind === "strong")) err(`${at}: no strong choice`);
      Object.keys(n.hints || {}).forEach(t => { if (!TOOLS.includes(t)) err(`${at}: unknown toolkit hint "${t}"`); });
      (n.choices || []).forEach((c, i) => {
        const w = `${at} choice ${i + 1}`;
        if (!KINDS.includes(c.kind)) err(`${w}: kind must be one of ${KINDS}`);
        if (!c.text) err(`${w}: missing text`);
        (c.reply || []).forEach((l, j) => checkLine(l, `${w} reply ${j + 1}`));
        if (c.kind !== "strong" && !c.coach) warn(`${w}: no coach nudge`);
        (c.set || []).forEach(f => setFlags.add(f));
        (c.nextIf || []).forEach(r => targets.push([w, r.go]));
        if (c.next) targets.push([w, c.next]);
      });
      (n.nextIf || []).forEach(r => targets.push([at, r.go]));
      targets.push([at, n.next]);
    } else if (n.type === "evidence") {
      if (!n.pick || n.pick > n.items.length) err(`${at}: pick must be between 1 and the number of items`);
      n.items.forEach(it => { if (!QUAL.includes(it.quality)) err(`${at} ${it.id}: quality must be one of ${QUAL}`); (it.set || []).forEach(f => setFlags.add(f)); if (!it.doc || !it.doc.length) err(`${at} ${it.id}: no document lines`); });
      if (n.items.filter(i => i.quality === "strong").length < n.pick) warn(`${at}: fewer strong items than the number to pick`);
      targets.push([at, n.next]);
    } else if (n.type === "decision") {
      decNode = n;
      n.conditions.forEach(c => { if (!ROLES.includes(c.role)) err(`${at} ${c.id}: role must be one of ${ROLES}`); });
      Object.keys(n.weights || {}).forEach(k => { if (!n.conditions.some(c => c.id === k)) err(`${at}: weight for unknown condition ${k}`); });
      Object.keys(n.base || {}).forEach(k => { if (!DECS.includes(k)) err(`${at}: base score for unknown decision ${k}`); });
      const sum = Object.values(n.weights || {}).reduce((a, b) => a + b, 0) + Math.max(0, ...["conditions", "escalate"].map(k => (n.base || {})[k] || 0));
      if (Math.abs(sum - 1) > 0.001) err(`${at}: the best conditions score adds up to ${sum}, not 1`);
    } else err(`${at}: unknown type "${n.type}"`);
  }
  targets.forEach(([w, t]) => { if (t && !nodes[t]) err(`${w}: goes to missing node "${t}"`); if (!t && !w.includes("choice")) err(`${w}: no next node`); });
  if (!decNode) err("no decision node");

  // Reachability: walk every path, collecting the flags it can set.
  const reached = new Set(), flagSets = [];
  const walk = (id, flags, depth) => {
    if (depth > 60) { err("path longer than 60 steps (a loop?)"); return; }
    const n = nodes[id]; if (!n) return; reached.add(id);
    if (n.type === "decision") { flagSets.push(flags); return; }
    if (n.type === "brief") return walk(n.next, flags, depth + 1);
    if (n.type === "evidence") {
      const combos = [], items = n.items, k = n.pick;
      const rec = (start, pick) => { if (pick.length === k) { combos.push(pick); return; } for (let i = start; i < items.length; i++) rec(i + 1, pick.concat(items[i])); };
      rec(0, []);
      combos.forEach(c => { const f = new Set(flags); c.forEach(it => (it.set || []).forEach(x => f.add(x))); walk(n.next, f, depth + 1); });
      return;
    }
    n.choices.forEach(c => {
      const f = new Set(flags); (c.set || []).forEach(x => f.add(x));
      const rule = (c.nextIf || n.nextIf || []).find(r => f.has(r.if));
      walk(c.next || (rule && rule.go) || n.next, f, depth + 1);
    });
  };
  walk(s.start, new Set(), 0);
  Object.keys(nodes).forEach(id => { if (!reached.has(id)) err(`node ${id} can never be reached`); });

  // Endings: every outcome reachable; every rule refers to known things.
  const condIds = decNode ? decNode.conditions.map(c => c.id) : [];
  const checkWhen = (w, where) => {
    ["condsAll", "condsAny", "condsNone"].forEach(k => (w[k] || []).forEach(c => { if (!condIds.includes(c)) err(`${where}: unknown condition "${c}"`); }));
    ["flags", "notFlags"].forEach(k => (w[k] || []).forEach(f => { if (!setFlags.has(f)) err(`${where}: flag "${f}" is never set`); }));
    (w.decision || []).forEach(d => { if (!DECS.includes(d)) err(`${where}: unknown decision "${d}"`); });
  };
  (s.endings || []).forEach((e, i) => { checkWhen(e.when || {}, `ending rule ${i + 1}`); if (!s.outcomes[e.ending]) err(`ending rule ${i + 1}: no outcome "${e.ending}"`); });
  if (s.endings && Object.keys(s.endings[s.endings.length - 1].when || {}).length) err("the last ending rule must be a catch-all ({})");
  (s.turningPoints || []).forEach((t, i) => { checkWhen(t.when || {}, `turning point ${i + 1}`); (t.on || []).forEach(e => { if (!(s.outcomes || {})[e]) err(`turning point ${i + 1}: unknown ending "${e}"`); }); });
  Object.entries(s.outcomes || {}).forEach(([k, o]) => { if (!OUT.includes(o.kind)) err(`outcome ${k}: kind must be one of ${OUT}`); if (!o.panels || o.panels.length < 3) err(`outcome ${k}: needs at least 3 panels`); });

  const match = (w, st) => {
    const has = c => st.conds.includes(c), fl = f => st.flags.has(f);
    if (w.decision && !w.decision.includes(st.decision)) return false;
    if (w.condsAll && !w.condsAll.every(has)) return false;
    if (w.condsAny && !w.condsAny.some(has)) return false;
    if (w.condsNone && w.condsNone.some(has)) return false;
    if (w.flags && !w.flags.every(fl)) return false;
    if (w.notFlags && w.notFlags.some(fl)) return false;
    return true;
  };
  const hit = {}, uniq = new Map(); flagSets.forEach(f => uniq.set([...f].sort().join(","), f));
  for (const flags of uniq.values()) for (const decision of DECS) {
    const subsets = decision === "conditions" || decision === "escalate" ? 1 << condIds.length : 1;
    for (let m = 0; m < subsets; m++) {
      const conds = condIds.filter((_, i) => m & (1 << i));
      if ((decision === "conditions" || decision === "escalate") && !conds.length) continue;
      const st = { flags, decision, conds };
      const e = s.endings.find(r => match(r.when || {}, st)); hit[e.ending] = (hit[e.ending] || 0) + 1;
    }
  }
  Object.keys(s.outcomes || {}).forEach(k => { if (!hit[k]) err(`outcome "${k}" can never be reached`); });
  if (!Object.values(s.outcomes || {}).some(o => o.kind === "right")) err("no right-call outcome");

  const dr = s.decisionRights;
  if (dr && !["unnecessary", "optional", "required"].includes(dr.escalate)) err("decisionRights.escalate must be unnecessary, optional or required");
  if (!dr) warn("no decisionRights: escalation is treated as optional and the debrief won't explain who owns the decision");
  const d = s.debrief || {};
  if (!d.writeUp || (d.writeUp.options || []).filter(o => o.right).length !== 1) err("debrief write-up needs exactly one right option");
  ["lead", "soWhat", "ideal", "takeaway", "term"].forEach(k => { if (!d[k]) err(`debrief missing ${k}`); });
  if (!d.observation && !(d.record && d.record.title && (d.record.rows || []).length)) err("debrief needs an observation (finding) or a record (clearance note or risk acceptance)");
  Object.values(s.outcomes || {}).forEach(o => { if (!(d.lead || {})[o.kind]) warn(`debrief lead has no line for ending kind "${o.kind}"`); });
  console.log(`  ${uniq.size} flag paths · endings reached: ${Object.entries(hit).map(([k, v]) => k + " " + v).join(", ")}`);
}
console.log(errors ? `${errors} error(s), ${warns} warning(s)` : `All checks pass${warns ? ` (${warns} warning(s))` : ""}`);
process.exit(errors ? 1 : 0);
