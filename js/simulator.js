/* Simulator: branching interview practice for Fraud/Risk reviews of AI-enabled tools.
   A stand-alone module like the Advisor. Reads PROGRAM (core.js) and syncs through Store (store.js)
   under its own "sim:" record ids. Scenarios are data files in content/sim/ (window.SIM_SCENARIOS).
   Without Store it keeps results in localStorage, so the page also runs on its own. */
(function () {
  const P = window.PROGRAM || null;
  const $ = (s, el) => (el || document).querySelector(s);
  const $$ = (s, el) => Array.from((el || document).querySelectorAll(s));
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const clone = o => JSON.parse(JSON.stringify(o));
  const clamp = (n, a, b) => Math.max(a, Math.min(b, n));
  const ymd = d => { const z = n => String(n).padStart(2, "0"); return d.getFullYear() + "-" + z(d.getMonth() + 1) + "-" + z(d.getDate()); };

  /* ---------- records: synced Store if present, else localStorage ---------- */
  const LOCAL = "airisk.sim.local.v1";
  const Records = window.Store ? {
    list: p => window.Store.list(p).map(r => Object.assign({ id: r.id }, r.data)),
    get: id => window.Store.get(id),
    set: (id, d) => window.Store.set(id, d),
    remove: id => window.Store.remove(id)
  } : (() => {
    const all = () => { try { return JSON.parse(localStorage.getItem(LOCAL)) || {}; } catch (e) { return {}; } };
    const put = o => { try { localStorage.setItem(LOCAL, JSON.stringify(o)); } catch (e) {} };
    return {
      list: p => Object.entries(all()).filter(([k]) => k.startsWith(p)).map(([k, v]) => Object.assign({ id: k }, v)),
      get: id => all()[id] || null,
      set: (id, d) => { const o = all(); o[id] = d; put(o); },
      remove: id => { const o = all(); delete o[id]; put(o); }
    };
  })();
  const COACH_KEY = "airisk.sim.coach";
  const coachDefault = () => { try { return localStorage.getItem(COACH_KEY) !== "off"; } catch (e) { return true; } };

  /* ---------- program constants ---------- */
  /* Authoring defaults, so scenario files only spell out what's particular to them (tools/check_sim.js applies the same). */
  const DEFAULT_RIGHTS = {
    escalate: "unnecessary",
    note: "This one was yours to decide. The risk can be handled with standard controls, and no policy exception is needed. Recommending it to the risk committee is defensible, but it adds weeks without adding protection.",
    escalatePanel: "The risk committee meets three weeks later and approves your conditions as written. Go-live slips by a month."
  };
  const DEFAULT_LEAD = {
    right: "This is the finding that would have been written if the tool had gone live as requested. Your conditions stopped it.",
    faith: "The outcome was fine, but it rested on an assurance you never checked.",
    missed: "This finding was written after go-live.",
    over: "Your review found the real risk, but the business went around your conditions. This is the finding waiting to happen."
  };
  function normalize(s) {
    s.start = s.start || "brief"; s.minutes = s.minutes || 30; s.rapport = s.rapport || 70;
    s.situation = s.situation || "new"; s.tags = s.tags || {};
    s.decisionRights = Object.assign({}, DEFAULT_RIGHTS, s.decisionRights || {});
    s.debrief.lead = Object.assign({}, DEFAULT_LEAD, s.debrief.lead || {});
    if (s.debrief.writeUp && !s.debrief.writeUp.prompt) s.debrief.writeUp.prompt = "Which one best explains why it happened (the cause)?";
    return s;
  }
  const SCENARIOS = (window.SIM_SCENARIOS || []).map(normalize).sort((a, b) => a.num - b.num);
  const byId = id => SCENARIOS.find(s => s.id === id);
  const AREAS = [
    { id: "payments", name: "Payments and payables", short: "Payments" },
    { id: "identity", name: "Customer onboarding and identity", short: "Identity" },
    { id: "decisions", name: "Automated decisions", short: "Decisions" },
    { id: "access", name: "Insiders, access and segregation of duties", short: "Access" },
    { id: "workplace", name: "Workplace and productivity tools", short: "Workplace" },
    { id: "vendors", name: "Vendors, data and AI claims", short: "Vendors" },
    { id: "lifecycle", name: "Lifecycle and governance", short: "Lifecycle" }
  ];
  /* Suggested order: Foundation, then Intermediate, then Advanced, mixing types; the capstone (#25) last. */
  const PATH = [10, 26, 2, 31, 14, 27, 3, 37, 41, 1, 42, 5, 18, 39,
    6, 32, 4, 28, 11, 33, 15, 29, 7, 36, 16, 30, 8, 43, 12, 20, 17, 21, 22, 23,
    9, 34, 13, 19, 35, 24, 38, 40, 25];
  const PHASES = [
    ["brief", "Brief"], ["opening", "Opening"], ["walkthrough", "Walkthrough"], ["probe", "Probe"],
    ["evidence", "Evidence"], ["decision", "Decision"], ["reveal", "Reveal"], ["debrief", "Debrief"]
  ];
  const TOOLS = [
    { id: "objective", label: "Objective first", q: "What is this tool for, and what does it decide or do on its own?" },
    { id: "scenario", label: "Fraud scenario", q: "If I wanted to steal through this, how would I? Insider, outsider or vendor?" },
    { id: "evidence", label: "Evidence, not assurance", q: "Can you show me? What report, log, test or demo proves it?" },
    { id: "sowhat", label: "So what?", q: "If that fails, what happens next, and what does it cost?" },
    { id: "notice", label: "Who would notice?", q: "What detects this, how fast, and who acts on it?" },
    { id: "sod", label: "Segregation check", q: "Can one person or one AI agent both start and approve this?" },
    { id: "better", label: "Make it better", q: "What’s the smallest control that brings this within appetite?" },
    { id: "ccce", label: "Write it up", q: "Condition, criteria, cause, effect: how would I write this down?" }
  ];
  const DIMS = [
    { id: "risk", name: "Risk focus", w: 15 }, { id: "evidence", name: "Evidence discipline", w: 20 },
    { id: "calib", name: "Calibration", w: 15 }, { id: "conseq", name: "Consequence reasoning", w: 10 },
    { id: "decision", name: "Proportionate decision", w: 20 }, { id: "craft", name: "Interview craft", w: 10 },
    { id: "write", name: "Write-up", w: 10 }
  ];
  const ESCALATE_WHEN = [
    "The leftover risk is more than your role is allowed to accept",
    "A policy exception is needed",
    "The business owner disputes your conditions and you can’t agree",
    "Regulators, customers or the company’s reputation are significantly exposed"
  ];
  const KIND_PTS = { strong: 1, adequate: 0.5, weak: 0.1, counter: 0 };
  const KIND_COST = { strong: 4, adequate: 3, weak: 4, counter: 3 };
  const TYPE_NAME = { risk: "Risk present", low: "Low or no risk", ack: "Acknowledged risk" };
  const KIND_NAME = { right: "Right call", faith: "Unchecked", over: "Over-controlled", missed: "Missed" };
  const rating = n => n >= 85 ? "Ready to sit at the table" : n >= 70 ? "Developing" : "Replay recommended";
  const PERSON = (tone, mood) => `<svg viewBox="0 0 64 64" aria-hidden="true" class="sc-fig ${tone || ""}"><circle cx="32" cy="22" r="12"/><path d="M10 60c0-13 10-21 22-21s22 8 22 21z"/>${mood === "defensive" ? `<path class="sim-arms" d="M18 50h28"/>` : ""}</svg>`;

  /* ---------- run state ---------- */
  let run = null;           // the scenario being played
  let sc = null;            // its scenario definition
  let revealStep = 0;

  function seededOrder(n, seed) {
    const idx = Array.from({ length: n }, (_, i) => i);
    let s = seed;
    for (let i = n - 1; i > 0; i--) { s = (s * 9301 + 49297) % 233280; const j = Math.floor(s / 233280 * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
    return idx;
  }
  function newRun(s) {
    return {
      sid: s.id, started: new Date().toISOString(), seed: Math.floor(Math.random() * 100000) + 1,
      node: s.start, sub: "lines", i: 0, queue: [], coachMsg: "", rapport: s.rapport, minutes: s.minutes,
      flags: {}, flagsPicked: [], notes: [], facts: [], log: [], tools: {}, toolNodes: [], evidence: [], docs: [],
      decision: null, conds: [], ending: null, write: null, coach: coachDefault(), snaps: [], replayOf: null, saved: false, timeout: false
    };
  }
  const curKey = id => "sim:cur:" + id;
  function persist() { if (run && !run.saved) Records.set(curKey(run.sid), run); }
  function node() { return sc.nodes[run.node]; }
  function snapshot(label) {
    if (run.snaps.some(s => s.node === run.node)) return;
    const copy = clone(run); copy.snaps = [];
    run.snaps.push({ node: run.node, label, state: copy });
  }

  /* ---------- rule matching (endings and turning points) ---------- */
  function matches(w) {
    w = w || {};
    const has = id => run.conds.includes(id), flag = f => !!run.flags[f];
    if (w.decision && !w.decision.includes(run.decision)) return false;
    if (w.condsAll && !w.condsAll.every(has)) return false;
    if (w.condsAny && !w.condsAny.some(has)) return false;
    if (w.condsNone && w.condsNone.some(has)) return false;
    if (w.flags && !w.flags.every(flag)) return false;
    if (w.notFlags && w.notFlags.some(flag)) return false;
    return true;
  }
  const endingFor = () => (sc.endings.find(e => matches(e.when)) || sc.endings[sc.endings.length - 1]).ending;

  /* Who owns the decision: "unnecessary" (yours to make), "optional", or "required" (above your authority). */
  const rights = () => sc.decisionRights || { escalate: "optional" };
  const DECISIONS = [
    ["approve", "Approve as requested", "You accept the request as it stands."],
    ["conditions", "Approve with conditions", "You decide, within your own authority. The conditions must be met before go-live."],
    ["escalate", "Recommend to the risk committee, with conditions", "You finish the review, and the committee makes the call using your conditions as its starting point."],
    ["reject", "Reject", "The tool can’t be used."]
  ];

  /* ---------- scoring ---------- */
  function score() {
    const avg = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0;
    const byDim = d => run.log.filter(l => l.dim === d).map(l => KIND_PTS[l.kind]);
    const brief = Object.values(sc.nodes).find(n => n.type === "brief");
    const parts = { risk: byDim("risk"), evidence: byDim("evidence"), conseq: byDim("conseq") };
    if (brief) { const good = brief.items.filter(i => i.good); parts.risk.push(good.length ? good.filter(i => run.flagsPicked.includes(i.id)).length / good.length : 1); }
    if (run.seenClue) parts.risk.push(run.notes.some(n => n.kind === "clue") ? 1 : 0);
    const ev = Object.values(sc.nodes).find(n => n.type === "evidence");
    if (ev && run.evidence.length) parts.evidence.push(avg(run.evidence.map(id => KIND_PTS[ev.items.find(i => i.id === id).quality])));
    const dec = Object.values(sc.nodes).find(n => n.type === "decision");
    const roles = id => (dec.conditions.find(c => c.id === id) || {}).role;
    const over = run.conds.filter(id => roles(id) === "over").length, off = run.conds.filter(id => roles(id) === "offscope").length;
    let d = ((dec.base || {})[run.decision]) || 0;
    if (run.decision === "conditions" || run.decision === "escalate") {
      d += run.conds.reduce((t, id) => t + ((dec.weights || {})[id] || 0), 0) - 0.15 * (over + off);
      if (rights().escalate === "required" && run.decision === "conditions") d *= 0.5;
    }
    if (run.ending && sc.outcomes[run.ending] && sc.outcomes[run.ending].kind === "faith") {
      d *= 0.5;   // the right answer, but not reached on evidence
    }
    let calib = 1 - 0.3 * over - 0.15 * off - 0.1 * run.log.filter(l => l.kind === "weak").length;
    if (run.decision === "reject") calib -= 0.5;
    if (run.decision === "escalate" && rights().escalate === "unnecessary") calib -= 0.1;
    if (rights().escalate === "required" && (run.decision === "approve" || run.decision === "conditions")) calib -= 0.3;
    let craft = run.rapport >= 60 ? 1 : run.rapport >= 40 ? 0.6 : 0.2;
    craft -= 0.25 * run.log.filter(l => l.kind === "counter").length;
    const vals = {
      risk: avg(parts.risk), evidence: avg(parts.evidence), conseq: avg(parts.conseq),
      decision: clamp(d, 0, 1), calib: clamp(calib, 0, 1), craft: clamp(craft, 0, 1), write: run.write === "right" ? 1 : 0
    };
    const dims = DIMS.map(x => ({ id: x.id, name: x.name, w: x.w, pts: Math.round(vals[x.id] * x.w) }));
    return { dims, total: dims.reduce((t, x) => t + x.pts, 0) };
  }

  /* ---------- flow ---------- */
  function goNode(id) {
    const n = sc.nodes[id];
    if (run.minutes <= 0 && n && n.type === "talk") { run.timeout = true; id = Object.keys(sc.nodes).find(k => sc.nodes[k].type === "evidence") || id; }
    run.node = id; run.i = 0; run.coachMsg = ""; if (sc.nodes[id] && sc.nodes[id].type !== "talk") run.lastLine = null;
    const nn = sc.nodes[id];
    run.sub = nn.type === "talk" ? (nn.lines.length ? "lines" : "choose") : nn.type;
    if (run.sub === "choose") snapshot(nn.prompt);
    if (nn.type === "evidence" || nn.type === "decision") snapshot(nn.prompt);
    persist(); render();
  }
  function nextAfterChoice(ch, n) {
    const rule = (ch.nextIf || n.nextIf || []).find(r => run.flags[r.if]);
    return ch.next || (rule && rule.go) || n.next;
  }
  function choose(n, ch) {
    run.log.push({ node: run.node, dim: n.dim, kind: ch.kind, text: ch.text });
    run.minutes -= ch.cost != null ? ch.cost : KIND_COST[ch.kind];
    run.rapport = clamp(run.rapport + (ch.rapport || 0), 0, 100);
    (ch.set || []).forEach(f => { run.flags[f] = true; });
    if (ch.fact && !run.facts.includes(ch.fact)) run.facts.push(ch.fact);
    let reply = (ch.reply || []).slice();
    if (run.rapport < 40 && reply.length > 1) { reply = reply.slice(0, 1); reply.push({ who: "_", say: "They keep it short. You sense there’s more they aren’t saying." }); }
    run.queue = reply; run.i = 0; run.sub = "reply";
    run.coachMsg = run.coach && ch.kind !== "strong" ? (ch.coach || "") : "";
    run.after = nextAfterChoice(ch, n);
    persist(); render();
  }
  function advance() {
    const n = node();
    if (run.sub === "lines") {
      if (run.i < n.lines.length - 1) run.i++;
      else { run.sub = "choose"; snapshot(n.prompt); }
    } else if (run.sub === "reply") {
      if (run.i < run.queue.length - 1) run.i++;
      else if (run.coachMsg) run.sub = "coach";
      else return goNode(run.after);
    } else if (run.sub === "coach") return goNode(run.after);
    persist(); render();
  }
  function useTool(t) {
    const n = node();
    if (!run.toolNodes.includes(run.node + ":" + t.id)) { run.toolNodes.push(run.node + ":" + t.id); run.minutes -= 1; run.tools[t.id] = (run.tools[t.id] || 0) + 1; }
    const hint = (n.hints || {})[t.id];
    run.toolMsg = { label: t.label, q: t.q, hint: hint || "Ask yourself this question about what you’ve heard so far. Not every tool fits every moment." };
    persist(); render();
  }
  function finish() {
    run.ending = endingFor(); run.sub = "reveal"; revealStep = 0; persist(); render();
  }

  /* ---------- rendering ---------- */
  const main = () => $("#sim-main");
  function route() { return location.hash.replace(/^#\/?/, "").split("/"); }
  function render() {
    const r = route();
    if (r[0] === "play" && byId(r[1])) return renderPlay();
    if (r[0] === "progress") return renderProgress();
    return renderLibrary();
  }

  function tagChips(s) {
    const con = (s.tags.concerns || []).map(c => `<span class="tag" title="${esc(P && P.concerns[c] || "")}">${c}</span>`).join(" ");
    const bok = (s.tags.bok || []).map(b => `<span class="tag">AIGP ${b}</span>`).join(" ");
    return con + " " + bok;
  }
  /* ---------- library: find, filter and track 43 scenarios ---------- */
  const FILTER_KEY = "airisk.sim.filters.v1";
  const getFilters = () => { try { return Object.assign({ q: "", status: "all", level: "all", situation: "all", area: "all", view: "area" }, JSON.parse(localStorage.getItem(FILTER_KEY)) || {}); } catch (e) { return { q: "", status: "all", level: "all", situation: "all", area: "all", view: "area" }; } };
  const setFilters = f => { try { localStorage.setItem(FILTER_KEY, JSON.stringify(f)); } catch (e) {} };
  function progressOf() {
    const runs = Records.list("sim:run:");
    const info = {};
    SCENARIOS.forEach(s => {
      const mine = runs.filter(r => r.sid === s.id);
      const real = mine.filter(r => !r.replay);
      const best = real.slice().sort((a, b) => b.total - a.total)[0];
      const last = mine.slice().sort((a, b) => (b.at || "").localeCompare(a.at || ""))[0];
      const cur = Records.get(curKey(s.id));
      const inprog = !!(cur && !cur.saved);
      const status = inprog ? "progress" : best ? (best.total < 70 ? "replay" : "done") : "new";
      info[s.id] = { best, last, inprog, status, runs: real.length };
    });
    return { runs, info };
  }
  const STATUS_NAME = { new: "Not started", progress: "In progress", done: "Completed", replay: "Replay recommended" };
  function statusChip(i) {
    if (i.status === "progress") return `<span class="sim-st st-progress">In progress</span>`;
    if (i.best) return `<span class="sim-st st-${i.status}">${i.best.total}/100</span><span class="sim-kind k-${i.best.kind}">${esc(KIND_NAME[i.best.kind])}</span>`;
    return `<span class="sim-st st-new">Not started</span>`;
  }
  function row(s, i, step) {
    const a = AREAS.find(x => x.id === s.area);
    const cta = i.inprog ? "Resume" : i.best ? "Replay" : "Start";
    return `<li class="sim-row"><a href="#/play/${s.id}" ${i.inprog ? "" : `data-new="${s.id}"`}>
      <span class="sim-row-num">${step != null ? step : s.num}</span>
      <span class="sim-row-main"><b>${esc(s.title)}</b><span class="muted small">${esc(s.subtitle)}</span>
        <span class="sim-row-tags"><span class="tag">${esc(s.level)}</span>${s.situation === "reassess" ? `<span class="tag">Re-assessment</span>` : ""}${step != null && a ? `<span class="tag">${esc(a.short)}</span>` : ""}${i.best ? `<span class="tag" title="Shown once you’ve completed it">${esc(TYPE_NAME[s.type])}</span>` : ""}</span></span>
      <span class="sim-row-side">${statusChip(i)}<span class="btn small ${i.best && !i.inprog ? "" : "primary"}">${cta}</span></span>
    </a></li>`;
  }
  function renderLibrary() {
    document.title = "Simulator";
    const f = getFilters(), { info } = progressOf();
    const total = SCENARIOS.length, done = SCENARIOS.filter(s => info[s.id].best).length;
    const avgArr = SCENARIOS.map(s => info[s.id].best).filter(Boolean).map(b => b.total);
    const avg = avgArr.length ? Math.round(avgArr.reduce((a, b) => a + b, 0) / avgArr.length) : null;
    const path = PATH.map(n => SCENARIOS.find(s => s.num === n)).filter(Boolean).concat(SCENARIOS.filter(s => !PATH.includes(s.num)));
    const inprog = SCENARIOS.filter(s => info[s.id].inprog);
    const next = path.find(s => info[s.id].status === "new");
    const q = f.q.trim().toLowerCase();
    const keep = s => {
      const i = info[s.id];
      if (f.status !== "all" && i.status !== f.status) return false;
      if (f.level !== "all" && s.level !== f.level) return false;
      if (f.situation !== "all" && (s.situation || "new") !== f.situation) return false;
      if (f.area !== "all" && s.area !== f.area) return false;
      if (q && !(`${s.num} ${s.title} ${s.subtitle} ${(s.tags.concerns || []).map(c => c + " " + ((P && P.concerns[c]) || "")).join(" ")}`.toLowerCase().includes(q))) return false;
      return true;
    };
    const shown = SCENARIOS.filter(keep);
    const filtered = f.q || ["status", "level", "situation", "area"].some(k => f[k] !== "all");
    const sel = (key, label, opts) => `<label class="sim-f"><span>${label}</span><select data-f="${key}">${opts.map(o => `<option value="${o[0]}" ${f[key] === o[0] ? "selected" : ""}>${esc(o[1])}</option>`).join("")}</select></label>`;
    let list;
    if (!shown.length) list = `<section class="card"><p class="muted">No scenarios match these filters.</p><button class="btn small" id="sim-clear">Clear filters</button></section>`;
    else if (f.view === "path") list = `<section class="card sim-list"><h2>Learning path</h2><p class="small muted">A suggested order: Foundation first, then Intermediate and Advanced, mixing scenario types so the answer is never predictable. The capstone comes last.</p><ol class="sim-rows">${path.filter(keep).map(s => row(s, info[s.id], path.indexOf(s) + 1)).join("")}</ol></section>`;
    else list = AREAS.map(a => {
      const items = shown.filter(s => s.area === a.id);
      if (!items.length) return "";
      const d = items.filter(s => info[s.id].best).length;
      return `<details class="card sim-group" ${filtered ? "open" : ""} data-area="${a.id}"><summary><span><b>${esc(a.name)}</b><span class="muted small"> · ${d} of ${items.length} completed</span></span></summary><ol class="sim-rows">${items.map(s => row(s, info[s.id])).join("")}</ol></details>`;
    }).join("");
    main().innerHTML = `
      <section class="card hero sim-hero"><span class="eyebrow">Practice</span><h1>Interview Simulator</h1>
        <p>Run the Fraud/Risk interview for a new or existing AI-enabled tool, then see what your decision led to. Some tools hide a real gap, some are low risk and should be cleared quickly, and some carry a risk worth accepting. You won’t know which until the end.</p>
        <div class="sim-meter"><span class="track"><i style="width:${total ? done / total * 100 : 0}%"></i></span><span class="small"><b>${done} of ${total}</b> completed${avg != null ? ` · average best score ${avg}` : ""}</span><a class="small" href="#/progress">Your progress →</a></div>
        <label class="sim-toggle"><input type="checkbox" id="sim-coach" ${coachDefault() ? "checked" : ""}> Coaching nudges after weaker choices</label>
      </section>
      ${inprog.length ? `<section class="card"><h2>Pick up where you left off</h2><ol class="sim-rows">${inprog.map(s => row(s, info[s.id])).join("")}</ol></section>` : ""}
      ${next ? `<section class="card sim-next"><span class="eyebrow">Recommended next · step ${path.indexOf(next) + 1} of ${path.length}</span><h2>${esc(next.title)}</h2><p class="muted small">${esc(next.subtitle)} · ${esc(next.level)}</p><a class="btn primary" href="#/play/${next.id}" data-new="${next.id}">Start</a></section>`
        : done === total && total ? `<section class="card sim-next"><span class="eyebrow">All scenarios completed</span><p>Replay any with a score under 70, or try a different path from a decision point in any debrief.</p></section>` : ""}
      <section class="card sim-filters" aria-label="Find a scenario">
        <div class="sim-viewtabs" role="tablist"><button role="tab" data-view="area" aria-selected="${f.view !== "path"}">By area</button><button role="tab" data-view="path" aria-selected="${f.view === "path"}">Learning path</button></div>
        <input type="search" id="sim-q" placeholder="Search titles, tools or concerns (e.g. C7 or vendor)" value="${esc(f.q)}" aria-label="Search scenarios">
        <div class="sim-fgrid">
          ${sel("status", "Status", [["all", "Any status"], ["new", "Not started"], ["progress", "In progress"], ["done", "Completed"], ["replay", "Replay recommended"]])}
          ${sel("level", "Level", [["all", "Any level"], ["Foundation", "Foundation"], ["Intermediate", "Intermediate"], ["Advanced", "Advanced"]])}
          ${sel("situation", "Situation", [["all", "Any situation"], ["new", "New requests"], ["reassess", "Re-assessments"]])}
          ${sel("area", "Area", [["all", "All areas"]].concat(AREAS.map(a => [a.id, a.name])))}
        </div>
        <p class="small muted sim-count">Showing ${shown.length} of ${total}${filtered ? ` · <button class="linkbtn" id="sim-clear">Clear filters</button>` : ""}</p>
      </section>
      ${list}
      <p class="center small"><a href="index.html">Open the full app</a></p>`;
    $("#sim-coach").addEventListener("change", e => { try { localStorage.setItem(COACH_KEY, e.target.checked ? "on" : "off"); } catch (err) {} });
    $$("[data-new]").forEach(a => a.addEventListener("click", () => { Records.remove(curKey(a.dataset.new)); }));
    $$("[data-f]").forEach(el => el.addEventListener("change", () => { const g = getFilters(); g[el.dataset.f] = el.value; setFilters(g); renderLibrary(); }));
    $$("[data-view]").forEach(b => b.addEventListener("click", () => { const g = getFilters(); g.view = b.dataset.view; setFilters(g); renderLibrary(); }));
    const qi = $("#sim-q"); let tmr;
    qi.addEventListener("input", () => { clearTimeout(tmr); tmr = setTimeout(() => { const g = getFilters(); g.q = qi.value; setFilters(g); const pos = qi.selectionStart; renderLibrary(); const n = $("#sim-q"); n.focus(); try { n.setSelectionRange(pos, pos); } catch (e) {} }, 200); });
    const clear = $("#sim-clear"); if (clear) clear.addEventListener("click", () => { const g = getFilters(); Object.assign(g, { q: "", status: "all", level: "all", situation: "all", area: "all" }); setFilters(g); renderLibrary(); });
  }

  function renderProgress() {
    document.title = "Simulator · Your progress";
    const { runs, info } = progressOf();
    const real = runs.filter(r => !r.replay);
    const total = SCENARIOS.length, doneList = SCENARIOS.filter(s => info[s.id].best);
    const toolTotals = TOOLS.map(t => ({ t, n: real.reduce((x, r) => x + ((r.tools || {})[t.id] || 0), 0) }));
    const maxT = Math.max(1, ...toolTotals.map(x => x.n));
    const dimAvg = DIMS.map(d => { const v = real.map(r => ((r.dims || []).find(x => x.id === d.id) || {}).pts).filter(x => x != null); return { d, v: v.length ? v.reduce((a, b) => a + b, 0) / v.length : null }; });
    const weakest = dimAvg.filter(x => x.v != null).sort((a, b) => a.v / a.d.w - b.v / b.d.w)[0];
    const recent = runs.slice().sort((a, b) => (b.at || "").localeCompare(a.at || "")).slice(0, 12);
    const bar = (label, n, of) => `<div class="dombar"><span>${esc(label)}</span><span class="track"><i style="width:${of ? n / of * 100 : 0}%"></i></span><span class="small">${n}/${of}</span></div>`;
    main().innerHTML = `<div class="sim-head"><a href="#/" class="small">← Scenarios</a></div>
      <section class="card"><span class="eyebrow">Your progress</span><h1>${doneList.length} of ${total} scenarios completed</h1>
        <p class="muted">${real.length} completed run${real.length === 1 ? "" : "s"}. Replays from a decision point aren’t counted.</p></section>
      ${real.length ? `<section class="card"><h2>Average by dimension</h2>${dimAvg.map(x => `<div class="dombar"><span>${esc(x.d.name)}</span><span class="track"><i style="width:${x.v == null ? 0 : x.v / x.d.w * 100}%"></i></span><span class="small">${x.v == null ? "—" : x.v.toFixed(1) + "/" + x.d.w}</span></div>`).join("")}
        ${weakest && weakest.v / weakest.d.w < 0.85 ? `<p class="callout small">Your lowest dimension is <b>${esc(weakest.d.name)}</b>. Replays with coaching on are the quickest way to lift it.</p>` : ""}</section>
      <section class="card"><h2>By area</h2>${AREAS.map(a => { const all = SCENARIOS.filter(s => s.area === a.id); return all.length ? bar(a.name, all.filter(s => info[s.id].best).length, all.length) : ""; }).join("")}
        <h4>By scenario type (completed only)</h4>${Object.keys(TYPE_NAME).map(t => { const all = SCENARIOS.filter(s => s.type === t && info[s.id].best); return `<div class="dombar"><span>${esc(TYPE_NAME[t])}</span><span class="small">${all.length} completed${all.length ? (n => ` · ${n} right call${n === 1 ? "" : "s"}`)(all.filter(s => info[s.id].best.kind === "right").length) : ""}</span></div>`; }).join("")}</section>
      <section class="card"><h2>Toolkit use</h2>${toolTotals.map(x => `<div class="dombar"><span>${esc(x.t.label)}</span><span class="track"><i style="width:${x.n / maxT * 100}%"></i></span><span class="small">${x.n}</span></div>`).join("")}</section>
      <section class="card"><h2>Recent runs</h2><ol class="sim-rows">${recent.map(r => { const s = byId(r.sid); return s ? `<li class="sim-row"><a href="#/play/${s.id}" data-new="${s.id}"><span class="sim-row-num">${s.num}</span><span class="sim-row-main"><b>${esc(s.title)}</b><span class="muted small">${esc((r.at || "").slice(0, 10))}${r.replay ? " · replay" : ""} · ${esc(r.title)}</span></span><span class="sim-row-side"><span class="sim-st">${r.total}/100</span><span class="sim-kind k-${r.kind}">${esc(KIND_NAME[r.kind])}</span></span></a></li>` : ""; }).join("")}</ol></section>` : `<section class="card"><p>No completed runs yet. <a href="#/">Pick a scenario</a> to start.</p></section>`}
      <section class="card"><h2>Start fresh</h2><p class="small muted">Clears your Simulator scores, runs in progress and filters on every device you sync. Your learning records in the main app aren’t touched.</p><button class="btn small" id="sim-reset">Reset Simulator progress</button></section>`;
    $$("[data-new]").forEach(a => a.addEventListener("click", () => { Records.remove(curKey(a.dataset.new)); }));
    $("#sim-reset").addEventListener("click", () => {
      if (!confirm("Reset all Simulator progress? This deletes your Simulator scores and runs in progress, and can’t be undone.")) return;
      Records.list("sim:").forEach(r => Records.remove(r.id)); try { localStorage.removeItem(FILTER_KEY); } catch (e) {}
      renderProgress();
    });
  }

  function phaseBar(cur) {
    const ix = PHASES.findIndex(p => p[0] === cur);
    return `<ol class="sim-phases" aria-label="Interview phases">${PHASES.map((p, i) => `<li class="${i < ix ? "done" : i === ix ? "on" : ""}" ${i === ix ? 'aria-current="step"' : ""}><i></i><span>${p[1]}</span></li>`).join("")}</ol><p class="sim-phase-now">${PHASES[ix][1]} \u00b7 step ${ix + 1} of ${PHASES.length}</p>`;
  }
  function gauges() {
    const r = run.rapport, lab = r >= 60 ? "Open" : r >= 40 ? "Guarded" : "Closed";
    return `<div class="sim-gauges">
      <div class="sim-gauge"><span class="small muted">Rapport</span><span class="track r-${lab.toLowerCase()}"><i style="width:${r}%"></i></span><b class="small">${lab}</b></div>
      <div class="sim-gauge"><span class="small muted">Time left</span><b class="${run.minutes <= 5 ? "bad" : ""}">${Math.max(0, run.minutes)} min</b></div>
      <button class="btn small" id="sim-nb" aria-expanded="${!!run.nbOpen}">Notebook (${run.notes.length + run.facts.length + run.docs.length})</button>
    </div>`;
  }
  function notebook() {
    if (!run.nbOpen) return "";
    const items = [
      ...run.flagsPicked.map(id => { const it = sc.nodes.brief.items.find(x => x.id === id); return it ? `<li><span class="tag">Flagged</span> ${esc(it.text)}</li>` : ""; }),
      ...run.notes.map(n => `<li><span class="tag">Noted</span> ${esc(n.label)}</li>`),
      ...run.facts.map(f => `<li><span class="tag">Learned</span> ${esc(f)}</li>`),
      ...run.docs.map(d => `<li><span class="tag">Evidence</span> <b>${esc(d.label)}</b>: ${esc(d.doc.join("; "))}</li>`)
    ].filter(Boolean);
    return `<section class="card sim-notebook"><h3>Notebook</h3>${items.length ? `<ul class="sim-nb">${items.join("")}</ul>` : `<p class="small muted">Nothing yet. Flag items in the brief, tap “Note this” on a line that matters, and ask for evidence.</p>`}</section>`;
  }
  function stage(line) {
    const who = line && line.who;
    const speaker = sc.cast.find(p => p.id === who);
    const ix = sc.cast.findIndex(p => p.id === who);
    const tail = ix >= 0 ? (ix + 0.5) / sc.cast.length * 100 : 50;
    const bubble = !line ? "" : who === "_" ? `<div class="sim-narr">${esc(line.say)}</div>`
      : `<div class="sc-bubble sim-bubble m-${line.mood || "neutral"}" style="--tail:${tail.toFixed(1)}%" aria-live="polite"><b class="sc-who">${esc(speaker ? speaker.name : who)} · says</b>${esc(line.say)}</div>`;
    const moods = run.moods || {};
    if (line && speaker) moods[who] = line.mood || "neutral";
    run.moods = moods;
    return `<div class="sim-stage"><div class="sim-talk">${bubble}</div><div class="sc-cast" style="grid-template-columns:repeat(${sc.cast.length + 1},minmax(0,1fr))">
      ${sc.cast.map(p => `<div class="sc-person ${p.id === who ? "on" : ""} sim-m-${moods[p.id] || "neutral"}">${PERSON(p.tone, moods[p.id])}<div class="sc-name"><b>${esc(p.name)}</b><span>${esc(p.role)}</span></div></div>`).join("")}
      <div class="sc-person ${!who || who === "_" ? "on" : ""}">${PERSON("c3")}<div class="sc-name"><b>You</b><span>Fraud/Risk reviewer</span></div></div>
    </div></div>`;
  }
  function toolbar() {
    return `<div class="sim-tools" role="group" aria-label="Toolkit (each costs 1 minute)"><span class="small muted">Toolkit · 1 min each</span><div>${TOOLS.map(t => `<button class="sim-tool" data-tool="${t.id}" title="${esc(t.q)}">${esc(t.label)}</button>`).join("")}</div></div>
      ${run.toolMsg ? `<div class="callout sim-toolmsg"><b>${esc(run.toolMsg.label)}:</b> ${esc(run.toolMsg.q)}<br><span class="small">${esc(run.toolMsg.hint)}</span></div>` : ""}`;
  }

  function renderPlay() {
    const id = route()[1];
    if (!run || run.sid !== id) {
      sc = byId(id);
      const cur = Records.get(curKey(id));
      run = cur && !cur.saved ? cur : newRun(sc);
      if (!cur || cur.saved) { run.sub = "intro"; }
    }
    document.title = "Simulator · " + sc.title;
    const n = node();
    let phase = n.phase, body = "";
    if (run.sub === "intro") {
      phase = "brief";
      body = `<section class="card sim-intro"><span class="eyebrow">Scenario ${sc.num} · ${esc(sc.level)}</span><h1>${esc(sc.title)}</h1>
        <p class="lead">${esc(sc.intro)}</p>
        <div class="sc-introcast">${sc.cast.map(p => `<div class="sc-person on">${PERSON(p.tone)}<div class="sc-name"><b>${esc(p.name)}</b><span>${esc(p.role)}</span></div></div>`).join("")}</div>
        <ul class="small sim-how"><li>Pick what to ask. Each question costs interview minutes.</li><li>Tap <b>Note this</b> when a line sounds important. It goes in your notebook.</li><li>The toolkit gives you a prompt for the moment you’re in, for 1 minute.</li><li>Your choices decide how the story ends.</li></ul>
        <label class="sim-toggle"><input type="checkbox" id="sim-coach1" ${run.coach ? "checked" : ""}> Coaching nudges after weaker choices</label>
        <div class="row gap"><button class="btn primary" id="sim-go">Read the brief</button><a class="btn" href="#/">Back</a></div></section>`;
    } else if (run.sub === "reveal") {
      phase = "reveal"; body = renderReveal();
    } else if (run.sub === "debrief") {
      phase = "debrief"; body = renderDebrief();
    } else if (n.type === "brief") {
      body = `<section class="card sim-brief"><span class="eyebrow">${esc(n.title)}</span>
        <dl class="sim-fields">${n.fields.map(f => `<dt>${esc(f[0])}</dt><dd>${esc(f[1])}</dd>`).join("")}</dl>
        <p class="prompt">${esc(n.prompt)}</p>
        ${n.items.map(it => `<label class="opt sim-check"><input type="checkbox" value="${it.id}" ${run.flagsPicked.includes(it.id) ? "checked" : ""}> <span>${esc(it.text)}</span></label>`).join("")}
        <p class="small muted" id="sim-pickmsg">Pick up to ${n.pick}.</p>
        <button class="btn primary" id="sim-brief-go">Start the interview</button></section>`;
    } else if (n.type === "evidence") {
      const asked = run.evidence.length > 0;
      body = `${stage(null)}<section class="card"><p class="prompt">${esc(n.prompt)}</p>
        ${run.timeout ? `<p class="callout">Dana has another meeting. You’re out of interview time, so you go straight to evidence.</p>` : ""}
        ${asked ? run.evidence.map((eid, k) => { const it = n.items.find(x => x.id === eid); return `<div class="sim-doc" style="animation-delay:${k * 0.35}s"><div class="sim-doc-h">${esc(it.label)}</div><ul>${it.doc.map(l => `<li>${esc(l)}</li>`).join("")}</ul></div>`; }).join("") + `<button class="btn primary" id="sim-ev-next">Continue to the decision</button>`
          : n.items.map(it => `<label class="opt sim-check"><input type="checkbox" value="${it.id}"> <span>${esc(it.label)}</span></label>`).join("") + `<p class="small muted" id="sim-pickmsg">Pick ${n.pick}.</p><button class="btn primary" id="sim-ev-go" disabled>Request evidence</button>`}
        </section>`;
    } else if (n.type === "decision") {
      body = `<section class="card"><p class="prompt">${esc(n.prompt)}</p>
        <div class="sim-decide">${DECISIONS.map(o => `<label class="opt"><input type="radio" name="sim-dec" value="${o[0]}" ${run.decision === o[0] ? "checked" : ""}> <span>${o[1]}<small class="sim-optdesc">${esc(o[2])}</small></span></label>`).join("")}</div>
        <div id="sim-conds" ${run.decision === "conditions" || run.decision === "escalate" ? "" : "hidden"}><h4>Conditions of approval</h4>
          ${seededOrder(n.conditions.length, run.seed).map(k => n.conditions[k]).map(c => `<label class="opt sim-check"><input type="checkbox" value="${c.id}" ${run.conds.includes(c.id) ? "checked" : ""}> <span>${esc(c.text)}</span></label>`).join("")}</div>
        <button class="btn primary" id="sim-decide" ${run.decision ? "" : "disabled"}>Make the call</button></section>`;
    } else {
      const line = run.sub === "lines" ? n.lines[run.i] : run.sub === "reply" ? run.queue[run.i] : run.sub === "choose" ? null : null;
      if (line) run.lastLine = line;
      body = stage(run.sub === "choose" ? (run.lastLine && run.lastLine.who !== "_" ? run.lastLine : null) : line);
      if (run.sub === "lines" || run.sub === "reply") {
        const noted = line && line.note && run.notes.some(x => x.id === line.note.id);
        if (line && line.note && line.note.kind === "clue") run.seenClue = true;
        body += `<div class="sim-ctrl">${line && line.note ? `<button class="btn small" id="sim-note" ${noted ? "disabled" : ""}>${noted ? "Noted" : "Note this"}</button>` : "<span></span>"}<button class="btn primary" id="sim-next">Next</button></div>`;
      } else if (run.sub === "coach") {
        body += `<div class="card sim-coachcard"><span class="eyebrow">Coach</span><p>${esc(run.coachMsg)}</p><button class="btn primary" id="sim-next">Continue</button></div>`;
      } else if (run.sub === "choose") {
        const order = seededOrder(n.choices.length, run.seed + run.node.length);
        body += `<section class="card sim-choose"><p class="prompt">${esc(n.prompt)}</p>${order.map(k => `<button class="opt sim-choice" data-ch="${k}">${esc(n.choices[k].text)}</button>`).join("")}</section>${toolbar()}`;
      }
    }
    main().innerHTML = `<div class="sim-head"><a href="#/" class="small">← Scenarios</a><span class="small muted">Scenario ${sc.num}: ${esc(sc.title)}</span></div>
      ${phaseBar(phase)}${["intro", "reveal", "debrief"].includes(run.sub) ? "" : gauges() + notebook()}${body}`;
    bindPlay();
  }

  function revealPanels(o) {
    const r = rights();
    return run.decision === "escalate" && r.escalatePanel && o.kind !== "over" ? [r.escalatePanel].concat(o.panels) : o.panels;
  }
  function renderReveal() {
    const o = sc.outcomes[run.ending];
    const tps = sc.turningPoints.filter(t => (!t.on || t.on.includes(run.ending)) && matches(t.when));
    const panels = revealPanels(o);
    const shown = panels.slice(0, revealStep + 1);
    const done = revealStep >= panels.length - 1;
    return `<section class="card sim-reveal k-${o.kind}">
      <div class="sim-cal" aria-hidden="true"><span>${esc(o.jump)}</span></div>
      <p class="sr-only">${esc(o.jump)}</p>
      <ol class="sim-panels">${shown.map((p, k) => `<li class="${k === revealStep ? "new" : ""}"><b>${k + 1}</b><span>${esc(p)}</span></li>`).join("")}</ol>
      ${done ? `<div class="sim-outcome"><span class="sim-kind k-${o.kind}">${esc(KIND_NAME[o.kind])}</span><h2>${esc(o.title)}</h2><p class="big sim-result">${esc(o.result)}</p>
        ${tps.length ? `<h4>What turned it</h4><ul class="sim-tp">${tps.map(t => `<li>${esc(t.text)}</li>`).join("")}</ul>` : ""}
        <button class="btn primary" id="sim-debrief">Go to the debrief</button></div>` : `<button class="btn primary" id="sim-reveal-next">Next</button>`}
    </section>`;
  }

  function renderDebrief() {
    const d = sc.debrief, o = sc.outcomes[run.ending], ob = d.observation;
    const answered = run.write != null;
    const sco = answered ? score() : null;
    const order = seededOrder(d.writeUp.options.length, run.seed + 7);
    return `<section class="card"><span class="eyebrow">Debrief</span><h1>${esc(sc.title)}</h1>
        <p>This scenario was <b>${esc(TYPE_NAME[sc.type])}</b>. Your ending: <span class="sim-kind k-${o.kind}">${esc(KIND_NAME[o.kind])}</span> ${esc(o.title)}.</p></section>
      ${ob ? `<section class="card"><h2>${o.kind === "right" ? "The finding you prevented" : o.kind === "over" ? "The finding still waiting to happen" : "The finding"}</h2>
        <p class="small muted">${esc((d.lead || {})[o.kind] || "")}</p>
        <dl class="sim-fields sim-finding"><dt>What was found <span>(condition)</span></dt><dd>${esc(ob.condition)}</dd><dt>What should happen <span>(criteria)</span></dt><dd>${esc(ob.criteria)}</dd><dt>Why it happened <span>(cause)</span></dt><dd>${answered ? esc(ob.cause) : "<i>Choose below</i>"}</dd><dt>Impact <span>(effect)</span></dt><dd>${esc(ob.effect)}</dd><dt>Fix <span>(recommendation)</span></dt><dd>${esc(ob.rec)}</dd></dl>`
      : `<section class="card"><h2>${esc(d.record.title)}</h2>
        <p class="small muted">${esc((d.lead || {})[o.kind] || "")}</p>
        <dl class="sim-fields sim-finding">${d.record.rows.map(r => `<dt>${esc(r[0])} ${r[1] ? `<span>(${esc(r[1])})</span>` : ""}</dt><dd>${r[3] && !answered ? "<i>Choose below</i>" : esc(r[2])}</dd>`).join("")}</dl>`}
        <p class="prompt">${esc(d.writeUp.prompt)}</p>
        ${order.map(k => { const op = d.writeUp.options[k]; const cls = answered ? (op.right ? "right" : run.writePick === k ? "wrong" : "") : ""; return `<button class="opt ${cls}" data-wu="${k}" ${answered ? "disabled" : ""}>${esc(op.text)}</button>`; }).join("")}
        ${answered ? `<p class="explain">${esc(d.writeUp.why)}</p>` : ""}
      </section>
      ${answered ? `<section class="card"><h2>Your score: ${sco.total}/100</h2><p class="muted">${esc(rating(sco.total))}${run.replayOf ? " · replay (not counted in your profile)" : ""}</p>
        ${sco.dims.map(x => `<div class="dombar"><span>${esc(x.name)}</span><span class="track"><i style="width:${x.pts / x.w * 100}%"></i></span><span class="small">${x.pts}/${x.w}</span></div>`).join("")}
        ${scoreTips(sco).length ? `<h4>Where the points went</h4><ul class="small">${scoreTips(sco).map(t => `<li>${esc(t)}</li>`).join("")}</ul>` : ""}
        <p class="small muted">Toolkit used: ${Object.keys(run.tools).length ? Object.entries(run.tools).map(([k, v]) => esc(TOOLS.find(t => t.id === k).label) + (v > 1 ? " ×" + v : "")).join(", ") : "none"}.</p>
      </section>
      ${rights().note ? `<section class="card"><h2>Who owns this decision?</h2><p>${esc(rights().note)}</p>
        <p class="small muted">You chose: <b>${esc((DECISIONS.find(x => x[0] === run.decision) || ["", "—"])[1])}</b>.</p>
        <h4>When to recommend to the risk committee</h4><ul class="small">${ESCALATE_WHEN.map(x => `<li>${esc(x)}</li>`).join("")}</ul></section>` : ""}
      <section class="card"><h2>The “So what?” chain</h2><ol class="sim-chain ${d.soWhatTone === "good" ? "good" : ""}">${d.soWhat.map(s => `<li>${esc(s)}</li>`).join("")}</ol></section>
      <section class="card"><h2>The ideal path</h2><ol>${d.ideal.map(s => `<li>${esc(s)}</li>`).join("")}</ol>
        <h4>Your path</h4><ol class="small">${run.log.map(l => `<li><span class="sim-kind k-${l.kind === "strong" ? "right" : l.kind === "adequate" ? "over" : "missed"}">${esc(l.kind)}</span> ${esc(l.text)}</li>`).join("")}</ol></section>
      ${(sc.tags.concerns || []).length && P && P.concerns ? `<section class="card"><h2>Company concerns practised</h2><p class="small muted">The concern patterns (C1–C9) from the AIRisk program that this scenario exercised.</p><ul class="sim-concerns">${sc.tags.concerns.map(c => `<li><span class="tag">${c}</span> ${esc(P.concerns[c] || "")}</li>`).join("")}</ul></section>` : ""}
      <section class="card hero"><span class="eyebrow">Takeaway</span><p class="sc-take">${esc(d.takeaway)}</p>
        ${window.Store ? `<button class="btn small" id="sim-ladder" ${window.Store.get("v5:rv:sim-" + sc.id) ? "disabled" : ""}>${window.Store.get("v5:rv:sim-" + sc.id) ? "On your review ladder" : "Add to my review ladder"}</button>` : ""}</section>
      <section class="card"><h2>Try a different path</h2><p class="small muted">Replay from a decision point. Replays don’t count toward your profile.</p>
        <div class="sim-replays">${run.snaps.map((s, k) => `<button class="btn small" data-replay="${k}">${esc(PHASES.find(p => p[0] === sc.nodes[s.node].phase)[1])}: ${esc(s.label)}</button>`).join("")}</div>
        <div class="row gap" style="margin-top:12px"><button class="btn primary" id="sim-again">Play from the start</button><a class="btn" href="#/">All scenarios</a></div></section>` : ""}`;
  }

  function scoreTips(sco) {
    const full = id => { const d = sco.dims.find(x => x.id === id); return d.pts >= d.w; }, t = [];
    if (!full("risk")) {
      if (run.seenClue && !run.notes.some(n => n.kind === "clue")) t.push("Risk focus: a line in the interview signalled the risk. Tap \u201cNote this\u201d when you hear one.");
      const brief = Object.values(sc.nodes).find(n => n.type === "brief");
      if (brief && brief.items.some(i => i.good && !run.flagsPicked.includes(i.id))) t.push("Risk focus: the brief had warning signs you didn\u2019t flag before the interview.");
      if (run.log.some(l => l.dim === "risk" && l.kind !== "strong")) t.push("Risk focus: an opening or probing question didn\u2019t go to what the tool can do on its own.");
    }
    if (!full("evidence")) t.push("Evidence: at least once you took a claim on trust or asked for evidence that couldn\u2019t prove the point.");
    if (!full("conseq")) t.push("Consequence: size the gap in dollars or customers before you move to the fix.");
    if (!full("decision")) t.push("Decision: compare your conditions with the ideal path below.");
    const escNote = run.decision === "escalate" && rights().escalate === "unnecessary";
    const dec = Object.values(sc.nodes).find(n => n.type === "decision"), role = id => (dec.conditions.find(c => c.id === id) || {}).role;
    run.conds.filter(id => role(id) === "over").forEach(id => { const c = dec.conditions.find(x => x.id === id); t.push(`Calibration: \u201c${c.text}\u201d went further than this risk needed.${c.why ? " " + c.why : ""}`); });
    run.conds.filter(id => role(id) === "offscope").forEach(id => { const c = dec.conditions.find(x => x.id === id); t.push(`Calibration: \u201c${c.text}\u201d isn\u2019t a fraud condition for this tool.${c.why ? " " + c.why : " Note it and route it to its owner."}`); });
    if (run.decision === "reject") t.push("Calibration: rejecting a tool whose risk could be controlled pushes the business to go around the process.");
    const weak = run.log.filter(l => l.kind === "weak").length;
    if (weak) t.push(`Calibration: ${weak === 1 ? "one question" : weak + " questions"} used interview time without learning anything that mattered.`);
    if (!full("calib") && !t.some(x => x.startsWith("Calibration")) && !escNote) t.push("Calibration: some choices went further than the risk needed.");
    if (run.decision === "escalate" && rights().escalate === "unnecessary") t.push("Calibration: this decision was within your authority. Recommending it to the committee added a delay without adding protection (see “Who owns this decision?”).");
    if (rights().escalate === "required" && (run.decision === "approve" || run.decision === "conditions")) t.push("Decision: this risk was above your authority to accept. It needed the risk committee.");
    if (!full("craft")) t.push("Interview craft: challenging or leading questions cost you rapport.");
    return t;
  }

  function saveRun() {
    if (run.saved) return;
    const s = score(), o = sc.outcomes[run.ending];
    Records.set("sim:run:" + sc.id + ":" + Date.now(), { sid: sc.id, at: new Date().toISOString(), ending: run.ending, kind: o.kind, title: o.title, total: s.total, dims: s.dims, tools: run.tools, replay: !!run.replayOf, decision: run.decision, conds: run.conds });
    run.saved = true; Records.remove(curKey(sc.id));
  }

  function bindPlay() {
    const on = (sel, fn) => { const el = $(sel); if (el) el.addEventListener("click", fn); };
    on("#sim-go", () => { run.coach = $("#sim-coach1").checked; goNode(sc.start); });
    on("#sim-nb", () => { run.nbOpen = !run.nbOpen; render(); });
    on("#sim-next", advance);
    on("#sim-note", () => { const n = node(), line = run.sub === "lines" ? n.lines[run.i] : run.queue[run.i]; run.notes.push(line.note); persist(); render(); });
    $$(".sim-choice").forEach(b => b.addEventListener("click", () => { run.toolMsg = null; const n = node(); choose(n, n.choices[+b.dataset.ch]); }));
    $$("[data-tool]").forEach(b => b.addEventListener("click", () => useTool(TOOLS.find(t => t.id === b.dataset.tool))));
    const limit = (max, msgSel, btnSel, exact) => {
      const boxes = $$(".sim-check input");
      const upd = () => {
        const n = boxes.filter(b => b.checked).length;
        boxes.forEach(b => { b.disabled = !b.checked && n >= max; });
        if (btnSel && $(btnSel)) $(btnSel).disabled = exact ? n !== max : false;
      };
      boxes.forEach(b => b.addEventListener("change", upd)); upd();
      return () => boxes.filter(b => b.checked).map(b => b.value);
    };
    if ($("#sim-brief-go")) {
      const picked = limit(node().pick, "#sim-pickmsg");
      on("#sim-brief-go", () => { run.flagsPicked = picked(); goNode(node().next); });
    }
    if ($("#sim-ev-go")) {
      const n = node(), picked = limit(n.pick, "#sim-pickmsg", "#sim-ev-go", true);
      on("#sim-ev-go", () => {
        run.evidence = picked(); run.minutes -= 2 * run.evidence.length;
        run.evidence.forEach(eid => { const it = n.items.find(x => x.id === eid); (it.set || []).forEach(f => { run.flags[f] = true; }); run.docs.push({ label: it.label, doc: it.doc }); });
        persist(); render();
      });
    }
    on("#sim-ev-next", () => goNode(node().next));
    $$("input[name=sim-dec]").forEach(r => r.addEventListener("change", () => {
      run.decision = r.value; $("#sim-conds").hidden = !(r.value === "conditions" || r.value === "escalate"); $("#sim-decide").disabled = false; persist();
    }));
    on("#sim-decide", () => {
      run.conds = run.decision === "conditions" || run.decision === "escalate" ? $$("#sim-conds input").filter(b => b.checked).map(b => b.value) : [];
      if ((run.decision === "conditions" || run.decision === "escalate") && !run.conds.length) { alert("Pick at least one condition, or choose a different decision."); return; }
      finish();
    });
    on("#sim-reveal-next", () => { revealStep++; render(); });
    on("#sim-debrief", () => { run.sub = "debrief"; persist(); render(); window.scrollTo(0, 0); });
    $$("[data-wu]").forEach(b => b.addEventListener("click", () => {
      const k = +b.dataset.wu; run.writePick = k; run.write = sc.debrief.writeUp.options[k].right ? "right" : "wrong"; saveRun(); render();
    }));
    on("#sim-ladder", () => {
      const due = new Date(); due.setDate(due.getDate() + 1);
      window.Store.set("v5:rv:sim-" + sc.id, { kind: "term", unit: (sc.tags.units || [])[0] || "", term: sc.debrief.term, def: sc.debrief.takeaway, source: "Simulator", ladder: "guess", step: 0, due: ymd(due), retired: false, created: ymd(new Date()) });
      render();
    });
    $$("[data-replay]").forEach(b => b.addEventListener("click", () => {
      const snap = run.snaps[+b.dataset.replay], snaps = run.snaps;
      run = clone(snap.state); run.snaps = snaps.slice(0, +b.dataset.replay); run.replayOf = sc.id; run.saved = false; run.toolMsg = null;
      if (run.sub === "lines") run.sub = "choose";
      snapshot(sc.nodes[run.node].prompt);
      persist(); render(); window.scrollTo(0, 0);
    }));
    on("#sim-again", () => { run = newRun(sc); run.sub = "intro"; render(); window.scrollTo(0, 0); });
  }

  /* ---------- boot ---------- */
  window.addEventListener("hashchange", () => { if (route()[0] !== "play") run = null; render(); window.scrollTo(0, 0); });
  if (window.Store) {
    window.Store.onChange(kind => { if (kind === "remote" && route()[0] !== "play") render(); });
    window.Store.initSync();
  }
  render();
  if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(() => {});

  /* For browser tests. */
  window.SimEngine = { SCENARIOS, state: () => run, score: () => run && score() };
})();
