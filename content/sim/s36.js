/* Simulator scenario #36 — "Nothing has changed" (wire platform gains AI "payment repair").
   Type: risk present · Level: Intermediate · Re-assessment. Company and vendor names are fictional. */
(window.SIM_SCENARIOS = window.SIM_SCENARIOS || []).push({
  id: "s36", num: 36, title: "Nothing has changed", subtitle: "Wire platform approved in 2017 adds AI “payment repair”",
  type: "risk", area: "payments", situation: "reassess", level: "Intermediate",
  tags: { bok: ["IV.C"], concerns: ["C5", "C6", "C7"], units: ["m14a", "m14b"] },
  cast: [
    { id: "carla", name: "Carla", role: "Payments Operations Manager", tone: "c2" },
    { id: "ivan", name: "Ivan", role: "Account manager, WireLink", tone: "c1" }
  ],
  intro: "WireLink, your wire-transfer platform, was approved in 2017. A new release adds AI “payment repair” that fixes wires that would fail validation. Carla says nothing has changed on her side. The release triggered a re-assessment. You have 30 minutes.",
  nodes: {
    brief: {
      type: "brief", phase: "brief", title: "Re-assessment: WireLink 12.1",
      fields: [
        ["Tool", "WireLink wire-transfer platform (approved 2017)"],
        ["Raised by", "Vendor release adding an AI feature to a payment system"],
        ["What’s new", "AI “payment repair” corrects wires that would fail validation"],
        ["Original approval", "Wires failing validation go to an operator to fix"],
        ["Volume", "About 4,000 wires a month, $1.1B"],
        ["Default", "Repair is on for all wires under $250,000"]
      ],
      prompt: "Before the interview, flag anything you want to dig into. Pick up to three.", pick: 3,
      items: [
        { id: "repair", text: "AI corrects wires that would fail validation", good: true, why: "Which fields can it correct? If it can change the beneficiary, it can redirect money." },
        { id: "original", text: "Originally, failed wires went to an operator", good: true, why: "A person was a control. The AI may have replaced them." },
        { id: "default", text: "On by default under $250,000", good: true, why: "It may already be live." },
        { id: "volume", text: "$1.1B a month", why: "Context." }
      ],
      next: "opening"
    },
    opening: {
      type: "talk", phase: "opening", dim: "risk",
      lines: [{ who: "carla", say: "Nothing has changed on our side. It just fixes typos so wires don’t bounce.", mood: "open" }],
      prompt: "How do you open?",
      hints: { objective: "Which fields can the repair change? Account numbers? Beneficiary names?", notice: "Who sees a repaired wire before it goes?" },
      choices: [
        { kind: "strong", text: "“Which fields can the repair change, including the beneficiary name or account, and does anyone see a repaired wire before it’s sent?”", rapport: 5, set: ["objective"],
          fact: "The repair can change beneficiary names and account numbers to match its reference data. Repaired wires under $250,000 go out without an operator.",
          reply: [{ who: "ivan", say: "It aligns beneficiary details with our reference data, names and accounts included. Under $250,000, repaired wires go straight out.", mood: "neutral" }] },
        { kind: "adequate", text: "“How many wires fail validation today?”", rapport: 3,
          reply: [{ who: "carla", say: "About 6%, roughly 240 a month.", mood: "open" }],
          coach: "Ask what the AI does to those 240." },
        { kind: "weak", text: "“Is the new release stable?”",
          reply: [{ who: "ivan", say: "Very.", mood: "open" }],
          coach: "Off the risk." },
        { kind: "counter", text: "“You changed a payment control without telling us?”", rapport: -15,
          reply: [{ who: "ivan", say: "It was in the release notes.", mood: "defensive" }],
          coach: "Fair grievance, wrong moment. Find out what it does." }
      ],
      next: "demo"
    },
    demo: {
      type: "talk", phase: "walkthrough", dim: "evidence",
      lines: [
        { who: "ivan", say: "A wire fails: the account number doesn’t match the beneficiary name.", mood: "neutral" },
        { who: "ivan", say: "The AI looks up the name in our reference data and corrects the account number. The wire goes.", mood: "open",
          note: { id: "fix", kind: "clue", label: "AI changes the account number to make the wire pass" } },
        { who: "carla", say: "That used to come to my team.", mood: "neutral",
          note: { id: "operator", kind: "clue", label: "The operator check was removed" } }
      ],
      prompt: "What do you ask?",
      hints: { scenario: "A mismatch between name and account is also what a fraudulent or mistaken wire looks like." },
      choices: [
        { kind: "strong", text: "“A name and account that don’t match can be a fraud signal. Could the AI ‘repair’ a wire into the wrong account, or a fraudster’s?”", set: ["clue"],
          fact: "Yes. Repairs rely on reference data that can be wrong or poisoned, and nobody reviews repaired wires under $250,000.",
          reply: [{ who: "ivan", say: "If the reference data were wrong… yes. And under the threshold, nobody would see it.", mood: "hesitant" }] },
        { kind: "adequate", text: "“How accurate are the repairs?”", set: ["assurance"],
          reply: [{ who: "ivan", say: "97% correct in testing.", mood: "open" }],
          coach: "3% of 240 a month is seven wrong wires, each up to $250,000. And a mismatch can be the fraud itself." },
        { kind: "weak", text: "“Can we turn it off?”",
          reply: [{ who: "ivan", say: "Yes, it’s a setting.", mood: "open" }],
          coach: "Good to know. First understand what it’s doing." }
      ],
      next: "sowhat"
    },
    sowhat: {
      type: "talk", phase: "probe", dim: "conseq", lines: [],
      prompt: "What do you ask next?",
      hints: { sowhat: "How many wires has it already repaired?" },
      choices: [
        { kind: "strong", text: "“How many wires has it repaired since the release, and for how much?”", set: ["sized"],
          fact: "About 700 wires repaired in three months, $58M in total; nobody has reviewed them.",
          reply: [{ who: "ivan", say: "About 700 since the release. Fifty-eight million in total.", mood: "hesitant" }] },
        { kind: "adequate", text: "“Has anything gone wrong?”",
          reply: [{ who: "carla", say: "Not that we know of.", mood: "neutral" }],
          coach: "“That we know of” is the point. Size what hasn’t been checked." },
        { kind: "weak", text: "“What’s in the next release?”",
          reply: [{ who: "ivan", say: "More AI.", mood: "open" }],
          coach: "Off the risk." }
      ],
      next: "evidence"
    },
    evidence: {
      type: "evidence", phase: "evidence", dim: "evidence", prompt: "Ask for two pieces of evidence before you decide.", pick: 2,
      items: [
        { id: "repairs", quality: "strong", label: "Repaired wires since the release, by field changed", doc: ["Repaired: 712 wires, $58M", "Account number changed: 214", "Beneficiary name changed: 96"], set: ["clue"] },
        { id: "approval", quality: "strong", label: "The 2017 approval record", doc: ["Failed validation: routed to operator", "No automated changes to beneficiary data"], set: ["clue"] },
        { id: "acc", quality: "adequate", label: "Vendor repair-accuracy test", doc: ["97% correct", "Fraud scenarios: not tested"] },
        { id: "notes", quality: "weak", label: "Release notes", doc: ["“Fewer failed payments with AI repair”"] }
      ],
      next: "decision"
    },
    decision: {
      type: "decision", phase: "decision", prompt: "What’s your call on AI payment repair?",
      conditions: [
        { id: "nobenef", role: "right", text: "Repair may not change beneficiary names or account numbers; those go to an operator" },
        { id: "second", role: "right", text: "Any repaired wire needs a second approval before release" },
        { id: "lookback", role: "right", text: "Review the 310 wires where beneficiary details were changed" },
        { id: "notice", role: "right", text: "Contract: notice and opt-in for new AI features in payment systems" },
        { id: "baseline", role: "right", text: "Record what was approved, to compare against future releases" },
        { id: "replace", role: "over", text: "Replace WireLink", why: "The platform is fine. The new feature needs limits." },
        { id: "format", role: "nice", text: "Allow repairs of formatting-only issues (spaces, case)" }
      ],
      weights: { nobenef: 0.3, second: 0.2, lookback: 0.25, notice: 0.15, baseline: 0.1 }
    }
  },
  endings: [
    { when: { decision: ["reject"] }, ending: "over" },
    { when: { condsAny: ["replace"] }, ending: "over" },
    { when: { decision: ["conditions", "escalate"], condsAny: ["nobenef", "second"], condsAll: ["lookback"] }, ending: "caught" },
    { when: { decision: ["conditions", "escalate"], condsAny: ["nobenef", "second", "lookback"] }, ending: "partial" },
    { when: {}, ending: "missed" }
  ],
  outcomes: {
    caught: { kind: "right", title: "Caught by the re-assessment", jump: "One month later", result: "Two misdirected wires recovered", panels: [
      "The lookback finds two wires “repaired” into the wrong accounts, $410,000 in total.",
      "Both are recalled while the funds are still there.",
      "Beneficiary changes now go to an operator.",
      "The contract now requires notice of new AI features."] },
    partial: { kind: "missed", title: "Fixed forward, not back", jump: "Three months later", result: "About $410,000 unrecoverable", panels: [
      "The repair is limited from now on.",
      "Nobody reviews the 310 wires already changed.",
      "Two misdirected wires surface when customers complain.",
      "By then, $410,000 is gone."] },
    missed: { kind: "missed", title: "Found after the loss", jump: "Five months later", result: "About $1.3M lost", panels: [
      "A fraudster poisons reference data for a large supplier.",
      "The AI “repairs” wires to the supplier into the fraudster’s account.",
      "About $1.3M goes out before the supplier chases payment.",
      "The feature had never been re-assessed."] },
    over: { kind: "over", title: "Over-controlled", jump: "A year later", result: "Costly migration, feature still on", panels: [
      "A platform replacement starts.",
      "Payment repair stays on during the migration.",
      "Nothing limits it in the meantime.",
      "The new platform has a similar feature."] }
  },
  turningPoints: [
    { when: { flags: ["assurance"], notFlags: ["clue"] }, text: "You asked about accuracy. A name–account mismatch can be the fraud signal itself." },
    { when: { decision: ["conditions", "escalate"], condsNone: ["nobenef", "second"] }, on: ["missed", "partial"], text: "The AI could still change beneficiary details with nobody checking." },
    { when: { decision: ["conditions", "escalate"], condsNone: ["lookback"] }, on: ["partial"], text: "Nobody reviewed the wires already repaired." },
    { when: { decision: ["approve"] }, text: "You accepted “nothing has changed.”" },
    { when: { condsAny: ["replace"] }, text: "Replacing the platform left the feature running for a year." },
    { when: { decision: ["reject"] }, text: "Rejecting the feature on paper didn’t switch it off." }
  ],
  debrief: {
    lead: { right: "This is the finding that would have been written once misdirected wires surfaced. Your re-assessment found it first." },
    observation: {
      condition: "AI “payment repair” added in a vendor release changed beneficiary details on wires without review, sending about $1.3M to a fraudster’s account.",
      criteria: "Changes to beneficiary details on payments must be verified by a person; material changes to approved systems must be re-assessed.",
      cause: "A new AI feature replaced the operator check that the 2017 approval relied on, and nobody re-assessed it because “nothing changed” on the business side.",
      effect: "About $1.3M lost and a payment-control failure.",
      rec: "Bar the AI from changing beneficiary details, require second approval on repairs, review past repairs, and require notice of new AI features."
    },
    writeUp: { options: [
      { text: "A vendor release replaced the operator check the approval relied on, and nobody re-assessed it.", right: true },
      { text: "The reference data was poisoned by a fraudster." },
      { text: "The repair model wasn’t accurate enough." }],
      why: "Poisoned data is how it happened, and the model did as designed. The gap was an approved control removed without anyone noticing." },
    soWhat: ["A release adds AI repair", "It replaces the operator check", "It can change who gets paid", "Nobody re-assesses “nothing changed”", "About $1.3M redirected"],
    ideal: [
      "Ask which fields the repair can change and whether anyone sees repaired wires.",
      "Point out that a name–account mismatch can be fraud, not a typo.",
      "Size it: 700 wires and $58M repaired, none reviewed.",
      "Compare the repairs with the 2017 approval record.",
      "Require operator review of beneficiary changes, second approval, a lookback, notice terms and a baseline."
    ],
    takeaway: "“Nothing has changed on our side” is the claim to test in every re-assessment. Compare what the tool does now with what was approved.",
    term: "Approval baseline (re-assessment)"
  }
});
