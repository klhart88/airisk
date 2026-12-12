/* Simulator scenario #43 — "End of support" (claims system whose vendor ends support before replacement goes live).
   Type: acknowledged risk · Level: Intermediate · Re-assessment · Escalation required. Names are fictional. */
(window.SIM_SCENARIOS = window.SIM_SCENARIOS || []).push({
  id: "s43", num: 43, title: "End of support", subtitle: "Claims system with AI fraud flags runs past its vendor’s end of support",
  type: "ack", area: "lifecycle", situation: "reassess", level: "Intermediate",
  tags: { bok: ["IV.C"], concerns: ["C5", "C6"], units: ["m14a", "m14b"] },
  cast: [
    { id: "hugh", name: "Hugh", role: "Claims Systems Owner", tone: "c2" },
    { id: "ken", name: "Ken", role: "IT Security", tone: "c4" }
  ],
  intro: "ClaimsPro, your claims system with built-in AI fraud flags, loses vendor support in two months. Its replacement goes live in 20 months and can’t be sped up. Running unsupported software on a financial system needs a risk-committee exception. You have 30 minutes.",
  nodes: {
    brief: {
      type: "brief", phase: "brief", title: "Re-assessment: ClaimsPro end of support",
      fields: [
        ["System", "ClaimsPro claims platform with AI fraud flags (approved 2015)"],
        ["Raised by", "Vendor end of support in 2 months"],
        ["Gap", "18 months unsupported before the replacement goes live"],
        ["After support ends", "No security patches; AI fraud model frozen, no updates"],
        ["Payouts", "About $140M a year in claims"],
        ["Standard", "Unsupported software on financial systems needs a risk-committee exception"]
      ],
      prompt: "Before the interview, flag anything you want to dig into. Pick up to three.", pick: 3,
      items: [
        { id: "frozen", text: "AI fraud model frozen for 18 months", good: true, why: "Fraud patterns move; a frozen model will slowly miss more." },
        { id: "patches", text: "No security patches", good: true, why: "Attackers target unsupported systems, especially ones that pay money." },
        { id: "standard", text: "Exception needs the risk committee", good: true, why: "That decides who accepts it." },
        { id: "payouts", text: "$140M a year in payouts", why: "The scale of what’s at stake." }
      ],
      next: "opening"
    },
    opening: {
      type: "talk", phase: "opening", dim: "risk",
      lines: [{ who: "hugh", say: "We can’t move faster on the replacement. I need a sign-off to keep running.", mood: "open" }],
      prompt: "How do you open?",
      hints: { objective: "Two risks: security without patches, and fraud detection without model updates. Ask about both." },
      choices: [
        { kind: "strong", text: "“Two things worry me: no security patches, and a fraud model that won’t be updated. What can we do about each for 18 months?”", rapport: 5, set: ["objective"],
          fact: "Security can be reduced by isolating the system; fraud detection can be supplemented with rules and extra review on higher-value claims.",
          reply: [
            { who: "ken", say: "We can isolate it: only the claims team’s network, no internet, strict access.", mood: "neutral" },
            { who: "hugh", say: "And we could add our own rules on payouts while the model’s frozen.", mood: "open" }
          ] },
        { kind: "adequate", text: "“Why can’t the replacement go faster?”", rapport: 3,
          reply: [{ who: "hugh", say: "Data migration. It’s already the fastest plan.", mood: "neutral" }],
          coach: "Accept the constraint and work within it." },
        { kind: "weak", text: "“Can the vendor extend support?”",
          reply: [{ who: "hugh", say: "We asked. They won’t.", mood: "neutral" }],
          coach: "Already tried. Move to what you can control." },
        { kind: "counter", text: "“Unsupported software is unacceptable.”", rapport: -15,
          reply: [{ who: "hugh", say: "Then what? Stop paying claims?", mood: "defensive" }],
          coach: "There’s no alternative. Help shrink the risk." }
      ],
      next: "demo"
    },
    demo: {
      type: "talk", phase: "walkthrough", dim: "evidence",
      lines: [
        { who: "ken", say: "The biggest risk is someone getting in and changing payment details on claims.", mood: "neutral",
          note: { id: "intrusion", kind: "clue", label: "Intrusion could change claim payment details" } },
        { who: "hugh", say: "The model’s catch rate has dropped a little each year even with updates.", mood: "neutral",
          note: { id: "decay", kind: "clue", label: "Model performance already declining" } }
      ],
      prompt: "What do you ask?",
      hints: { better: "What compensating checks would catch what the frozen model and missing patches let through?" },
      choices: [
        { kind: "strong", text: "“If we isolated the system, added payout rules, and reconciled payment details to policy records daily, what’s left?”", set: ["weakspot"],
          fact: "With isolation, extra rules and daily reconciliation, the main remaining risk is slower detection of new fraud patterns.",
          reply: [{ who: "ken", say: "Mostly that new fraud patterns would be picked up more slowly. The rest is well covered.", mood: "neutral" }] },
        { kind: "adequate", text: "“Has it ever been breached?”", set: ["claim"],
          reply: [{ who: "ken", say: "No.", mood: "neutral" }],
          coach: "With patches, no. Without them, the odds change. Ask what compensates." },
        { kind: "weak", text: "“What does the replacement do better?”",
          reply: [{ who: "hugh", say: "Everything.", mood: "open" }],
          coach: "Off the 18-month risk." }
      ],
      next: "size"
    },
    size: {
      type: "talk", phase: "probe", dim: "conseq", lines: [],
      prompt: "How big is the leftover risk?",
      hints: { sowhat: "What might slower detection cost over 18 months?" },
      choices: [
        { kind: "strong", text: "“What might slower detection of new fraud cost over 18 months, with the extra rules in place?”", set: ["sized"],
          fact: "Claims Analytics estimates about $600K in extra fraud over 18 months with the extra rules, against $140M a year in payouts.",
          reply: [{ who: "hugh", say: "Claims Analytics estimates about six hundred thousand over the period, with the extra rules.", mood: "neutral" }] },
        { kind: "adequate", text: "“How much fraud do we catch today?”",
          reply: [{ who: "hugh", say: "About $9M a year.", mood: "neutral" }],
          coach: "Useful. Size the extra loss from freezing it." },
        { kind: "weak", text: "“Let’s skip the numbers.”",
          reply: [{ who: "hugh", say: "OK.", mood: "open" }],
          coach: "The committee will want them." }
      ],
      next: "owner"
    },
    owner: {
      type: "talk", phase: "probe", dim: "risk", lines: [],
      prompt: "Who should accept what’s left?",
      hints: { better: "The standard names who can grant this exception." },
      choices: [
        { kind: "strong", text: "“Hugh, will you sponsor an exception to the risk committee, with these controls and an expiry at the replacement date?”", set: ["owner"],
          reply: [{ who: "hugh", say: "Yes. It’s my system and my risk to carry.", mood: "open" }] },
        { kind: "adequate", text: "“I can sign this off with conditions.”", set: ["self"],
          reply: [{ who: "hugh", say: "Thanks.", mood: "open" }],
          coach: "The standard reserves this for the risk committee." },
        { kind: "weak", text: "“Let’s keep running and revisit if something happens.”", set: ["noowner"],
          reply: [{ who: "hugh", say: "Fine.", mood: "open" }],
          coach: "No owner, no expiry, no record." }
      ],
      next: "evidence"
    },
    evidence: {
      type: "evidence", phase: "evidence", dim: "evidence", prompt: "Ask for two pieces of evidence before you decide.", pick: 2,
      items: [
        { id: "isolation", quality: "strong", label: "Network isolation design", doc: ["Access: claims network segment only", "Internet access: none", "Admin access: 4 named people with MFA"], set: ["weakspot"] },
        { id: "estimate", quality: "strong", label: "Claims Analytics fraud estimate", doc: ["Model frozen, no extra rules: about $1.4M over 18 months", "With extra payout rules: about $600K"], set: ["weakspot"] },
        { id: "plan", quality: "adequate", label: "Replacement project plan", doc: ["Go-live in 20 months"] },
        { id: "letter", quality: "weak", label: "Vendor end-of-support letter", doc: ["“We thank you for your partnership.”"] }
      ],
      next: "decision"
    },
    decision: {
      type: "decision", phase: "decision", prompt: "What’s your call on running ClaimsPro unsupported?",
      conditions: [
        { id: "isolate", role: "right", text: "Isolate the system: claims network only, no internet, named admins with MFA" },
        { id: "rules", role: "right", text: "Extra payout rules and review of higher-value claims while the model is frozen" },
        { id: "recon", role: "right", text: "Daily reconciliation of claim payment details against policy records" },
        { id: "accept", role: "right", text: "Written exception sponsored by the Claims Systems Owner" },
        { id: "expiry", role: "right", text: "Exception expires at replacement go-live, reviewed every 6 months" },
        { id: "stop", role: "over", text: "Stop using the AI fraud flags entirely", why: "A frozen model still catches most fraud. Supplement it." },
        { id: "manual", role: "over", text: "Review every claim manually until replacement", why: "That would stall $140M a year in payouts. Target higher-value claims." }
      ],
      weights: { isolate: 0.2, rules: 0.15, recon: 0.15, accept: 0.3, expiry: 0.2 }
    }
  },
  decisionRights: {
    escalate: "required",
    note: "This needed the risk committee. The standard reserves exceptions for unsupported software on financial systems for the committee. Hugh sponsors it, and your conditions make the case.",
    escalatePanel: "The risk committee meets the following week and grants the exception until the replacement date, with six-monthly reviews."
  },
  endings: [
    { when: { decision: ["reject"] }, ending: "over" },
    { when: { condsAny: ["stop", "manual"] }, ending: "over" },
    { when: { decision: ["escalate"], condsAll: ["isolate", "accept", "expiry"] }, ending: "documented" },
    { when: { decision: ["conditions"], condsAll: ["isolate", "accept", "expiry"] }, ending: "authority" },
    { when: {}, ending: "silent" }
  ],
  outcomes: {
    documented: { kind: "right", title: "Accepted and documented", jump: "Twenty months later", result: "Bridged safely to the new system", panels: [
      "ClaimsPro runs isolated, with extra payout rules.",
      "An intrusion attempt through a partner network is blocked by the isolation.",
      "Extra fraud stays near the $600K estimate.",
      "The replacement goes live; the exception closes on schedule."] },
    authority: { kind: "missed", title: "Accepted above your authority", jump: "Six months later", result: "Audit finding on the approval", panels: [
      "The controls are in place and working.",
      "Internal audit reviews unsupported-software exceptions.",
      "This one was granted by Fraud/Risk, not the risk committee.",
      "The controls were right; the approval wasn’t valid."] },
    silent: { kind: "missed", title: "Accepted silently", jump: "Ten months later", result: "About $900,000 in redirected claim payments", panels: [
      "ClaimsPro keeps running as before, unpatched and connected.",
      "Attackers exploit a known flaw and change payment details on claims.",
      "About $900,000 in claim payments is redirected.",
      "There’s no exception on record and no reconciliation that would have caught it."] },
    over: { kind: "over", title: "Over-controlled", jump: "Three months later", result: "Payouts stalled", panels: [
      "Manual review of every claim, or no fraud flags at all.",
      "Payouts slow to a crawl, or fraud rises sharply.",
      "Complaints reach the regulator.",
      "The controls are reversed in a hurry."] }
  },
  turningPoints: [
    { when: { notFlags: ["weakspot"] }, text: "You didn’t pin down what would compensate for missing patches and model updates." },
    { when: { flags: ["self"] }, on: ["authority"], text: "The standard reserves this exception for the risk committee." },
    { when: {}, on: ["authority"], text: "Only the risk committee can grant an unsupported-software exception on a financial system." },
    { when: { decision: ["conditions", "escalate"], condsNone: ["isolate"] }, on: ["silent"], text: "The unsupported system stayed connected and exposed." },
    { when: { decision: ["conditions", "escalate"], condsNone: ["expiry"] }, on: ["silent"], text: "The exception had no expiry or review." },
    { when: { decision: ["approve"] }, text: "You let it run with no exception and no controls." },
    { when: { condsAny: ["stop", "manual"] }, text: "Your conditions stalled payouts or removed fraud detection." },
    { when: { decision: ["reject"] }, text: "Rejecting it left no way to pay claims." }
  ],
  debrief: {
    lead: { right: "There was no hidden gap. The risk was known and unavoidable; the skill was shrinking it, putting an end date on it and getting it to the right body." },
    record: {
      title: "Risk acceptance record (unsupported software)",
      rows: [
        ["Risk", "", "ClaimsPro runs 18 months without security patches or fraud-model updates."],
        ["Size", "expected loss", "About $600K in extra fraud over 18 months with extra rules (about $1.4M without), on $140M a year in payouts."],
        ["Compensating controls", "", "Network isolation, named admins with MFA, extra payout rules, review of higher-value claims, daily payment-detail reconciliation."],
        ["Accepted by", "owner and authority", "The risk committee, sponsored by the Claims Systems Owner, as the standard requires.", true],
        ["Trigger", "", "Any intrusion attempt, reconciliation failure or fraud above the estimate reopens the decision."],
        ["Expiry", "", "Replacement go-live, with reviews every six months."]
      ]
    },
    writeUp: { prompt: "Who belongs in “Accepted by” (the owner and authority)?", options: [
      { text: "The risk committee, sponsored by the Claims Systems Owner", right: true },
      { text: "The Claims Systems Owner alone" },
      { text: "IT Security, because it designed the isolation" }],
      why: "The standard reserves this exception for the committee. Hugh sponsors it as owner; IT Security and Fraud/Risk design and monitor the controls." },
    soWhatTone: "good",
    soWhat: ["18 months with no patches or model updates", "Isolation, rules and reconciliation shrink it", "About $600K in extra fraud expected", "The standard reserves this for the committee", "Committee accepts it, with an expiry"],
    ideal: [
      "Ask what can be done about missing patches and the frozen model, separately.",
      "Find the compensating controls: isolation, payout rules, reconciliation.",
      "Size it: about $600K in extra fraud over 18 months.",
      "Ask Hugh to sponsor an exception to the committee with an expiry.",
      "Recommend to the committee with isolation, rules, reconciliation, the written exception and the expiry."
    ],
    takeaway: "Some risks can’t be avoided, only bridged. Shrink them, set an end date, and make sure the right body signs for the gap.",
    term: "End of support (bridging risk)"
  }
});
