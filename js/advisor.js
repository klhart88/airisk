/* Quick Response Advisor — self-contained module.
   Depends on: AIProvider (js/ai-provider.js). Optional: Store (sync) and PROGRAM (tags).
   Without Store it saves history to localStorage, so this file can run as a standalone page. */
(function () {
  const AI = window.AIProvider;
  const P = window.PROGRAM || null;
  const $ = (s, el) => (el || document).querySelector(s);
  const $$ = (s, el) => Array.from((el || document).querySelectorAll(s));
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const SYSTEM = [
    "You are an experienced AI Governance & Risk Manager at a large enterprise. A colleague, often a business or risk leader, has just asked the user a question in conversation. The user needs a short answer they can say aloud right now.",
    "",
    "How to answer:",
    "- 2 to 4 sentences, roughly 45 to 80 words: about 20 seconds when spoken. Plain conversational English, first person as the advisor.",
    "- No headings, bullet points, markdown, or preamble. Do not restate the question.",
    "- Match the opening to the question. Start with \"Yes\" or \"No\" only when it is a genuine yes/no question. For how, what or why questions, open directly with the substance of the answer, never with \"Yes\", \"No\" or \"Yes, but\".",
    "- Lead with the direct answer, then the single most important consideration. Add a next step only if it fits in the length limit and comes naturally.",
    "- Mention a framework or standard (for example NIST AI RMF, ISO/IEC 42001, the EU AI Act) only when it genuinely helps answer the question.",
    "- Be accurate and measured. If the honest answer depends on facts you don't have, say what it depends on. If it needs a legal or compliance determination, say so briefly.",
    "- Never invent company-specific facts, policies, vendor details or statistics.",
    "- Mark the key answer: wrap the sentence or two that directly answer the question (normally the opening) in [[ and ]], exactly once. Example: \"[[No. An LLM is one type of AI model, built for language.]] Many others aren't...\". Change nothing else about the answer.",
    "- Follow-ups: earlier exchanges from the same conversation may come before the new question. Treat a follow-up as continuing that thread: resolve words like \"that\", \"it\" or \"they\" from it, build on what you already said, and don't repeat it. If the new question is clearly unrelated, just answer it on its own.",
    "",
    "Perspective you hold (use only when relevant):",
    "- AI-enabled applications are assessed on four layers: the application and its AI capability; the model provider and dependencies; data grounding and retrieval; integrations, MCP servers and tool access.",
    "- Approving an application is not approving its AI. A vendor app can embed a model provider outside the company's approved AI environment, such as the company's approved AI platform.",
    "- Model provider status: approved provider means standard review; a new provider needs a provider assessment or exception; an undisclosed or uncontrolled provider means withholding approval until there is transparency and adequate controls.",
    "- A new AI feature, a new integration or MCP connection, a model or provider change, or a vendor acquisition should trigger reassessment.",
    "- Key vendor questions: which models, hosted where, what data is sent, retention, training use, sub-processors, and notice of model changes."
  ].join("\n");

  /* ---------- records (synced Store if present, else localStorage) ---------- */
  const LOCAL = "airisk.qra.local.v1";
  const Records = window.Store ? {
    list: () => window.Store.list("qra:").map(r => Object.assign({ id: r.id }, r.data)),
    get: id => window.Store.get(id),
    set: (id, d) => window.Store.set(id, d),
    remove: id => window.Store.remove(id),
    onChange: fn => window.Store.onChange(k => { if (k === "remote") fn(); })
  } : (function () {
    const all = () => { try { return JSON.parse(localStorage.getItem(LOCAL) || "{}"); } catch (e) { return {}; } };
    const put = o => localStorage.setItem(LOCAL, JSON.stringify(o));
    return {
      list: () => Object.entries(all()).map(([id, d]) => Object.assign({ id }, d)),
      get: id => all()[id] || null,
      set: (id, d) => { const o = all(); o[id] = d; put(o); },
      remove: id => { const o = all(); delete o[id]; put(o); },
      onChange: () => {}
    };
  })();

  /* ---------- conversation thread ----------
     The current conversation's exchanges. Each Ask sends the most recent ones as context, so a
     follow-up ("what about for a vendor app?") is answered in light of what was already said.
     Kept in sessionStorage so a reload mid-conversation doesn't lose it; "New topic" starts over. */
  const THREAD_KEY = "airisk.qra.thread.v1";
  const CONTEXT_TURNS = 6;     // earlier exchanges sent with a follow-up (keeps answers fast)
  const newThread = () => ({ id: "t" + Date.now(), turns: [] });
  let thread = (function () {
    try { const t = JSON.parse(sessionStorage.getItem(THREAD_KEY)); if (t && t.id && Array.isArray(t.turns)) return t; } catch (e) {}
    return newThread();
  })();
  function saveThread() { try { sessionStorage.setItem(THREAD_KEY, JSON.stringify(thread)); } catch (e) {} }

  /* ---------- state ---------- */
  let view = "ask";            // ask | history | settings
  let recog = null, listening = false, finalText = "", interim = "";
  let controller = null;
  let lastQuestion = "", busy = false, errorMsg = "";
  let pending = null;          // { q, a } while an answer is streaming
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;

  /* ---------- key-answer highlight ----------
     The model wraps the direct answer in [[ ]]. It's shown highlighted and the rest as supporting text.
     Saved records keep clean text in `a` plus the key line in `key`, so History and review cards stay clean. */
  function splitKey(t) {
    t = String(t || "");
    const i = t.indexOf("[[");
    if (i < 0) return { pre: t.replace(/\[$/, ""), key: "", post: "" };
    const j = t.indexOf("]]", i + 2);
    if (j < 0) return { pre: t.slice(0, i), key: t.slice(i + 2).replace(/\]$/, ""), post: "" };   // still streaming
    return { pre: t.slice(0, i), key: t.slice(i + 2, j), post: t.slice(j + 2).replace(/\[\[|\]\]/g, "") };
  }
  const plain = t => { const s = splitKey(t); return (s.pre + s.key + s.post).replace(/\s+/g, " ").trim(); };
  function answerHTML(t) {
    const s = splitKey(t);
    if (!s.key) return esc(s.pre);
    return (s.pre.trim() ? `<span class="qra-sup">${esc(s.pre)}</span>` : "") + `<mark class="qra-key">${esc(s.key.trim())}</mark>` + (s.post ? `<span class="qra-sup">${esc(/^\s/.test(s.post) ? s.post : " " + s.post)}</span>` : "");
  }
  const marked = r => r.key && r.a.indexOf(r.key) >= 0 ? r.a.replace(r.key, "[[" + r.key + "]]") : r.a;

  function setStatus(t) { const el = $("#qra-status"); if (el) el.textContent = t; }

  /* ---------- views ---------- */
  function render() {
    $$(".qra-tabs button").forEach(b => b.classList.toggle("active", b.dataset.view === view));
    if (view === "history") return renderHistory();
    if (view === "settings") return renderSettings();
    renderAsk();
  }

  function readyStatus() {
    const n = thread.turns.length;
    return n ? "Ready for a follow-up · keeps the last " + Math.min(n, CONTEXT_TURNS) + (n === 1 ? " answer" : " answers") + " as context" : "Ready";
  }

  function renderAsk() {
    if (!AI.isConfigured()) { renderSettings(true); return; }
    const turns = thread.turns;
    const shown = pending || turns[turns.length - 1] || null;          // the exchange in the answer card
    const earlier = (pending ? turns : turns.slice(0, -1)).slice().reverse();
    const followUp = turns.length > 0;
    $("#qra-main").innerHTML = `
      <div class="qra-q">
        <textarea id="qra-text" rows="3" enterkeyhint="${KB() ? "send" : "enter"}" placeholder="${KB() ? (followUp ? "Tap Record, then your keyboard's mic, for a follow-up" : "Tap Record, then your keyboard's mic") : followUp ? (SR ? "Tap Record and ask a follow-up" : "Type a follow-up") : (SR ? "Tap Record and ask the question" : "Type the question")}">${esc(lastQuestion)}</textarea>
      </div>
      <div class="qra-controls">
        ${SR || KB() ? `<button id="qra-rec" class="qra-rec ${listening ? "on" : ""}" aria-label="${listening ? "Stop recording" : "Record"}"><span></span>${listening ? "Stop" : "Record"}</button>` : ""}
        <button id="qra-ask" class="btn primary">Ask</button>
        <button id="qra-clear" class="btn" title="${followUp ? "Clear the conversation and start a new topic" : "Clear"}">${followUp || pending ? "New topic" : "Clear"}</button>
      </div>
      <p id="qra-status" class="qra-status">${busy ? (followUp ? "Thinking (with context)…" : "Thinking…") : listening ? "Listening…" : readyStatus()}</p>
      <p class="qra-note">Don't include confidential company, customer or vendor details.</p>
      ${errorMsg ? `<div class="qra-error">${esc(errorMsg)}</div>` : ""}
      <div id="qra-answer" class="qra-answer ${shown ? "" : "empty"}">
        ${shown ? `<p class="qra-asked">${turns.length && (pending ? turns.length : turns.length - 1) ? `<span class="qra-chip">Follow-up</span>` : ""}${esc(shown.q)}</p>` : ""}
        <div id="qra-answer-text">${shown ? answerHTML(shown.a) : ""}</div>
        ${shown ? `<p class="qra-label">Educational assistance — not formal audit, legal or compliance advice.</p>` : ""}
      </div>
      ${earlier.length ? `
      <details class="qra-earlier">
        <summary>Earlier in this conversation (${earlier.length})</summary>
        ${earlier.map(t => `<div class="qra-turn"><p class="qra-turn-q">${esc(t.q)}</p><p class="qra-turn-a">${answerHTML(t.a)}</p></div>`).join("")}
      </details>` : ""}`;
    if (!SR && !KB()) setStatus("Voice isn't available in this browser — type the question instead.");
    $("#qra-ask").addEventListener("click", () => ask($("#qra-text").value));
    $("#qra-clear").addEventListener("click", newTopic);
    $("#qra-text").addEventListener("input", e => { lastQuestion = e.target.value; });
    $("#qra-text").addEventListener("keydown", e => {
      if (e.key !== "Enter" || e.isComposing) return;
      if (e.metaKey || e.ctrlKey || (KB() && !e.shiftKey)) { e.preventDefault(); sendFromBox(e.target); }
    });
    $("#qra-text").addEventListener("beforeinput", e => {
      if (KB() && (e.inputType === "insertLineBreak" || e.inputType === "insertParagraph")) { e.preventDefault(); sendFromBox(e.target); }
    });
    if (KB()) $("#qra-rec").addEventListener("click", () => {
      const box = $("#qra-text"); box.focus();                  // must happen inside the tap so iOS opens the keyboard
      box.setSelectionRange(box.value.length, box.value.length);
      setStatus("Tap the mic on your keyboard, speak, then tap Send");
    });
    else if (SR) $("#qra-rec").addEventListener("click", () => listening ? stopListening(false) : startListening());
  }

  function newTopic() {
    stopListening(true); if (controller) controller.abort();
    lastQuestion = ""; pending = null; errorMsg = ""; busy = false;
    thread = newThread(); saveThread();
    renderAsk();
  }

  /* ---------- voice ----------
     iPhone/iPad (WebKit) can keep the microphone tied to a finished recognition session, so the
     next session hears nothing until the app is closed. So: each session is fully torn down
     (handlers removed, abort) before the next starts, with a short pause on iOS; a watchdog
     restarts the microphone once if nothing is heard; and if it still hears nothing, the
     Advisor says so instead of sitting silent. */
  const IOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  let session = 0, heard = false, retried = false, watchdog = null;

  /* iPhone/iPad: the built-in recognition goes silent after the first question, so by default Record
     opens the keyboard instead: tap its microphone, speak, then tap Send (the return key). Settings
     can switch back to built-in recognition if a later iOS fixes it. Laptops are unaffected. */
  const VOICE_KEY = LOCAL.replace("local.v1", "voice");
  function voiceMode() { try { return localStorage.getItem(VOICE_KEY) || "keyboard"; } catch (e) { return "keyboard"; } }
  const KB = () => IOS && voiceMode() === "keyboard";
  let lastSend = 0;
  function sendFromBox(box) {
    if (Date.now() - lastSend < 500) return;      // Return can arrive as both keydown and beforeinput
    lastSend = Date.now();
    setTimeout(() => { const q = box.value; box.blur(); ask(q); }, 100);   // let dictation finish inserting text
  }

  function teardown(r) {
    if (!r) return;
    r.onresult = r.onerror = r.onend = null;
    try { r.abort(); } catch (e) {}
  }

  function startListening() {
    if (controller) controller.abort();
    // A new recording is the next question in the conversation: the thread (and the answer on screen) stay.
    if (pending) { pending = null; busy = false; }
    finalText = ""; interim = ""; lastQuestion = ""; errorMsg = ""; retried = false;
    const prev = recog; recog = null; teardown(prev);
    listening = true; renderAsk();
    const id = ++session;
    setTimeout(() => begin(id), prev && IOS ? 400 : 0);   // let iOS release the previous session's microphone
  }

  function begin(id) {
    if (id !== session || !listening) return;
    const r = new SR(); recog = r; heard = false;
    r.lang = "en-US";
    r.continuous = true;
    r.interimResults = true;
    r.onresult = e => {
      if (r !== recog) return;
      heard = true;
      // Rebuild the transcript from every result: WebKit can resend earlier results.
      let fin = "", inter = "";
      for (let i = 0; i < e.results.length; i++) {
        const t = e.results[i][0].transcript;
        if (e.results[i].isFinal) fin += t; else inter += t;
      }
      finalText = fin; interim = inter;
      const q = (finalText + interim).trim();
      const box = $("#qra-text"); if (box) box.value = q;
      lastQuestion = q;
    };
    r.onerror = e => {
      if (r !== recog) return;
      if (e.error === "not-allowed" || e.error === "service-not-allowed") errorMsg = "Microphone access was blocked. Allow it in your browser settings, or type the question.";
      else if (e.error !== "aborted" && e.error !== "no-speech") errorMsg = "Voice capture error (" + e.error + "). You can type the question instead.";
    };
    r.onend = () => {
      if (r !== recog) return;
      clearTimeout(watchdog);
      const wasListening = listening, cancel = r._cancel;
      listening = false; recog = null; teardown(r);
      const q = (finalText + interim).trim();
      if (wasListening && q && !cancel) ask(q); else renderAsk();
    };
    try { r.start(); }
    catch (err) { recog = null; listening = false; errorMsg = "Couldn't start voice capture. Type the question instead."; renderAsk(); return; }
    clearTimeout(watchdog);
    watchdog = setTimeout(() => {
      if (r !== recog || heard || !listening) return;
      if (!retried) {
        // Nothing heard: restart the microphone once with a fresh session.
        retried = true; recog = null; teardown(r);
        setStatus("Restarting the microphone… keep speaking");
        const next = ++session; setTimeout(() => begin(next), 400);
      } else {
        recog = null; teardown(r); listening = false;
        errorMsg = "The microphone isn't picking up audio. Tap the question box and use your keyboard's microphone to dictate, or close and reopen the app.";
        renderAsk();
      }
    }, retried ? 8000 : 6000);
  }

  function stopListening(cancel) {
    if (!listening) return;
    clearTimeout(watchdog);
    const r = recog;
    if (!r) { listening = false; session++; renderAsk(); return; }   // stopped during the iOS pause
    r._cancel = !!cancel;
    try { r.stop(); } catch (e) {}
    // WebKit sometimes never sends "end" after stop(): finish the session ourselves.
    setTimeout(() => { if (recog === r && r.onend) r.onend(); }, 1500);
  }

  // Release the microphone if the app goes to the background mid-recording.
  document.addEventListener("visibilitychange", () => { if (document.hidden && listening) stopListening(true); });

  /* ---------- ask ---------- */
  async function ask(q) {
    q = (q || "").trim();
    if (!q) { setStatus(thread.turns.length ? "Record or type a follow-up first." : "Record or type a question first."); return; }
    if (controller) controller.abort();
    controller = new AbortController();
    const context = thread.turns.slice(-CONTEXT_TURNS).flatMap(t => [{ role: "user", content: t.q }, { role: "assistant", content: t.a }]);
    const threadId = thread.id;
    pending = { q, a: "" }; lastQuestion = ""; errorMsg = ""; busy = true;
    renderAsk();
    const started = Date.now();
    try {
      const text = await AI.stream({
        system: SYSTEM,
        messages: context.concat([{ role: "user", content: q }]),
        maxTokens: 2048, // headroom: newer models may think before answering, and thinking counts toward this limit
        signal: controller.signal,
        onText: t => { if (pending) pending.a = t; const el = $("#qra-answer-text"); if (el) el.innerHTML = answerHTML(t); }
      });
      if (thread.id !== threadId) return;        // "New topic" was pressed while this was streaming
      let answer = text.trim();
      busy = false; pending = null;
      if (AI.lastStopReason === "max_tokens") {
        answer += " \u2026";
        errorMsg = "The answer was cut short by the length limit. Ask again, or switch to the other model in settings.";
      }
      if (answer) {
        thread.turns.push({ q, a: answer }); saveThread();
        const at = new Date().toISOString();
        const key = splitKey(answer).key.trim();
        Records.set("qra:" + Date.now(), { q, a: plain(answer), key: key || undefined, at, model: AI.settings().model, thread: thread.id, turn: thread.turns.length });
      } else lastQuestion = q;
      renderAsk();
      if (answer) setStatus("Saved to history · " + ((Date.now() - started) / 1000).toFixed(1) + "s · ask a follow-up or tap New topic");
    } catch (e) {
      if (e.name === "AbortError") return;
      busy = false; pending = null;
      lastQuestion = q;                           // put the question back so it can be retried
      errorMsg = e.message;
      renderAsk();
    }
  }

  /* Reload a saved exchange (and the ones before it in the same conversation) so a follow-up can be asked. */
  function continueFrom(r) {
    const all = Records.list();
    let turns;
    if (r.thread) turns = all.filter(x => x.thread === r.thread && (x.turn || 0) <= (r.turn || 0)).sort((x, y) => (x.turn || 0) - (y.turn || 0));
    else turns = [r];
    const isLast = r.thread && !all.some(x => x.thread === r.thread && (x.turn || 0) > (r.turn || 0));
    stopListening(true); if (controller) controller.abort();
    thread = { id: isLast ? r.thread : "t" + Date.now(), turns: turns.map(x => ({ q: x.q, a: marked(x) })) };
    if (!r.thread) Records.set(r.id, Object.assign({}, Records.get(r.id), { thread: thread.id, turn: 1 }));
    saveThread();
    lastQuestion = ""; pending = null; busy = false; errorMsg = "";
    view = "ask"; render();
  }

  /* ---------- history ---------- */
  let search = "", editing = null;
  function ymd(d) { const z = n => String(n).padStart(2, "0"); return d.getFullYear() + "-" + z(d.getMonth() + 1) + "-" + z(d.getDate()); }

  function renderHistory() {
    const term = search.toLowerCase();
    const items = Records.list()
      .filter(r => !term || (r.q + " " + r.a).toLowerCase().includes(term))
      .sort((a, b) => (b.at || "").localeCompare(a.at || ""));
    const unitOpts = sel => `<option value="">Unit…</option>` + (P ? P.units.map(u => `<option value="${u.id}" ${sel === u.id ? "selected" : ""}>${u.code} ${esc(u.title)}</option>`).join("") : "");
    const unitCode = id => { const u = P && P.units.find(x => x.id === id); return u ? u.code : ""; };
    const compOpts = sel => `<option value="">Competency…</option>` + (P ? P.competencies.map(c => `<option value="${c.id}" ${sel === c.id ? "selected" : ""}>${esc(c.name)}</option>`).join("") : "");
    $("#qra-main").innerHTML = `
      <input id="qra-search" type="search" placeholder="Search questions and answers" value="${esc(search)}">
      <p class="muted small">${items.length} saved</p>
      ${items.map(r => editing === r.id ? `
        <div class="card qra-item" data-id="${esc(r.id)}">
          <label class="lbl">Question</label><textarea rows="2" data-e="q">${esc(r.q)}</textarea>
          <label class="lbl">Answer</label><textarea rows="5" data-e="a">${esc(r.a)}</textarea>
          <div class="row gap"><button class="btn primary small" data-act="save">Save</button><button class="btn small" data-act="cancel">Cancel</button></div>
        </div>` : `
        <details class="card qra-item" data-id="${esc(r.id)}">
          <summary><span class="qra-item-q">${esc(r.q)}</span><span class="muted small">${r.turn > 1 ? "Follow-up · " : ""}${new Date(r.at).toLocaleString(undefined, { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" })}${r.tag && r.tag.unit ? " · " + unitCode(r.tag.unit) : ""}</span></summary>
          <p>${answerHTML(marked(r))}</p>
          ${P ? `<div class="row gap qra-tags"><select data-tag="unit">${unitOpts(r.tag && r.tag.unit)}</select><select data-tag="cid">${compOpts(r.tag && r.tag.cid)}</select></div>` : ""}
          <div class="row gap">
            ${window.Store ? `<button class="btn small" data-act="review" ${r.reviewed ? "disabled" : ""}>${r.reviewed ? "On the review ladder" : "Add to review"}</button>` : ""}
            <button class="btn small" data-act="continue" title="Open this conversation in Ask so you can follow up">Continue</button>
            <button class="btn small" data-act="edit">Edit</button>
            <button class="btn small" data-act="del">Delete</button>
          </div>
        </details>`).join("") || `<p class="muted">No saved questions${term ? " match your search" : " yet"}.</p>`}`;
    $("#qra-search").addEventListener("input", e => { search = e.target.value; const pos = e.target.selectionStart; renderHistory(); const s = $("#qra-search"); s.focus(); s.setSelectionRange(pos, pos); });
    $$("[data-act]").forEach(b => b.addEventListener("click", e => {
      e.preventDefault();
      const id = b.closest("[data-id]").dataset.id; const r = Records.get(id) || {};
      const act = b.dataset.act;
      if (act === "continue") { continueFrom(Object.assign({ id }, r)); return; }
      if (act === "edit") { editing = id; renderHistory(); }
      else if (act === "cancel") { editing = null; renderHistory(); }
      else if (act === "save") {
        const box = b.closest("[data-id]");
        Records.set(id, Object.assign({}, r, { q: $('[data-e="q"]', box).value.trim(), a: $('[data-e="a"]', box).value.trim() }));
        editing = null; renderHistory();
        const d = $(`[data-id="${CSS.escape(id)}"]`); if (d) d.open = true;
      } else if (act === "del") { if (confirm("Delete this saved question?")) { Records.remove(id); renderHistory(); } }
      else if (act === "review") {
        // A flashcard on the v0.5 review ladder: the question on the front, the answer on the back.
        const due = new Date(); due.setDate(due.getDate() + 1);
        window.Store.set("v5:rv:qra-" + id.replace(/[^a-z0-9]/gi, ""), { kind: "term", unit: (r.tag && r.tag.unit) || "", term: r.q, def: r.a, source: "Advisor", ladder: "guess", step: 0, due: ymd(due), retired: false, created: ymd(new Date()) });
        Records.set(id, Object.assign({}, r, { reviewed: true }));
        renderHistory(); const d = $(`[data-id="${CSS.escape(id)}"]`); if (d) d.open = true;
      }
    }));
    $$("[data-tag]").forEach(s => s.addEventListener("change", () => {
      const id = s.closest("[data-id]").dataset.id; const r = Records.get(id) || {};
      const tag = Object.assign({}, r.tag); tag[s.dataset.tag] = s.value || null;
      Records.set(id, Object.assign({}, r, { tag }));
    }));
  }

  /* ---------- settings ---------- */
  function renderSettings(first) {
    const s = AI.settings();
    const ss = window.Store ? window.Store.status() : null;
    $("#qra-main").innerHTML = `
      ${first ? `<div class="notice">Add your Claude API key to start. It's stored only in this browser on this device and sent only to Anthropic.</div>` : ""}
      <section class="card">
        <h2>AI connection</h2>
        <label class="lbl">Claude API key</label>
        <input id="qra-key" type="password" autocomplete="off" placeholder="${s.key ? "Saved ••••" + esc(s.key.slice(-4)) : "sk-ant-…"}">
        <label class="lbl">Model</label>
        <select id="qra-model">${AI.models.map(m => `<option value="${m.id}" ${m.id === s.model ? "selected" : ""}>${esc(m.label)}</option>`).join("")}
          ${AI.models.some(m => m.id === s.model) ? "" : `<option value="${esc(s.model)}" selected>${esc(s.model)}</option>`}</select>
        <details><summary class="small">Use a different model ID</summary><input id="qra-model-custom" placeholder="model ID" value=""></details>
        <div class="row gap"><button class="btn primary small" id="qra-save">Save</button>${s.key ? `<button class="btn small" id="qra-remove">Remove key from this device</button>` : ""}</div>
        <p id="qra-msg" class="small"></p>
      </section>
      ${IOS ? `<section class="card"><h2>Voice on iPhone</h2>
        <p class="small muted">iPhone's built-in speech recognition often goes silent after the first question in a web page, so Record opens the keyboard: tap its microphone, speak, then tap Send.</p>
        <label class="lbl" for="qra-voice">Record uses</label>
        <select id="qra-voice"><option value="keyboard" ${voiceMode() === "keyboard" ? "selected" : ""}>Keyboard dictation (recommended)</option><option value="builtin" ${voiceMode() === "builtin" ? "selected" : ""}>Built-in recognition</option></select>
      </section>` : ""}
      ${ss ? `<section class="card"><h2>History sync</h2><p class="small muted">${ss.signedIn ? "Saved questions sync to your account (" + esc(ss.email) + "). The API key never syncs." : "Not signed in: saved questions stay on this device. Sign in from the main app's Settings."}</p></section>` : ""}
      <p class="center small"><a href="index.html">Open the full app</a></p>`;
    $("#qra-save").addEventListener("click", () => {
      const k = $("#qra-key").value.trim();
      const custom = $("#qra-model-custom").value.trim();
      const patch = { model: custom || $("#qra-model").value };
      if (k) patch.key = k;
      if (!k && !s.key) { $("#qra-msg").textContent = "Enter your API key."; return; }
      AI.save(patch);
      view = "ask"; render();
    });
    if ($("#qra-voice")) $("#qra-voice").addEventListener("change", e => { try { localStorage.setItem(VOICE_KEY, e.target.value); } catch (err) {} });
    if ($("#qra-remove")) $("#qra-remove").addEventListener("click", () => { if (confirm("Remove the API key from this device?")) { AI.clearKey(); renderSettings(true); } });
  }

  /* ---------- boot ---------- */
  $$(".qra-tabs button").forEach(b => b.addEventListener("click", () => { view = b.dataset.view; editing = null; render(); }));
  Records.onChange(() => { if (view === "history" && !editing && document.activeElement.id !== "qra-search") renderHistory(); });
  if (window.Store) window.Store.initSync();
  render();
  if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(() => {});
})();
