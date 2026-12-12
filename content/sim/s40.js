/* Simulator scenario #40 — "Under new ownership" (alert-review vendor acquired; human reviewers replaced by AI).
   Type: risk present · Level: Advanced · Re-assessment. Company and vendor names are fictional. */
(window.SIM_SCENARIOS = window.SIM_SCENARIOS || []).push({
  id: "s40", num: 40, title: "Under new ownership", subtitle: "Alert-review vendor acquired; its human reviewers quietly replaced by AI",
  type: "risk", area: "vendors", situation: "reassess", level: "Advanced",
  tags: { bok: ["IV.B", "IV.C"], concerns: ["C3", "C5", "C6"], units: ["m13", "m14a"] },
  cast: [
    { id: "faye", name: "Faye", role: "Vendor Manager", tone: "c2" },
    { id: "gus", name: "Gus", role: "Service delivery lead, AlertWorks", tone: "c1" }
  ],
  intro: "AlertWorks reviews your low-priority fraud alerts under an outsourcing contract. It was acquired six months ago. The contract and SOC 2 look the same, but the monthly service report reads differently. The acquisition triggered a re-assessment. You have 30 minutes.",
  nodes: {
    brief: {
      type: "brief", phase: "brief", title: "Re-assessment: AlertWorks (change of control)",
      fields: [
        ["Service", "Review of low-priority card-fraud alerts (outsourced since 2022)"],
        ["Raised by", "Vendor acquired by a larger provider six months ago"],
        ["Contract", "Unchanged: “alerts reviewed by trained analysts”"],
        ["SOC 2", "Current, no exceptions"],
        ["Service report", "Alerts closed per day up 4x; average handling time down from 6 minutes to 20 seconds"],
        ["Volume", "About 30,000 alerts a month"]
      ],
      prompt: "Before the interview, flag anything you want to dig into. Pick up to three.", pick: 3,
      items: [
        { id: "speed", text: "Handling time from 6 minutes to 20 seconds", good: true, why: "No person reviews an alert in 20 seconds. Something has changed." },
        { id: "contract", text: "Contract says “trained analysts”", good: true, why: "Compare what the contract says with what’s actually happening." },
        { id: "soc2", text: "SOC 2 current, no exceptions", herring: true, why: "SOC 2 covers the vendor’s security controls, not whether people still do the work." },
        { id: "acq", text: "Acquired six months ago", good: true, why: "Ownership changes often bring cost cuts and new tools." }
      ],
      next: "opening"
    },
    opening: {
      type: "talk", phase: "opening", dim: "risk",
      lines: [{ who: "faye", say: "Everything’s green: contract, SOC 2, SLAs. Honestly, they’re faster than ever.", mood: "open" }],
      prompt: "How do you open?",
      hints: { objective: "Who or what reviews an alert today, compared with when you signed?" },
      choices: [
        { kind: "strong", text: "“Handling time fell from six minutes to twenty seconds. Who, or what, reviews an alert now?”", rapport: 5, set: ["objective"],
          fact: "Since the acquisition, an AI model closes low-scoring alerts automatically; people review only those it escalates.",
          reply: [{ who: "gus", say: "After the merger we introduced our parent’s AI triage. It closes low-scoring alerts automatically; analysts see the ones it escalates.", mood: "neutral" }] },
        { kind: "adequate", text: "“Are the SLAs being met?”", rapport: 3,
          reply: [{ who: "gus", say: "Every one, with room to spare.", mood: "open" }],
          coach: "SLAs measure speed. Ask how they got so fast." },
        { kind: "weak", text: "“Has the new parent changed prices?”",
          reply: [{ who: "gus", say: "Not yet.", mood: "neutral" }],
          coach: "Off the risk." },
        { kind: "counter", text: "“You’ve breached the contract.”", rapport: -15,
          reply: [{ who: "gus", say: "Our lawyers would disagree.", mood: "defensive" }],
          coach: "You may be right, but find out what happens first." }
      ],
      next: "demo"
    },
    demo: {
      type: "talk", phase: "walkthrough", dim: "evidence",
      lines: [
        { who: "gus", say: "About 85% of alerts are now closed by the AI as “no fraud.”", mood: "neutral",
          note: { id: "85", kind: "clue", label: "85% of alerts closed by AI with no person" } },
        { who: "gus", say: "The model was trained on our parent’s clients, mostly retailers.", mood: "neutral",
          note: { id: "trained", kind: "clue", label: "Model trained on other clients’ data" } }
      ],
      prompt: "What do you ask?",
      hints: { evidence: "Ask for a sample of AI-closed alerts that later turned out to be fraud." },
      choices: [
        { kind: "strong", text: "“Of the alerts the AI closed as ‘no fraud,’ how many later turned into confirmed fraud?”", set: ["clue"],
          fact: "About 1.8% of AI-closed alerts later became confirmed fraud, up from 0.4% under human review.",
          reply: [{ who: "gus", say: "We’d have to match them to chargebacks… about one point eight percent. Under human review it was about point four.", mood: "hesitant" }] },
        { kind: "adequate", text: "“Is the AI accurate?”", set: ["assurance"],
          reply: [{ who: "gus", say: "Very, on our parent’s portfolio.", mood: "open" }],
          coach: "On someone else’s portfolio. Ask what happened to your alerts." },
        { kind: "weak", text: "“Can we see the AI’s dashboard?”",
          reply: [{ who: "gus", say: "Sure.", mood: "open" }],
          coach: "Off the risk." }
      ],
      next: "sowhat"
    },
    sowhat: {
      type: "talk", phase: "probe", dim: "conseq", lines: [],
      prompt: "What do you ask next?",
      hints: { sowhat: "What do the extra missed frauds cost each month?" },
      choices: [
        { kind: "strong", text: "“What’s the extra fraud from those misses, per month?”", set: ["sized"],
          fact: "About 350 extra confirmed frauds a month at an average of $600, around $210,000 a month.",
          reply: [{ who: "faye", say: "About 350 extra frauds a month at six hundred each. Over two hundred thousand a month.", mood: "hesitant" }] },
        { kind: "adequate", text: "“Did we agree to this change?”",
          reply: [{ who: "faye", say: "Nobody asked us.", mood: "hesitant" }],
          coach: "Important for the contract. Size the impact too." },
        { kind: "weak", text: "“Is the new parent stable?”",
          reply: [{ who: "gus", say: "Very.", mood: "open" }],
          coach: "Off the risk." }
      ],
      next: "evidence"
    },
    evidence: {
      type: "evidence", phase: "evidence", dim: "evidence", prompt: "Ask for two pieces of evidence before you decide.", pick: 2,
      items: [
        { id: "match", quality: "strong", label: "AI-closed alerts matched to later chargebacks", doc: ["AI-closed alerts: 25,500 a month", "Later confirmed fraud: 1.8%", "Under human review (2023): 0.4%"], set: ["clue"] },
        { id: "contract", quality: "strong", label: "Contract service description and change clause", doc: ["“Alerts reviewed by trained analysts”", "Material service changes: notice required"], set: ["clue"] },
        { id: "soc2", quality: "adequate", label: "SOC 2 report", doc: ["No exceptions", "Service method: not in scope"] },
        { id: "sla", quality: "weak", label: "SLA report", doc: ["All SLAs met"] }
      ],
      next: "decision"
    },
    decision: {
      type: "decision", phase: "decision", prompt: "What’s your call on AlertWorks?",
      conditions: [
        { id: "restore", role: "right", text: "Restore human review for agreed alert types, or bring them in-house" },
        { id: "notice", role: "right", text: "Enforce the notice clause; require approval for any AI in the service" },
        { id: "measure", role: "right", text: "Monthly miss rate: closed alerts matched to later fraud" },
        { id: "test", role: "right", text: "If AI triage continues, test it on your alerts and set a miss-rate limit" },
        { id: "lookback", role: "right", text: "Review six months of AI-closed alerts on the highest-risk segments" },
        { id: "terminate", role: "over", text: "Terminate the contract immediately", why: "That leaves 30,000 alerts a month with nobody reviewing them." },
        { id: "price", role: "nice", text: "Renegotiate price to reflect the change" }
      ],
      weights: { restore: 0.25, notice: 0.2, measure: 0.2, test: 0.15, lookback: 0.2 }
    }
  },
  decisionRights: {
    escalate: "optional",
    note: "Either was reasonable. A material, unapproved change by an outsourced provider often goes to the vendor-risk committee; your conditions are the remedy either way.",
    escalatePanel: "The vendor-risk committee takes it up the following week, adopts your conditions and formally notifies AlertWorks."
  },
  endings: [
    { when: { decision: ["reject"] }, ending: "over" },
    { when: { condsAny: ["terminate"] }, ending: "over" },
    { when: { decision: ["conditions", "escalate"], condsAll: ["measure"], condsAny: ["restore", "test"] }, ending: "caught" },
    { when: { decision: ["conditions", "escalate"], condsAny: ["restore", "notice", "measure", "test"] }, ending: "partial" },
    { when: {}, ending: "missed" }
  ],
  outcomes: {
    caught: { kind: "right", title: "Caught by the re-assessment", jump: "Three months later", result: "Miss rate back to 0.5%", panels: [
      "Human review returns for the riskiest alert types.",
      "AI triage stays on the rest, under a miss-rate limit.",
      "The monthly measure shows misses back to 0.5%.",
      "The contract now requires approval for AI in the service."] },
    partial: { kind: "missed", title: "Partly fixed", jump: "Six months later", result: "About $700,000 in extra fraud", panels: [
      "Some controls are added, but misses aren’t measured, or review isn’t restored.",
      "The miss rate stays high for months.",
      "About $700,000 in extra fraud.",
      "The next re-assessment finds the same gap."] },
    missed: { kind: "missed", title: "Found after the loss", jump: "A year later", result: "About $2.5M in extra fraud", panels: [
      "The re-assessment closes: “contract and SOC 2 unchanged.”",
      "AI triage keeps closing 85% of alerts.",
      "About $2.5M in extra fraud over a year.",
      "A chargeback analysis finally shows the pattern."] },
    over: { kind: "over", title: "Over-controlled", jump: "Two months later", result: "No one reviewing alerts", panels: [
      "The contract is terminated.",
      "There’s no replacement for 30,000 alerts a month.",
      "In-house analysts clear them in bulk.",
      "Fraud losses rise further."] }
  },
  turningPoints: [
    { when: { flags: ["assurance"], notFlags: ["clue"] }, text: "You accepted accuracy on another company’s portfolio instead of checking your own misses." },
    { when: { decision: ["conditions", "escalate"], condsNone: ["measure"] }, on: ["missed", "partial"], text: "Nobody measured how many closed alerts turned into fraud." },
    { when: { decision: ["approve"] }, text: "You accepted “contract and SOC 2 unchanged.”" },
    { when: { condsAny: ["terminate"] }, text: "Terminating left nobody reviewing alerts." },
    { when: { decision: ["reject"] }, text: "Rejecting the vendor left nobody reviewing alerts." }
  ],
  debrief: {
    lead: { right: "This is the finding that would have been written a year later. Your re-assessment found it first." },
    observation: {
      condition: "After an acquisition, an outsourced alert-review provider replaced human analysts with AI triage, and missed fraud rose from 0.4% to 1.8% of closed alerts.",
      criteria: "Outsourced services must be delivered as contracted, and material changes must be notified and approved.",
      cause: "The re-assessment relied on an unchanged contract and SOC 2, which don’t show how the service is actually delivered. The change was visible only in the service report.",
      effect: "About $2.5M in extra fraud over a year.",
      rec: "Restore human review where needed, enforce notice terms, measure misses monthly, test any AI triage on your alerts, and look back over six months."
    },
    writeUp: { options: [
      { text: "The review relied on an unchanged contract and SOC 2, which don’t show how the service was actually delivered.", right: true },
      { text: "The new owner cut costs." },
      { text: "The AI triage model was poor." }],
      why: "Cost cuts are the motive, and the model may be fine for other clients. The gap was checking paperwork instead of performance." },
    soWhat: ["The vendor is acquired", "Human reviewers replaced by AI", "Contract and SOC 2 look unchanged", "85% of alerts closed automatically", "About $2.5M in extra fraud"],
    ideal: [
      "Ask who or what reviews an alert now, given the 20-second handling time.",
      "Ask how many AI-closed alerts later became fraud.",
      "Size it: about $210,000 a month in extra fraud.",
      "Ask for closed alerts matched to chargebacks and the contract terms.",
      "Restore review where needed, enforce notice, measure misses, test the AI and look back."
    ],
    takeaway: "Paperwork can stay the same while the service changes underneath. In a re-assessment, look at performance, not just the contract.",
    term: "Change of control (vendor)"
  }
});
