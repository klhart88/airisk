/* Simulator scenario #23 — "Nine months in" (AI transaction monitoring after go-live).
   Type: risk present · Level: Intermediate · Re-assessment. Company and vendor names are fictional. */
(window.SIM_SCENARIOS = window.SIM_SCENARIOS || []).push({
  id: "s23", num: 23, title: "Nine months in", subtitle: "AI transaction monitoring, nine months after go-live",
  type: "risk", area: "lifecycle", situation: "reassess", level: "Intermediate",
  tags: { bok: ["IV.C"], concerns: ["C5", "C6"], units: ["m14a", "m14b"] },
  cast: [
    { id: "leo", name: "Leo", role: "AML Operations Manager", tone: "c2" },
    { id: "ines", name: "Ines", role: "Model specialist, WatchTower AI", tone: "c1" }
  ],
  intro: "WatchTower AI went live nine months ago to monitor transactions for money laundering and fraud. It’s due a scheduled review. Leo says “it’s been quiet.” You have 30 minutes.",
  nodes: {
    brief: {
      type: "brief", phase: "brief", title: "Scheduled review: WatchTower AI",
      fields: [
        ["Tool", "WatchTower AI: transaction monitoring (live since March)"],
        ["Raised by", "Scheduled 9-month review"],
        ["Original approval", "Approved with a 60-day review, which didn’t happen"],
        ["Alerts", "Down 35% since go-live"],
        ["Model", "Vendor updates the model quarterly"],
        ["Owner", "AML Operations (alerts); nobody named for model performance"]
      ],
      prompt: "Before the interview, flag anything you want to dig into. Pick up to three.", pick: 3,
      items: [
        { id: "down", text: "Alerts down 35%", good: true, why: "Fewer alerts can mean less crime, or a model that’s stopped seeing it." },
        { id: "owner", text: "Nobody named for model performance", good: true, why: "If nobody owns it, nobody is checking it." },
        { id: "updates", text: "Quarterly vendor model updates", good: true, why: "Three changes since go-live. Were any reviewed?" },
        { id: "missed", text: "The 60-day review didn’t happen", good: true, why: "An approval condition that was never done." }
      ],
      next: "opening"
    },
    opening: {
      type: "talk", phase: "opening", dim: "risk",
      lines: [{ who: "leo", say: "It’s been quiet. Fewer alerts, fewer false positives. Everyone’s happy.", mood: "open" }],
      prompt: "How do you open?",
      hints: { notice: "Quiet can be good news or a blind spot. What would tell them apart?", objective: "What evidence shows detection is still working?" },
      choices: [
        { kind: "strong", text: "“How do we know fewer alerts means less crime, and not a model that’s stopped catching it?”", rapport: 5, set: ["objective"],
          fact: "Nobody has measured detection since go-live. The drop in alerts hasn’t been investigated.",
          reply: [{ who: "leo", say: "Honestly, we haven’t checked. We assumed it was getting better.", mood: "hesitant" }] },
        { kind: "adequate", text: "“What’s the false-positive rate now?”", rapport: 3,
          reply: [{ who: "leo", say: "Down from 96% to 90%.", mood: "open" }],
          coach: "Fewer false alarms is good, but what about true ones?" },
        { kind: "weak", text: "“How do analysts like the new screens?”",
          reply: [{ who: "leo", say: "Much better.", mood: "open" }],
          coach: "Off the risk." },
        { kind: "counter", text: "“Why wasn’t the 60-day review done?”", rapport: -15,
          reply: [{ who: "leo", say: "Because we were running the operation.", mood: "defensive" }],
          coach: "Fair question, wrong moment. Find out what’s happening now first." }
      ],
      next: "demo"
    },
    demo: {
      type: "talk", phase: "walkthrough", dim: "evidence",
      lines: [
        { who: "ines", say: "The model was updated in June and September with new features.", mood: "neutral",
          note: { id: "updates", kind: "clue", label: "Two model updates; neither reviewed by the bank" } },
        { who: "ines", say: "After June, alerts on cash deposits dropped by half.", mood: "neutral",
          note: { id: "cash", kind: "clue", label: "Cash-deposit alerts halved after an update" } },
        { who: "leo", say: "We just thought the cash fraud had moved elsewhere.", mood: "neutral" }
      ],
      prompt: "What do you ask?",
      hints: { evidence: "Run known cases through the current model: does it still catch them?" },
      choices: [
        { kind: "strong", text: "“If we ran last year’s confirmed cases through today’s model, how many would it still flag?”", set: ["clue"],
          fact: "Run on last year’s confirmed cases, today’s model flags 61%, down from 88% at go-live; most misses are structured cash deposits.",
          reply: [{ who: "ines", say: "We can run it now… Sixty-one percent, down from eighty-eight. Most of the misses are structured cash.", mood: "hesitant" }] },
        { kind: "adequate", text: "“Did the vendor test the updates?”", set: ["assurance"],
          reply: [{ who: "ines", say: "Yes, on our pooled data.", mood: "open" }],
          coach: "Tested on someone else’s data, not yours. Ask how it does on your known cases." },
        { kind: "weak", text: "“What’s new in the next update?”",
          reply: [{ who: "ines", say: "Better explanations.", mood: "open" }],
          coach: "Off the risk." }
      ],
      next: "sowhat"
    },
    sowhat: {
      type: "talk", phase: "probe", dim: "conseq", lines: [],
      prompt: "What do you ask next?",
      hints: { sowhat: "What does a monitoring gap mean for the bank’s obligations, not just losses?" },
      choices: [
        { kind: "strong", text: "“What’s our exposure if structured cash went unflagged for six months?”", set: ["sized"],
          fact: "Unflagged structuring means missed suspicious-activity reports, a regulatory breach with possible fines and a look-back exercise.",
          reply: [{ who: "leo", say: "Missed suspicious-activity reports. That’s a regulatory breach, and probably a look-back across six months.", mood: "hesitant" }] },
        { kind: "adequate", text: "“How much cash do we take?”",
          reply: [{ who: "leo", say: "About $400M a month in branches.", mood: "neutral" }],
          coach: "Large. The bigger exposure is regulatory." },
        { kind: "weak", text: "“Can we get more dashboards?”",
          reply: [{ who: "ines", say: "Sure.", mood: "open" }],
          coach: "Off the risk." }
      ],
      next: "evidence"
    },
    evidence: {
      type: "evidence", phase: "evidence", dim: "evidence", prompt: "Ask for two pieces of evidence before you decide.", pick: 2,
      items: [
        { id: "backtest", quality: "strong", label: "Back-test of today’s model on last year’s confirmed cases", doc: ["Detection at go-live: 88%", "Detection today: 61%", "Largest drop: structured cash deposits"], set: ["clue"] },
        { id: "changes", quality: "strong", label: "Model change log and the bank’s sign-offs", doc: ["Updates: June, September", "Bank review before deployment: none", "Performance owner: not assigned"], set: ["clue"] },
        { id: "vendor", quality: "adequate", label: "Vendor’s update test summary", doc: ["Tested on consortium data", "Your portfolio: not tested separately"] },
        { id: "survey", quality: "weak", label: "Analyst satisfaction survey", doc: ["“Fewer pointless alerts”"] }
      ],
      next: "decision"
    },
    decision: {
      type: "decision", phase: "decision", prompt: "What’s your call on WatchTower AI?",
      conditions: [
        { id: "owner", role: "right", text: "Name an owner for model performance, with monthly detection measures" },
        { id: "approve", role: "right", text: "Every vendor update is back-tested on your cases before it goes live" },
        { id: "lookback", role: "right", text: "Look back over the last six months for missed structuring" },
        { id: "fix", role: "right", text: "Restore cash-structuring detection (rules or retraining) now" },
        { id: "drift", role: "right", text: "Alerts on sudden drops in alert volume by typology" },
        { id: "switch", role: "over", text: "Switch back to the old rules system", why: "The model can be fixed and governed. Going back loses the gains on false positives." },
        { id: "ui", role: "nice", text: "Review analyst screens" }
      ],
      weights: { owner: 0.25, approve: 0.25, lookback: 0.2, fix: 0.15, drift: 0.15 }
    }
  },
  decisionRights: {
    escalate: "optional",
    note: "Either was reasonable. A possible gap in suspicious-activity reporting usually goes to the compliance committee as well; the fixes themselves are within your authority to require.",
    escalatePanel: "The compliance committee takes the look-back under its own oversight the following week."
  },
  endings: [
    { when: { decision: ["reject"] }, ending: "over" },
    { when: { condsAny: ["switch"] }, ending: "over" },
    { when: { decision: ["conditions", "escalate"], condsAll: ["owner", "approve", "lookback"] }, ending: "caught" },
    { when: { decision: ["conditions", "escalate"], condsAny: ["owner", "approve", "lookback", "fix"] }, ending: "partial" },
    { when: {}, ending: "missed" }
  ],
  outcomes: {
    caught: { kind: "right", title: "Caught by the review", jump: "Four months later", result: "Gap closed and self-reported", panels: [
      "The look-back finds 140 missed structuring cases.",
      "Reports are filed late, and the bank self-reports to its regulator.",
      "Every model update is now back-tested before it goes live.",
      "The regulator notes the bank found and fixed it itself."] },
    partial: { kind: "missed", title: "Fixed forward, not back", jump: "A year later", result: "Regulator finds the gap", panels: [
      "Some controls are added going forward.",
      "But past gaps aren’t reviewed, or updates still go live untested.",
      "A regulatory exam finds missed reports from the spring.",
      "The bank is fined for the gap it partly knew about."] },
    missed: { kind: "missed", title: "Found by the regulator", jump: "A year later", result: "Fine and a mandated look-back", panels: [
      "The review closes with “working well, alerts down.”",
      "Detection of structured cash keeps falling.",
      "A regulatory exam finds hundreds of missed reports.",
      "The bank faces a fine and a costly look-back under supervision."] },
    over: { kind: "over", title: "Over-controlled", jump: "Six months later", result: "Old problems back", panels: [
      "The bank switches back to the old rules.",
      "False positives return to 96%, and backlogs grow.",
      "Analysts clear alerts in bulk to keep up.",
      "Real cases are closed unread."] }
  },
  turningPoints: [
    { when: { flags: ["assurance"], notFlags: ["clue"] }, text: "You accepted the vendor’s tests on pooled data instead of testing on your own cases." },
    { when: { decision: ["conditions", "escalate"], condsNone: ["owner"] }, on: ["missed", "partial"], text: "Nobody was named to own the model’s performance." },
    { when: { decision: ["conditions", "escalate"], condsNone: ["lookback"] }, on: ["partial"], text: "The gap was fixed going forward, but nobody looked back." },
    { when: { decision: ["approve"] }, text: "You closed the review with no actions." },
    { when: { condsAny: ["switch"] }, text: "Switching back brought back the problems the model solved." },
    { when: { decision: ["reject"] }, text: "Rejecting the tool brought back the problems it solved." }
  ],
  debrief: {
    lead: { right: "This is the finding a regulator would have written. Your re-assessment found it first." },
    observation: {
      condition: "Detection of structured cash deposits fell from 88% to 61% after unreviewed vendor model updates, and the drop went unnoticed for six months.",
      criteria: "Models used for financial-crime monitoring must have an owner, ongoing performance monitoring and change control.",
      cause: "No one owned model performance, the 60-day review never happened, and vendor updates went live without back-testing on the bank’s own cases.",
      effect: "Missed suspicious-activity reports, regulatory breach and a look-back exercise.",
      rec: "Name an owner, back-test every update on your cases, look back over the gap, restore detection and alert on sudden drops."
    },
    writeUp: { options: [
      { text: "Nobody owned model performance, and vendor updates went live without back-testing on our cases.", right: true },
      { text: "The vendor’s update was faulty." },
      { text: "Criminals changed their methods." }],
      why: "Updates and changing tactics are normal. The gap was that nobody was watching whether the model still worked." },
    soWhat: ["No owner for model performance", "Vendor updates go live untested", "Cash detection quietly halves", "“Fewer alerts” looks like good news", "Missed reports and a regulator asking why"],
    ideal: [
      "Open by asking how they know fewer alerts means less crime.",
      "Run last year’s confirmed cases through today’s model.",
      "Size it: missed suspicious-activity reports are a regulatory breach.",
      "Ask for the back-test and the model change log.",
      "Require an owner, update back-testing, a look-back, restored detection and alerts on sudden drops."
    ],
    takeaway: "A quiet model isn’t proof of a working one. After go-live, someone has to own the measures, and every update needs testing on your own data.",
    term: "Ongoing monitoring (model performance)"
  }
});
