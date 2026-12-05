// Capture as you go: notes appear after a scene ending, are copied into the Build draft at L2, and the case file lists what the scene showed.
const { chromium } = require("/opt/npm-tools/node_modules/playwright");
const root = require("path").join(__dirname, "..");
(async () => {
  const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] }); let fail = 0;
  for (const id of process.argv.slice(2)) {
    const ctx = await b.newContext({ viewport: { width: 1280, height: 1000 } }); const p = await ctx.newPage(); const errs = []; p.on("pageerror", e => errs.push(e.message)); await ctx.route(/supabase\.co/, r => r.abort());
    await p.goto(`file://${root}/index.html#/u/${id}/learn`); await p.waitForTimeout(250);
    const before = await p.$eval(".capture", e => e.querySelectorAll("textarea").length).catch(() => -1);
    await p.evaluate(u => Engine.sceneEnded(u, 2), id); await p.goto(`file://${root}/index.html#/u/${id}/learn?x`); await p.goto(`file://${root}/index.html#/u/${id}/learn`); await p.reload(); await p.waitForTimeout(250);
    const boxes = await p.$$eval('textarea[data-act="note"]', ts => ts.map(t => t.dataset.k));
    const docKey = boxes.find(k => !k.startsWith("rows:"));
    for (const k of boxes) await p.fill(`textarea[data-k="${k}"]`, "NOTE " + k);
    await p.waitForTimeout(600);
    await p.evaluate(u => [1, 2].forEach(L => { Engine.startAttempt(u, L); const a = Engine.openAttempt(u, L); a.items.forEach(q => Engine.answer(u, L, q, Engine.item(q).a, "sure")); }), id);
    await p.goto(`file://${root}/index.html#/u/${id}/build`); await p.waitForTimeout(300);
    const cf = await p.$eval(".casefile", e => e.innerText.length).catch(() => 0);
    let pre = "n/a"; if (docKey) { const [a, s2, f] = docKey.split(":"); pre = await p.$eval(`textarea[data-act="fld"][data-a="${a}"][data-s="${s2}"][data-k="${f}"]`, e => e.value).catch(() => "MISSING"); }
    await p.screenshot({ path: `/home/claude/scratch/${id}-casefile.png` });
    const ok = before === 0 && boxes.length > 0 && cf > 100 && (pre === "n/a" || pre === "NOTE " + docKey) && !errs.length; if (!ok) fail++;
    console.log(`${id}: before-scene boxes ${before}, after ${boxes.length} | case file ${cf} chars | draft prefilled: ${pre === "n/a" ? "rows only" : pre === "NOTE " + docKey ? "yes" : pre} | ${errs.length ? "ERRORS " + errs : "no errors"}`);
    await ctx.close();
  }
  await b.close(); console.log(fail ? "FAIL " + fail : "ALL PASS"); process.exitCode = fail ? 1 : 0;
})();
