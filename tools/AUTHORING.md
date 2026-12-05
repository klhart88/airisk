# Authoring a unit

Each unit is a Python source file, `tools/src/<id>.py`, that defines `UNIT = {...}`. The generator turns it into `content/<id>.js`:

```
python3 tools/gen_unit.py m02        # writes content/m02.js
node tools/check_bank.js m02         # structural checks; must end "All checks pass"
node tools/update_shell.js           # after adding a NEW content file (lists it in index.html and sw.js)
node tools/test_unit.js m02          # browser test (scene endings, L1-L3, build step)
```

`tools/src/m01.py` is the reference unit. Match its depth, tone and structure. The plan is `Enterprise_AI_Risk_Governance_Program_ReDesign_Plan_v0.5` (Section 5.3 has each unit's focus, objectives, scene and Build step; Section 8 the artifact fields).

## UNIT keys

| Key | What |
|---|---|
| `focus` | One sentence (the plan's "Focus:"). |
| `objectives` | Exactly 3, worded as in plan Section 5.3. |
| `primer` | 4-6 sections `{"h", "body"}`. `body` is trusted HTML (`<p>`, `<ul>`, `<ol>`, `<b>`, `<i>`, `<p class="callout">`). Each section opens with `<p><b>The situation.</b> ...</p>`: a short workplace situation, then the teaching. Cite sources inline by name (for example "NIST AI RMF 1.0, GOVERN 6.1"). 250-450 words per section. |
| `scene` | The "In practice" scene on the DocAssist case (see below). |
| `keyQs` | 9 situation-first questions to ask, 3 per level: `K(lv, who, when, q)`, `who` = `vendor`, `owner` or `leadership`. |
| `quiz` | 24 items: 8 per level (L1, L2, L3). See rules below. |
| `buildTitle`, `build`, `criteria` | The level-gated Build step (see below). 4-6 criteria, each a checkable statement. |
| `briefPrompt` | Only for the last unit of a Part (M3, M7, M10, M12, M14a): one sentence telling the learner what the Part's leadership brief should cover about DocAssist. |
| `explainPrompt` | One sentence for the optional "Explain it" box. |
| `terms` | 6-10 `{"t", "d"}` flashcard terms. |
| `refs` | 2-4 "Go deeper" sources `{"t", "u", "note"}`, matching plan Section 7.1 for the unit. Only real URLs you are sure of; otherwise omit `u`. |
| `verified` | Optional one-line note shown above the primer, for date-sensitive content (for example "Legal dates reviewed 4 Dec 2026 against Regulation (EU) 2026/1744."). |

## Quiz rules

- `Q(id, lv, bok, q, opts, term, defn, sec, why, c=None, twin=None, ds=None)`. **The first option is the correct one**; the generator moves it.
- ids: `<unit>-<level><letter>`, e.g. `m02-1a` ... `m02-1h`, `m02-2a` ... `m02-3h`.
- Levels: **L1 Aware** = knows the term (definition questions). **L2 Conversant** = explains why, tells look-alikes apart. **L3 Applied** = a short realistic scenario and the best next step, in the AIGP exam's style (mostly on DocAssist or similar generic situations).
- Each level has exactly 2 plain-language twins: an item with `twin="<original id>"` that tests the same idea in everyday words. A twin is a full pool item; it is never drawn with its original.
- `bok`: one AIGP Body of Knowledge v2.1 code from the unit's codes (every unit code must appear at least once). `c`: company concern codes C1-C9 where relevant.
- `sec`: index of the primer section that teaches it (misses link there). `term` + `defn`: the key term and a one-sentence definition (it becomes a flashcard). `why`: 1-2 sentences explaining the answer, including why the tempting wrong option is wrong.
- **Distractors must be plausible and about the same length as the correct option.** The check warns when the correct option is much longer than the rest; fix every warning. No joke options, no "all of the above".
- `ds={"review": "2026-12-04", "src": "<source checked>"}` on any item whose answer depends on a date, deadline, threshold or legal status that could change.

## Scene (AI Fluency v2 template)

```
{"title", "product": "DocAssist", "idle": "DocAssist · ...", "intro": "...",
 "cast": [{"id","name","role","tone": "c1"|"c2"|"c3"}, ...],   # exactly 3; the last is {"id": "you", ... "tone": "c3"}
 "beats": [ {"intro": True},
   {"who": id, "say": "..."} | {"who": id, "think": "..."} | {"cap": "narrator line"},
   {"who": id, "say": "...", "action": {"aid", "label", "q", "a"}}          # tap: chat-style question and answer in the DocAssist window
   {"cap": "...", "action": {"aid", "label", "note": True, "a": "..."}}     # tap: a document/record shown in the window
   {"pause": True, "prompt": "What would you ask here?", "options": [ {lv 1}, {lv 2}, {lv 3} ]},
   {"end": True, "takeaway": "...", "terms": [...], "sec": n} ]}
```

Each option: `{"lv", "q", "note", "outcome", "branch": [beats]}`. `outcome` must start with `"Your L1 question ..."` / `"Your L2 ..."` / `"Your L3 ..."`. L1 names the thing but misses the risk, L2 gets part of it, L3 covers it. 6-8 shared beats before the pause, 3-5 beats per branch, at least one action in the shared beats. Action `aid`s are unique within a scene. Names are fictional; no real companies as DocAssist's vendor or provider (say "a third-party LLM provider").

DocAssist (plan Section 5.2): a fictional third-party application that analyzes incoming customer documents, extracts information, summarizes findings and recommends next steps to an employee; it uses a third-party LLM, enterprise document grounding and APIs; an employee reviews recommendations before consequential action. Complications: the vendor calls its AI proprietary but a client case study suggests an undisclosed third-party foundation model (M7, M11b); the provider isn't on the approved list (M11a); the vendor announces an MCP connection to the company's document repository (M12); the vendor is acquired and rebranding (M13).

## Scene notes ("Note it for your intake")

Every Build field is also a note the learner can take during the scene. Put `"note": [keys]` on the beat where that field's fact surfaces, so the note box appears at that moment. Keys are `"<art>:<subject>:<field>"` for doc parts (for example `"a1:docassist:transmitted"`) and `"rows:<art>"` for rows parts (for example `"rows:a2"`). A key may sit on several beats, including one beat in each branch where the fact comes up. Fields not placed on any beat of the path the learner took are asked at the scene's end, so nothing is lost, but aim to place every field the scene genuinely reveals. `tools/check_bank.js` reports "scene notes placed/total".

## Build step

`build` is a list of parts. Two kinds:

- **Doc part** (Artifacts 1, 5 and the Appendix A questionnaire `qa`): `{"art": "a1", "subject": "docassist", "title", "intro", "fields": [...], "guide": {field: text}, "prompt": {field: text}, "example": {field: text}}`. Field keys come from `content/artifacts.js`. `guide` (shown at L1) says what the field is and why leadership cares; `prompt` (shown from L2) is a fixed question applying it to DocAssist; `example` is an optional worked example for 2-3 fields, drawn from the scene.
- **Rows part** (Artifacts 2, 3, 4, 6): `{"art": "a2", "rows": True, "cols": [...], "minRows": n, "title", "intro", "guide": {col: text}, "prompt": {col: text}, "example": "one worked example row as a sentence"}`. Add `"scope": "all"` to make the learner complete every existing row (capstone), and `"add": True` to also allow new rows.

Every field or column named must have both a `guide` and a `prompt`.

## Writing rules

- App content describes the company concerns generically ("a company that has standardized on one AI platform"); never name the company, its Copilot standard or its Fraud/Risk function. DocAssist and all people are fictional.
- Plain, direct sentences. Situation first, then the idea. No filler.
- Legal and regulatory content (M4-M7 and any `ds` item) must be checked against a primary source or a named secondary source; put the review date and source on the item (`ds`) and in `verified`.
