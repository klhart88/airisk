/* Simulator scenario #12 — "Fast track" (insurance claims AI with fast-track payment).
   Type: risk present · Level: Intermediate. Company and vendor names are fictional. */
(window.SIM_SCENARIOS = window.SIM_SCENARIOS || []).push({
  id: "s12", num: 12, title: "Fast track", subtitle: "AI claims triage that fast-tracks payment on low-risk claims",
  type: "risk", area: "decisions", level: "Intermediate",
  tags: { bok: ["IV.A"], concerns: ["C7"], units: ["m11a", "m12"] },
  cast: [
    { id: "marta", name: "Marta", role: "Head of Claims", tone: "c2" },
    { id: "theo", name: "Theo", role: "Delivery lead, ClaimSense", tone: "c1" }
  ],
  intro: "Claims wants ClaimSense to score every claim for fraud and pay low-risk ones the same day. Adjusters can override the score. You have 30 minutes.",
  nodes: {
    brief: {
      type: "brief", phase: "brief", title: "Intake request #2376",
      fields: [
        ["Tool", "ClaimSense: AI fraud scoring and fast-track payment for home claims"],
        ["Requested by", "Marta, Head of Claims"],
        ["Business case", "Same-day payment on 40% of claims; adjusters focus on complex ones"],
        ["Vendor claim", "“Fraud scores you can trust, with human override.”"],
        ["Fast track", "Claims under $15,000 with a low fraud score pay the same day"],
        ["Data", "Claim photos analysed by the vendor’s image model"]
      ],
      prompt: "Before the interview, flag anything you want to dig into. Pick up to three.", pick: 3,
      items: [
        { id: "override", text: "“With human override”", good: true, why: "An override is a control only if someone sees it. Who reviews overrides?" },
        { id: "sameday", text: "Same-day payment under $15,000", good: true, why: "Fast money with little review is what organised claim fraud looks for." },
        { id: "photos", text: "Claim photos analysed by the vendor’s model", herring: true, why: "A data-sharing question for Privacy. Note it and route it." },
        { id: "forty", text: "40% of claims fast-tracked", why: "The business case." }
      ],
      next: "opening"
    },
    opening: {
      type: "talk", phase: "opening", dim: "risk",
      lines: [{ who: "marta", say: "Honest customers wait weeks because adjusters check every claim the same way.", mood: "open" }],
      prompt: "How do you open?",
      hints: { objective: "Who can change the outcome of a fraud score, and does anyone see when they do?", sod: "Can the same adjuster override a score and approve the payment?" },
      choices: [
        { kind: "strong", text: "“Who can override a high fraud score, and does anyone review the overrides?”", rapport: 5, set: ["objective"],
          fact: "Any adjuster can override a fraud score to fast-track a claim, and overrides aren’t logged with a reason or reviewed.",
          reply: [{ who: "marta", say: "Any adjuster, if they know the customer’s situation. We trust their judgment. There’s no review.", mood: "neutral" }] },
        { kind: "adequate", text: "“How long do claims take today?”", rapport: 3,
          reply: [{ who: "marta", say: "Eighteen days on average.", mood: "open" }],
          coach: "Context. Ask about the override." },
        { kind: "weak", text: "“How does the image model work?”",
          reply: [{ who: "theo", say: "It checks photos for damage consistency and reused images.", mood: "open" }],
          coach: "Interesting, but the gap is elsewhere." },
        { kind: "counter", text: "“Same-day payment is an invitation to fraud.”", rapport: -15,
          reply: [{ who: "marta", say: "So is treating every customer as a suspect.", mood: "defensive" }],
          coach: "Ask how it’s controlled before judging it." }
      ],
      next: "demo"
    },
    demo: {
      type: "talk", phase: "walkthrough", dim: "evidence",
      lines: [
        { who: "theo", say: "A storm claim comes in. Score: 18 out of 100. Low risk, fast-tracked, paid today.", mood: "open" },
        { who: "theo", say: "This one scores 82. It goes to an adjuster.", mood: "neutral" },
        { who: "marta", say: "If the adjuster knows it’s fine, one click overrides it to fast track.", mood: "neutral",
          note: { id: "override", kind: "clue", label: "One-click override to fast track, no reason recorded" } },
        { who: "theo", say: "We also check the photos for signs of reuse.", mood: "neutral",
          note: { id: "photos", kind: "herring", label: "Photos analysed by vendor (route to Privacy)" } }
      ],
      prompt: "What do you ask?",
      hints: { notice: "If an adjuster overrode scores for friends, what would show it?", evidence: "Ask for the pilot’s override data." },
      choices: [
        { kind: "strong", text: "“If one adjuster overrode high scores for the same repair shop every week, would anyone notice?”", set: ["clue"],
          fact: "No. Overrides aren’t logged with a reason, aren’t reported, and the same adjuster approves the payment.",
          reply: [{ who: "theo", say: "The override is recorded as a status change, without a reason. There’s no override report.", mood: "hesitant" }] },
        { kind: "adequate", text: "“How accurate are the scores?”", set: ["assurance"],
          reply: [{ who: "theo", say: "It catches 85% of known fraud in back-testing.", mood: "open" }],
          coach: "A good score doesn’t help if anyone can overrule it unseen." },
        { kind: "weak", text: "“Does it work for car claims too?”",
          reply: [{ who: "theo", say: "Next year.", mood: "neutral" }],
          coach: "Off the risk." }
      ],
      next: "sowhat"
    },
    sowhat: {
      type: "talk", phase: "probe", dim: "conseq", lines: [],
      prompt: "What do you ask next?",
      hints: { sowhat: "How much could go through overridden claims in a year?" },
      choices: [
        { kind: "strong", text: "“What could flow through overridden high-score claims in a year if nobody looked?”", set: ["sized"],
          fact: "About 2,000 claims a year score high; at an average of $9,000, even a small share overridden for the wrong reasons is significant.",
          reply: [{ who: "marta", say: "About two thousand claims score high each year, averaging nine thousand. If even ten percent were waved through wrongly…", mood: "hesitant" }] },
        { kind: "adequate", text: "“Have you had adjuster fraud before?”",
          reply: [{ who: "marta", say: "Once, years ago, with a repair shop.", mood: "neutral" }],
          coach: "It has happened. Size what it could cost now." },
        { kind: "weak", text: "“What’s the customer satisfaction impact?”",
          reply: [{ who: "marta", say: "Huge, we think.", mood: "open" }],
          coach: "The value, not the risk." }
      ],
      next: "evidence"
    },
    evidence: {
      type: "evidence", phase: "evidence", dim: "evidence", prompt: "Ask for two pieces of evidence before you decide.", pick: 2,
      items: [
        { id: "overrides", quality: "strong", label: "Overrides in the pilot, by adjuster", doc: ["Overrides of high scores: 64", "One adjuster: 19 of them", "12 of those 19 used the same repair shop"], set: ["clue"] },
        { id: "settings", quality: "strong", label: "Override settings", doc: ["Reason required: no", "Second approval: no", "Override report: not available"], set: ["clue"] },
        { id: "back", quality: "adequate", label: "Back-testing report", doc: ["Known fraud scored high: 85%", "Overrides: not modelled"] },
        { id: "testimonial", quality: "weak", label: "Insurer testimonial", doc: ["“Customers love same-day payment”"] }
      ],
      next: "decision"
    },
    decision: {
      type: "decision", phase: "decision", prompt: "Time to decide. What’s your call on ClaimSense?",
      conditions: [
        { id: "reason", role: "right", text: "Overrides need a written reason and are logged permanently" },
        { id: "second", role: "right", text: "Overrides of high scores need a second approver before payment" },
        { id: "review", role: "right", text: "Weekly override report by adjuster, repair shop and payee, reviewed by Fraud/Risk" },
        { id: "validate", role: "right", text: "Test the override controls in staging before go-live" },
        { id: "photos", role: "nice", text: "Confirm the photo model flags reused images across claims" },
        { id: "nooverride", role: "over", text: "No overrides allowed at all", why: "Adjusters do know things the model doesn’t. Make overrides visible instead." },
        { id: "data", role: "offscope", text: "Stop sending claim photos to the vendor", why: "A data-sharing question. Route it to Privacy." }
      ],
      weights: { reason: 0.25, second: 0.3, review: 0.25, validate: 0.2 }
    }
  },
  endings: [
    { when: { decision: ["reject"] }, ending: "over" },
    { when: { condsAny: ["nooverride"] }, ending: "over" },
    { when: { decision: ["conditions", "escalate"], condsAll: ["second", "review"] }, ending: "caught" },
    { when: { decision: ["conditions", "escalate"], condsAny: ["reason", "second", "review"] }, ending: "partial" },
    { when: {}, ending: "missed" }
  ],
  outcomes: {
    caught: { kind: "right", title: "Caught at intake", jump: "Five months later", result: "Collusion spotted early", panels: [
      "An adjuster and a repair shop start staging storm-damage claims.",
      "Each override needs a second approver, who asks for more photos.",
      "The weekly report shows the same shop on most of one adjuster’s overrides.",
      "An investigation starts before the third claim is paid."] },
    partial: { kind: "missed", title: "Found, but late", jump: "Ten months later", result: "About $260,000 paid", panels: [
      "An adjuster and a repair shop stage claims and override the scores.",
      "Overrides are now recorded, but nobody reviews them regularly.",
      "About $260,000 is paid before an annual review spots the pattern.",
      "Recovery is slow and partial."] },
    missed: { kind: "missed", title: "Found after the loss", jump: "A year later", result: "About $720,000 paid", panels: [
      "An adjuster and a repair shop stage storm-damage claims.",
      "Every high score is overridden with one click, leaving no reason behind.",
      "Over a year, about $720,000 is paid on 80 claims.",
      "A tip-off from a competitor shop starts the investigation."] },
    over: { kind: "over", title: "Over-controlled", jump: "Three months later", result: "Trust lost with adjusters", panels: [
      "With no overrides, genuine claims with odd scores wait weeks.",
      "Adjusters complain the model is overruling their judgment.",
      "Claims leadership asks for overrides back, urgently.",
      "They come back as before: one click, no reason."] }
  },
  turningPoints: [
    { when: { flags: ["assurance"], notFlags: ["clue"] }, text: "You asked how good the scores were. The gap was that anyone could overrule them unseen." },
    { when: { decision: ["conditions", "escalate"], condsNone: ["second"] }, on: ["missed", "partial"], text: "The adjuster who overrode a score could still approve the payment alone." },
    { when: { decision: ["conditions", "escalate"], condsNone: ["review"] }, on: ["partial"], text: "Overrides were recorded, but nobody looked at them regularly." },
    { when: { decision: ["approve"] }, text: "You approved with no conditions." },
    { when: { condsAny: ["nooverride"] }, text: "Banning overrides led to their return with no controls." },
    { when: { decision: ["reject"] }, text: "Rejecting it kept honest customers waiting and the business frustrated." }
  ],
  debrief: {
    observation: {
      condition: "An adjuster overrode high fraud scores on 80 staged claims, and about $720,000 was paid to a colluding repair shop.",
      criteria: "Overrides of fraud controls must be justified, approved by a second person and reviewed.",
      cause: "Approval accepted “human override” as a control, but overrides needed no reason or second approval and were never reviewed.",
      effect: "About $720,000 paid on staged claims, and an internal fraud case.",
      rec: "Require reasons and a second approver for overrides, review an override report weekly, and test the controls before go-live."
    },
    writeUp: { options: [
      { text: "Overrides needed no reason or second approval and were never reviewed, so one adjuster could bypass the model.", right: true },
      { text: "The fraud model missed the staged claims." },
      { text: "The repair shop was dishonest." }],
      why: "The model scored the claims high; it worked. The shop’s dishonesty is the motive. The gap was an override nobody could see." },
    soWhat: ["One-click override, no reason", "The same adjuster approves the payment", "No report shows who overrides what", "Collusion runs for a year", "About $720,000 paid on staged claims"],
    ideal: [
      "Open by asking who can override a high score and whether anyone reviews it.",
      "Ask whether one adjuster favouring one shop would be noticed.",
      "Size it: about 2,000 high-score claims a year, averaging $9,000.",
      "Ask for the pilot’s overrides by adjuster and the override settings.",
      "Approve with conditions: reasons, a second approver, a weekly override report and a staging test."
    ],
    takeaway: "A human override is a control only if it’s justified, approved and reviewed. Otherwise it’s a back door around the model.",
    term: "Override controls"
  }
});
