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
| `sw.js`, `manifest.webmanifest`, `icons/` | Offline support and home-screen install |
| `supabase/schema.sql` | Database table and privacy rules (row-level security) |
| `tools/` | Authoring: `AUTHORING.md`, `src/*.py` unit sources, `gen_unit.py`, `check_bank.js`, `test_unit.js`, `test_exports.js`, `update_shell.js` |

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
