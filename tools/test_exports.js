// Builds all nine exports in the browser with sample data and writes them to /home/claude/scratch/exports/.
const { chromium } = require("/opt/npm-tools/node_modules/playwright");
const fs = require("fs"), path = require("path"), root = path.join(__dirname, ".."), out = "/home/claude/scratch/exports";
fs.mkdirSync(out, { recursive: true });
(async () => {
  const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--no-sandbox"] });
  const ctx = await b.newContext(); const p = await ctx.newPage(); const errs = []; p.on("pageerror", e => errs.push(e.message)); await ctx.route(/supabase\.co/, r => r.abort());
  await p.goto(`file://${root}/index.html#/settings`); await p.waitForTimeout(300);
  const files = await p.evaluate(async () => {
    const E = Engine; E.setArtField("a1", "docassist", "purpose_owner", "Claims ops tool; owner: claims operations manager & team <test>");
    E.setArtField("a5", "docassist", "exec_summary", "Approve with conditions.\nSecond line.");
    E.setArtRows("a2", [{ id: "r1", unit: "m02", category: "Privacy", layer: "3", description: "Health data sent to provider" }]);
    Store.set("v5:brief:A", { text: "Part A brief" }); Store.set("v5:reflect:m01", { text: "Reflection" }); Store.set("qra:1", { q: "What is RAG?", a: "Retrieval…", at: new Date().toISOString() });
    const res = {};
    for (const o of Exports.OUTPUTS) { const blob = o[3](); const buf = new Uint8Array(await blob.arrayBuffer()); res[o[4]] = Array.from(buf); }
    return res;
  });
  for (const [n, arr] of Object.entries(files)) fs.writeFileSync(path.join(out, n), Buffer.from(arr));
  console.log(Object.keys(files).length + " files written", errs.length ? "ERRORS " + errs.join(";") : "no errors");
  await b.close();
})();
