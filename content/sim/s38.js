/* Simulator scenario #38 — "Fewer false alarms" (fraud-scoring model in production for five years).
   Type: risk present · Level: Advanced · Re-assessment. Company and vendor names are fictional. */
(window.SIM_SCENARIOS = window.SIM_SCENARIOS || []).push({
  id: "s38", num: 38, title: "Fewer false alarms", subtitle: "Five-year-old fraud-scoring model due for its periodic review",
  type: "risk", area: "lifecycle", situation: "reassess", level: "Advanced",
  tags: { bok: ["IV.C"], concerns: ["C5", "C6"], units: ["m14a", "m14b"] },
  cast: [
    { id: "kim", name: "Kim", role: "Fraud Operations Lead", tone: "c2" },
    { id: "pete", name: "Pete", role: "Customer success, ScoreSafe", tone: "c1" }
  ],
  intro: "ScoreSafe has scored online-banking logins for fraud for five years. Its periodic review is due. Kim says it’s working well, and her team is much less busy than it used to be. You have 30 minutes.",
  nodes: {
    brief: {
      type: "brief", phase: "brief", title: "Periodic review: ScoreSafe",
      fields: [
        ["Tool", "ScoreSafe: AI fraud scoring for online-banking logins (live since 2021)"],
        ["Raised by", "Periodic review by risk tier (every 2 years)"],
        ["Model", "Trained in 2021; vendor says retraining is the client’s choice"],
        ["Threshold", "Alert threshold set by Fraud Operations in an admin screen"],
        ["Alerts", "Down 60% since 2023"],
        ["Contract", "Model ownership: vendor; tuning: client"]
      ],
      prompt: "Before the interview, flag anything you want to dig into. Pick up to three.", pick: 3,
      items: [
        { id: "2021", text: "Trained in 2021, never retrained", good: true, why: "Fraud has changed a lot since 2021: deepfakes, session hijacking, bots." },
        { id: "threshold", text: "Threshold set by Fraud Operations", good: true, why: "The team that handles alerts can reduce how many it gets." },
        { id: "down", text: "Alerts down 60%", good: true, why: "Less fraud, a changed threshold, or a model that no longer sees new attacks?" },
        { id: "contract", text: "Model owned by vendor; tuning by client", herring: true, why: "A useful contract detail, but the gap is in how tuning is controlled, not who owns the model." }
      ],
      next: "opening"
    },
    opening: {
      type: "talk", phase: "opening", dim: "risk",
      lines: [{ who: "kim", say: "It’s been great. My team used to drown in alerts; now it’s manageable.", mood: "open" }],
      prompt: "How do you open?",
      hints: { objective: "Why did alerts fall? Ask what changed, model or threshold.", sod: "The team that works alerts can set how many alerts there are." },
      choices: [
        { kind: "strong", text: "“What made alerts drop 60%: less fraud, a change to the threshold, or something else?”", rapport: 5, set: ["objective"],
          fact: "The threshold was raised three times since 2023 to cut false positives, by Fraud Operations, with no change approval.",
          reply: [{ who: "kim", say: "We raised the threshold a few times to cut false positives. Three times, I think.", mood: "neutral" }] },
        { kind: "adequate", text: "“How do analysts feel about it?”", rapport: 3,
          reply: [{ who: "kim", say: "Much happier.", mood: "open" }],
          coach: "Happier analysts can also mean fewer real alerts. Ask what changed." },
        { kind: "weak", text: "“Is the vendor still financially stable?”",
          reply: [{ who: "pete", say: "Very.", mood: "open" }],
          coach: "Off the main risk." },
        { kind: "counter", text: "“Five-year-old models are always stale.”", rapport: -15,
          reply: [{ who: "pete", say: "It’s still catching fraud.", mood: "defensive" }],
          coach: "Maybe. Ask what evidence shows it." }
      ],
      next: "demo"
    },
    demo: {
      type: "talk", phase: "walkthrough", dim: "evidence",
      lines: [
        { who: "pete", say: "The model scores device, location and behaviour at login.", mood: "neutral" },
        { who: "pete", say: "It was trained before deepfake voice calls and session-hijacking kits were common.", mood: "neutral",
          note: { id: "old", kind: "clue", label: "Trained before today’s common attacks" } },
        { who: "kim", say: "We raise the threshold in the admin screen when the queue gets too long.", mood: "neutral",
          note: { id: "queue", kind: "clue", label: "Threshold raised to manage the queue, not risk" } }
      ],
      prompt: "What do you ask?",
      hints: { evidence: "Run recent confirmed account takeovers through the model at today’s threshold." },
      choices: [
        { kind: "strong", text: "“At today’s threshold, how many of this year’s confirmed account takeovers would have alerted?”", set: ["clue"],
          fact: "Only 48% of this year’s confirmed takeovers would have alerted at today’s threshold, compared with 81% at the 2021 threshold.",
          reply: [{ who: "pete", say: "Let me run it… forty-eight percent. At the original threshold it would be eighty-one.", mood: "hesitant" }] },
        { kind: "adequate", text: "“Is the model still accurate?”", set: ["assurance"],
          reply: [{ who: "pete", say: "Its scores are as accurate as ever.", mood: "open" }],
          coach: "The scores may be fine. The threshold decides whether anyone sees them." },
        { kind: "weak", text: "“Can the dashboard show trends?”",
          reply: [{ who: "pete", say: "Yes.", mood: "open" }],
          coach: "Off the risk." }
      ],
      next: "sowhat"
    },
    sowhat: {
      type: "talk", phase: "probe", dim: "conseq", lines: [],
      prompt: "What do you ask next?",
      hints: { sowhat: "What did the missed takeovers cost?" },
      choices: [
        { kind: "strong", text: "“What did this year’s takeovers that didn’t alert cost us?”", set: ["sized"],
          fact: "Takeovers that didn’t alert cost about $2.1M this year, mostly reimbursed to customers.",
          reply: [{ who: "kim", say: "About two point one million, mostly refunds to customers.", mood: "hesitant" }] },
        { kind: "adequate", text: "“How many takeovers this year?”",
          reply: [{ who: "kim", say: "About 260 confirmed.", mood: "neutral" }],
          coach: "Put a cost on the ones it missed." },
        { kind: "weak", text: "“Should we switch vendors?”",
          reply: [{ who: "kim", say: "Maybe.", mood: "neutral" }],
          coach: "Premature. Find out what’s wrong first." }
      ],
      next: "evidence"
    },
    evidence: {
      type: "evidence", phase: "evidence", dim: "evidence", prompt: "Ask for two pieces of evidence before you decide.", pick: 2,
      items: [
        { id: "back", quality: "strong", label: "This year’s confirmed takeovers scored at old and current thresholds", doc: ["Alert at 2021 threshold: 81%", "Alert at today’s threshold: 48%", "Missed attacks: mostly session hijacking"], set: ["clue"] },
        { id: "log", quality: "strong", label: "Threshold change log", doc: ["Changes: 3 (2023, 2024, 2025)", "Changed by: Fraud Operations", "Approval: none; reason: “queue volume”"], set: ["clue"] },
        { id: "auc", quality: "adequate", label: "Model accuracy report", doc: ["Score accuracy stable", "Threshold impact: not reported"] },
        { id: "nps", quality: "weak", label: "Analyst survey", doc: ["“Much better workload”"] }
      ],
      next: "decision"
    },
    decision: {
      type: "decision", phase: "decision", prompt: "What’s your call on ScoreSafe?",
      conditions: [
        { id: "change", role: "right", text: "Threshold changes need approval outside Fraud Operations, with impact testing" },
        { id: "backtest", role: "right", text: "Back-test on recent confirmed fraud before any threshold change" },
        { id: "retrain", role: "right", text: "Retrain or recalibrate on recent attacks, with a schedule" },
        { id: "capacity", role: "right", text: "Fix queue capacity with staffing or triage, not the threshold" },
        { id: "monitor", role: "right", text: "Quarterly detection rate on confirmed fraud, reported to Fraud/Risk" },
        { id: "replace", role: "over", text: "Replace ScoreSafe now", why: "The scores are still useful. Threshold control and retraining fix most of it." },
        { id: "lower", role: "over", text: "Reset the threshold to 2021 immediately", why: "The queue would triple overnight. Change it with capacity, not in one jump." }
      ],
      weights: { change: 0.3, backtest: 0.2, retrain: 0.2, capacity: 0.15, monitor: 0.15 }
    }
  },
  endings: [
    { when: { decision: ["reject"] }, ending: "over" },
    { when: { condsAny: ["replace", "lower"] }, ending: "over" },
    { when: { decision: ["conditions", "escalate"], condsAll: ["change", "retrain"] }, ending: "caught" },
    { when: { decision: ["conditions", "escalate"], condsAny: ["change", "backtest", "retrain", "monitor"] }, ending: "partial" },
    { when: {}, ending: "missed" }
  ],
  outcomes: {
    caught: { kind: "right", title: "Caught by the review", jump: "Six months later", result: "Detection back above 80%", panels: [
      "The model is recalibrated on recent session-hijacking cases.",
      "The threshold is lowered in steps, with two extra analysts.",
      "Detection of confirmed takeovers returns to 83%.",
      "Threshold changes now need approval and a back-test."] },
    partial: { kind: "missed", title: "Partly fixed", jump: "A year later", result: "About $1.2M in losses", panels: [
      "Some of your controls are added.",
      "But the threshold or the model stays where it was.",
      "Takeovers keep slipping through: about $1.2M in a year.",
      "The next review finds the same problem, smaller."] },
    missed: { kind: "missed", title: "Found after the loss", jump: "A year later", result: "About $2.5M in losses", panels: [
      "The review closes with “working well, alerts down.”",
      "The queue grows, and the threshold is raised again.",
      "Takeovers cost about $2.5M the next year.",
      "A customer complaint to the regulator triggers an inquiry."] },
    over: { kind: "over", title: "Over-controlled", jump: "Three months later", result: "Queue overwhelmed", panels: [
      "The threshold resets, or a replacement starts.",
      "Alerts triple overnight; analysts clear them in bulk.",
      "Real takeovers are closed unread in the rush.",
      "The threshold is raised again within weeks."] }
  },
  turningPoints: [
    { when: { flags: ["assurance"], notFlags: ["clue"] }, text: "You asked whether the scores were accurate. The threshold decided whether anyone saw them." },
    { when: { decision: ["conditions", "escalate"], condsNone: ["change"] }, on: ["missed", "partial"], text: "Fraud Operations could still raise the threshold on its own to manage the queue." },
    { when: { decision: ["conditions", "escalate"], condsNone: ["retrain"] }, on: ["partial"], text: "The model was never retrained on today’s attacks." },
    { when: { decision: ["approve"] }, text: "You closed the review with no actions." },
    { when: { condsAny: ["replace", "lower"] }, text: "Your conditions overwhelmed the queue, and the threshold went back up." },
    { when: { decision: ["reject"] }, text: "Rejecting it left no scoring at all while a replacement was found." }
  ],
  debrief: {
    lead: { right: "This is the finding that would have been written after another year of losses. Your review found it first." },
    observation: {
      condition: "The alert threshold on a five-year-old fraud model was raised three times to manage queue volume; detection of account takeovers fell from 81% to 48%.",
      criteria: "Changes to fraud-control thresholds must be approved, tested for impact and monitored; models must be kept current.",
      cause: "The team that worked the alerts could raise the threshold alone with no approval or back-testing, and the model was never retrained on newer attacks.",
      effect: "About $2.1M in takeover losses this year, mostly refunded to customers.",
      rec: "Put threshold changes under approval with back-testing, retrain on recent attacks, fix capacity separately, and report detection quarterly."
    },
    writeUp: { options: [
      { text: "The alert team could raise the threshold alone, without approval or back-testing, and the model was never retrained.", right: true },
      { text: "Fraudsters developed new attacks." },
      { text: "The vendor’s model is outdated." }],
      why: "New attacks are normal, and an old model only matters if nobody retrains it. The gap was who could change the threshold, and that nobody checked the effect." },
    soWhat: ["The alert team controls the threshold", "Raised three times to shrink the queue", "Model never retrained on new attacks", "Detection falls from 81% to 48%", "About $2.1M in takeover losses"],
    ideal: [
      "Ask what made alerts drop: less fraud, or a threshold change?",
      "Back-test this year’s confirmed takeovers at today’s threshold.",
      "Size it: about $2.1M in missed takeovers.",
      "Ask for the back-test and the threshold change log.",
      "Require approved threshold changes, back-testing, retraining, capacity fixes and quarterly detection reports."
    ],
    takeaway: "When alerts fall, ask why before celebrating. A threshold controlled by the team that works the alerts will drift toward a shorter queue.",
    term: "Threshold governance"
  }
});
