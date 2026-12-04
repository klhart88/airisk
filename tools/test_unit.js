// Browser test for a unit: plays all three scene endings, earns L1-L3 (missing once, then passing),
// checks the primer gate, the review ladder entry, the level-gated Build step, and renders on desktop and phone.
// Usage: node tools/test_unit.js m01 [m02 ...]   Screenshots go to /home/claude/scratch.
const { chromium } = require("/opt/npm-tools/node_modules/playwright");
const path = require("path"), root = path.join(__dirname, "..");
(async () => {
  const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
  let fail = 0;
  for (const id of process.argv.slice(2)) {
    for (const [vw, tag] of [[1280, "desktop"], [390, "phone"]]) {
      const ctx = await b.newContext({ viewport: { width: vw, height: 900 } }); const p = await ctx.newPage(); const errs = [];
      p.on("pageerror", e => errs.push(e.message)); await ctx.route(/supabase\.co/, r => r.abort());
      await p.goto(`file://${root}/index.html#/u/${id}/learn`); await p.waitForTimeout(300);
      const out = [], shot = async n => { if (tag === "desktop" || n === "build") await p.screenshot({ path: `/home/claude/scratch/${id}-${tag}-${n}.png`, fullPage: false }); };
      // scene: walk to the pause, play each ending
      const S = "#scene", label = () => p.$eval(`${S} [data-act="scstep"][data-v="1"]`, e => e.textContent.trim()).catch(() => "none");
      const walk = async () => { for (let i = 0; i < 25; i++) { const l = await label(); if (l === "none" || l.startsWith("Pick")) return; if (l.startsWith("Tap")) { await p.click(`${S} [data-act="scact"]`); await p.waitForTimeout(1000); continue; } await p.click(`${S} [data-act="scstep"][data-v="1"]`); await p.waitForTimeout(40); } };
      await p.$eval(S, e => e.scrollIntoView()); await shot("scene-intro"); await walk(); await shot("scene-pause");
      for (const lv of [1, 2, 3]) {
        if (lv > 1) await p.click(`${S} [data-act="sctry"]`);
        await p.click(`${S} [data-act="scpick"][data-v="${lv}"]`); await p.click(`${S} [data-act="scstep"][data-v="1"]`); await walk();
        const oc = await p.$eval(`${S} .sc-outcome`, e => e.textContent).catch(() => null);
        if (!oc || !oc.startsWith(`Your L${lv}`)) { fail++; out.push(`L${lv} ending missing`); }
        if (lv === 3) await shot("scene-end");
      }
      // quiz
      await p.goto(`file://${root}/index.html#/u/${id}/practice`); await p.waitForTimeout(200);
      const items = await p.evaluate(u => window.UNIT_CONTENT[u].quiz, id);
      const answerAll = async (L, mode) => {
        await p.click(`[data-act="start"][data-l="${L}"]`); await p.waitForTimeout(80);
        const ids = await p.$$eval(`#lvl-${L} .q`, qs => qs.map(q => q.id.slice(2)));
        for (let n = 0; n < ids.length; n++) {
          const q = items.find(x => x.id === ids[n]); const wrong = mode === "fail" ? n < 2 : false; const v = wrong ? (q.a + 1) % 4 : q.a;
          await p.click(`[data-act="pick"][data-q="${q.id}"][data-v="${v}"]`); await p.click(`[data-act="conf"][data-q="${q.id}"][data-v="${n === 0 ? "sure" : n === 1 ? "think" : "guess"}"]`);
        }
        return ids;
      };
      const ids1 = await answerAll(1, "fail"); await shot("quiz-l1-fail"); await p.click('[data-act="close"]');
      const ids2 = await answerAll(1, "fail"); await p.click('[data-act="close"]');
      const gate = await p.$('[data-act="ack"][data-l="1"]'); if (!gate) { fail++; out.push("primer gate missing after two fails"); } else await p.click('[data-act="ack"][data-l="1"]');
      const overlap = ids1.filter(x => ids2.includes(x)).length;
      await answerAll(1, "pass"); await p.click('[data-act="close"]'); await answerAll(2, "pass"); await p.click('[data-act="close"]'); await answerAll(3, "pass"); await p.click('[data-act="close"]');
      const lvl = await p.$eval(".lvbig", e => e.textContent); await shot("quiz-l3");
      const rv = await p.evaluate(() => Engine.reviewAll().length), mis = await p.evaluate(() => Engine.misconceptions().length);
      // build step at L3: fill each doc field and add rows, tick criteria, mark done
      await p.goto(`file://${root}/index.html#/u/${id}/build`); await p.waitForTimeout(200);
      const na = (await p.$$('[data-act="rowadd"]')).length; for (let i = 0; i < na; i++) { await p.locator('[data-act="rowadd"]').nth(i).click(); await p.waitForTimeout(40); }
      await p.waitForTimeout(50);
      for (const t of await p.$$('textarea[data-act="fld"], textarea[data-act="cell"], textarea[data-act="reflect"], textarea[data-act="brief"]')) await t.fill("Test entry for " + id);
      await p.waitForTimeout(500);
      const nc = (await p.$$('[data-act="crit"]')).length; for (let i = 0; i < nc; i++) { await p.check(`[data-act="crit"][data-i="${i}"]`); await p.waitForTimeout(30); }
      await p.click('[data-act="done"]'); await p.waitForTimeout(100); await shot("build");
      const done = await p.evaluate(u => Engine.buildDone(u) && Engine.unitComplete(u), id);
      const nav = await p.evaluate(async () => { const rs = ["", "units", "levels", "review", "portfolio", "art/a1", "art/a2", "art/a5", "inventory", "ready", "settings"]; const bad = []; for (const r of rs) { location.hash = "#/" + r; await new Promise(x => setTimeout(x, 60)); if (document.querySelector("#view").innerText.length < 80) bad.push(r); } return bad; });
      if (errs.length || !lvl.startsWith("L3") || !done || overlap > 2 || !rv || !mis || nav.length) fail++;
      console.log(`${id} ${tag}: endings ${out.length ? out.join(",") : "3/3"} | level "${lvl}" | fresh-draw overlap ${overlap}/4 | review items ${rv}, misconceptions ${mis} | build done ${done} | empty pages ${nav.join(",") || "none"} | ${errs.length ? "ERRORS " + errs.join("; ") : "no errors"}`);
      await ctx.close();
    }
  }
  await b.close(); console.log(fail ? `FAILURES: ${fail}` : "ALL PASS"); process.exitCode = fail ? 1 : 0;
})();
