// Browser test for the Simulator: plays scenario s10 to every ending, checks scoring, notes, the toolkit,
// replay, the review-ladder button, the main app's nav link, and renders on desktop and phone.
// Usage: node tools/test_sim.js     Screenshots go to /home/claude/scratch.
const { chromium } = require("/opt/npm-tools/node_modules/playwright");
const path = require("path"), fs = require("fs"), root = path.join(__dirname, "..");
const shots = "/home/claude/scratch"; fs.mkdirSync(shots, { recursive: true });
(async () => {
  const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
  let fail = 0;
  const check = (ok, msg) => { if (!ok) { fail++; console.log("  FAIL " + msg); } else console.log("  ok   " + msg); };

  // SIM_ONLY=s01,s02 limits the every-scenario section; SIM_SKIP_BASIC=1 skips the detailed s10 checks.
  const ONLY = process.env.SIM_ONLY ? process.env.SIM_ONLY.split(",") : null;
  for (const [vw, tag] of (process.env.SIM_SKIP_BASIC ? [] : [[1280, "desktop"], [390, "phone"]])) {
    console.log(`-- ${tag}`);
    const ctx = await b.newContext({ viewport: { width: vw, height: 900 } }); const p = await ctx.newPage(); const errs = [];
    p.on("pageerror", e => errs.push(e.message)); await ctx.route(/supabase\.co/, r => r.abort());
    const shot = async n => p.screenshot({ path: `${shots}/sim-${tag}-${n}.png`, fullPage: true });
    const url = `file://${root}/simulator.html`;
    const click = async sel => { await p.click(sel); await p.waitForTimeout(30); };
    const nextUntilChoose = async () => { for (let i = 0; i < 20 && await p.$("#sim-next"); i++) await click("#sim-next"); };
    const pick = async text => { await p.locator(".sim-choice", { hasText: text }).first().click(); await p.waitForTimeout(30); await nextUntilChoose(); };
    const startRun = async (flags) => {
      await p.goto(url + "#/"); await p.evaluate(() => localStorage.clear()); await p.goto(url + "#/"); await p.reload(); await p.waitForTimeout(150);
      await p.evaluate(() => document.querySelectorAll(".sim-group").forEach(d => d.open = true)); await click("[data-new=s10]"); await p.waitForTimeout(100);
      await click("#sim-go");
      for (const f of flags) await p.locator(".sim-check", { hasText: f }).click();
      await click("#sim-brief-go"); await nextUntilChoose();
    };
    const evidence = async labels => { for (const l of labels) await p.locator(".sim-check", { hasText: l }).click(); await click("#sim-ev-go"); await p.waitForTimeout(500); await click("#sim-ev-next"); };
    const decide = async (dec, conds) => {
      await p.check(`input[name=sim-dec][value=${dec}]`);
      for (const c of conds) await p.locator("#sim-conds .sim-check", { hasText: c }).click();
      await click("#sim-decide");
      for (let i = 0; i < 6 && await p.$("#sim-reveal-next"); i++) await click("#sim-reveal-next");
    };
    const endingTitle = () => p.$eval(".sim-outcome h2", e => e.textContent).catch(() => null);
    const writeUp = async right => { await click("#sim-debrief"); await p.locator("[data-wu]", { hasText: right ? "human in the loop" : "accurate enough" }).first().click(); await p.waitForTimeout(80); };
    const total = () => p.$eval(".card h2", e => e.textContent).catch(() => "").then(() => p.evaluate(() => window.SimEngine.score().total));

    // 1. Strong path: caught
    await p.goto(url + "#/"); await p.waitForTimeout(200); await shot("library");
    await startRun(["refund API", "Autonomous"]);
    if (tag === "desktop") await shot("opening");
    await pick("Walk me through what the agent decides");
    check(!!(await p.$(".sim-choice")), "reaches the demo questions");
    await p.click('[data-tool="evidence"]'); await p.waitForTimeout(50);
    check(!!(await p.$(".sim-toolmsg")), "toolkit shows a hint");
    if (tag === "desktop") await shot("toolkit");
    await pick("Who decides what");
    await pick("most it could refund");
    await pick("return-reason text");
    if (tag === "desktop") await shot("evidence-pick");
    await evidence(["Configuration screen", "Sample of 50"]);
    if (tag === "desktop") await shot("decision");
    await decide("conditions", ["Hard cap of $150", "Human review of every refund above", "Test the caps in staging", "Daily exception report", "Per-customer cap"]);
    check((await endingTitle()) === "Caught at intake", "strong path ends Caught at intake");
    await shot("reveal-caught");
    await writeUp(true);
    const t1 = await total(); check(t1 >= 85, `strong path scores 85+ (got ${t1})`);
    await shot("debrief-caught");
    check(await p.$$eval(".sim-concerns li", l => l.length > 0 && l.every(x => x.textContent.trim().length > 6)), "debrief spells out the company concerns practised");
    await p.click("#sim-ladder"); await p.waitForTimeout(80);
    check(await p.$eval("#sim-ladder", e => e.disabled && /review ladder/.test(e.textContent)), "takeaway added to the review ladder");
    check(await p.evaluate(() => !!(window.Store && window.Store.get("v5:rv:sim-s10"))), "ladder record saved under v5:rv:sim-s10");
    check(await p.evaluate(() => window.Store.list("sim:run:").length === 1), "run saved under sim:run:");
    // replay from the decision point -> over-controlled
    await p.locator("[data-replay]", { hasText: "Decision" }).click(); await p.waitForTimeout(80);
    await decide("reject", []);
    check((await endingTitle()) === "Over-controlled", "replay from Decision to Reject ends Over-controlled");
    await writeUp(true);
    check(await p.evaluate(() => window.Store.list("sim:run:").filter(r => r.data.replay).length === 1), "replay saved and marked as a replay");

    // 2. Weak path: missed (accepts the assurance, weak evidence)
    await startRun(["EU region"]);
    await pick("SOC 2 certified");
    await pick("always a human in the loop");
    await pick("that covers it");
    await pick("languages");
    await evidence(["SOC 2", "white paper"]);
    await decide("approve", []);
    check((await endingTitle()) === "Found after the loss", "weak path ends Found after the loss");
    check(await p.$$eval(".sim-tp li", l => l.length >= 2), "turning points explain the miss");
    await writeUp(false);
    const t2 = await total(); check(t2 < 40, `weak path scores under 40 (got ${t2})`);
    check(await p.$$eval(".opt.wrong", l => l.length === 1), "wrong write-up choice is marked");
    if (tag === "desktop") await shot("debrief-missed");

    // 3. Right cap, never validated
    await startRun(["refund API"]);
    await pick("What problem is this solving");
    await pick("always a human in the loop");
    await pick("show me an escalation");
    await pick("switch the cap on");
    await pick("change the agent");
    await evidence(["Configuration screen", "Sample of 50"]);
    await decide("conditions", ["Hard cap of $150", "Human review of every refund above"]);
    check((await endingTitle()) === "Right condition, never checked", "cap without validation ends Right condition, never checked");
    await writeUp(true);

    // 3b. Recommend to the committee: same ending, a delay panel, and the debrief explains who owns the decision
    await startRun(["refund API"]);
    await pick("Walk me through"); await pick("Who decides what"); await pick("most it could refund"); await pick("return-reason text");
    await evidence(["Configuration screen", "Sample of 50"]);
    await p.check("input[name=sim-dec][value=escalate]");
    for (const c of ["Hard cap of $150", "Human review of every refund above", "Test the caps in staging"]) await p.locator("#sim-conds .sim-check", { hasText: c }).click();
    await click("#sim-decide");
    check(await p.$eval(".sim-panels", e => /committee meets/.test(e.textContent)), "recommending to the committee adds the delay panel");
    for (let i = 0; i < 6 && await p.$("#sim-reveal-next"); i++) await click("#sim-reveal-next");
    check((await endingTitle()) === "Caught at intake", "recommending to the committee with the right conditions still ends Caught");
    await writeUp(true);
    check(await p.$$eval(".card h2", l => l.some(h => h.textContent === "Who owns this decision?")), "debrief explains who owns the decision");
    check(await p.$eval(".sim-finding", e => /What was found \(condition\)/.test(e.textContent) && /Why it happened \(cause\)/.test(e.textContent)), "finding labels pair plain words with the audit term");
    if (tag === "desktop") await shot("debrief-escalate");

    // 4. Notes, rapport and resume
    await startRun([]);
    await pick("How will you stop people abusing");
    check(await p.$eval(".sim-gauge b.small", e => e.textContent === "Guarded"), "accusatory opener drops rapport to Guarded");
    await p.goto(url + "#/play/s10"); await p.reload(); await p.waitForTimeout(150);
    check(!!(await p.$(".sim-choice")), "a run in progress resumes after reload");
    // walk the demo lines one by one to find the Note button
    await startRun([]);
    await p.locator(".sim-choice", { hasText: "Walk me through" }).click();
    await click("#sim-next"); // reply done -> demo lines
    let noted = false;
    for (let i = 0; i < 6 && await p.$("#sim-next"); i++) {
      if (await p.$("#sim-note:not([disabled])")) { await click("#sim-note"); noted = true; break; }
      await click("#sim-next");
    }
    check(noted, "a clue line offers Note this");
    await click("#sim-nb");
    check(await p.$$eval(".sim-nb li", l => l.some(x => /Noted/.test(x.textContent))), "noted line appears in the notebook");
    if (tag === "phone") await shot("notebook");

    check(errs.length === 0, "no page errors" + (errs.length ? ": " + errs.join(" | ") : ""));
    await ctx.close();
  }

  // Every scenario: the best path gets the right call, a weak path doesn't, rejecting is over-controlled.
  {
    console.log("-- every scenario");
    const ctx = await b.newContext({ viewport: { width: 1280, height: 900 } }); const p = await ctx.newPage(); const errs = [];
    p.on("pageerror", e => errs.push(e.message)); await ctx.route(/supabase\.co/, r => r.abort());
    const url = `file://${root}/simulator.html`;
    const ids = await (async () => { await p.goto(url + "#/"); await p.waitForTimeout(150); return p.evaluate(() => window.SimEngine.SCENARIOS.map(s => s.id)); })();
    const play = async (id, mode) => {
      await p.goto(url + "#/"); await p.evaluate(() => localStorage.clear()); await p.reload(); await p.waitForTimeout(120);
      await p.evaluate(() => document.querySelectorAll(".sim-group").forEach(d => d.open = true)); await p.click(`[data-new=${id}]`); await p.waitForTimeout(60); await p.click("#sim-go");
      const sc = await p.evaluate(i => window.SimEngine.SCENARIOS.find(s => s.id === i), id);
      for (let step = 0; step < 80; step++) {
        const st = await p.evaluate(() => { const r = window.SimEngine.state(); return { node: r.node, sub: r.sub }; });
        const n = sc.nodes[st.node];
        if (st.sub === "reveal" || st.sub === "debrief") break;
        if (n.type === "brief") {
          const want = mode === "best" ? n.items.filter(i => i.good).slice(0, n.pick).map(i => i.id) : [];
          for (const v of want) await p.check(`.sim-check input[value="${v}"]`);
          await p.click("#sim-brief-go");
        } else if (n.type === "evidence") {
          const order = { strong: 0, adequate: 1, weak: 2 };
          const items = n.items.slice().sort((a, b2) => mode === "best" ? order[a.quality] - order[b2.quality] : order[b2.quality] - order[a.quality]).slice(0, n.pick);
          for (const it of items) await p.check(`.sim-check input[value="${it.id}"]`);
          await p.click("#sim-ev-go"); await p.waitForTimeout(50); await p.click("#sim-ev-next");
        } else if (n.type === "decision") {
          const req = (sc.decisionRights || {}).escalate === "required";
          const dec = mode === "reject" ? "reject" : mode === "worst" ? "approve" : req ? "escalate" : sc.type === "low" ? "approve" : "conditions";
          await p.check(`input[name=sim-dec][value=${dec}]`);
          if (dec === "conditions" || dec === "escalate") for (const c of n.conditions.filter(c => c.role === "right")) await p.check(`#sim-conds input[value="${c.id}"]`);
          await p.click("#sim-decide");
        } else if (st.sub === "choose") {
          const pref = mode === "best" ? ["strong"] : ["adequate", "weak", "strong"];
          let k = -1; for (const kind of pref) { k = n.choices.findIndex(c => c.kind === kind); if (k >= 0) break; }
          await p.click(`.sim-choice[data-ch="${k}"]`);
        } else {
          if (mode === "best" && await p.$("#sim-note:not([disabled])")) await p.click("#sim-note");
          await p.click("#sim-next");
        }
        await p.waitForTimeout(20);
      }
      for (let i = 0; i < 8 && await p.$("#sim-reveal-next"); i++) await p.click("#sim-reveal-next");
      const kind = await p.$eval(".sim-reveal", e => (e.className.match(/k-(\w+)/) || [])[1]);
      const title = await p.$eval(".sim-outcome h2", e => e.textContent);
      await p.click("#sim-debrief");
      const right = await p.evaluate(i => window.SimEngine.SCENARIOS.find(s => s.id === i).debrief.writeUp.options.findIndex(o => o.right), id);
      await p.click(`[data-wu="${right}"]`); await p.waitForTimeout(60);
      const total = await p.evaluate(() => window.SimEngine.score().total);
      if (mode === "best") await p.screenshot({ path: `${shots}/all-${id}-debrief.png`, fullPage: true });
      return { kind, title, total };
    };
    for (const id of ids.filter(i => !ONLY || ONLY.includes(i))) {
      const best = await play(id, "best"), worst = await play(id, "worst"), rej = await play(id, "reject");
      check(best.kind === "right" && best.total >= 85, `${id}: best path \u2192 ${best.title} (${best.total}/100)`);
      check(worst.kind !== "right" && worst.total < 70, `${id}: weak path \u2192 ${worst.title} (${worst.total}/100)`);
      check(rej.kind === "over", `${id}: reject \u2192 ${rej.title}`);
    }
    check(errs.length === 0, "no page errors across all scenarios" + (errs.length ? ": " + errs.join(" | ") : ""));
    await ctx.close();
  }

  // Main app: nav link present, no errors.
  const ctx = await b.newContext({ viewport: { width: 390, height: 800 } }); const p = await ctx.newPage(); const errs = [];
  p.on("pageerror", e => errs.push(e.message)); await ctx.route(/supabase\.co/, r => r.abort());
  await p.goto(`file://${root}/index.html#/`); await p.waitForTimeout(300);
  console.log("-- main app");
  check(await p.$$eval("#nav a", l => l.some(a => a.getAttribute("href") === "simulator.html")), "main app nav links to the Simulator");
  await p.screenshot({ path: `${shots}/app-phone-nav.png` });
  check(errs.length === 0, "main app has no page errors");
  await b.close();
  console.log(fail ? `${fail} check(s) failed` : "All browser checks pass");
  process.exit(fail ? 1 : 0);
})();
