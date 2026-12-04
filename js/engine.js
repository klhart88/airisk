/* Learning engine, ported from the AI Fluency Trainer and extended for plan v0.5.
   Pure logic: every piece of learner state goes through the Store (local copy + Supabase sync),
   under record ids prefixed "v5:" so the v0.3 data stays untouched.
   Works in the browser (window.Engine) and in Node for the authoring checks. */
(function (root) {
  const POOL = 8, DRAW = 4, PASS = 3, MAXL = 3;
  const LADDERS = { sure: [14, 30], think: [3, 7, 14], guess: [1, 3, 7, 14] };

  function ymd(d) { const z = n => String(n).padStart(2, "0"); return d.getFullYear() + "-" + z(d.getMonth() + 1) + "-" + z(d.getDate()); }
  function today() { return ymd(new Date()); }
  function addDays(s, n) { const d = new Date(s + "T12:00:00"); d.setDate(d.getDate() + n); return ymd(d); }
  function shuffle(a, rnd) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor((rnd || Math.random)() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

  function make(Store, P, CONTENT, READY) {
    const U = () => P.units.filter(u => CONTENT[u.id]).map(u => Object.assign({}, u, CONTENT[u.id]));
    const unit = id => { const m = P.units.find(u => u.id === id); return m ? Object.assign({}, m, CONTENT[id] || {}) : null; };
    const allItems = () => { const out = {}; P.units.forEach(u => ((CONTENT[u.id] || {}).quiz || []).forEach(q => { out[q.id] = Object.assign({ unit: u.id }, q); })); READY.forEach(q => { out[q.id] = Object.assign({ unit: "ready" }, q); }); return out; };
    let ITEMS = null;
    const item = id => (ITEMS || (ITEMS = allItems()))[id] || null;

    /* ---------- leveled quiz ---------- */
    const qKey = uid => "v5:quiz:" + uid;
    const qState = uid => Store.get(qKey(uid), {}) || {};
    function pool(uid, L) { return ((CONTENT[uid] || {}).quiz || []).filter(q => q.lv === L); }
    function attempts(uid, L) { return ((qState(uid)["L" + L] || {}).attempts) || []; }
    function lastDone(uid, L) { const a = attempts(uid, L).filter(x => x.done); return a[a.length - 1] || null; }
    function openAttempt(uid, L) { const a = attempts(uid, L); const x = a[a.length - 1]; return x && !x.done ? x : null; }
    function held(uid, L) { const x = lastDone(uid, L); return !!(x && x.pass); }
    function level(uid) { let lv = 0; for (let L = 1; L <= MAXL; L++) { if (held(uid, L)) lv = L; else break; } return lv; }
    function failStreak(uid, L) { let n = 0; const a = attempts(uid, L).filter(x => x.done); for (let i = a.length - 1; i >= 0 && !a[i].pass; i--) n++; return n; }
    function primerGate(uid, L) { const st = qState(uid)["L" + L] || {}; return failStreak(uid, L) >= 2 && !(st.primerAck && st.primerAck >= (lastDone(uid, L) || {}).at); }
    function canStart(uid, L) {
      if (L > 1 && !held(uid, L - 1)) return { ok: false, why: `Hold L${L - 1} first.` };
      if (primerGate(uid, L)) return { ok: false, why: "Two attempts in a row missed the pass mark. Review the primer before the next try.", gate: true };
      return { ok: true };
    }
    /* Draw DRAW items, favouring ones not in the last attempt, never a twin with its original. */
    function draw(uid, L, rnd) {
      const items = pool(uid, L), last = new Set((lastDone(uid, L) || {}).items || []);
      const order = shuffle(items, rnd).sort((a, b) => (last.has(a.id) ? 1 : 0) - (last.has(b.id) ? 1 : 0));
      const pick = [], used = new Set();
      for (const q of order) {
        if (pick.length === DRAW) break;
        const pair = q.twin || (items.find(x => x.twin === q.id) || {}).id;
        if (pair && used.has(pair)) continue;
        pick.push(q.id); used.add(q.id);
      }
      return pick;
    }
    function startAttempt(uid, L, rnd) {
      const c = canStart(uid, L); if (!c.ok) return null;
      const st = qState(uid), lv = st["L" + L] || { attempts: [] };
      const open = openAttempt(uid, L); if (open) return open;
      const att = { at: new Date().toISOString(), items: draw(uid, L, rnd), ans: {}, done: false };
      lv.attempts = (lv.attempts || []).concat([att]).slice(-30);
      st["L" + L] = lv; Store.set(qKey(uid), st);
      return att;
    }
    function answer(uid, L, id, choice, conf) {
      const st = qState(uid), lv = st["L" + L]; if (!lv) return null;
      const att = lv.attempts[lv.attempts.length - 1]; if (!att || att.done || att.ans[id]) return null;
      const q = item(id), ok = choice === q.a;
      att.ans[id] = { c: choice, ok, conf, at: new Date().toISOString() };
      if (att.items.every(x => att.ans[x])) {
        att.done = true; att.right = att.items.filter(x => att.ans[x].ok).length; att.pass = att.right >= PASS;
      }
      Store.set(qKey(uid), st);
      reviewFromQuiz(q, ok, conf);
      return { ok, done: att.done, pass: att.pass, right: att.right };
    }
    function ackPrimer(uid, L) { const st = qState(uid), lv = st["L" + L] || { attempts: [] }; lv.primerAck = new Date().toISOString(); st["L" + L] = lv; Store.set(qKey(uid), st); }
    function abandon(uid, L) { const st = qState(uid), lv = st["L" + L]; if (!lv) return; const a = lv.attempts[lv.attempts.length - 1]; if (a && !a.done && !Object.keys(a.ans).length) { lv.attempts.pop(); Store.set(qKey(uid), st); } }

    /* ---------- review ladder (plan v0.5, Section 9.3) ---------- */
    const rKey = k => "v5:rv:" + k;
    function reviewFromQuiz(q, ok, conf) {
      const k = rKey(q.id), cur = Store.get(k);
      if (cur && !cur.retired) {
        if (!ok) Store.set(k, Object.assign({}, cur, resetEntry(conf)));
      } else if (!cur || cur.retired) {
        Store.set(k, Object.assign({ kind: "q", item: q.id, unit: q.unit, created: today() }, ok ? { ladder: conf, step: 0, due: addDays(today(), LADDERS[conf][0]), misc: false } : resetEntry(conf)));
      }
      if (!ok && q.term) addTermCard(q);
    }
    function resetEntry(conf) { return conf === "sure" ? { ladder: "guess", step: 0, due: addDays(today(), 1), misc: true, streak: 0, retired: false } : { ladder: "guess", step: 0, due: addDays(today(), 1), misc: false, retired: false }; }
    function addTermCard(q) {
      const k = rKey("term:" + q.unit + ":" + q.term), cur = Store.get(k);
      if (cur && !cur.retired && cur.due <= today()) return;
      Store.set(k, { kind: "term", unit: q.unit, term: q.term, def: q.def || "", sec: q.sec, ladder: "guess", step: 0, due: today(), retired: false, created: today() });
    }
    function reviewAll() { return Store.list("v5:rv:").map(r => Object.assign({ key: r.id }, r.data)); }
    function dueReviews() { const t = today(); return reviewAll().filter(r => !r.retired && r.due <= t && (r.kind === "term" || item(r.item))); }
    function misconceptions() { return reviewAll().filter(r => r.misc && !r.retired && item(r.item)); }
    function answerReview(key, ok) {
      const r = Store.get(key); if (!r) return;
      const t = today();
      if (r.misc) {
        if (ok) { const s = (r.streak || 0) + 1; Store.set(key, s >= 2 ? Object.assign({}, r, { misc: false, streak: 0, ladder: "guess", step: 0, due: addDays(t, LADDERS.guess[0]) }) : Object.assign({}, r, { streak: s, due: addDays(t, 1) })); }
        else Store.set(key, Object.assign({}, r, { streak: 0, due: addDays(t, 1) }));
        return;
      }
      const lad = LADDERS[r.ladder] || LADDERS.guess;
      if (ok) { const step = r.step + 1; Store.set(key, step >= lad.length ? Object.assign({}, r, { step, retired: true, retiredAt: t }) : Object.assign({}, r, { step, due: addDays(t, lad[step]) })); }
      else Store.set(key, Object.assign({}, r, { step: 0, due: addDays(t, lad[0]) }));
    }

    /* ---------- scenes ---------- */
    const sKey = uid => "v5:scene:" + uid;
    function sceneSeen(uid) { return new Set((Store.get(sKey(uid), {}) || {}).picks || []); }
    function sceneEnded(uid, pick) { const s = Store.get(sKey(uid), {}) || {}; Store.set(sKey(uid), { picks: (s.picks || []).concat(pick != null ? [pick] : []).slice(-30), views: (s.views || 0) + 1, at: new Date().toISOString() }); }

    /* ---------- build steps and artifacts ---------- */
    const artDocKey = (a, subj) => `v5:art:${a}:${subj}`;
    const artRowsKey = a => `v5:art:${a}`;
    function artDoc(a, subj) { return Store.get(artDocKey(a, subj), {}) || {}; }
    function setArtField(a, subj, k, v) { const d = artDoc(a, subj); d[k] = v; Store.set(artDocKey(a, subj), d); }
    function artRows(a) { return ((Store.get(artRowsKey(a), {}) || {}).rows) || []; }
    function setArtRows(a, rows) { Store.set(artRowsKey(a), { rows }); }
    const bKey = uid => "v5:build:" + uid;
    function buildState(uid) { return Store.get(bKey(uid), {}) || {}; }
    function setBuild(uid, patch) { Store.set(bKey(uid), Object.assign({}, buildState(uid), patch)); }
    function buildDone(uid) { return !!buildState(uid).done; }

    /* ---------- completion ---------- */
    function sceneL3(uid) { return sceneSeen(uid).has(3); }
    function unitComplete(uid) { return level(uid) >= 3 && buildDone(uid); }
    function partLevel(pid) { const us = P.units.filter(u => u.part === pid); return Math.min.apply(null, us.map(u => level(u.id))); }

    /* ---------- readiness (held-back bank) ---------- */
    const WEIGHTS = P.bok.map(d => (d.min + d.max) / 2);
    function setPlan(n) {
      const tot = WEIGHTS.reduce((a, b) => a + b, 0), raw = WEIGHTS.map(w => w / tot * n), base = raw.map(Math.floor);
      let left = n - base.reduce((a, b) => a + b, 0);
      raw.map((r, i) => [r - base[i], i]).sort((a, b) => b[0] - a[0]).forEach(([, i]) => { if (left > 0) { base[i]++; left--; } });
      return base;
    }
    function readinessUnlocked() { return P.parts.some(p => partLevel(p.id) >= 2); }
    function readySets() { return Store.list("v5:ready:").map(r => Object.assign({ key: r.id }, r.data)).sort((a, b) => a.at < b.at ? -1 : 1); }
    function startSet(rnd) {
      const plan = setPlan(P.setSize), seen = {};
      readySets().forEach(s => (s.items || []).forEach(id => { seen[id] = (seen[id] || 0) + 1; }));
      const items = [];
      P.bok.forEach((d, i) => {
        const bank = shuffle(READY.filter(q => q.domain === d.id), rnd).sort((a, b) => (seen[a.id] || 0) - (seen[b.id] || 0));
        bank.slice(0, plan[i]).forEach(q => items.push(q.id));
      });
      const key = "v5:ready:" + Date.now().toString(36);
      Store.set(key, { at: new Date().toISOString(), items: shuffle(items, rnd), ans: {}, done: false });
      return key;
    }
    function answerSet(key, id, choice) {
      const s = Store.get(key); if (!s || s.done || s.ans[id]) return null;
      const q = item(id), ok = choice === q.a; s.ans[id] = { c: choice, ok };
      if (s.items.every(x => s.ans[x])) s.done = true;
      Store.set(key, s); return { ok, done: s.done };
    }
    function readiness() {
      const done = readySets().filter(s => s.done), recent = done.slice(-2);
      const per = {}, comp = {}; let r = 0, n = 0;
      P.bok.forEach(d => { per[d.id] = { right: 0, total: 0 }; });
      recent.forEach(s => s.items.forEach(id => { const q = item(id); if (!q) return; const ok = s.ans[id] && s.ans[id].ok; per[q.domain].total++; if (ok) per[q.domain].right++; n++; if (ok) r++; const c = comp[q.bok] || (comp[q.bok] = { right: 0, total: 0 }); c.total++; if (ok) c.right++; }));
      const pct = x => x.total ? x.right / x.total : null, T = P.readinessTarget;
      const domains = P.bok.map(d => ({ id: d.id, name: d.name, right: per[d.id].right, total: per[d.id].total, pct: pct(per[d.id]), met: pct(per[d.id]) != null && pct(per[d.id]) >= T }));
      const overall = n ? r / n : null;
      return { sets: done.length, used: recent.length, domains, comps: comp, overall, met: recent.length >= 2 && overall >= T && domains.every(d => d.met) };
    }

    /* ---------- outcomes (plan v0.5, Section 9.6) ---------- */
    function outcomes() {
      const us = P.units.map(u => u.id);
      const o1 = buildDone("m14b") && us.every(sceneL3);
      const o2 = buildDone("m14a") && buildDone("m14b");
      const o3 = us.every(id => level(id) >= 3) && readiness().met;
      return { o1, o2, o3, scenesL3: us.filter(sceneL3).length, unitsL3: us.filter(id => level(id) >= 3).length, total: us.length };
    }

    return { POOL, DRAW, PASS, MAXL, LADDERS, U, unit, item, pool, attempts, lastDone, openAttempt, held, level, failStreak, canStart, draw, startAttempt, answer, ackPrimer, abandon,
      reviewAll, dueReviews, misconceptions, answerReview, sceneSeen, sceneEnded, sceneL3,
      artDoc, setArtField, artRows, setArtRows, buildState, setBuild, buildDone, unitComplete, partLevel,
      setPlan, readinessUnlocked, readySets, startSet, answerSet, readiness, outcomes, today, addDays };
  }

  const api = { make, ymd, addDays };
  if (typeof module !== "undefined" && module.exports) module.exports = api; else root.EngineLib = api;
})(typeof window !== "undefined" ? window : globalThis);
