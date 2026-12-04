/* Word (.docx) and Excel (.xlsx) exports, built in the browser with no library and no network.
   A tiny ZIP writer (stored entries + CRC-32) packages hand-written Office Open XML parts. */
(function () {
  const P = window.PROGRAM, A = window.ARTIFACTS, S = window.Store;
  const E = () => window.Engine;

  /* ---------- ZIP (store only) ---------- */
  const CRC = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
  function crc32(b) { let c = 0xFFFFFFFF; for (let i = 0; i < b.length; i++) c = CRC[(c ^ b[i]) & 0xFF] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; }
  function zip(files) {
    const enc = new TextEncoder(), parts = [], central = []; let off = 0;
    const u16 = n => [n & 255, (n >>> 8) & 255], u32 = n => [n & 255, (n >>> 8) & 255, (n >>> 16) & 255, (n >>> 24) & 255];
    files.forEach(([name, text]) => {
      const nb = enc.encode(name), db = enc.encode(text), crc = crc32(db);
      const head = [0x50, 0x4b, 3, 4, ...u16(20), ...u16(0x0800), ...u16(0), ...u16(0), ...u16(0x21), ...u32(crc), ...u32(db.length), ...u32(db.length), ...u16(nb.length), ...u16(0)];
      parts.push(new Uint8Array(head), nb, db);
      central.push(new Uint8Array([0x50, 0x4b, 1, 2, ...u16(20), ...u16(20), ...u16(0x0800), ...u16(0), ...u16(0), ...u16(0x21), ...u32(crc), ...u32(db.length), ...u32(db.length), ...u16(nb.length), ...u16(0), ...u16(0), ...u16(0), ...u16(0), ...u32(0), ...u32(off)]), nb);
      off += head.length + nb.length + db.length;
    });
    const csize = central.reduce((a, b) => a + b.length, 0);
    const end = new Uint8Array([0x50, 0x4b, 5, 6, ...u16(0), ...u16(0), ...u16(files.length), ...u16(files.length), ...u32(csize), ...u32(off), ...u16(0)]);
    return new Blob([...parts, ...central, end], { type: "application/zip" });
  }
  const x = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "");

  /* ---------- Word ---------- */
  function docx(blocks) {
    const run = (t, b) => `<w:r>${b ? "<w:rPr><w:b/></w:rPr>" : ""}<w:t xml:space="preserve">${x(t)}</w:t></w:r>`;
    const para = (t, style, b) => String(t || "").split("\n").map(line => `<w:p>${style ? `<w:pPr><w:pStyle w:val="${style}"/></w:pPr>` : ""}${run(line, b)}</w:p>`).join("");
    const body = blocks.map(bl => {
      if (bl.h1) return para(bl.h1, "Heading1"); if (bl.h2) return para(bl.h2, "Heading2"); if (bl.label) return para(bl.label, null, true);
      if (bl.note) return para(bl.note, "Note");
      if (bl.table) { const [head, ...rows] = bl.table; const cell = (t, b) => `<w:tc><w:tcPr><w:tcW w:w="0" w:type="auto"/></w:tcPr>${para(t, null, b)}</w:tc>`;
        return `<w:tbl><w:tblPr><w:tblStyle w:val="Grid"/><w:tblW w:w="5000" w:type="pct"/></w:tblPr>${[head].concat(rows).map((r, i) => `<w:tr>${r.map(c => cell(c, i === 0)).join("")}</w:tr>`).join("")}</w:tbl><w:p/>`; }
      return para(bl.p == null ? "—" : bl.p || "—");
    }).join("");
    const W = 'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"';
    const styles = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:styles ${W}><w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri" w:cs="Calibri"/><w:sz w:val="22"/></w:rPr></w:rPrDefault><w:pPrDefault><w:pPr><w:spacing w:after="120"/></w:pPr></w:pPrDefault></w:docDefaults>
<w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/></w:style>
<w:style w:type="paragraph" w:styleId="Heading1"><w:name w:val="heading 1"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:pPr><w:keepNext/><w:spacing w:before="240" w:after="120"/><w:outlineLvl w:val="0"/></w:pPr><w:rPr><w:b/><w:sz w:val="36"/></w:rPr></w:style>
<w:style w:type="paragraph" w:styleId="Heading2"><w:name w:val="heading 2"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:pPr><w:keepNext/><w:spacing w:before="240" w:after="80"/><w:outlineLvl w:val="1"/></w:pPr><w:rPr><w:b/><w:sz w:val="28"/></w:rPr></w:style>
<w:style w:type="paragraph" w:styleId="Note"><w:name w:val="Note"/><w:basedOn w:val="Normal"/><w:rPr><w:i/><w:color w:val="5F6B73"/><w:sz w:val="18"/></w:rPr></w:style>
<w:style w:type="table" w:styleId="Grid"><w:name w:val="Table Grid"/><w:tblPr><w:tblBorders><w:top w:val="single" w:sz="4" w:color="999999"/><w:left w:val="single" w:sz="4" w:color="999999"/><w:bottom w:val="single" w:sz="4" w:color="999999"/><w:right w:val="single" w:sz="4" w:color="999999"/><w:insideH w:val="single" w:sz="4" w:color="999999"/><w:insideV w:val="single" w:sz="4" w:color="999999"/></w:tblBorders></w:tblPr></w:style></w:styles>`;
    return zip([
      ["[Content_Types].xml", `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/></Types>`],
      ["_rels/.rels", `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>`],
      ["word/_rels/document.xml.rels", `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`],
      ["word/styles.xml", styles],
      ["word/document.xml", `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document ${W}><w:body>${body}<w:sectPr><w:pgSz w:w="12240" w:h="15840"/><w:pgMar w:top="1440" w:right="1440" w:bottom="1440" w:left="1440" w:header="720" w:footer="720" w:gutter="0"/></w:sectPr></w:body></w:document>`]
    ]);
  }

  /* ---------- Excel ---------- */
  function xlsx(sheetName, header, rows, widths) {
    const col = i => { let s = ""; i++; while (i) { const m = (i - 1) % 26; s = String.fromCharCode(65 + m) + s; i = Math.floor((i - 1) / 26); } return s; };
    const cell = (v, r, c, st) => typeof v === "number" ? `<c r="${col(c)}${r}"${st ? ` s="${st}"` : ""}><v>${v}</v></c>` : `<c r="${col(c)}${r}" t="inlineStr"${st ? ` s="${st}"` : ""}><is><t xml:space="preserve">${x(v)}</t></is></c>`;
    const data = [header].concat(rows).map((row, ri) => `<row r="${ri + 1}">${row.map((v, ci) => cell(v, ri + 1, ci, ri === 0 ? 1 : 2)).join("")}</row>`).join("");
    const cols = `<cols>${header.map((_, i) => `<col min="${i + 1}" max="${i + 1}" width="${(widths && widths[i]) || 24}" customWidth="1"/>`).join("")}</cols>`;
    const name = x(sheetName.slice(0, 31).replace(/[\\/?*[\]:]/g, " "));
    return zip([
      ["[Content_Types].xml", `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>`],
      ["_rels/.rels", `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>`],
      ["xl/workbook.xml", `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="${name}" sheetId="1" r:id="rId1"/></sheets></workbook>`],
      ["xl/_rels/workbook.xml.rels", `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`],
      ["xl/styles.xml", `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FFE3F1EE"/><bgColor indexed="64"/></patternFill></fill></fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="3"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="2" borderId="0" xfId="0" applyFont="1" applyFill="1" applyAlignment="1"><alignment wrapText="1" vertical="top"/></xf><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0" applyAlignment="1"><alignment wrapText="1" vertical="top"/></xf></cellXfs></styleSheet>`],
      ["xl/worksheets/sheet1.xml", `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>${cols}<sheetData>${data}</sheetData><autoFilter ref="A1:${col(header.length - 1)}${rows.length + 1}"/></worksheet>`]
    ]);
  }

  /* ---------- the nine outputs ---------- */
  const code = id => (P.units.find(u => u.id === id) || {}).code || "";
  const stamp = () => `Exported ${new Date().toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" })} from the AI Risk app. Educational portfolio work on a fictional case; a proposal, not an approved company framework.`;
  function docArtifact(k) {
    const a = A[k], blocks = [{ h1: (a.n === "A" ? "Appendix A — " : `Artifact ${a.n} — `) + a.title }, { note: stamp() }];
    Object.keys(a.subjects).forEach(sub => {
      const d = E().artDoc(k, sub);
      if (Object.keys(a.subjects).length > 1) blocks.push({ h1: a.subjects[sub] });
      if (k === "a5") { blocks.push({ h2: "Leadership briefs (draft)" }); P.parts.forEach(p => { blocks.push({ label: `Part ${p.id} · ${p.name}` }, { p: ((S.get("v5:brief:" + p.id, {}) || {}).text || "").trim() }); }); }
      a.sections.forEach(s => { blocks.push({ h2: s.h }); s.fields.forEach(([f, l]) => blocks.push({ label: l }, { p: (d[f] || "").trim() })); });
    });
    return docx(blocks);
  }
  function rowsArtifact(k) {
    const a = A[k], rows = E().artRows(k);
    return xlsx(`Artifact ${a.n}`, ["From unit"].concat(a.columns.map(c => c[1])), rows.map(r => [code(r.unit)].concat(a.columns.map(([c]) => r[c] || ""))), [10].concat(a.columns.map(() => 28)));
  }
  function reflectionLog() {
    const blocks = [{ h1: "Reflection log and Quick Response record" }, { note: stamp() }, { h2: "Reflections by unit" }];
    P.units.forEach(u => { const r = (S.get("v5:reflect:" + u.id, {}) || {}).text, ex = (S.get("v5:explain:" + u.id, {}) || {}).text; if ((r || "").trim() || (ex || "").trim()) { blocks.push({ label: `${u.code} ${u.title}` }, { p: (r || "").trim() }); if ((ex || "").trim()) blocks.push({ p: "Explain it: " + ex.trim() }); } });
    blocks.push({ h2: "Leadership briefs" }); P.parts.forEach(p => blocks.push({ label: `Part ${p.id} · ${p.name}` }, { p: ((S.get("v5:brief:" + p.id, {}) || {}).text || "").trim() }));
    const qra = S.list("qra:").map(r => r.data).sort((a, b) => (a.at || "").localeCompare(b.at || ""));
    blocks.push({ h2: `Quick Response record (${qra.length})` });
    blocks.push({ note: "Educational assistance, not formal audit, legal or compliance advice." });
    qra.forEach(r => blocks.push({ label: `${new Date(r.at).toLocaleString()}${r.tag && r.tag.unit ? " · " + code(r.tag.unit) : ""}: ${r.q}` }, { p: r.a }));
    return docx(blocks);
  }
  function levelsResults() {
    const rows = [];
    P.units.forEach(u => {
      const self = ((S.get("v5:settings", {}) || {}).self || {})[u.id];
      rows.push([u.code, u.title, "Unit", E().level(u.id), self == null ? "" : self, E().buildDone(u.id) ? "Done" : "", E().sceneSeen(u.id).size, E().sceneL3(u.id) ? "Yes" : "", "", ""]);
      [1, 2, 3].forEach(L => E().attempts(u.id, L).filter(a => a.done).forEach(a => rows.push([u.code, "", `L${L} attempt`, "", "", "", "", "", `${a.right}/4 ${a.pass ? "pass" : "not yet"}`, new Date(a.at).toLocaleString()])));
    });
    const rd = E().readiness();
    rd.domains.forEach(d => rows.push(["Readiness", d.name, `Domain ${d.id}`, "", "", "", "", "", d.total ? `${Math.round(d.pct * 100)}% (${d.right}/${d.total})` : "", ""]));
    rows.push(["Readiness", "Overall (latest two sets)", "", "", "", "", "", "", rd.overall == null ? "" : `${Math.round(rd.overall * 100)}%`, `${rd.sets} sets`]);
    return xlsx("Levels and quiz results", ["Unit", "Title", "Record", "Earned level", "Self-rating", "Build step", "Scene endings seen", "L3 ending", "Result", "When"], rows, [10, 40, 14, 12, 11, 11, 12, 10, 18, 22]);
  }
  const OUTPUTS = [
    ["a1", "Artifact 1 — Intake & Exposure Map", "Word", () => docArtifact("a1"), "Artifact-1-Intake-and-Exposure-Map.docx"],
    ["a2", "Artifact 2 — Risk Classification Matrix", "Excel", () => rowsArtifact("a2"), "Artifact-2-Risk-Classification-Matrix.xlsx"],
    ["a3", "Artifact 3 — Governance & Control Framework", "Excel", () => rowsArtifact("a3"), "Artifact-3-Governance-and-Control-Framework.xlsx"],
    ["a4", "Artifact 4 — Control Assessment & Evidence Register", "Excel", () => rowsArtifact("a4"), "Artifact-4-Control-Assessment-and-Evidence-Register.xlsx"],
    ["a5", "Artifact 5 — Executive Risk Assessment Report", "Word", () => docArtifact("a5"), "Artifact-5-Executive-Risk-Assessment-Report.docx"],
    ["a6", "Artifact 6 — AI Dependency & Model Inventory", "Excel", () => rowsArtifact("a6"), "Artifact-6-AI-Dependency-and-Model-Inventory.xlsx"],
    ["qa", "Appendix A questionnaire", "Word", () => docArtifact("qa"), "Appendix-A-Vendor-AI-Disclosure-Questionnaire.docx"],
    ["log", "Reflection log and Quick Response record", "Word", reflectionLog, "Reflection-log-and-Quick-Response-record.docx"],
    ["lvl", "Levels and quiz results", "Excel", levelsResults, "Levels-and-quiz-results.xlsx"]
  ];
  window.Exports = {
    OUTPUTS, docx, xlsx, zip,
    build: k => OUTPUTS.find(o => o[0] === k)[3](),
    html: () => `<ul class="small">${OUTPUTS.map(o => `<li><button class="link" data-exp="${o[0]}">${o[1]}</button> <span class="muted">(${o[2]})</span></li>`).join("")}</ul>`,
    bind: () => document.querySelectorAll("[data-exp]").forEach(b => b.addEventListener("click", () => { const o = OUTPUTS.find(z => z[0] === b.dataset.exp); window.AppDownload(o[3](), `${E().today()}-${o[4]}`); }))
  };
})();
