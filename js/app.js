/* AI Risk app, V1 (plan v0.5). Screens and events. The learning logic lives in js/engine.js. */
(function () {
  const P = window.PROGRAM, S = window.Store, C = window.UNIT_CONTENT, A = window.ARTIFACTS;
  const E = window.EngineLib.make(S, P, C, window.READINESS);
  window.Engine = E;
  const $ = (sel, el) => (el || document).querySelector(sel);
  const view = () => $("#view");
  const LV = P.levels;

  /* ---------- helpers ---------- */
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const fmtDate = s => { if (!s) return ""; const d = new Date(s.length === 10 ? s + "T12:00:00" : s); return d.toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" }); };
  function ago(s) { if (!s) return "never"; const m = Math.round((Date.now() - new Date(s).getTime()) / 60000); if (m < 1) return "just now"; if (m < 60) return m + " min ago"; const h = Math.round(m / 60); if (h < 24) return h + " h ago"; return fmtDate(s); }
  const pct = x => x == null ? "—" : Math.round(x * 100) + "%";
  function toast(t) { const el = document.createElement("div"); el.className = "toast"; el.textContent = t; document.body.appendChild(el); setTimeout(() => el.remove(), 1800); }
  const lvMini = n => `<span class="lvmini" aria-label="Level ${n}">${[1, 2, 3].map(L => `<i class="${n >= L ? "on" : ""}"></i>`).join("")}</span>`;
  const unitsInPart = pid => P.units.filter(u => u.part === pid);
  const partOf = uid => P.parts.find(p => p.id === P.units.find(u => u.id === uid).part);
  const isPartEnd = uid => P.parts.some(p => p.end === uid);
  const hasContent = uid => !!C[uid];
  const currentUnit = () => P.units.find(u => hasContent(u.id) && !E.unitComplete(u.id)) || P.units.find(u => !E.unitComplete(u.id)) || P.units[P.units.length - 1];
  const settings = () => S.get("v5:settings", {}) || {};

  /* ---------- UI state that is not saved ---------- */
  const UI = { tab: {}, pend: {}, showDone: {}, kqOpen: {}, kqAll: {}, scStep: {}, scPick: {}, scAct: {}, flagOpen: null, flagDraft: "", revShow: {}, rdPend: {}, art: null, invQ: "" };

  /* ---------- navigation ---------- */
  const NAV = [
    { r: "", label: "Home", icon: "M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" },
    { r: "units", label: "Units", icon: "M4 5h16M4 12h16M4 19h10" },
    { r: "review", label: "Review", icon: "M4 12a8 8 0 1 0 2.3-5.6M4 4v4h4" },
    { r: "portfolio", label: "Portfolio", icon: "M4 7h16v12H4zM9 7V5h6v2" },
    { r: "ready", label: "Readiness", icon: "M5 20V10M12 20V4M19 20v-7" },
    { href: "advisor.html", label: "Advisor", icon: "M4 5h16v11H9l-5 4z" },
    { href: "simulator.html", label: "Simulator", icon: "M3 4h12v8H8l-5 4zM18 9h3v9l-4-3h-6v-2" },
    { r: "settings", label: "Settings", icon: "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM4 12h2M18 12h2M12 4v2M12 18v2M6.3 6.3l1.4 1.4M16.3 16.3l1.4 1.4M6.3 17.7l1.4-1.4M16.3 7.7l1.4-1.4" }
  ];
  const route = () => location.hash.replace(/^#\/?/, "").split("/");
  function renderNav() {
    const r0 = route()[0], cur = r0 === "u" ? "units" : r0 === "art" || r0 === "inventory" ? "portfolio" : r0 === "set" ? "ready" : r0 === "levels" ? "units" : r0;
    const due = E.dueReviews().length;
    $("#nav").innerHTML = NAV.map(n => `<a href="${n.href || "#/" + n.r}" class="${!n.href && cur === n.r ? "active" : ""}" aria-label="${n.label}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${n.icon}"/></svg><span>${n.label}</span>${n.r === "review" && due ? `<b class="badge">${due}</b>` : ""}</a>`).join("");
    renderSyncChip();
  }
  function renderSyncChip() {
    const st = S.status(); let txt, cls;
    if (!st.configured) { txt = "Local only"; cls = "muted"; } else if (!st.signedIn) { txt = "Not signed in"; cls = "warn"; }
    else if (!st.online) { txt = "Offline"; cls = "warn"; } else if (st.syncing) { txt = "Syncing…"; cls = "muted"; }
    else if (st.lastError) { txt = "Sync error"; cls = "bad"; } else { txt = "Synced " + ago(st.lastSync); cls = "ok"; }
    $("#sync").innerHTML = `<a href="#/settings" class="chip ${cls}">${esc(txt)}</a>`;
  }
  function render(keepY) {
    const y = window.scrollY, [r, a, b] = route();
    view().classList.toggle("wide", r === "u" || r === "art" || r === "inventory");
    if (r === "units") renderUnits(); else if (r === "u") renderUnit(a, b); else if (r === "review") renderReview();
    else if (r === "levels") renderLevels(); else if (r === "portfolio") renderPortfolio(); else if (r === "art") renderArtifact(a, b);
    else if (r === "inventory") renderInventory(); else if (r === "ready") renderReady(); else if (r === "set") renderSet(a);
    else if (r === "settings") renderSettings(); else renderHome();
    renderNav();
    window.scrollTo(0, keepY ? y : 0);
  }
  const rerender = () => render(true);

  /* ---------- Home ---------- */
  function renderHome() {
    const cu = currentUnit(), due = E.dueReviews(), mis = E.misconceptions(), out = E.outcomes(), rd = E.readiness();
    view().innerHTML = `
      <div class="eyebrow">${esc(P.title)}</div><h1>Welcome back</h1>
      <section class="card hero"><div class="eyebrow">Current unit · Part ${cu.part}</div><h2>${esc(cu.code)} ${esc(cu.title)}</h2>
        ${hasContent(cu.id) ? `<p class="muted small">Level ${E.level(cu.id)} of 3 · Build step ${E.buildDone(cu.id) ? "done" : "not done yet"}</p><a class="btn primary" href="#/u/${cu.id}">Open ${esc(cu.code)}</a>` : `<p class="muted small">This unit's content is still being written.</p>`}
      </section>
      ${mis.length ? `<section class="card"><h2>Misconceptions to clear (${mis.length})</h2><p class="small muted">You answered these wrong while sure. Each needs two correct answers in a row before it joins the review ladder.</p><a class="btn small" href="#/review">Clear them in Review</a></section>` : ""}
      <section class="card"><h2>Due for review</h2>${due.length ? `<p>${due.length} item${due.length === 1 ? "" : "s"} due today.</p><a class="btn small" href="#/review">Start review</a>` : `<p class="muted small">Nothing due today.</p>`}</section>
      <section class="card"><h2>Level by unit</h2>${P.parts.map(p => `<h4>Part ${p.id} · ${esc(p.name)}</h4>${unitsInPart(p.id).map(u => `<a class="unitrow" href="#/u/${u.id}"><span><b>${u.code}</b> ${esc(u.title)}</span><span>${hasContent(u.id) ? lvMini(E.level(u.id)) : `<span class="muted small">coming</span>`}</span></a>`).join("")}`).join("")}
        <p class="small"><a href="#/levels">Levels and competencies</a></p></section>
      <section class="card"><h2>Program completion</h2>
        <ul class="small">
          <li>${out.o1 ? "✓" : "○"} <b>Leadership readiness:</b> M14b executive summary self-checked, and the L3 ending reached in every scene (${out.scenesL3} of ${out.total}).</li>
          <li>${out.o2 ? "✓" : "○"} <b>Six artifacts</b> self-checked complete for DocAssist (M14a and M14b).</li>
          <li>${out.o3 ? "✓" : "○"} <b>AIGP readiness:</b> every unit at L3 (${out.unitsL3} of ${out.total}), and 75% in every domain and overall across two practice sets (overall ${pct(rd.overall)}).</li>
        </ul></section>`;
  }

  /* ---------- Units and levels ---------- */
  function renderUnits() {
    view().innerHTML = `<h1>Units</h1><p class="muted small">16 units in five Parts. A unit is complete when its quiz shows L3 and its Build step is self-checked. Each Part ends with a leadership brief.</p>
      ${P.parts.map(p => `<section class="card"><div class="eyebrow">Part ${p.id} · lowest level ${E.partLevel(p.id)}</div><h2>${esc(p.name)}</h2>${unitsInPart(p.id).map(u => `<a class="unitrow" href="#/u/${u.id}"><span><b>${u.code}</b> ${esc(u.title)}<br><span class="small muted">BoK ${u.bok.join(", ")}${u.concerns.length ? " · " + u.concerns.join(", ") : ""}</span></span><span>${hasContent(u.id) ? `${lvMini(E.level(u.id))} ${E.unitComplete(u.id) ? `<span class="tag l3">Done</span>` : ""}` : `<span class="muted small">coming</span>`}</span></a>`).join("")}</section>`).join("")}
      <p><a class="btn small" href="#/levels">Levels and competencies</a></p>`;
  }
  function renderLevels() {
    const st = settings(), self = st.self || {};
    view().innerHTML = `<h1>Levels and competencies</h1><p class="muted small">Levels are earned in each unit's quiz. The optional self-rating sits beside each one so you can see where confidence and evidence differ.</p>
      <section class="card"><h2>By unit</h2><div class="tablewrap"><table class="wide"><thead><tr><th>Unit</th><th>Earned</th><th>Self-rating</th></tr></thead><tbody>
      ${P.units.map(u => `<tr><td><a href="#/u/${u.id}">${u.code}</a> ${esc(u.title)}</td><td>${hasContent(u.id) ? `L${E.level(u.id)}` : "—"}</td><td><select data-act="selfrate" data-u="${u.id}"><option value="">—</option>${[0, 1, 2, 3].map(L => `<option value="${L}" ${String(self[u.id]) === String(L) ? "selected" : ""}>L${L}</option>`).join("")}</select></td></tr>`).join("")}
      </tbody></table></div></section>
      <section class="card"><h2>By competency</h2><p class="small muted">A competency's level is the lowest level among its units.</p><div class="tablewrap"><table class="wide"><thead><tr><th>Competency</th><th>Units</th><th>Level</th><th>Evidence</th></tr></thead><tbody>
      ${P.competencies.map(c => `<tr><td>${esc(c.name)}</td><td>${c.units.map(id => P.units.find(u => u.id === id).code).join(", ")}</td><td>L${Math.min.apply(null, c.units.map(E.level))}</td><td>${esc(c.art)}</td></tr>`).join("")}
      </tbody></table></div></section>`;
  }

  /* ---------- Unit player ---------- */
  function renderUnit(id, tab) {
    const u = E.unit(id); if (!u) return renderUnits();
    if (!hasContent(id)) { view().innerHTML = `<p><a href="#/units">← Units</a></p><h1>${u.code} ${esc(u.title)}</h1><div class="lockbox">This unit's content is still being written. It arrives Part by Part.</div>`; return; }
    tab = tab || UI.tab[id] || "learn"; UI.tab[id] = tab;
    const lv = E.level(id), i = P.units.findIndex(x => x.id === id), prev = P.units[i - 1], next = P.units[i + 1];
    let h = `<p class="crumbs"><a href="#/units">Units</a> · Part ${u.part} · ${esc(partOf(id).name)}</p>
      <div class="row gap"><span class="tag">${u.code}</span>${u.bok.map(b => `<span class="tag">BoK ${b}</span>`).join("")}${u.concerns.map(c => `<a class="tag taglink" href="#/review/concerns" title="${esc(P.concerns[c])}">${c}</a>`).join("")}</div>
      <h1>${esc(u.title)}</h1><p class="lead">${esc(u.focus || "")}</p>
      <section class="card"><div class="eyebrow">By the end you can</div><ol class="small">${(u.objectives || []).map(o => `<li>${esc(o)}</li>`).join("")}</ol>${checklistHTML(id)}</section>
      <nav class="tabs" role="tablist">${[["learn", "1 Learn"], ["practice", `2 Practice · L${lv}`], ["build", "3 Build"]].map(([k, l]) => `<a role="tab" href="#/u/${id}/${k}" class="${tab === k ? "on" : ""}">${l}</a>`).join("")}</nav>`;
    if (tab === "learn") h += learnHTML(u); else if (tab === "practice") h += practiceHTML(u); else h += buildHTML(u);
    h += `<div class="row gap" style="justify-content:space-between;margin-top:16px">${prev ? `<a class="btn small" href="#/u/${prev.id}">← ${prev.code}</a>` : "<span></span>"}${next ? `<a class="btn small" href="#/u/${next.id}">${next.code} →</a>` : ""}</div>`;
    view().innerHTML = h;
  }
  function checklistHTML(id) {
    const r = (S.get("v5:reflect:" + id, {}) || {}).text, brief = isPartEnd(id) ? (S.get("v5:brief:" + partOf(id).id, {}) || {}).text : null;
    const items = [[E.level(id) >= 3, "Quiz at L3"], [E.sceneSeen(id).size > 0, "Scene played"], [E.sceneL3(id), "Scene L3 ending reached"], [E.buildDone(id), "Build step self-checked at L3"], [!!(r && r.trim()), "Reflection line written"]];
    if (isPartEnd(id)) items.push([!!(brief && brief.trim()), `Part ${partOf(id).id} leadership brief written`]);
    return `<div class="eyebrow" style="margin-top:10px">Unit checklist</div><ul class="checks small">${items.map(([ok, t]) => `<li>${ok ? "✓" : "○"} ${t}</li>`).join("")}</ul>`;
  }

  /* Learn: due review, primer, scene, go deeper */
  function learnHTML(u) {
    const due = E.dueReviews().length;
    let h = due ? `<div class="notice small">${due} review item${due === 1 ? "" : "s"} due. <a href="#/review">Do a light review first</a> (a few minutes).</div>` : "";
    h += `<section class="card" id="primer"><div class="eyebrow">Primer</div>${u.verified ? `<div class="notice small">${esc(u.verified)}</div>` : ""}${(u.primer || []).map((s, si) => `<div class="sec" id="sec-${si}"><h2>${esc(s.h)}</h2><div class="prose">${s.body}</div></div>`).join("")}</section>`;
    h += sceneHTML(u);
    h += captureHTML(u);
    if ((u.refs || []).length) h += `<section class="card"><h3>Go deeper (optional)</h3><ul class="small">${u.refs.map(r => `<li>${r.u ? `<a href="${esc(r.u)}" target="_blank" rel="noopener">${esc(r.t)}</a>` : esc(r.t)}${r.note ? ` <span class="muted">· ${esc(r.note)}</span>` : ""}</li>`).join("")}</ul><p class="small muted">Recheck links and versions at the start of each unit.</p></section>`;
    h += `<p><a class="btn primary" href="#/u/${u.id}/practice">Next: Practice →</a></p>`;
    return h;
  }

  /* ---------- Scenes (AI Fluency v2 template) ---------- */
  const PERSON = tone => `<svg viewBox="0 0 64 64" aria-hidden="true" class="sc-fig ${tone}"><circle cx="32" cy="22" r="12"/><path d="M10 60c0-13 10-21 22-21s22 8 22 21z"/></svg>`;
  const pauseIdx = sc => sc.beats.findIndex(x => x.pause);
  function scenePath(sc, pick) { const pi = pauseIdx(sc), opts = sc.beats[pi].options, opt = opts.find(o => o.lv === pick); const branch = opt ? opt.branch : opts[opts.length - 1].branch; return sc.beats.slice(0, pi + 1).concat(branch, sc.beats.filter(b => b.end)); }
  const actState = (id, aid) => (UI.scAct[id] || {})[aid];
  function sceneScreen(u, path, step) {
    const id = u.id, sc = u.scene; let scr = null, lastQ = null, lastA = null;
    for (let i = 0; i <= step; i++) {
      const b = path[i]; if (b.screen) scr = b.screen;
      if (b.action) { const act = b.action, st = actState(id, act.aid), done = st === "done" || i < step;
        if (act.note) scr = done ? { doc: act.a } : st === "typing" ? { doc: null } : { empty: true, tap: act };
        else scr = done ? { q: act.q, a: act.a } : st === "typing" ? { q: act.q, typing: true } : { empty: true, tap: act };
        if (done && !act.note) { lastQ = act.q; lastA = act.a; } }
    }
    if (!scr) scr = { idle: true };
    const tapBtn = t => `<button class="btn primary sc-tap pulse" data-act="scact" data-u="${id}" data-aid="${t.aid}">${esc(t.label)}${t.q ? `<small>“${esc(t.q)}”</small>` : ""}</button>`;
    let body;
    if (scr.idle) body = `<div class="sc-idle">${esc(sc.idle || sc.product)}</div>`;
    else if (scr.empty) body = `<div class="sc-idle">${esc(sc.idle || sc.product)}</div>${tapBtn(scr.tap)}`;
    else if ("doc" in scr) body = scr.doc == null ? `<div class="sc-doc sc-typing"><i></i><i></i><i></i></div>` : `<div class="sc-doc">${esc(scr.doc)}</div>`;
    else body = `<div class="sc-msg user">${esc(scr.q)}</div>${scr.typing ? `<div class="sc-msg bot sc-typing"><i></i><i></i><i></i></div>` : `<div class="sc-msg bot">${esc(scr.a)}</div>`}`;
    return `<div class="sc-screen"><div class="sc-bar"><i></i><i></i><i></i><span>${esc(sc.product)}</span></div><div class="sc-body">${body}</div></div>`;
  }
  function sceneHTML(u) {
    const sc = u.scene; if (!sc) return "";
    const id = u.id, pick = UI.scPick[id], path = scenePath(sc, pick), n = path.length, step = Math.min(UI.scStep[id] || 0, n - 1), b = path[step];
    const blockedPick = b.pause && pick == null, blockedAct = b.action && actState(id, b.action.aid) !== "done";
    let speaker = b.who, line = b.say || b.think || "", kind = b.think ? "think" : "say";
    if (b.pause && pick != null) { speaker = "you"; line = sc.beats[pauseIdx(sc)].options.find(o => o.lv === pick).q; kind = "say"; }
    let h = `<section class="card scene" id="scene" tabindex="0" aria-label="In practice scene: ${esc(sc.title)}"><div class="row" style="justify-content:space-between"><div><div class="eyebrow">In practice · DocAssist</div><h3 style="margin:2px 0 0">${esc(sc.title)}</h3></div><span class="small muted">${step + 1} / ${n}</span></div>`;
    if (b.intro) {
      h += `<div class="sc-introcard"><div class="eyebrow">Setting the scene</div><p class="sc-take">${esc(sc.intro)}</p><div class="sc-introcast">${sc.cast.map(p => `<div class="sc-person on">${PERSON(p.tone)}<div class="sc-name"><b>${esc(p.name)}</b><span>${esc(p.role)}</span></div></div>`).join("")}</div><p class="small muted">Use <b>Next</b> to move on. When ${esc(sc.product)} needs you, a button pulses inside its window.</p></div>`;
    } else if (b.end) {
      const opt = pick != null ? sc.beats[pauseIdx(sc)].options.find(o => o.lv === pick) : null, seen = E.sceneSeen(id);
      h += `<div class="sc-end">${opt ? `<div class="eyebrow">What your question led to</div><p class="sc-outcome lv${pick}">${esc(opt.outcome)}</p>` : ""}<div class="eyebrow" style="margin-top:10px">The takeaway</div><p class="sc-take">${esc(b.takeaway)}</p><div class="row gap">${(b.terms || []).map(t => `<span class="chip">${esc(t)}</span>`).join("")}</div>
        <p class="small"><span class="muted">Endings you've seen:</span> ${[1, 2, 3].map(L => `<span class="tag ${seen.has(L) ? "on" : ""}">${seen.has(L) ? "✓ " : ""}L${L}</span>`).join(" ")}</p>
        <div class="row gap"><button class="btn small primary ${seen.size < 3 ? "pulse" : ""}" data-act="sctry" data-u="${id}">Try a different question</button>${b.sec != null && u.primer[b.sec] ? `<a class="btn small" href="#/u/${id}/learn" data-act="jump" data-sec="${b.sec}">Review: ${esc(u.primer[b.sec].h)}</a>` : ""}<a class="btn small" href="#/u/${id}/practice">Go to Practice</a></div></div>`;
    } else {
      const si = sc.cast.findIndex(p => p.id === speaker), tail = si < 0 ? 50 : ((si * 2 + 1) / (sc.cast.length * 2)) * 100, tone = si >= 0 ? sc.cast[si].tone : "";
      h += `<div class="sc-stage">${sceneScreen(u, path, step)}<div class="sc-right"><div class="sc-talk">${si >= 0 && line ? `<div class="sc-bubble ${kind} ${tone}" style="--tail:${tail.toFixed(1)}%" aria-live="polite"><b class="sc-who">${esc(sc.cast[si].name)}${kind === "think" ? " · thinking" : " · says"}</b>${esc(line)}</div>` : ""}</div><div class="sc-cast">${sc.cast.map(p => `<div class="sc-person ${p.id === speaker ? "on" : ""}">${PERSON(p.tone)}<div class="sc-name"><b>${esc(p.name)}</b><span>${esc(p.role)}</span></div></div>`).join("")}</div></div></div>`;
      if (b.cap) h += `<div class="sc-cap"><b class="sc-who">Narrator</b>${esc(b.cap)}</div>`;
      if (b.pause) h += `<div class="sc-pause"><b>${esc(b.prompt)}</b><p class="small muted">Pick the question you'd ask. Each choice plays out differently; you can come back and try the others.</p>${b.options.map(o => `<button class="sc-opt ${pick === o.lv ? "on" : ""}" data-act="scpick" data-u="${id}" data-v="${o.lv}"><span class="tag l${o.lv}">L${o.lv}</span><span>${esc(o.q)}<small>${esc(o.note)}</small></span></button>`).join("")}</div>`;
    }
    const bn = beatNotes(u, b, path);
    if (bn.length) h += `<div class="sc-note"><div class="eyebrow">Note it for your intake</div>${b.end ? `<p class="small muted">The rest of the Build fields. Note what this scene showed for each; replaying another ending may reveal more.</p>` : ""}${noteFieldsHTML(u, bn, "sn")}</div>`;
    const pi = pauseIdx(sc), dots = path.map((x, i) => `<i class="${i === step ? "on" : i < step ? "done" : ""} ${i === pi ? "p" : ""}"></i>`).join("");
    const nextLabel = b.intro ? "Start the scene →" : blockedPick ? "Pick a question" : blockedAct ? `Tap ${esc(sc.product)} first` : b.pause ? "See how it plays out →" : "Next →";
    h += `<div class="sc-ctrl"><button class="btn small" data-act="scstep" data-u="${id}" data-v="-1" ${step === 0 ? "disabled" : ""}>← Back</button><div class="sc-dots" aria-hidden="true">${dots}</div>${b.end ? `<button class="btn small" data-act="screplay" data-u="${id}">↺ Replay</button>` : `<button class="btn small primary ${blockedPick || blockedAct ? "" : "pulse"}" data-act="scstep" data-u="${id}" data-v="1" ${blockedPick || blockedAct ? "disabled" : ""}>${nextLabel}</button>`}</div>`;
    h += flagUI(`scene:${id}:${step}`, "Flag this step");
    return h + `</section>`;
  }
  function sceneMove(id, delta) {
    const sc = C[id].scene, path = scenePath(sc, UI.scPick[id]), n = path.length, cur = Math.min(UI.scStep[id] || 0, n - 1), b = path[cur];
    if (delta > 0 && ((b.pause && UI.scPick[id] == null) || (b.action && actState(id, b.action.aid) !== "done"))) return;
    const nx = Math.max(0, Math.min(n - 1, cur + delta)); UI.scStep[id] = nx;
    if (path[nx].end && delta > 0) E.sceneEnded(id, UI.scPick[id]);
  }
  function sceneRefresh(id) { const el = $("#scene"); if (!el) return rerender(); el.outerHTML = sceneHTML(E.unit(id)); const n = $("#scene"); if (n) n.focus({ preventScroll: true });
    const cap = document.querySelector(".capture"); if (cap && !(document.activeElement && document.activeElement.dataset && document.activeElement.dataset.act === "note")) cap.outerHTML = captureHTML(E.unit(id)); }

  /* ---------- Practice: questions to ask + leveled quiz ---------- */
  const WHO = { vendor: "Vendor", owner: "Business owner", leadership: "Leadership" };
  /* Questions to ask, situation first: the situation shows; the recommended question stays hidden
     until you've thought of your own, so you can test your instinct before seeing it. */
  function keyQsHTML(u) {
    const id = u.id, lv = E.level(id), qs = u.keyQs || [], isOpen = i => !!UI.kqOpen[id + ":" + i], allOpen = qs.length && qs.every((_, i) => isOpen(i));
    let h = `<section class="card" id="kq"><div class="row" style="justify-content:space-between;align-items:flex-start"><div><div class="eyebrow">Situation-first</div><h2 style="margin-top:2px">Questions to ask</h2></div><button class="btn small" data-act="kqall" data-u="${id}">${allOpen ? "Hide all questions" : "Show all questions"}</button></div>
      <p class="small muted">Each card is a moment you'll meet in real conversations. Decide what you would ask, then reveal the recommended question to compare. Groups run L1 to L3; the one marked for your next level is where to focus.</p>`;
    [1, 2, 3].forEach(L => {
      const list = qs.map((x, i) => [x, i]).filter(([x]) => x.lv === L); if (!list.length) return;
      const status = L <= lv ? `You hold L${L}` : L === lv + 1 ? "Your next level: focus here" : "Later";
      h += `<h4><span class="tag l${L}">L${L}</span> ${status}</h4><ul class="kq">${list.map(([x, i]) => `<li><span class="kqwho">${esc(WHO[x.who] || "")}</span><span class="kqsit">${esc(x.when)}</span>${isOpen(i) ? `<span class="ask">“${esc(x.q)}”</span><button class="link small kqhide" data-act="kq" data-u="${id}" data-i="${i}">Hide</button>` : `<button class="btn small kqbtn" data-act="kq" data-u="${id}" data-i="${i}">What would you ask? Reveal</button>`}</li>`).join("")}</ul>`;
    });
    return h + `</section>`;
  }
  function practiceHTML(u) {
    const id = u.id, lv = E.level(id);
    let h = keyQsHTML(u);
    h += `<section class="card"><div class="lvsum"><div><div class="eyebrow">Your level in ${u.code}</div><div class="lvbig">${lv ? `L${lv} ${LV[lv].name}` : "Not yet L1"}</div><p class="small muted" style="margin:0">Each level draws 4 questions from a pool of 8. Get 3 right to hold the level. L2 unlocks once L1 is held, L3 once L2 is held.</p></div>
      <div class="lvcells">${[1, 2, 3].map(L => { const ld = E.lastDone(id, L), ok = E.held(id, L), lock = L > 1 && !E.held(id, L - 1); return `<div class="lvcell ${ok ? "pass" : ""} ${lock ? "lock" : ""}"><b>L${L}</b><span>${ok ? "Held" : lock ? "Locked" : ld ? `${ld.right}/4 last try` : "Not tried"}</span></div>`; }).join("")}</div></div></section>`;
    for (let L = 1; L <= 3; L++) h += levelPanel(u, L);
    h += `<p><a class="btn primary" href="#/u/${id}/build">Next: Build →</a> ${lv < 3 ? `<span class="small muted">The Build step opens more as your level rises (now L${lv}).</span>` : ""}</p>`;
    return h;
  }
  function levelPanel(u, L) {
    const id = u.id, can = E.canStart(id, L), ld = E.lastDone(id, L), att = E.openAttempt(id, L) || (ld && UI.showDone[id + L] === ld.at ? ld : null);
    let h = `<section class="card" id="lvl-${L}"><h3 style="margin-top:0"><span class="tag l${L}">L${L}</span> ${LV[L].name} <span class="small muted">· ${esc(LV[L].desc)}</span></h3>`;
    if (!att) {
      if (ld) h += `<p class="small">${ld.pass ? `<span class="status-ok">Held</span>: ${ld.right} of 4 on your latest attempt.` : `Latest attempt: ${ld.right} of 4. You need 3.`}</p>`;
      if (ld && !ld.pass) h += missedHTML(u, ld);
      if (!can.ok) {
        h += `<div class="lockbox small">${esc(can.why)}${can.gate ? `<div class="row gap" style="margin-top:8px">${primerLinks(u, ld)}<button class="btn small primary" data-act="ack" data-u="${id}" data-l="${L}">I've reviewed the primer</button></div>` : ""}</div>`;
      } else h += `<button class="btn ${ld ? "" : "primary"}" data-act="start" data-u="${id}" data-l="${L}">${ld ? (ld.pass ? "Retake (a fresh 4)" : "Try again (a fresh 4)") : `Start L${L}`}</button>`;
      return h + `</section>`;
    }
    att.items.forEach((qid, n) => { h += quizItemHTML(u, L, att, qid, n + 1); });
    return h + `</section>`;
  }
  function primerLinks(u, ld) {
    const secs = [...new Set(((ld || {}).items || []).filter(q => !ld.ans[q].ok).map(q => E.item(q).sec).filter(s => s != null))];
    return secs.map(s => `<a class="btn small" href="#/u/${u.id}/learn" data-act="jump" data-sec="${s}">Primer: ${esc((u.primer[s] || {}).h || "section")}</a>`).join("");
  }
  function missedHTML(u, ld) {
    const miss = ld.items.filter(q => !ld.ans[q].ok); if (!miss.length) return "";
    return `<details class="small"><summary>What you missed (${miss.length})</summary><ul>${miss.map(q => { const it = E.item(q); return `<li>${esc(it.q)}<br><span class="muted">${esc(it.why)}</span></li>`; }).join("")}</ul></details>`;
  }
  function quizItemHTML(u, L, att, qid, num) {
    const q = E.item(qid), a = att.ans[qid], pk = (UI.pend[u.id + L] || {})[qid];
    let h = `<div class="q" id="q-${qid}"><b>${num}. ${esc(q.q)}</b>${q.ds ? ` <span class="tag" title="Date-sensitive; reviewed ${esc(q.ds.review)} against ${esc(q.ds.src)}">date-sensitive</span>` : ""}`;
    q.opts.forEach((o, j) => { let cls = ""; if (a) { if (j === q.a) cls = "right"; else if (j === a.c) cls = "wrong"; } else if (j === pk) cls = "picked"; h += `<button class="opt ${cls}" data-act="pick" data-u="${u.id}" data-l="${L}" data-q="${qid}" data-v="${j}" ${a ? "disabled" : ""}><span class="k">${"ABCD"[j]}</span><span>${esc(o)}</span></button>`; });
    if (!a && pk != null) h += `<div class="confrow"><span class="small muted">How sure are you?</span>${[["sure", "Sure"], ["think", "Think so"], ["guess", "Guessing"]].map(([c, l]) => `<button class="btn small" data-act="conf" data-u="${u.id}" data-l="${L}" data-q="${qid}" data-v="${c}">${l}</button>`).join("")}</div>`;
    if (a) h += feedbackHTML(u, q, a) + flagUI(`q:${u.id}:${qid}`, "Flag this question");
    h += `</div>`;
    if (a && att.done && qid === att.items[att.items.length - 1]) h += `<div class="notice">${att.pass ? `<b>L${L} held</b> with ${att.right} of 4.` : `<b>${att.right} of 4.</b> You need 3 to hold L${L}.`} <button class="btn small" data-act="close" data-u="${u.id}" data-l="${L}">${att.pass ? "Continue" : "See what to review"}</button></div>`;
    return h;
  }
  function feedbackHTML(u, q, a) {
    const ok = a.ok, cf = a.conf, sec = q.sec != null && u.primer[q.sec] ? `<a class="btn small" href="#/u/${u.id}/learn" data-act="jump" data-sec="${q.sec}">Primer: ${esc(u.primer[q.sec].h)}</a>` : "";
    let h = `<div class="explain">${q.term ? `<p><b>${esc(q.term)}</b>: ${esc(q.def)}</p>` : ""}<p>${ok ? (cf === "guess" ? "Correct, but you were guessing. " : "Correct. ") : (cf === "sure" ? "Not quite, and you were sure, so this is now a misconception to clear. " : "Not quite. ")}${esc(q.why)}</p>`;
    if (!ok) h += `<p class="small muted">${q.term ? `<b>${esc(q.term)}</b> is in today's flashcards. ` : ""}This question comes back in review tomorrow.</p>${sec ? `<div class="row">${sec}</div>` : ""}`;
    else if (cf !== "sure") h += `<p class="small muted">Since you weren't sure, it comes back in review in ${cf === "guess" ? "1 day" : "3 days"}.</p>`;
    return h + `</div>`;
  }


  /* ---------- Capture as you go: notes from the scene become the Build draft ---------- */
  const noteKey = id => "v5:note:" + id;
  const notes = id => S.get(noteKey(id), {}) || {};
  function fieldLabel(art, k) { const a = A[art]; if (a.kind === "rows") return (a.columns.find(c => c[0] === k) || [k, k])[1]; for (const s2 of a.sections) { const f = s2.fields.find(x => x[0] === k); if (f) return f[1]; } return k; }
  /* Every Build field becomes a note. Content puts "note": [keys] on the scene beat where the fact
     appears; anything not placed on a beat is asked at the scene's end, so nothing is left out. */
  function allNoteKeys(u) {
    const out = [];
    [].concat(u.build || []).forEach(p => { if (p.rows) out.push("rows:" + p.art); else p.fields.forEach(f => out.push(`${p.art}:${p.subject || "docassist"}:${f}`)); });
    return out;
  }
  function beatNotes(u, b, path) {
    if (!u.scene || !b) return [];
    if (!b.end) return b.note || [];
    const placed = new Set(); path.forEach(x => { if (!x.end) (x.note || []).forEach(k => placed.add(k)); });
    return (b.note || []).concat(allNoteKeys(u).filter(k => !placed.has(k)));   // the end asks for whatever this path didn't
  }
  function noteFieldsHTML(u, keys, pre) {
    const n = notes(u.id);
    return keys.map(k => { const m = captureMeta(u, k); return `<div class="fld"><label class="lbl" for="${pre || "n"}-${esc(k)}"><b>${esc(m.label)}</b></label>${m.prompt ? `<p class="guide">${esc(m.prompt)}</p>` : ""}<textarea id="${pre || "n"}-${esc(k)}" data-act="note" data-u="${u.id}" data-k="${esc(k)}" rows="2">${esc((n[k] || {}).text || "")}</textarea></div>`; }).join("");
  }
  /* Fields a unit's scene informs: the content's "capture" list if given, else up to 4 doc fields
     (worked-example fields first) plus one notes box per rows part. Keys: "a1:docassist:field" or "rows:a2". */
  function captureList(u) {
    if (Array.isArray(u.capture)) return u.capture;
    const out = [];
    [].concat(u.build || []).forEach(p => {
      if (p.rows) { out.push("rows:" + p.art); return; }
      const ex = Object.keys(p.example || {}), order = ex.concat(p.fields.filter(f => !ex.includes(f)));
      order.slice(0, 4).forEach(f => out.push(`${p.art}:${p.subject || "docassist"}:${f}`));
    });
    return out.slice(0, 6);
  }
  function captureMeta(u, key) {
    const parts = [].concat(u.build || []);
    if (key.startsWith("rows:")) { const art = key.slice(5), p = parts.find(x => x.rows && x.art === art) || {}; return { label: `Artifact ${A[art].n}: what you'd record as rows (${A[art].title})`, prompt: `${p.title ? p.title + ". " : ""}Note each item you'd record, one per line. Each line becomes a starter row in the Build step.` }; }
    const [art, subj, f] = key.split(":"), p = parts.find(x => !x.rows && x.art === art && (x.subject || "docassist") === subj) || {};
    return { label: fieldLabel(art, f), prompt: (p.prompt || {})[f] || "" };
  }
  function captureHTML(u) {
    const keys = allNoteKeys(u); if (!keys.length || !u.scene) return "";
    const n = notes(u.id), done = keys.filter(k => ((n[k] || {}).text || "").trim()).length;
    if (!E.sceneSeen(u.id).size) return `<section class="card capture"><div class="eyebrow">Your notes for the Build step · ${done} of ${keys.length}</div><p class="small muted">As the scene plays, note boxes appear at the moments the facts come up. Each one is a field of the Build step, and your notes become its starting draft.</p></section>`;
    return `<section class="card capture" id="capture"><div class="eyebrow">Your notes for the Build step · ${done} of ${keys.length}</div><h3 style="margin-top:2px">Everything the Build step will ask</h3><p class="small muted">These are the notes you took during the scene, plus any you haven't filled yet. Rough notes are fine; they're copied into the Build draft when you reach L2. Different endings reveal different facts, so replay and try the others.</p>
      ${noteFieldsHTML(u, keys)}</section>`;
  }
  /* Copy notes into empty draft fields once the learner can draft (L2). */
  function copyNotes(u) {
    if (E.level(u.id) < 2) return;
    const n = notes(u.id); let changed = false;
    Object.keys(n).forEach(k => {
      const v = n[k]; if (!v || v.copied || !(v.text || "").trim()) return;
      if (k.startsWith("rows:")) {
        /* Each line of a rows note becomes a starter row in this unit's part of the table. */
        const art = k.slice(5), part = [].concat(u.build || []).find(x => x.rows && x.art === art);
        if (part && part.scope !== "all" && !E.artRows(art).some(r => r.unit === u.id)) {
          const col = ["description", "risk", "control", "application"].find(c => part.cols.includes(c)) || part.cols[0];
          const lines = v.text.split(/\n+/).map(x => x.replace(/^\s*[-*•\d.)]+\s*/, "").trim()).filter(Boolean);
          E.setArtRows(art, E.artRows(art).concat(lines.map((t, i) => ({ id: `${art}-${Date.now().toString(36)}${i}`, unit: u.id, [col]: t }))));
        }
      } else {
        const [art, subj, f] = k.split(":"), cur = (E.artDoc(art, subj)[f] || "").trim(), txt = v.text.trim();
        if (!cur) E.setArtField(art, subj, f, txt);
        n[k] = Object.assign({}, v, { copied: true, copiedText: txt }); changed = true; return;
      }
      n[k] = Object.assign({}, v, { copied: true }); changed = true;
    });
    /* A note edited after it was copied updates the draft too, unless the draft has been changed by hand. */
    Object.keys(n).forEach(k => {
      const v = n[k]; if (!v || !v.copied || k.startsWith("rows:")) return;
      const [art, subj, f] = k.split(":"), cur = (E.artDoc(art, subj)[f] || "").trim(), txt = (v.text || "").trim();
      const base = v.copiedText != null ? v.copiedText : (cur === txt ? cur : null);   // older notes: only if they still match
      if (base == null) return;
      if (txt !== base && cur === base && txt) { E.setArtField(art, subj, f, txt); n[k] = Object.assign({}, v, { copiedText: txt }); changed = true; }
      else if (v.copiedText == null) { n[k] = Object.assign({}, v, { copiedText: base }); changed = true; }
    });
    if (changed) S.set(noteKey(u.id), n);
  }
  /* The case file: what the scene showed, so the Build step is open-book. */
  function caseFileHTML(u) {
    const sc = u.scene; if (!sc) return "";
    const pi = pauseIdx(sc), seen = E.sceneSeen(u.id), docs = [];
    sc.beats.slice(0, pi).forEach(b => { if (b.action && b.action.a) docs.push([b.action.label, b.action.a]); });
    const ends = sc.beats[pi].options.map(o => { const d2 = []; o.branch.forEach(b => { if (b.action && b.action.a) d2.push([b.action.label, b.action.a]); }); return { o, d2 }; });
    const n = notes(u.id), rowNotes = Object.keys(n).filter(k => k.startsWith("rows:") && (n[k].text || "").trim());
    return `<section class="card casefile"><div class="eyebrow">Case file · ${esc(sc.title)}</div><p class="small">${esc(sc.intro)}</p>
      ${docs.map(([l, a]) => `<p class="small"><b>${esc(l)}:</b> ${esc(a)}</p>`).join("")}
      ${ends.map(({ o, d2 }) => `<div class="cf-end"><span class="tag l${o.lv}">L${o.lv}</span> ${seen.has(o.lv) ? `<span class="small">${esc(o.outcome)}</span>${d2.map(([l, a]) => `<p class="small"><b>${esc(l)}:</b> ${esc(a)}</p>`).join("")}` : `<span class="small muted">Not seen yet. <a href="#/u/${u.id}/learn" data-act="jumpscene">Replay the scene</a> and pick the L${o.lv} question to add it here.</span>`}</div>`).join("")}
      ${rowNotes.map(k => `<div class="fld"><b class="small">Your notes · ${esc(captureMeta(u, k).label)}</b><p class="small" style="white-space:pre-wrap">${esc(n[k].text)}</p></div>`).join("")}
      ${seen.size ? "" : `<p class="small muted">Play the scene in Learn first; its facts appear here.</p>`}</section>`;
  }
  /* ---------- Build step ---------- */
  function buildHTML(u) {
    copyNotes(u);
    const id = u.id, lv = E.level(id), parts = [].concat(u.build || []), bs = E.buildState(id);
    let h = `<section class="card"><div class="eyebrow">Build step · unlocked by your level (now L${lv})</div><h2>${esc(u.buildTitle || "Build step")}</h2>
      <p class="small muted">The case file below is open-book: use it. L1 opens the field guide. L2 adds the guided prompts, and your scene notes are copied in as a starting draft. L3 adds the criteria checklist; when every item is checked, the section is self-checked done. The app records the checklist; it doesn't judge the content.</p></section>`;
    h += caseFileHTML(u);
    if (lv < 1) return h + `<div class="lockbox">Reach L1 in the quiz to open the field guide.</div>`;
    parts.forEach((p, pi) => { h += p.rows ? rowsBuildHTML(u, p, pi, lv) : docBuildHTML(u, p, pi, lv); });
    if (lv >= 3) {
      const crit = u.criteria || [], checks = bs.checks || {}, all = crit.every((_, i) => checks[i]);
      h += `<section class="card"><h3 style="margin-top:0">Criteria checklist</h3><ul class="checks">${crit.map((c, i) => `<li><label><input type="checkbox" data-act="crit" data-u="${id}" data-i="${i}" ${checks[i] ? "checked" : ""}> ${esc(c)}</label></li>`).join("")}</ul>
        ${bs.done ? `<p class="status-ok">✓ Self-checked done ${fmtDate(bs.at)}</p><button class="btn small" data-act="undone" data-u="${id}">Reopen</button>` : `<button class="btn primary" data-act="done" data-u="${id}" ${all ? "" : "disabled"}>Mark the section done</button>`}</section>`;
    } else h += `<div class="lockbox">Reach L3 to open the criteria checklist and mark this section done.</div>`;
    const rf = (S.get("v5:reflect:" + id, {}) || {}).text || "";
    h += `<section class="card"><h3 style="margin-top:0">Reflection</h3><p class="small muted">One line: what changed in how you'd assess an application?</p><textarea data-act="reflect" data-u="${id}" rows="2">${esc(rf)}</textarea>
      <details><summary class="small">Explain it (optional)</summary><p class="small muted">${esc(u.explainPrompt || "Explain this unit's main idea in your own words, as you would to a colleague.")}</p><textarea data-act="explain" data-u="${id}" rows="4">${esc((S.get("v5:explain:" + id, {}) || {}).text || "")}</textarea></details></section>`;
    if (isPartEnd(id)) {
      const p = partOf(id), br = (S.get("v5:brief:" + p.id, {}) || {}).text || "";
      h += `<section class="card"><div class="eyebrow">Part ${p.id} leadership brief</div><h3 style="margin-top:2px">What Part ${p.id} found about DocAssist</h3><p class="small muted">Three or four sentences for leadership. It's saved to the Artifact 5 draft, and M14b turns the five briefs into the report.</p>${u.briefPrompt ? `<p class="small">${esc(u.briefPrompt)}</p>` : ""}<textarea data-act="brief" data-p="${p.id}" rows="4">${esc(br)}</textarea></section>`;
    }
    return h;
  }
  function docBuildHTML(u, p, pi, lv) {
    const art = A[p.art], doc = E.artDoc(p.art, p.subject || "docassist"), labels = {};
    art.sections.forEach(s => s.fields.forEach(([k, l]) => { labels[k] = l; }));
    let h = `<section class="card"><div class="eyebrow">Artifact ${art.n} · ${esc(art.title)}${art.subjects && p.subject && p.subject !== "docassist" ? " · " + esc(art.subjects[p.subject]) : ""}</div><h3 style="margin-top:2px">${esc(p.title || "")}</h3>${p.intro ? `<p class="small">${esc(p.intro)}</p>` : ""}`;
    p.fields.forEach(k => {
      const g = (p.guide || {})[k], pr = (p.prompt || {})[k], ex = (p.example || {})[k];
      h += `<div class="fld"><label class="lbl" for="f-${p.art}-${k}"><b>${esc(labels[k] || k)}</b></label>${g ? `<p class="guide">${esc(g)}</p>` : ""}${ex && lv < 2 ? `<p class="ex">Worked example: ${esc(ex)}</p>` : ""}`;
      if (lv >= 2) h += `${pr ? `<p class="guide"><i>Prompt:</i> ${esc(pr)}</p>` : ""}<textarea id="f-${p.art}-${k}" data-act="fld" data-a="${p.art}" data-s="${p.subject || "docassist"}" data-k="${k}" rows="3">${esc(doc[k] || "")}</textarea>`;
      h += `</div>`;
    });
    return h + (lv < 2 ? `<div class="lockbox small">Reach L2 to start drafting these fields.</div>` : "") + `</section>`;
  }
  function rowsBuildHTML(u, p, pi, lv) {
    const art = A[p.art], cols = art.columns.filter(([k]) => p.cols.includes(k)), all = E.artRows(p.art);
    const mine = p.scope === "all" ? all : all.filter(r => r.unit === u.id);
    let h = `<section class="card"><div class="eyebrow">Artifact ${art.n} · ${esc(art.title)}</div><h3 style="margin-top:2px">${esc(p.title || "")}</h3>${p.intro ? `<p class="small">${esc(p.intro)}</p>` : ""}
      <details ${lv < 2 ? "open" : ""}><summary class="small">Field guide</summary><ul class="small">${cols.map(([k, l]) => `<li><b>${esc(l)}</b>${(p.guide || {})[k] ? ": " + esc(p.guide[k]) : ""}${lv >= 2 && (p.prompt || {})[k] ? `<br><i>Prompt:</i> ${esc(p.prompt[k])}` : ""}</li>`).join("")}</ul>${p.example ? `<p class="ex small">Worked example: ${esc(p.example)}</p>` : ""}</details>`;
    if (lv < 2) return h + `<div class="lockbox small">Reach L2 to start adding rows.</div></section>`;
    h += `<p class="small muted">${p.scope === "all" ? `Complete every row (${mine.length}).${p.add ? " Add rows where needed." : ""}` : `Add at least ${p.minRows || 1} row${(p.minRows || 1) === 1 ? "" : "s"} (${mine.length} so far).`}</p><div class="tablewrap"><table class="rowtbl"><thead><tr>${cols.map(([, l]) => `<th>${esc(l)}</th>`).join("")}${p.scope === "all" ? "<th>From</th>" : "<th></th>"}</tr></thead><tbody>`;
    mine.forEach(r => { h += `<tr>${cols.map(([k]) => `<td><textarea data-act="cell" data-a="${p.art}" data-r="${r.id}" data-k="${k}">${esc(r[k] || "")}</textarea></td>`).join("")}<td>${p.scope === "all" ? esc((P.units.find(x => x.id === r.unit) || {}).code || "") : `<button class="link small" data-act="rowdel" data-a="${p.art}" data-r="${r.id}">Remove</button>`}</td></tr>`; });
    h += `</tbody></table></div>${p.scope === "all" && !p.add ? "" : `<button class="btn small" data-act="rowadd" data-a="${p.art}" data-u="${u.id}">+ Add a row</button>`}</section>`;
    return h;
  }

  /* ---------- Flags ---------- */
  function flagUI(key, label) {
    if (S.get("v5:flag:" + key)) return `<p class="flag-done">⚑ Flagged. It's in your next flags export.</p>`;
    if (UI.flagOpen !== key) return `<button class="flag-link" data-act="flagopen" data-k="${esc(key)}">⚑ ${esc(label)}</button>`;
    return `<div class="flag-box"><label class="small muted" for="flag-note">What looked wrong? (optional)</label><textarea id="flag-note" rows="2">${esc(UI.flagDraft)}</textarea><div class="row gap"><button class="btn small primary" data-act="flagsave" data-k="${esc(key)}">Save flag</button><button class="btn small" data-act="flagcancel">Cancel</button></div></div>`;
  }
  function saveFlag(key) {
    const [kind, uid, ref] = key.split(":"); let context = "";
    if (kind === "q" || kind === "rq") { const it = E.item(ref); context = it ? it.q : ""; }
    if (kind === "scene") { const sc = C[uid].scene, b = scenePath(sc, UI.scPick[uid])[Number(ref)] || {}; context = b.say || b.think || b.cap || b.prompt || b.takeaway || (b.intro ? "Intro card" : ""); }
    S.set("v5:flag:" + key, { key, kind, unit: uid, ref, note: (($("#flag-note") || {}).value || "").trim(), context: String(context).slice(0, 200), at: new Date().toISOString(), build: P.build });
    UI.flagOpen = null; UI.flagDraft = ""; toast("Flag saved");
  }

  /* ---------- Review ---------- */
  function renderReview() {
    const due = E.dueReviews(), mis = E.misconceptions();
    const misDue = due.filter(r => r.misc), rest = due.filter(r => !r.misc);
    let h = `<h1>Review</h1><p class="muted small">Items return on a ladder set by how sure you were. Correct moves an item one step on; a miss sends it back to the start. Wrong-while-sure answers are misconceptions: get them right twice in a row to clear them.</p>`;
    if (!due.length) h += `<section class="card"><p>Nothing due today.</p>${mis.length ? `<p class="small muted">${mis.length} misconception${mis.length === 1 ? "" : "s"} still open; ${mis.length === 1 ? "it" : "they"} come${mis.length === 1 ? "s" : ""} back tomorrow.</p>` : ""}</section>`;
    [[misDue, "Misconceptions"], [rest, "Due today"]].forEach(([list, title]) => { if (!list.length) return; h += `<section class="card"><h2>${title} (${list.length})</h2>${list.map(reviewCardHTML).join("")}</section>`; });
    const all = E.reviewAll(), retired = all.filter(r => r.retired).length;
    h += `<p class="small muted">${all.length - retired} item${all.length - retired === 1 ? "" : "s"} on the ladder · ${retired} retired.</p>`;
    /* Reference: the nine company concern patterns behind the C-codes on unit pages and in the Simulator. */
    const jump = route()[1] === "concerns";
    if (jump) UI.concernsOpen = true;
    h += `<details class="card concerns-ref" id="concerns" ${UI.concernsOpen ? "open" : ""}><summary><b>Company concerns (C1–C9)</b><span class="small muted"> · reference</span></summary>
      <p class="small muted">The concern patterns tagged on units and Simulator scenarios. Reference only: nothing here is scored or added to the ladder.</p>
      <dl class="concerns-list">${Object.entries(P.concerns).map(([c, t]) => { const us = P.units.filter(u => u.concerns.includes(c)); return `<dt><span class="tag">${c}</span></dt><dd>${esc(t)}${us.length ? `<br><span class="small muted">Units: ${us.map(u => `<a href="#/u/${u.id}">${u.code}</a>`).join(", ")}</span>` : ""}</dd>`; }).join("")}</dl></details>`;
    view().innerHTML = h;
    const det = $("#concerns"); det.addEventListener("toggle", () => { UI.concernsOpen = det.open; });
    if (jump) { history.replaceState(null, "", "#/review"); setTimeout(() => det.scrollIntoView({ block: "start" }), 0); }
  }
  function reviewCardHTML(r) {
    const k = r.key, st = UI.revShow[k];
    if (r.kind === "term") {
      return `<div class="q"><div class="eyebrow">Flashcard · ${esc((P.units.find(u => u.id === r.unit) || {}).code || "")}</div><b>${esc(r.term)}</b>${st ? `<p class="small">${esc(r.def)}</p><div class="row gap"><button class="btn small" data-act="rv" data-k="${esc(k)}" data-ok="0">Again</button><button class="btn small primary" data-act="rv" data-k="${esc(k)}" data-ok="1">Got it</button></div>` : `<p class="small muted">Say the definition aloud, then flip.</p><button class="btn small" data-act="rvshow" data-k="${esc(k)}">Flip</button>`}</div>`;
    }
    const q = E.item(r.item); if (!q) return "";
    return `<div class="q"><div class="eyebrow">${esc((P.units.find(u => u.id === r.unit) || {}).code || "")} · L${q.lv}${r.misc ? ` · misconception ${r.streak || 0}/2` : ""}</div><b>${esc(q.q)}</b>${q.opts.map((o, j) => { let cls = ""; if (st != null) { if (j === q.a) cls = "right"; else if (j === st) cls = "wrong"; } return `<button class="opt ${cls}" data-act="rvpick" data-k="${esc(k)}" data-v="${j}" ${st != null ? "disabled" : ""}><span class="k">${"ABCD"[j]}</span><span>${esc(o)}</span></button>`; }).join("")}
      ${st != null ? `<div class="explain"><p>${st === q.a ? "Correct." : "Not quite."} ${esc(q.why)}</p></div><button class="btn small" data-act="rvnext" data-k="${esc(k)}" data-ok="${st === q.a ? 1 : 0}">Next</button>` : ""}</div>`;
  }

  /* ---------- Portfolio ---------- */
  function builtIn(artId) { return P.units.filter(u => C[u.id] && [].concat(C[u.id].build || []).some(b => b.art === artId)).map(u => u.code); }
  function renderPortfolio() {
    const briefs = P.parts.filter(p => ((S.get("v5:brief:" + p.id, {}) || {}).text || "").trim()).length;
    view().innerHTML = `<h1>Portfolio</h1><p class="muted small">The six artifacts grow as you complete Build steps. Together they form a starter AI Risk Assessment Framework for DocAssist. Word and Excel exports are in Settings.</p>
      ${["a1", "a2", "a3", "a4", "a5", "a6", "qa"].map(k => { const a = A[k], b = builtIn(k); const n = a.kind === "rows" ? `${E.artRows(k).length} rows` : `${Object.keys(E.artDoc(k, "docassist")).filter(f => (E.artDoc(k, "docassist")[f] || "").trim()).length} fields filled`;
        return `<a class="card" href="#/art/${k}" style="display:block"><div class="eyebrow">${a.n === "A" ? "Appendix A" : "Artifact " + a.n} · ${a.format}</div><h3 style="margin:2px 0">${esc(a.title)}</h3><p class="small muted" style="margin:0">${n}${k === "a5" ? ` · ${briefs} of 5 leadership briefs` : ""}${b.length ? " · built in " + b.join(", ") : ""}</p></a>`; }).join("")}
      <p><a class="btn" href="#/inventory">Open the AI dependency inventory</a></p>`;
  }
  function renderArtifact(k, subj) {
    const a = A[k]; if (!a) return renderPortfolio();
    let h = `<p class="crumbs"><a href="#/portfolio">Portfolio</a></p><h1>${esc(a.title)}</h1><p class="small muted">${a.n === "A" ? "Appendix A" : "Artifact " + a.n} · exports to ${a.format} · primary user: ${esc(a.user)}. Edit fields in the Build step of the unit that owns them.</p>`;
    if (a.kind === "doc") {
      const subs = Object.keys(a.subjects); subj = subj && a.subjects[subj] ? subj : subs[0];
      if (subs.length > 1) h += `<nav class="tabs">${subs.map(s => `<a href="#/art/${k}/${s}" class="${s === subj ? "on" : ""}">${esc(a.subjects[s])}</a>`).join("")}</nav>`;
      const doc = E.artDoc(k, subj);
      if (k === "a5") h += `<section class="card"><h2>Leadership briefs (draft)</h2>${P.parts.map(p => { const t = ((S.get("v5:brief:" + p.id, {}) || {}).text || "").trim(); return `<h4>Part ${p.id} · ${esc(p.name)}</h4><p class="small">${t ? esc(t) : `<span class="muted">Not written yet (end of ${P.units.find(u => u.id === p.end).code}).</span>`}</p>`; }).join("")}</section>`;
      a.sections.forEach(s => { h += `<section class="card"><h2>${esc(s.h)}</h2>${s.fields.map(([f, l]) => `<h4>${esc(l)}</h4><p class="small">${(doc[f] || "").trim() ? esc(doc[f]) : `<span class="muted">—</span>`}</p>`).join("")}</section>`; });
    } else {
      const rows = E.artRows(k);
      h += rows.length ? `<div class="tablewrap"><table class="rowtbl"><thead><tr><th>From</th>${a.columns.map(([, l]) => `<th>${esc(l)}</th>`).join("")}</tr></thead><tbody>${rows.map(r => `<tr><td>${esc((P.units.find(u => u.id === r.unit) || {}).code || "")}</td>${a.columns.map(([c]) => `<td>${esc(r[c] || "")}</td>`).join("")}</tr>`).join("")}</tbody></table></div>` : `<div class="lockbox">No rows yet. Rows are added in the Build steps of ${builtIn(k).join(", ") || "later units"}.</div>`;
    }
    view().innerHTML = h;
  }
  function renderInventory() {
    const a = A.a6, q = UI.invQ.toLowerCase(), rows = E.artRows("a6").filter(r => !q || a.columns.some(([c]) => (r[c] || "").toLowerCase().includes(q)));
    view().innerHTML = `<p class="crumbs"><a href="#/portfolio">Portfolio</a></p><h1>AI dependency inventory</h1><p class="small muted">Artifact 6 as a searchable register: not only which AI applications are approved, but which AI technologies the company has indirectly authorized through them.</p>
      <input type="search" id="invq" placeholder="Search provider, model, data, status…" value="${esc(UI.invQ)}">
      ${rows.map(r => `<section class="card"><h3 style="margin-top:0">${esc(r.application || "Untitled application")}</h3><div class="tablewrap"><table class="rowtbl"><tbody>${a.columns.filter(([c]) => c !== "application").map(([c, l]) => `<tr><th>${esc(l)}</th><td>${esc(r[c] || "—")}</td></tr>`).join("")}</tbody></table></div></section>`).join("") || `<div class="lockbox">No entries${q ? " match" : " yet. M9 creates the template; M11b adds the first full entries"}.</div>`}`;
    const inp = $("#invq"); inp.addEventListener("input", e => { UI.invQ = e.target.value; const pos = e.target.selectionStart; renderInventory(); const n = $("#invq"); n.focus(); n.setSelectionRange(pos, pos); });
  }

  /* ---------- Readiness ---------- */
  function renderReady() {
    const rd = E.readiness(), un = E.readinessUnlocked(), sets = E.readySets(), open = sets.filter(s => !s.done).pop();
    view().innerHTML = `<h1>AIGP readiness</h1><p class="muted small">Measured only on a held-back bank of questions that module quizzes never use. Target: 75% in each Body of Knowledge domain and overall, across your two most recent practice sets. The IAPP reports scaled scores, so 75% is the program's internal bar, not a predicted pass mark.</p>
      <section class="card"><h2>By domain ${rd.met ? `<span class="tag l3">Target met</span>` : ""}</h2>
        ${rd.domains.map(d => `<div class="dombar"><span>${d.id} ${esc(d.name.split(" ").slice(0, 2).join(" "))}</span><span class="track"><i style="width:${d.pct == null ? 0 : Math.round(d.pct * 100)}%"></i><b></b></span><span class="small">${d.total ? `${pct(d.pct)} (${d.right}/${d.total})` : "—"}</span></div>`).join("")}
        <p class="small">Overall: <b>${pct(rd.overall)}</b> · completed sets: ${rd.sets} (the latest ${rd.used} count)</p>
        ${Object.keys(rd.comps).length ? `<details class="small"><summary>By competency</summary><ul>${Object.entries(rd.comps).sort().map(([c, x]) => `<li>${c}: ${pct(x.right / x.total)} (${x.right}/${x.total})${x.right / x.total < P.readinessTarget ? " · below target" : ""}</li>`).join("")}</ul></details>` : ""}</section>
      <section class="card"><h2>Practice sets</h2><p class="small muted">${P.setSize} questions in exam proportions (${E.setPlan(P.setSize).map((n, i) => P.bok[i].id + " " + n).join(", ")}). They unlock once every unit in a Part holds L2.</p>
        ${open ? `<a class="btn primary" href="#/set/${encodeURIComponent(open.key)}">Continue the open set</a>` : un ? (window.READINESS.length >= P.setSize ? `<button class="btn primary" data-act="newset">Start a practice set</button>` : `<div class="lockbox small">The held-back bank is still being written (${window.READINESS.length} questions so far).</div>`) : `<div class="lockbox small">Locked until a Part is at L2.</div>`}
        ${sets.filter(s => s.done).reverse().map(s => `<p class="small">${fmtDate(s.at)}: ${s.items.filter(x => s.ans[x] && s.ans[x].ok).length} of ${s.items.length}</p>`).join("")}</section>
      <p class="small muted">Before booking, take the official IAPP AIGP practice exam.</p>`;
  }
  function renderSet(key) {
    key = decodeURIComponent(key || ""); const s = S.get(key); if (!s) return renderReady();
    const right = s.items.filter(x => s.ans[x] && s.ans[x].ok).length, n = Object.keys(s.ans).length;
    let h = `<p class="crumbs"><a href="#/ready">Readiness</a></p><h1>Practice set</h1><p class="small muted">${n} of ${s.items.length} answered${s.done ? ` · score ${right} of ${s.items.length}` : ""}</p>`;
    s.items.forEach((qid, i) => {
      const q = E.item(qid); if (!q) return; const a = s.ans[qid], pk = UI.rdPend[qid];
      h += `<div class="q card"><div class="eyebrow">${i + 1} · Domain ${q.domain} · ${esc(q.bok)}</div><b>${esc(q.q)}</b>${q.opts.map((o, j) => { let cls = ""; if (a) { if (j === q.a) cls = "right"; else if (j === a.c) cls = "wrong"; } else if (j === pk) cls = "picked"; return `<button class="opt ${cls}" data-act="rdpick" data-k="${esc(key)}" data-q="${qid}" data-v="${j}" ${a ? "disabled" : ""}><span class="k">${"ABCD"[j]}</span><span>${esc(o)}</span></button>`; }).join("")}${!a && pk != null ? `<button class="btn small primary" data-act="rdlock" data-k="${esc(key)}" data-q="${qid}">Lock in</button>` : ""}${a ? `<div class="explain"><p>${a.ok ? "Correct." : "Not quite."} ${esc(q.why)}</p></div>${flagUI(`rq:ready:${qid}`, "Flag this question")}` : ""}</div>`;
    });
    if (s.done) h += `<p><a class="btn primary" href="#/ready">See readiness</a></p>`;
    view().innerHTML = h;
  }

  /* ---------- Settings ---------- */
  function renderSettings() {
    const ss = S.status(), flags = S.list("v5:flag:");
    let syncHtml;
    if (!ss.configured) syncHtml = `<p>Sync is not set up, so your data is saved only on this device.</p>`;
    else if (!ss.signedIn) syncHtml = `<p class="muted small">Sign in with the same account on each device. Your data stays private to your account.</p><label class="lbl">Email</label><input id="au-email" type="email" autocomplete="username"><label class="lbl">Password</label><input id="au-pass" type="password" autocomplete="current-password"><div class="row gap"><button class="btn primary small" id="au-in">Sign in</button><button class="btn small" id="au-up">Create account</button></div><p id="au-msg" class="small"></p>`;
    else syncHtml = `<p>Signed in as <b>${esc(ss.email)}</b>.</p><p class="muted small">Last synced: ${ago(ss.lastSync)}${ss.dirty ? ` · ${ss.dirty} change${ss.dirty === 1 ? "" : "s"} waiting` : ""}${ss.online ? "" : " · offline"}</p>${ss.lastError ? `<p class="bad small">Last error: ${esc(ss.lastError)}</p>` : ""}<div class="row gap"><button class="btn small" id="sy-now">Sync now</button><button class="btn small" id="au-out">Sign out</button></div>`;
    view().innerHTML = `<h1>Settings</h1>
      <section class="card"><h2>Sync</h2>${syncHtml}</section>
      <section class="card"><h2>Exports</h2><p class="small muted">Word and Excel, so outputs can be edited.</p><div id="exports">${window.Exports ? window.Exports.html() : `<p class="small muted">Exports arrive in build phase 4.</p>`}</div></section>
      <section class="card"><h2>Backup</h2><p class="muted small">Download a copy of all your data, or restore from a copy. Restoring merges: newer entries win. A reminder: back up after each unit.</p><div class="row gap"><button class="btn small" id="bk-out">Download backup</button><label class="btn small">Restore from file<input type="file" id="bk-in" accept="application/json,.json" hidden></label></div><p id="bk-msg" class="small"></p></section>
      <section class="card"><h2>Flags (${flags.length})</h2><p class="small muted">Questions or screens you flagged as looking wrong. Export them with your progress so the content can be fixed.</p>${flags.map(f => `<p class="small"><b>${esc(f.data.kind)}</b> ${esc(f.data.unit)} · ${esc(f.data.context)}${f.data.note ? ` — <i>${esc(f.data.note)}</i>` : ""} <button class="link small" data-act="unflag" data-k="${esc(f.id)}">Remove</button></p>`).join("")}<button class="btn small" id="fl-out">Export progress and flags</button></section>
      <section class="card"><h2>Quick Response Advisor</h2><p class="small">A quick reference: ask a general question by voice and get a short answer you can say aloud. Only general, non-confidential questions: no employer, customer or vendor details. Your API key is stored only on each device.</p><a class="btn small" href="advisor.html">Open the Advisor</a></section>
      <section class="card"><h2>What is stored</h2><p class="small">Learning progress, quiz answers and confidence ratings, review-ladder state, reflections, leadership briefs, Quick Response records, and artifacts about the fictional DocAssist case. No company examples or confidential data.</p></section>
      <p class="muted small center">${esc(P.version)} · build ${esc(P.build)}</p>`;
    $("#bk-out").addEventListener("click", () => download(new Blob([JSON.stringify(S.exportAll(), null, 2)], { type: "application/json" }), `ai-risk-backup-${E.today()}.json`));
    $("#fl-out").addEventListener("click", () => {
      const prog = P.units.map(u => ({ unit: u.code, level: E.level(u.id), build: E.buildDone(u.id), scenesSeen: [...E.sceneSeen(u.id)] }));
      download(new Blob([JSON.stringify({ exported: new Date().toISOString(), build: P.build, progress: prog, readiness: E.readiness(), flags: flags.map(f => f.data) }, null, 2)], { type: "application/json" }), `ai-risk-progress-flags-${E.today()}.json`);
    });
    $("#bk-in").addEventListener("change", e => { const f = e.target.files[0]; if (!f) return; f.text().then(t => { const n = S.importAll(JSON.parse(t)); $("#bk-msg").textContent = `Restored ${n} entr${n === 1 ? "y" : "ies"}.`; }).catch(err => { $("#bk-msg").textContent = "Could not restore: " + err.message; }); });
    if ($("#au-in")) {
      const msg = t => { $("#au-msg").textContent = t; };
      $("#au-in").addEventListener("click", () => S.signIn($("#au-email").value.trim(), $("#au-pass").value).then(renderSettings).catch(e => msg(e.message)));
      $("#au-up").addEventListener("click", () => S.signUp($("#au-email").value.trim(), $("#au-pass").value).then(c => { if (c) msg("Check your email to confirm the account, then sign in."); else renderSettings(); }).catch(e => msg(e.message)));
    }
    if ($("#sy-now")) $("#sy-now").addEventListener("click", () => S.sync().then(renderSettings));
    if ($("#au-out")) $("#au-out").addEventListener("click", () => S.signOut().then(renderSettings));
    if (window.Exports) window.Exports.bind();
  }
  function download(blob, name) { const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); }
  window.AppDownload = download;

  /* ---------- events ---------- */
  document.addEventListener("click", e => {
    const el = e.target.closest("[data-act]"); if (!el) return;
    const d = el.dataset, act = d.act, uid = d.u, L = Number(d.l);
    if (act === "jumpscene") { setTimeout(() => { const t = document.getElementById("scene"); if (t) t.scrollIntoView({ behavior: "smooth" }); }, 60); return; }
    if (act === "jump") { const sec = d.sec; setTimeout(() => { const t = document.getElementById("sec-" + sec); if (t) t.scrollIntoView({ behavior: "smooth" }); }, 60); return; }
    if (act === "scstep") { sceneMove(uid, Number(d.v)); sceneRefresh(uid); }
    else if (act === "scpick") { UI.scPick[uid] = Number(d.v); sceneRefresh(uid); }
    else if (act === "scact") { const a = UI.scAct[uid] || (UI.scAct[uid] = {}); if (a[d.aid]) return; a[d.aid] = "typing"; sceneRefresh(uid); setTimeout(() => { a[d.aid] = "done"; sceneRefresh(uid); }, 900); }
    else if (act === "sctry") { const sc = C[uid].scene; UI.scPick[uid] = null; UI.scAct[uid] = {}; UI.scStep[uid] = pauseIdx(sc); sceneRefresh(uid); }
    else if (act === "screplay") { UI.scPick[uid] = null; UI.scAct[uid] = {}; UI.scStep[uid] = 0; sceneRefresh(uid); }
    else if (act === "start") { E.startAttempt(uid, L); rerender(); const t = document.getElementById("lvl-" + L); if (t) t.scrollIntoView({ behavior: "smooth" }); }
    else if (act === "pick") { (UI.pend[uid + L] || (UI.pend[uid + L] = {}))[d.q] = Number(d.v); rerender(); }
    else if (act === "conf") { const pk = (UI.pend[uid + L] || {})[d.q]; if (pk == null) return; const res = E.answer(uid, L, d.q, pk, d.v); delete UI.pend[uid + L][d.q]; if (res && res.done) UI.showDone[uid + L] = E.lastDone(uid, L).at; rerender(); }
    else if (act === "kq") { const k = uid + ":" + d.i; if (UI.kqOpen[k]) delete UI.kqOpen[k]; else UI.kqOpen[k] = true; $("#kq").outerHTML = keyQsHTML(E.unit(uid)); return; }
    else if (act === "kqall") { const qs = (E.unit(uid).keyQs || []), open = qs.every((_, i) => UI.kqOpen[uid + ":" + i]); qs.forEach((_, i) => { if (open) delete UI.kqOpen[uid + ":" + i]; else UI.kqOpen[uid + ":" + i] = true; }); $("#kq").outerHTML = keyQsHTML(E.unit(uid)); return; }
    else if (act === "close") { delete UI.showDone[uid + L]; rerender(); }
    else if (act === "ack") { E.ackPrimer(uid, Number(d.l)); toast("Primer reviewed. You can try again."); rerender(); }
    else if (act === "crit") { const bs = E.buildState(uid), ch = Object.assign({}, bs.checks); ch[d.i] = el.checked; E.setBuild(uid, { checks: ch }); rerender(); }
    else if (act === "done") { E.setBuild(uid, { done: true, at: new Date().toISOString() }); toast("Build step self-checked"); rerender(); }
    else if (act === "undone") { E.setBuild(uid, { done: false }); rerender(); }
    else if (act === "rowadd") { const rows = E.artRows(d.a).concat([{ id: d.a + "-" + Date.now().toString(36), unit: d.u }]); E.setArtRows(d.a, rows); rerender(); }
    else if (act === "rowdel") { if (!confirm("Remove this row?")) return; E.setArtRows(d.a, E.artRows(d.a).filter(r => r.id !== d.r)); rerender(); }
    else if (act === "flagopen") { UI.flagOpen = d.k; UI.flagDraft = ""; rerender(); }
    else if (act === "flagcancel") { UI.flagOpen = null; rerender(); }
    else if (act === "flagsave") { saveFlag(d.k); rerender(); }
    else if (act === "unflag") { S.remove(d.k); rerender(); }
    else if (act === "rvshow") { UI.revShow[d.k] = true; rerender(); }
    else if (act === "rv") { E.answerReview(d.k, d.ok === "1"); delete UI.revShow[d.k]; rerender(); }
    else if (act === "rvpick") { UI.revShow[d.k] = Number(d.v); rerender(); }
    else if (act === "rvnext") { E.answerReview(d.k, d.ok === "1"); delete UI.revShow[d.k]; rerender(); }
    else if (act === "newset") { const k = E.startSet(); location.hash = "#/set/" + encodeURIComponent(k); }
    else if (act === "rdpick") { UI.rdPend[d.q] = Number(d.v); rerender(); }
    else if (act === "rdlock") { E.answerSet(d.k, d.q, UI.rdPend[d.q]); delete UI.rdPend[d.q]; rerender(); }
  });
  const debounce = {};
  function later(key, fn) { clearTimeout(debounce[key]); debounce[key] = setTimeout(fn, 400); }
  document.addEventListener("input", e => {
    const el = e.target, d = el.dataset || {}, act = d.act; if (!act) { if (el.id === "flag-note") UI.flagDraft = el.value; return; }
    if (act === "fld") later("f" + d.a + d.s + d.k, () => E.setArtField(d.a, d.s, d.k, el.value));
    else if (act === "cell") later("c" + d.r + d.k, () => { const rows = E.artRows(d.a).map(r => r.id === d.r ? Object.assign({}, r, { [d.k]: el.value }) : r); E.setArtRows(d.a, rows); });
    else if (act === "note") later("n" + d.u + d.k, () => { const n = notes(d.u), cur = n[d.k] || {}; n[d.k] = Object.assign({}, cur, { text: el.value, at: new Date().toISOString() }); S.set(noteKey(d.u), n); });
    else if (act === "reflect") later("r" + d.u, () => S.set("v5:reflect:" + d.u, { text: el.value, at: new Date().toISOString() }));
    else if (act === "explain") later("x" + d.u, () => S.set("v5:explain:" + d.u, { text: el.value, at: new Date().toISOString() }));
    else if (act === "brief") later("b" + d.p, () => S.set("v5:brief:" + d.p, { text: el.value, at: new Date().toISOString() }));
  });
  document.addEventListener("change", e => {
    const el = e.target, d = el.dataset || {};
    if (d.act === "selfrate") { const st = settings(), self = Object.assign({}, st.self); if (el.value === "") delete self[d.u]; else self[d.u] = Number(el.value); S.set("v5:settings", Object.assign({}, st, { self })); }
  });
  document.addEventListener("keydown", e => {
    const sc = e.target.closest && e.target.closest("#scene"); if (!sc || e.target.tagName === "TEXTAREA") return;
    const uid = route()[1]; if (e.key === "ArrowRight") { sceneMove(uid, 1); sceneRefresh(uid); } else if (e.key === "ArrowLeft") { sceneMove(uid, -1); sceneRefresh(uid); }
  });

  /* ---------- boot ---------- */
  window.addEventListener("hashchange", () => render());
  S.onChange(kind => {
    if (kind === "status") { renderSyncChip(); return; }
    if (kind === "local") { renderNav(); return; }
    const a = document.activeElement, typing = a && (a.tagName === "TEXTAREA" || a.tagName === "INPUT" || a.tagName === "SELECT");
    if (!typing) rerender(); else renderNav();
  });
  S.initSync();
  render();
  if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(() => {});
})();
