/* Simulator scenario #41 — "After the acquisition" (expense system after your company buys another business).
   Type: low or no risk · Level: Foundation · Re-assessment. Names are fictional. */
(window.SIM_SCENARIOS = window.SIM_SCENARIOS || []).push({
  id: "s41", num: 41, title: "After the acquisition", subtitle: "Expense system after 800 users from an acquired company join",
  type: "low", area: "lifecycle", situation: "reassess", level: "Foundation", minutes: 22,
  tags: { bok: ["IV.C"], concerns: ["C6"], units: ["m14a"] },
  cast: [
    { id: "dina", name: "Dina", role: "Finance Systems Manager", tone: "c2" },
    { id: "rich", name: "Rich", role: "Integration lead", tone: "c1" }
  ],
  intro: "Your company acquired another business. Its 800 staff have been added to your expense system, which uses AI to flag unusual claims. The acquisition triggered a re-assessment. You have 22 minutes.",
  nodes: {
    brief: {
      type: "brief", phase: "brief", title: "Re-assessment: expense system (scope change)",
      fields: [
        ["Tool", "Expense system with AI claim flagging (approved 2019)"],
        ["Raised by", "Acquisition: 800 new users"],
        ["Change", "New users mapped into your approval hierarchy and policy"],
        ["AI", "Same flagging model and thresholds as for existing users"],
        ["Spend", "Acquired company: about $3M a year in expenses"]
      ],
      prompt: "Before the interview, flag anything you want to dig into. Pick up to three.", pick: 3,
      items: [
        { id: "mapping", text: "New users mapped into the approval hierarchy", good: true, why: "The key fact. If everyone has the right approver, the existing controls apply." },
        { id: "policy", text: "Same policy and thresholds", good: true, why: "Confirm the new users really are on the same rules." },
        { id: "model", text: "Same AI flagging model", herring: true, why: "Unchanged and already approved. No need to re-validate it for this change." },
        { id: "spend", text: "$3M a year", why: "Context." }
      ],
      next: "opening"
    },
    opening: {
      type: "talk", phase: "opening", dim: "risk",
      lines: [{ who: "dina", say: "We’ve moved everyone onto our system and our policy. It went smoothly.", mood: "open" }],
      prompt: "How do you open?",
      hints: { objective: "What actually changed? Users and approvers. Confirm the mapping." },
      choices: [
        { kind: "strong", text: "“Is every new user mapped to the right approver and policy, with no one approving their own claims?”", rapport: 5, set: ["objective"],
          fact: "Rich says all 800 users were mapped from HR data to their managers, with the standard policy.",
          reply: [{ who: "rich", say: "All 800 were mapped from HR data to their line managers, on our standard policy.", mood: "open" }] },
        { kind: "adequate", text: "“How did the migration go?”", rapport: 3,
          reply: [{ who: "rich", say: "Smoothly, over a weekend.", mood: "open" }],
          coach: "Ask what was mapped." },
        { kind: "weak", text: "“Let’s re-validate the AI flagging model.”",
          reply: [{ who: "dina", say: "The model hasn’t changed.", mood: "neutral" }],
          coach: "Re-assess what changed: the users and approvers." },
        { kind: "counter", text: "“Acquisitions are always a mess.”", rapport: -15,
          reply: [{ who: "dina", say: "Not this one.", mood: "defensive" }],
          coach: "Ask, then judge." }
      ],
      next: "demo"
    },
    demo: {
      type: "talk", phase: "walkthrough", dim: "evidence",
      lines: [
        { who: "rich", say: "Each new user’s approver comes from the HR reporting line.", mood: "neutral",
          note: { id: "hr", kind: "clue", label: "Approvers come from HR data — confirm with a mapping report" } },
        { who: "dina", say: "Executives approve each other’s claims, same as our side.", mood: "neutral" }
      ],
      prompt: "What do you ask?",
      hints: { evidence: "A role-mapping report and a sample of approvals would prove it." },
      choices: [
        { kind: "strong", text: "“Can I see the mapping report, a check for self-approvers, and a sample of new users’ approved claims?”", set: ["confirmed"],
          fact: "The mapping report shows every user with an approver; no self-approvers; a sample of 30 approved claims all went to the right managers.",
          reply: [{ who: "rich", say: "Here: 800 of 800 mapped, zero self-approvers, and a sample of 30 approvals, all by the right line manager.", mood: "open" }] },
        { kind: "adequate", text: "“So everyone has a manager?”", set: ["assurance"],
          reply: [{ who: "rich", say: "Yes.", mood: "open" }],
          coach: "Likely true. A mapping report proves it in a minute." },
        { kind: "weak", text: "“Should acquired staff be flagged more often?”",
          reply: [{ who: "dina", say: "Why would they be?", mood: "neutral" }],
          coach: "Treating new colleagues as suspects isn’t a control." }
      ],
      next: "enough"
    },
    enough: {
      type: "talk", phase: "probe", dim: "conseq", lines: [],
      prompt: "What now?",
      hints: { sowhat: "If a mapping were wrong, what would happen, and what would catch it?" },
      choices: [
        { kind: "strong", text: "“If a mapping were wrong, what’s the worst case, and what would catch it?”", set: ["sized"],
          fact: "A wrong mapping would send claims to the wrong manager; the AI flags and the quarterly approver review would catch it.",
          reply: [{ who: "dina", say: "A claim to the wrong manager. The AI flags and our quarterly approver review would catch it.", mood: "open" }] },
        { kind: "adequate", text: "“Let’s look at the evidence.”",
          reply: [{ who: "dina", say: "Sure.", mood: "open" }],
          coach: "Fine. A quick “so what?” confirms the impact." },
        { kind: "weak", text: "“I’d like a full audit of the acquired company’s past expenses.”", cost: 8, rapport: -5,
          reply: [{ who: "dina", say: "That’s due diligence, done before the deal.", mood: "defensive" }],
          coach: "Past expenses at the acquired company aren’t this system’s risk." }
      ],
      next: "evidence"
    },
    evidence: {
      type: "evidence", phase: "evidence", dim: "evidence", prompt: "Ask for one piece of evidence before you decide.", pick: 1,
      items: [
        { id: "map", quality: "strong", label: "Role-mapping report with a self-approver check and an approval sample", doc: ["Users mapped: 800 of 800", "Self-approvers: 0", "Sample of 30 approvals: all by the correct manager"], set: ["confirmed"] },
        { id: "model", quality: "weak", label: "AI flagging model validation (2019)", doc: ["Unchanged since approval"] },
        { id: "migration", quality: "adequate", label: "Migration sign-off", doc: ["Completed without errors"] },
        { id: "survey", quality: "weak", label: "User satisfaction", doc: ["“Easier than our old tool”"] }
      ],
      next: "decision"
    },
    decision: {
      type: "decision", phase: "decision", prompt: "What’s your call?",
      conditions: [
        { id: "quarterly", role: "right", text: "Include the new users in the next quarterly approver review" },
        { id: "trigger", role: "nice", text: "Re-review if the acquired business keeps a separate policy" },
        { id: "extra", role: "over", text: "Extra AI flagging for acquired staff for a year", why: "There’s no evidence they’re riskier. The same controls apply." },
        { id: "remodel", role: "over", text: "Re-validate the AI model", why: "The model didn’t change. Only the users did." }
      ],
      base: { approve: 1, conditions: 0.7, escalate: 0.4 },
      weights: { quarterly: 0.3 }
    }
  },
  decisionRights: { note: "Yours to decide: the change was to users and approvers, and you confirmed both. The model and policy were already approved." },
  endings: [
    { when: { decision: ["reject"] }, ending: "over" },
    { when: { condsAny: ["extra", "remodel"] }, ending: "over" },
    { when: { flags: ["confirmed"] }, ending: "cleared" },
    { when: {}, ending: "faith" }
  ],
  outcomes: {
    cleared: { kind: "right", title: "Cleared efficiently", jump: "A quarter later", result: "Re-assessment closed in a day", panels: [
      "The re-assessment closes the same day.",
      "The quarterly approver review covers the new users too.",
      "Integration moves on to harder systems.",
      "Dina brings the payroll migration to you early, which does need work."] },
    faith: { kind: "faith", title: "Cleared on faith", jump: "A quarter later", result: "Fine this time", panels: [
      "The re-assessment closes on Rich’s word.",
      "The mapping really was right.",
      "On the next acquisition, a mapping script fails silently.",
      "Without the habit of checking the report, nobody notices."] },
    over: { kind: "over", title: "Over-controlled", jump: "Two months later", result: "Extra work, no risk reduced", panels: [
      "Acquired staff get extra scrutiny, or the model is re-validated.",
      "New colleagues feel singled out.",
      "Finance spends weeks on work that finds nothing.",
      "The integration team starts avoiding re-assessments."] }
  },
  turningPoints: [
    { when: { flags: ["assurance"], notFlags: ["confirmed"] }, on: ["faith"], text: "You accepted “everyone has a manager” without the mapping report." },
    { when: { notFlags: ["confirmed", "assurance"] }, on: ["faith"], text: "You cleared it without confirming the mapping." },
    { when: { condsAny: ["extra", "remodel"] }, text: "Your conditions re-checked what hadn’t changed, or singled out new staff." },
    { when: { decision: ["reject"] }, text: "Rejecting a confirmed, routine change helped nobody." }
  ],
  debrief: {
    lead: { right: "There was no hidden gap. The re-assessment needed one fact confirmed: that every new user had the right approver." },
    record: {
      title: "Clearance note (re-assessment)",
      rows: [
        ["Change", "", "800 users from the acquired company added to the expense system"],
        ["What changed", "scope", "Users and approvers only. Policy, thresholds and AI model unchanged."],
        ["How it was confirmed", "evidence", "Role-mapping report (800 of 800 mapped, no self-approvers) and a sample of 30 approvals.", true],
        ["Fraud risk", "residual risk", "Low: same controls as all other users."],
        ["Conditions", "", "New users included in the next quarterly approver review."],
        ["Re-review trigger", "", "A separate policy for the acquired business, or a change to the model."]
      ]
    },
    writeUp: { prompt: "Which line belongs in “How it was confirmed” (the evidence)?", options: [
      { text: "Role-mapping report with no self-approvers, and a sample of 30 approvals.", right: true },
      { text: "The 2019 model validation." },
      { text: "The migration completed without errors." }],
      why: "The model didn’t change, and an error-free migration doesn’t prove the right approvers. The mapping report does." },
    soWhatTone: "good",
    soWhat: ["Only users and approvers changed", "Mapping confirmed, no self-approvers", "Same policy, same AI model", "Worst case: a claim to the wrong manager", "Low risk: clear it, with a quarterly review"],
    ideal: [
      "Ask whether every new user has the right approver, with no self-approvals.",
      "Ask for the mapping report and a sample of approvals.",
      "Ask one “so what?”: a wrong mapping is caught by flags and the quarterly review.",
      "Approve, adding the new users to the quarterly approver review."
    ],
    takeaway: "Re-assess what changed, not everything. Here it was users and approvers: confirm the mapping and move on.",
    term: "Scope change (re-assessment)"
  }
});
