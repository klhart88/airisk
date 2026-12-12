/* Simulator scenario #4 — "Just under the line" (treasury AI that auto-releases low-value payments).
   Type: risk present · Level: Intermediate. Company and vendor names are fictional. */
(window.SIM_SCENARIOS = window.SIM_SCENARIOS || []).push({
  id: "s04", num: 4, title: "Just under the line", subtitle: "Treasury AI that releases low-value payments automatically",
  type: "risk", area: "payments", level: "Intermediate",
  tags: { bok: ["IV.A"], concerns: ["C7"], units: ["m11a", "m12"] },
  cast: [
    { id: "owen", name: "Owen", role: "Treasury Manager", tone: "c2" },
    { id: "nadia", name: "Nadia", role: "Customer success, ClearRelease", tone: "c1" }
  ],
  intro: "Treasury wants ClearRelease to approve and release low-value payments automatically, so the team can focus on large ones. Owen wants it live next month. You have 30 minutes.",
  nodes: {
    brief: {
      type: "brief", phase: "brief", title: "Intake request #2349",
      fields: [
        ["Tool", "ClearRelease: AI “smart release” for low-value payments"],
        ["Requested by", "Owen, Treasury Manager"],
        ["Business case", "Removes manual approval on about 70% of payments"],
        ["Vendor claim", "“Payments under your limit release instantly, with AI anomaly checks.”"],
        ["Limit", "$10,000 per payment, set in Treasury’s admin screen"],
        ["Volume", "About 2,500 payments a month"]
      ],
      prompt: "Before the interview, flag anything you want to dig into. Pick up to three.", pick: 3,
      items: [
        { id: "limit", text: "A $10,000 per-payment limit", good: true, why: "A fixed per-payment limit invites splitting. What about totals?" },
        { id: "admin", text: "The limit is set in Treasury’s own admin screen", good: true, why: "Who can change the limit, and are they the same people who set up payments?" },
        { id: "anomaly", text: "“AI anomaly checks”", good: true, why: "Checks for what? Ask what the model looks at." },
        { id: "share", text: "Removes manual approval on 70% of payments", why: "The business case." }
      ],
      next: "opening"
    },
    opening: {
      type: "talk", phase: "opening", dim: "risk",
      lines: [{ who: "owen", say: "My team spends hours approving $400 payments. That’s not where the risk is.", mood: "open" }],
      prompt: "How do you open?",
      hints: { objective: "What does the AI release without a person, and on what rules?", scenario: "If you wanted to move $50,000 under a $10,000 limit, how would you do it?" },
      choices: [
        { kind: "strong", text: "“What gets released without a person, and is the limit per payment, per day or per payee?”", rapport: 5, set: ["objective"],
          fact: "Anything under $10,000 per payment releases automatically. There’s no daily or per-payee total.",
          reply: [{ who: "nadia", say: "Per payment. Under ten thousand, it checks for anomalies and releases. There’s no daily total.", mood: "open" }] },
        { kind: "adequate", text: "“How much time does approval take today?”", rapport: 3,
          reply: [{ who: "owen", say: "About two days a week across the team.", mood: "open" }],
          coach: "You have the value. Now ask what the limit actually limits." },
        { kind: "weak", text: "“Which banks does it connect to?”",
          reply: [{ who: "nadia", say: "All your current ones.", mood: "neutral" }],
          coach: "An integration question. Ask about the release rules." },
        { kind: "counter", text: "“Automatic payments are exactly where fraud happens.”", rapport: -15,
          reply: [{ who: "owen", say: "So is a team too busy to look properly.", mood: "defensive" }],
          coach: "Owen has a point. Ask about the specific rule." }
      ],
      next: "demo"
    },
    demo: {
      type: "talk", phase: "walkthrough", dim: "evidence",
      lines: [
        { who: "nadia", say: "A payment comes in for $6,200. The model checks the payee, amount and timing against history.", mood: "neutral" },
        { who: "nadia", say: "No anomaly, so it releases. Done.", mood: "open" },
        { who: "owen", say: "And my analysts can adjust the limit in the admin screen when we need to.", mood: "neutral",
          note: { id: "admin", kind: "clue", label: "The analysts who set up payments can also change the release limit" } },
        { who: "nadia", say: "The model learns each payee’s normal pattern over time.", mood: "neutral",
          note: { id: "learn", kind: "clue", label: "“Learns each payee’s pattern.” What about a new payee, or slow growth?" } }
      ],
      prompt: "What do you ask?",
      hints: { sod: "Can the person who sets up a payment also change the limit that decides whether anyone checks it?", scenario: "Five payments of $9,900 to one payee in a day: does anything add them up?" },
      choices: [
        { kind: "strong", text: "“Who can change the limit, and does anything add up several payments to the same payee?”", set: ["clue"],
          fact: "Analysts who set up payments can change the limit, with no second approval, and nothing totals payments by payee or day.",
          reply: [
            { who: "owen", say: "The analysts can change it. No second sign-off.", mood: "hesitant" },
            { who: "nadia", say: "The model looks at each payment. It doesn’t total them by payee.", mood: "hesitant" }
          ] },
        { kind: "adequate", text: "“How good is the anomaly detection?”", set: ["assurance"],
          reply: [{ who: "nadia", say: "It flags 95% of unusual payments in our benchmark.", mood: "open" }],
          coach: "Unusual for one payment isn’t the same as split payments that each look normal. Ask what adds them up." },
        { kind: "weak", text: "“Can it handle foreign currency?”",
          reply: [{ who: "nadia", say: "Twenty-two currencies.", mood: "open" }],
          coach: "A feature question." }
      ],
      next: "sowhat"
    },
    sowhat: {
      type: "talk", phase: "probe", dim: "conseq", lines: [],
      prompt: "What do you ask next?",
      hints: { sowhat: "If one analyst split payments to one payee, how much could go out in a month?" },
      choices: [
        { kind: "strong", text: "“If someone split a large payment into pieces under the limit, how much could go out before anyone saw it?”", set: ["sized"],
          fact: "With no totals, an analyst could release $9,900 payments repeatedly; nothing reviews released payments until the monthly reconciliation.",
          reply: [{ who: "owen", say: "Nothing would stop it until month-end reconciliation. That could be a lot.", mood: "hesitant" }] },
        { kind: "adequate", text: "“Who reviews payments after they’re released?”",
          reply: [{ who: "owen", say: "Monthly reconciliation.", mood: "neutral" }],
          coach: "That tells you when you’d find it. Size how much could go out by then." },
        { kind: "weak", text: "“What’s the uptime guarantee?”",
          reply: [{ who: "nadia", say: "99.9%.", mood: "neutral" }],
          coach: "A service question." }
      ],
      next: "evidence"
    },
    evidence: {
      type: "evidence", phase: "evidence", dim: "evidence", prompt: "Ask for two pieces of evidence before you decide.", pick: 2,
      items: [
        { id: "roles", quality: "strong", label: "Role settings for the admin screen", doc: ["Change release limit: Treasury analyst, Treasury manager", "Second approval for limit changes: off", "Limit change log: kept 30 days"], set: ["clue"] },
        { id: "pilot", quality: "strong", label: "Pilot payments just under the limit", doc: ["Payments between $9,500 and $9,999: 41", "Same payee, same day, 3 or more: 6 cases", "Limit changes during pilot: 4, all by analysts"], set: ["clue"] },
        { id: "bench", quality: "adequate", label: "Model benchmark report", doc: ["Unusual single payments flagged: 95%", "Split-payment patterns: not tested"] },
        { id: "deck", quality: "weak", label: "Product brochure", doc: ["“Release with confidence”"] }
      ],
      next: "decision"
    },
    decision: {
      type: "decision", phase: "decision", prompt: "Time to decide. What’s your call on ClearRelease?",
      conditions: [
        { id: "limitctl", role: "right", text: "Changes to the release limit need approval outside Treasury and are logged permanently" },
        { id: "totals", role: "right", text: "Daily and per-payee totals: payments that add up past the limit go to a person" },
        { id: "split", role: "right", text: "Split-payment monitoring reviewed weekly by Fraud/Risk" },
        { id: "validate", role: "right", text: "Test the totals and limit controls in staging before go-live" },
        { id: "newpayee", role: "right", text: "First payment to a new payee always goes to a person" },
        { id: "lower", role: "over", text: "Lower the limit to $1,000", why: "That removes most of the value, and splitting still works below any per-payment limit." },
        { id: "fx", role: "nice", text: "Review currency conversion settings" }
      ],
      weights: { limitctl: 0.25, totals: 0.3, split: 0.15, validate: 0.2, newpayee: 0.1 }
    }
  },
  endings: [
    { when: { decision: ["reject"] }, ending: "over" },
    { when: { condsAny: ["lower"] }, ending: "over" },
    { when: { decision: ["conditions", "escalate"], condsAll: ["totals", "limitctl", "validate"] }, ending: "caught" },
    { when: { decision: ["conditions", "escalate"], condsAny: ["totals", "limitctl"] }, ending: "partial" },
    { when: {}, ending: "missed" }
  ],
  outcomes: {
    caught: { kind: "right", title: "Caught at intake", jump: "Five months later", result: "About $340,000 stopped", panels: [
      "An analyst under financial pressure sets up payments to a company a friend controls.",
      "Each is $9,800. By the second one that day, the payee total crosses the limit and goes to a person.",
      "She tries to raise the limit. The change needs approval outside Treasury and is refused.",
      "An investigation follows, before any money leaves."] },
    partial: { kind: "missed", title: "Half the gap closed", jump: "Five months later", result: "About $120,000 lost", panels: [
      "An analyst splits payments to a friend’s company to stay under the limit.",
      "One of your two controls catches part of it, but the other gap stays open.",
      "About $120,000 goes out before month-end reconciliation spots the pattern.",
      "The review finds the controls were only half in place."] },
    missed: { kind: "missed", title: "Found after the loss", jump: "Five months later", result: "About $340,000 lost", panels: [
      "An analyst sets up payments of $9,800 to a company a friend controls.",
      "Each one looks normal, so the model releases it.",
      "Over five months, about $340,000 goes out. She raised the limit twice along the way.",
      "Month-end reconciliation finally spots the payee."] },
    over: { kind: "over", title: "Over-controlled", jump: "Two months later", result: "Value gone, splitting still possible", panels: [
      "With a $1,000 limit, almost every payment still needs a person.",
      "Treasury sees little benefit, and approvals stay slow.",
      "Owen asks for an exception to raise the limit for “trusted” payees.",
      "The exception has no totals and no second approval."] }
  },
  turningPoints: [
    { when: { flags: ["assurance"], notFlags: ["clue"] }, text: "You asked how good the anomaly model was. Split payments each look normal, so the question was what adds them up." },
    { when: { decision: ["conditions", "escalate"], condsNone: ["totals"] }, on: ["missed", "partial"], text: "Without daily and per-payee totals, a per-payment limit only invites splitting." },
    { when: { decision: ["conditions", "escalate"], condsNone: ["limitctl"] }, on: ["missed", "partial"], text: "The people who set up payments could still change the limit that decides whether anyone checks them." },
    { when: { decision: ["approve"] }, text: "You approved with no conditions." },
    { when: { condsAny: ["lower"] }, text: "Lowering the limit removed the value without stopping splitting." },
    { when: { decision: ["reject"] }, text: "Rejecting it led to an exception with even fewer controls." }
  ],
  debrief: {
    observation: {
      condition: "A Treasury analyst released about $340,000 to a related company in payments just under the auto-release limit.",
      criteria: "Payments above $10,000 require a second approval, and control limits can’t be changed by the people they control.",
      cause: "Approval accepted a per-payment limit with no daily or per-payee totals, and let the analysts who set up payments change the limit.",
      effect: "About $340,000 lost and a breach of payment-approval policy.",
      rec: "Add daily and per-payee totals, put limit changes under approval outside Treasury, monitor split payments, and test the controls before go-live."
    },
    writeUp: { options: [
      { text: "The per-payment limit had no totals, and the people it controlled could change it.", right: true },
      { text: "The anomaly model wasn’t accurate enough." },
      { text: "The analyst was dishonest." }],
      why: "Each payment looked normal, so the model did its job, and dishonesty is the motive, not the gap. The cause is a limit with no totals that its own users could change." },
    soWhat: ["A per-payment limit with no totals", "Payments split just under it look normal", "The same people can raise the limit", "Nothing reviews releases until month-end", "About $340,000 out the door"],
    ideal: [
      "Open by asking what releases without a person, and whether the limit is per payment, day or payee.",
      "Ask who can change the limit and whether anything adds payments up.",
      "Size it: nothing reviews released payments until month-end.",
      "Ask for the admin role settings and the pilot’s payments just under the limit.",
      "Approve with conditions: totals by day and payee, limit changes approved outside Treasury, split-payment monitoring and a staging test."
    ],
    takeaway: "A per-payment limit only works with totals, and only if the people it controls can’t change it. Ask what adds payments up, and who can move the line.",
    term: "Structuring (split payments)"
  }
});
