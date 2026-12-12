/* Simulator scenario #35 — "Can't log that" (AI agent on a legacy system that can't log at the source).
   Type: acknowledged risk · Level: Advanced · Escalation required. Company and vendor names are fictional. */
(window.SIM_SCENARIOS = window.SIM_SCENARIOS || []).push({
  id: "s35", num: 35, title: "Can’t log that", subtitle: "AI agent on a legacy system that can’t keep its own logs",
  type: "ack", area: "access", level: "Advanced",
  tags: { bok: ["IV.C"], concerns: ["C6", "C7"], units: ["m14a", "m14b"] },
  cast: [
    { id: "walt", name: "Walt", role: "Head of Policy Administration", tone: "c2" },
    { id: "zara", name: "Zara", role: "Integration architect", tone: "c1" }
  ],
  intro: "Policy Administration wants an AI agent to process address and beneficiary updates on a 30-year-old policy system. The system can’t record who changed what; only the middleware can. Replacement is two years away. Logging standards say gaps like this need a risk-committee exception. You have 30 minutes.",
  nodes: {
    brief: {
      type: "brief", phase: "brief", title: "Intake request #2449",
      fields: [
        ["Tool", "AI agent for policy changes on the legacy policy system"],
        ["Requested by", "Walt, Head of Policy Administration"],
        ["Business case", "Clears a 6-week backlog of policy changes; 9 staff redeployed"],
        ["Changes", "Addresses and beneficiary details on life policies"],
        ["Logging", "Legacy system can’t log changes; middleware logs agent actions only"],
        ["Standard", "Logging gaps on financial records need a risk-committee exception"]
      ],
      prompt: "Before the interview, flag anything you want to dig into. Pick up to three.", pick: 3,
      items: [
        { id: "benef", text: "Beneficiary changes on life policies", good: true, why: "Changing who gets paid on a death claim is a classic insider and outsider fraud." },
        { id: "logs", text: "Only middleware logs agent actions", good: true, why: "Changes made directly on the old system leave no trace at all." },
        { id: "standard", text: "Logging exceptions need the risk committee", good: true, why: "That decides who accepts it." },
        { id: "backlog", text: "6-week backlog", why: "The value at stake." }
      ],
      next: "opening"
    },
    opening: {
      type: "talk", phase: "opening", dim: "risk",
      lines: [{ who: "walt", say: "Customers wait six weeks for a simple address change. We can’t wait two years for a new system.", mood: "open" }],
      prompt: "How do you open?",
      hints: { objective: "What can be logged, and what can’t, for beneficiary changes specifically?" },
      choices: [
        { kind: "strong", text: "“For beneficiary changes, what will we be able to see afterwards, and what won’t we?”", rapport: 5, set: ["objective"],
          fact: "Agent actions are logged in the middleware. Direct changes by staff on the old system leave no record of who made them.",
          reply: [{ who: "zara", say: "Every agent change is logged in the middleware. But staff can still change records directly in the old system, and that leaves nothing.", mood: "neutral" }] },
        { kind: "adequate", text: "“How long is the backlog?”", rapport: 3,
          reply: [{ who: "walt", say: "Six weeks, about 14,000 changes.", mood: "open" }],
          coach: "The value. Ask what can and can’t be seen." },
        { kind: "weak", text: "“Can we just replace the system sooner?”",
          reply: [{ who: "walt", say: "It’s already the fastest plan the budget allows.", mood: "neutral" }],
          coach: "That’s a fixed constraint here. Work within it." },
        { kind: "counter", text: "“No logs, no AI.”", rapport: -15,
          reply: [{ who: "walt", say: "So customers keep waiting six weeks.", mood: "defensive" }],
          coach: "The gap exists today with people too. Ask what could make it better." }
      ],
      next: "demo"
    },
    demo: {
      type: "talk", phase: "walkthrough", dim: "evidence",
      lines: [
        { who: "zara", say: "The agent reads the request, checks the policyholder’s identity and updates the record through the middleware.", mood: "open" },
        { who: "zara", say: "We could reconcile the middleware log against the system’s nightly data extract.", mood: "neutral",
          note: { id: "recon", kind: "clue", label: "Nightly reconciliation could spot changes made outside the agent" } }
      ],
      prompt: "What do you ask?",
      hints: { better: "If you can’t log at the source, can you detect changes that didn’t come through the logged route?" },
      choices: [
        { kind: "strong", text: "“If we compared each night’s data with the middleware log, would changes made outside the agent stand out?”", set: ["weakspot"],
          fact: "Yes. A nightly reconciliation would flag any beneficiary change with no matching middleware entry, within a day.",
          reply: [{ who: "zara", say: "Yes. Any beneficiary change with no middleware entry would show up the next morning.", mood: "open" }] },
        { kind: "adequate", text: "“Is the agent accurate?”", set: ["claim"],
          reply: [{ who: "zara", say: "99% in testing.", mood: "open" }],
          coach: "Accuracy isn’t the gap. Traceability is." },
        { kind: "weak", text: "“What language model does it use?”",
          reply: [{ who: "zara", say: "A hosted enterprise model.", mood: "neutral" }],
          coach: "Off the main risk." }
      ],
      next: "size"
    },
    size: {
      type: "talk", phase: "probe", dim: "conseq", lines: [],
      prompt: "How big is the leftover risk?",
      hints: { sowhat: "What’s at stake in one fraudulent beneficiary change?" },
      choices: [
        { kind: "strong", text: "“What could one untraceable beneficiary change cost, and how often might it be tried?”", set: ["sized"],
          fact: "Average death benefit is about $220,000; with reconciliation, an untraced change would be flagged within a day.",
          reply: [{ who: "walt", say: "Average benefit is about two hundred twenty thousand. With reconciliation, we’d see it the next day.", mood: "neutral" }] },
        { kind: "adequate", text: "“How many beneficiary changes a month?”",
          reply: [{ who: "walt", say: "About 900.", mood: "neutral" }],
          coach: "Volume helps. Add what one bad change costs." },
        { kind: "weak", text: "“Let’s skip the numbers.”",
          reply: [{ who: "walt", say: "OK.", mood: "open" }],
          coach: "The committee will need them." }
      ],
      next: "owner"
    },
    owner: {
      type: "talk", phase: "probe", dim: "risk", lines: [],
      prompt: "Who should accept what’s left?",
      hints: { better: "The logging standard names who can grant this exception." },
      choices: [
        { kind: "strong", text: "“Walt, will you sponsor a time-limited exception to the risk committee, with reconciliation and an expiry at system replacement?”", set: ["owner"],
          reply: [{ who: "walt", say: "Yes. Better that than another two years of backlog.", mood: "open" }] },
        { kind: "adequate", text: "“I can approve it with conditions.”", set: ["self"],
          reply: [{ who: "walt", say: "Great.", mood: "open" }],
          coach: "The logging standard reserves this exception for the committee." },
        { kind: "weak", text: "“Let’s approve and fix logging when the new system arrives.”", set: ["noowner"],
          reply: [{ who: "walt", say: "Fine.", mood: "open" }],
          coach: "Two years with no owner and no expiry." }
      ],
      next: "evidence"
    },
    evidence: {
      type: "evidence", phase: "evidence", dim: "evidence", prompt: "Ask for two pieces of evidence before you decide.", pick: 2,
      items: [
        { id: "recon", quality: "strong", label: "Test of the nightly reconciliation", doc: ["Seeded direct changes: 10", "Flagged next morning: 10"], set: ["weakspot"] },
        { id: "access", quality: "strong", label: "Who can change beneficiaries directly on the legacy system", doc: ["Users with direct edit rights: 46", "Could be reduced to: 6 named administrators"] },
        { id: "acc", quality: "adequate", label: "Agent accuracy test", doc: ["99% correct updates"] },
        { id: "plan", quality: "weak", label: "Replacement project plan", doc: ["Go-live in 24 months"] }
      ],
      next: "decision"
    },
    decision: {
      type: "decision", phase: "decision", prompt: "What’s your call on the policy-change agent?",
      conditions: [
        { id: "recon", role: "right", text: "Nightly reconciliation of beneficiary changes against the middleware log, reviewed daily" },
        { id: "reduce", role: "right", text: "Direct edit rights on the legacy system cut from 46 users to 6 named administrators" },
        { id: "accept", role: "right", text: "Written exception sponsored by the Head of Policy Administration" },
        { id: "expiry", role: "right", text: "Exception expires at system replacement or in 24 months, whichever is first" },
        { id: "callback", role: "right", text: "Beneficiary changes confirmed by letter to the policyholder’s existing address" },
        { id: "noagent", role: "over", text: "No agent until the new system is live", why: "Two more years of backlog, and the same direct-edit gap exists today with no reconciliation at all." },
        { id: "nochange", role: "over", text: "Freeze all beneficiary changes until replacement", why: "Customers have a right to update beneficiaries." }
      ],
      weights: { recon: 0.25, reduce: 0.15, accept: 0.25, expiry: 0.2, callback: 0.15 }
    }
  },
  decisionRights: {
    escalate: "required",
    note: "This needed the risk committee. The logging standard reserves exceptions on financial records for the committee. Walt sponsors it, and your conditions make the case.",
    escalatePanel: "The risk committee meets the following week and grants the exception for 24 months, with your conditions."
  },
  endings: [
    { when: { decision: ["reject"] }, ending: "over" },
    { when: { condsAny: ["noagent", "nochange"] }, ending: "over" },
    { when: { decision: ["escalate"], condsAll: ["recon", "accept", "expiry"] }, ending: "documented" },
    { when: { decision: ["conditions"], condsAll: ["recon", "accept", "expiry"] }, ending: "authority" },
    { when: {}, ending: "silent" }
  ],
  outcomes: {
    documented: { kind: "right", title: "Accepted and documented", jump: "Eight months later", result: "Backlog cleared, a fraud caught next day", panels: [
      "The agent clears the 14,000-change backlog in five weeks.",
      "An administrator changes a beneficiary directly on the old system.",
      "The next morning’s reconciliation flags it: there’s no matching agent request.",
      "The change is reversed before any claim. The exception is on file, with an expiry."] },
    authority: { kind: "missed", title: "Accepted above your authority", jump: "Six months later", result: "Audit finding on the approval", panels: [
      "The agent and your controls work well.",
      "Internal audit reviews logging exceptions.",
      "This one was granted by Fraud/Risk, not the risk committee as the standard requires.",
      "The controls were right; the approval wasn’t valid."] },
    silent: { kind: "missed", title: "Accepted silently", jump: "Fourteen months later", result: "About $440,000 paid to the wrong people", panels: [
      "The agent goes live with no reconciliation and no expiry.",
      "Two staff members change beneficiaries directly on old policies.",
      "Two death claims, about $440,000, are paid to their accomplices.",
      "Nothing shows who made the changes."] },
    over: { kind: "over", title: "Over-controlled", jump: "A year later", result: "Backlog grows, gap unchanged", panels: [
      "Without the agent, the backlog reaches ten weeks.",
      "Complaints reach the regulator.",
      "Direct edits on the old system continue, still untraced.",
      "Nothing about the original gap has improved."] }
  },
  turningPoints: [
    { when: { notFlags: ["weakspot"] }, text: "You didn’t find a way to detect changes made outside the logged route." },
    { when: { flags: ["self"] }, on: ["authority"], text: "The logging standard reserves this exception for the risk committee." },
    { when: {}, on: ["authority"], text: "The standard named the risk committee as the only authority for logging exceptions." },
    { when: { decision: ["conditions", "escalate"], condsNone: ["recon"] }, on: ["silent"], text: "Nothing detected beneficiary changes made outside the agent." },
    { when: { decision: ["conditions", "escalate"], condsNone: ["expiry"] }, on: ["silent"], text: "The exception had no expiry." },
    { when: { decision: ["approve"] }, text: "You approved with no exception record and no controls." },
    { when: { condsAny: ["noagent", "nochange"] }, text: "Your conditions kept the backlog and left the original gap unchanged." },
    { when: { decision: ["reject"] }, text: "Rejecting it kept the backlog and left the original gap unchanged." }
  ],
  debrief: {
    lead: { right: "There was no hidden gap. The logging limit was known; the skill was detecting what couldn’t be logged, cutting who could edit directly, and getting a time-limited exception from the right body." },
    record: {
      title: "Risk acceptance record (logging exception)",
      rows: [
        ["Risk", "", "The legacy system can’t record who changes beneficiary details directly."],
        ["Size", "exposure", "About 900 beneficiary changes a month; average death benefit about $220,000."],
        ["Compensating controls", "", "Nightly reconciliation against the middleware log, direct edit rights cut to 6 named administrators, confirmation letters to existing addresses."],
        ["Accepted by", "owner and authority", "The risk committee, sponsored by the Head of Policy Administration, as the logging standard requires.", true],
        ["Trigger", "", "Any unmatched beneficiary change, or a reconciliation that fails to run, reopens the decision."],
        ["Expiry", "", "System replacement or 24 months, whichever is first."]
      ]
    },
    writeUp: { prompt: "Who belongs in “Accepted by” (the owner and authority)?", options: [
      { text: "The risk committee, sponsored by the Head of Policy Administration", right: true },
      { text: "The Head of Policy Administration alone" },
      { text: "Fraud/Risk, because it designed the controls" }],
      why: "The logging standard reserves this exception for the committee. Walt sponsors it because he owns the process and the benefit; Fraud/Risk designs and monitors." },
    soWhatTone: "good",
    soWhat: ["The old system can’t log direct changes", "Reconciliation spots unmatched changes next day", "Direct edit rights cut from 46 to 6", "The standard reserves this for the committee", "Committee accepts it, with a 24-month expiry"],
    ideal: [
      "Ask what can and can’t be seen afterwards for beneficiary changes.",
      "Find a way to detect changes outside the logged route: nightly reconciliation.",
      "Size it: an average benefit of about $220,000.",
      "Ask Walt to sponsor a time-limited exception to the committee.",
      "Recommend to the committee with reconciliation, reduced rights, letters, the written exception and an expiry."
    ],
    takeaway: "When you can’t prevent or log something, detect it another way, shrink who can do it, and put an end date on the exception.",
    term: "Compensating controls (time-limited exceptions)"
  }
});
