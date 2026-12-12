# AI Risk Competency — V1 (plan v0.5)

A personal web app for the Enterprise AI Risk, Governance & Audit Readiness program (plan v0.5): 16 units in five Parts,
quiz-earned levels (L1 Aware, L2 Conversant, L3 Applied), "In practice" scenes on the fictional DocAssist case,
a review ladder, level-gated Build steps that grow six portfolio artifacts, a held-back AIGP readiness bank,
Word and Excel exports, and the Quick Response Advisor. It syncs between devices through Supabase.

Plain static files: no build step, no server code. Rebuilt on the learning engine of the AI Fluency Trainer.

## What's in the folder

| Path | What it is |
| --- | --- |
| `index.html` | The app page |
| `css/app.css` | Styles (light and dark mode) |
| `js/config.js` | Your Supabase details |
| `js/core.js` | Program constants: Parts, units, levels, AIGP domains, concerns, competencies |
| `content/` | One file per unit (generated), `artifacts.js` (artifact fields) and `readiness.js` (held-back bank) |
| `js/engine.js` | Learning logic: leveled quiz, review ladder, scenes, build steps, readiness. All data goes through the Store under `v5:` record ids |
| `js/store.js` | Local storage and Supabase sync (unchanged) |
| `js/app.js` | Screens and behavior |
| `js/exports.js` | Word and Excel exports, built in the browser |
| `advisor.html`, `js/advisor.js`, `js/ai-provider.js` | Quick Response Advisor |
| `simulator.html`, `js/simulator.js`, `css/simulator.css`, `content/sim/` | Interview Simulator (one data file per scenario) |
| `sw.js`, `manifest.webmanifest`, `icons/` | Offline support and home-screen install |
| `supabase/schema.sql` | Database table and privacy rules (row-level security) |
| `tools/` | Authoring: `AUTHORING.md`, `src/*.py` unit sources, `gen_unit.py`, `check_bank.js`, `test_unit.js`, `test_exports.js`, `update_shell.js`, `check_sim.js`, `test_sim.js` |

## Setup

Unchanged from the earlier version: run `supabase/schema.sql` in your Supabase project, put the Project URL and
anon key in `js/config.js`, and upload the folder to your static host over https. Never put the `service_role`
key in the app.

## Changing content

Edit `tools/src/<unit>.py`, then `python3 tools/gen_unit.py <unit>`, `node tools/check_bank.js <unit>` and
`node tools/update_shell.js` (which also bumps the offline cache version). See `tools/AUTHORING.md`.

## Starting fresh

The rebuild stores its data under new `v5:` record ids, so it starts fresh. Your v0.3 notes and reflections are
still in Supabase and in any backup you downloaded; export a backup from the old version before switching if
you want a copy.

## How sync works

- Every change is saved on the device first, so the app works offline.
- About 2 seconds after a change (and every minute, and when you return to the app) it pushes
  changes to Supabase and pulls changes from your other devices.
- If the same item was edited on two devices, the most recent edit wins.
- The chip in the top bar shows status: **Synced**, **Syncing…**, **Offline**, **Not signed in**,
  **Sync error** or **Local only** (no Supabase details in `config.js`).

## Backup

**Settings > Backup > Download backup** saves everything to a `.json` file. **Restore from file**
merges a backup back in (newer entries win). Keep a backup after each unit.

## Quick Response Advisor (`advisor.html`)

A quick reference: tap **Record**, ask a general question, tap again to stop, and a short answer in the voice of an
AI Governance & Risk Manager appears. Only general, non-confidential questions: no employer, customer or vendor
details. Its use has been confirmed against the company's AI acceptable-use policy. Your Claude API key is saved
only in that browser and sent only to Anthropic. History syncs; entries can be tagged to a unit or added to the
review ladder as a flashcard.

## Interview Simulator (`simulator.html`)

A stand-alone practice module for Fraud/Risk reviews of new and existing AI-enabled tools. You run the interview
with a business owner and a vendor, ask for evidence, make the call, and see what your decision led to. Some
scenarios hide a real gap, some are low risk and should be cleared quickly, and some carry a risk worth accepting.

- Opens from **Simulator** in the app's navigation, or install it as its own home-screen icon.
- Results sync under `sim:` record ids through the same Supabase table; nothing changes in the `v5:` learning records,
  except a Debrief takeaway you choose to add to the review ladder (`v5:rv:sim-<id>`, like the Advisor).
- Each scenario is a data file in `content/sim/`. After adding one, run `node tools/check_sim.js` (must end
  "All checks pass": every branch leads somewhere and every ending can be reached), then `node tools/update_shell.js`
  to list it in `simulator.html` and `sw.js`, and `node tools/test_sim.js` for the browser test.
- 43 scenarios across seven areas: 25 with a risk present (#1–25, ending with a capstone), 5 low-risk tools to
  clear (#26–30), 5 acknowledged risks to accept (#31–35) and 8 re-assessments of tools already in use (#36–43).
  The library offers a recommended next scenario, search, filters (status, level, situation, area), a learning-path
  view and a progress page. A scenario's type is shown only after you complete it.
- Scenario options: `area` and `situation` (`new` or `reassess`) for the library; defaults fill in `start`,
  `minutes`, `rapport`, `decisionRights` and debrief `lead` text when a file leaves them out.
- More scenario options: `type` (`risk`, `low`, `ack`), `decisionRights` (whether recommending to the risk committee is
  `unnecessary`, `optional` or `required`), decision `base` scores (so approving can be the right call), and a
  debrief `observation` (audit finding) or `record` (clearance note or risk acceptance).

