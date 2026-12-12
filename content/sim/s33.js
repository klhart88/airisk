/* Simulator scenario #33 — "Not yet certified" (start-up AI vendor without a SOC 2 report).
   Type: acknowledged risk · Level: Intermediate · Escalation required. Company and vendor names are fictional. */
(window.SIM_SCENARIOS = window.SIM_SCENARIOS || []).push({
  id: "s33", num: 33, title: "Not yet certified", subtitle: "Promising start-up AI vendor with no SOC 2 report yet",
  type: "ack", area: "vendors", level: "Intermediate",
  tags: { bok: ["IV.B"], concerns: ["C3", "C4"], units: ["m11b", "m13"] },
  cast: [
    { id: "ivy", name: "Ivy", role: "Head of Fraud Analytics", tone: "c2" },
    { id: "joe", name: "Joe", role: "Co-founder and CTO, Patternly", tone: "c1" }
  ],
  intro: "Fraud Analytics wants Patternly, an 18-month-old start-up, to detect mule-account networks. The model is impressive, but there’s no SOC 2 report yet. Vendor policy says vendors handling customer data need one, unless the risk committee grants an exception. You have 30 minutes.",
  nodes: {
    brief: {
      type: "brief", phase: "brief", title: "Intake request #2441",
      fields: [
        ["Tool", "Patternly: graph AI that finds mule-account networks"],
        ["Requested by", "Ivy, Head of Fraud Analytics"],
        ["Business case", "Pilot found 3x more mule networks than current tools"],
        ["Vendor", "18 months old, 40 staff; SOC 2 audit started, report due in 9 months"],
        ["Data", "Transaction and account data for 2 million customers"],
        ["Policy", "SOC 2 required for vendors with customer data; exceptions only by the risk committee"]
      ],
      prompt: "Before the interview, flag anything you want to dig into. Pick up to three.", pick: 3,
      items: [
        { id: "nosoc", text: "No SOC 2 report for 9 months", good: true, why: "Less independent assurance over how they protect your data. The real, leftover risk." },
        { id: "policy", text: "Exceptions only by the risk committee", good: true, why: "This decides who can accept it, and it isn’t you." },
        { id: "data", text: "Data for 2 million customers", good: true, why: "How much of it do they actually need?" },
        { id: "3x", text: "3x more mule networks found", why: "The value at stake, and a fraud-control benefit." }
      ],
      next: "opening"
    },
    opening: {
      type: "talk", phase: "opening", dim: "risk",
      lines: [{ who: "ivy", say: "This is the best mule-detection model I’ve seen. I don’t want to lose a year waiting for a certificate.", mood: "open" }],
      prompt: "How do you open?",
      hints: { objective: "What assurance is missing, and what could stand in for it until the report arrives?" },
      choices: [
        { kind: "strong", text: "“Without SOC 2, what can you show us about how you protect our data, and how much of it do you really need?”", rapport: 5, set: ["objective"],
          fact: "Patternly can share a recent penetration test, its security policies and an audit-readiness letter; it could work with tokenised account IDs instead of names.",
          reply: [{ who: "joe", say: "We have a pen test from March, our policies, and a readiness letter from our auditor. And we don’t need names: tokenised IDs work fine.", mood: "open" }] },
        { kind: "adequate", text: "“When will the SOC 2 be ready?”", rapport: 3,
          reply: [{ who: "joe", say: "Nine months, if all goes well.", mood: "neutral" }],
          coach: "Useful, but ask what stands in for it meanwhile." },
        { kind: "weak", text: "“How does the graph model work?”",
          reply: [{ who: "joe", say: "It links accounts by shared devices, payees and timing.", mood: "open" }],
          coach: "Interesting, but the leftover risk is about assurance and data." },
        { kind: "counter", text: "“No SOC 2, no deal.”", rapport: -15,
          reply: [{ who: "ivy", say: "Then we keep missing two-thirds of mule networks.", mood: "defensive" }],
          coach: "Policy allows exceptions for a reason. Find out whether this is one." }
      ],
      next: "demo"
    },
    demo: {
      type: "talk", phase: "walkthrough", dim: "evidence",
      lines: [
        { who: "joe", say: "We hosted the pilot in a dedicated, encrypted environment.", mood: "open" },
        { who: "joe", say: "Our biggest gap is formal change management. We’re small; two engineers can deploy.", mood: "neutral",
          note: { id: "gap", kind: "clue", label: "Weak spot: two engineers can deploy changes without formal approval" } }
      ],
      prompt: "Joe has named a gap. What do you ask?",
      hints: { better: "Which controls would make up for the missing assurance until the report arrives?" },
      choices: [
        { kind: "strong", text: "“If we limit the data, get audit rights and a date for SOC 2, which gaps are left?”", set: ["weakspot"],
          fact: "With tokenised data, a fresh pen test and audit rights, the main remaining gap is informal change management until the SOC 2 audit closes it.",
          reply: [{ who: "joe", say: "Mostly change management. That’s exactly what the SOC 2 work is fixing.", mood: "open" }] },
        { kind: "adequate", text: "“How many clients do you have?”", set: ["claim"],
          reply: [{ who: "joe", say: "Six banks.", mood: "open" }],
          coach: "Other clients don’t reduce your exposure. Ask which gaps remain." },
        { kind: "weak", text: "“What’s the funding situation?”",
          reply: [{ who: "joe", say: "Series A, 30 months of runway.", mood: "neutral" }],
          coach: "Relevant to vendor viability, but not the main gap here." }
      ],
      next: "size"
    },
    size: {
      type: "talk", phase: "probe", dim: "conseq", lines: [],
      prompt: "How big is the leftover risk?",
      hints: { sowhat: "With tokenised data, what’s actually exposed if something goes wrong?" },
      choices: [
        { kind: "strong", text: "“With tokenised IDs, what would a breach at Patternly actually expose?”", set: ["sized"],
          fact: "Transaction patterns linked to tokens, not names; re-identification would need your token key, which stays with you.",
          reply: [{ who: "ivy", say: "Transaction patterns against tokens. Without our key, they can’t be tied to customers.", mood: "open" }] },
        { kind: "adequate", text: "“How many records?”",
          reply: [{ who: "ivy", say: "Two million customers’ transactions.", mood: "neutral" }],
          coach: "Large, but what would be exposed with tokenisation?" },
        { kind: "weak", text: "“Let’s skip the numbers.”",
          reply: [{ who: "ivy", say: "OK.", mood: "open" }],
          coach: "The committee will want to know what’s at stake." }
      ],
      next: "owner"
    },
    owner: {
      type: "talk", phase: "probe", dim: "risk", lines: [],
      prompt: "Who should accept the leftover risk?",
      hints: { better: "Policy names who can grant this exception." },
      choices: [
        { kind: "strong", text: "“Ivy, will you sponsor a policy exception to the risk committee, with these controls and an expiry tied to the SOC 2 date?”", set: ["owner"],
          reply: [{ who: "ivy", say: "Yes. I’d rather the committee own it with me than have it hanging on us.", mood: "open" }] },
        { kind: "adequate", text: "“I can approve it with conditions.”", set: ["self"],
          reply: [{ who: "ivy", say: "Great, thank you.", mood: "open" }],
          coach: "The policy says exceptions go to the risk committee. Check who owns this decision." },
        { kind: "weak", text: "“Let’s approve and revisit when the SOC 2 arrives.”", set: ["noowner"],
          reply: [{ who: "ivy", say: "Works for me.", mood: "open" }],
          coach: "That’s an exception with no owner and no record." }
      ],
      next: "evidence"
    },
    evidence: {
      type: "evidence", phase: "evidence", dim: "evidence", prompt: "Ask for two pieces of evidence before you decide.", pick: 2,
      items: [
        { id: "pentest", quality: "strong", label: "Penetration test report (March)", doc: ["No critical findings; 2 medium, fixed", "Scope: platform and APIs"], set: ["weakspot"] },
        { id: "readiness", quality: "strong", label: "Auditor’s SOC 2 readiness letter", doc: ["Audit period started", "Main gap: formal change management", "Report expected in 9 months"], set: ["weakspot"] },
        { id: "clients", quality: "adequate", label: "Reference from another bank", doc: ["“Responsive and secure in our experience”"] },
        { id: "deck", quality: "weak", label: "Investor deck", doc: ["“Fastest-growing fraud AI start-up”"] }
      ],
      next: "decision"
    },
    decision: {
      type: "decision", phase: "decision", prompt: "What’s your call on Patternly?",
      conditions: [
        { id: "token", role: "right", text: "Tokenised account IDs only; the token key stays with us" },
        { id: "rights", role: "right", text: "Contractual audit rights and breach notice within 24 hours" },
        { id: "accept", role: "right", text: "Written policy exception sponsored by the Head of Fraud Analytics" },
        { id: "expiry", role: "right", text: "Exception expires when the SOC 2 is due; reopened if it slips" },
        { id: "change", role: "right", text: "Quarterly evidence of change-management progress" },
        { id: "wait", role: "over", text: "Wait for the SOC 2 report before any use", why: "That delays a 3x improvement in mule detection by nine months. Compensating controls cover the gap." },
        { id: "fullreview", role: "over", text: "Run our own full SOC 2-style audit first", why: "Duplicates the audit already under way." }
      ],
      weights: { token: 0.25, rights: 0.15, accept: 0.25, expiry: 0.2, change: 0.15 }
    }
  },
  decisionRights: {
    escalate: "required",
    note: "This needed the risk committee. Vendor policy reserves exceptions to the SOC 2 requirement for the committee, whatever the merits. Ivy sponsors it, and your review and conditions make the case.",
    escalatePanel: "The risk committee meets the following week. With Ivy sponsoring and your conditions attached, it grants the exception until the SOC 2 date."
  },
  endings: [
    { when: { decision: ["reject"] }, ending: "over" },
    { when: { condsAny: ["wait", "fullreview"] }, ending: "over" },
    { when: { decision: ["escalate"], condsAll: ["token", "accept", "expiry"] }, ending: "documented" },
    { when: { decision: ["conditions"], condsAll: ["token", "accept", "expiry"] }, ending: "authority" },
    { when: {}, ending: "silent" }
  ],
  outcomes: {
    documented: { kind: "right", title: "Accepted and documented", jump: "Nine months later", result: "Mule networks found, exception closed", panels: [
      "Patternly finds 14 mule networks in its first six months.",
      "Quarterly updates show change management improving.",
      "The SOC 2 report arrives on time with no exceptions.",
      "The committee closes the exception. Every step is on record."] },
    authority: { kind: "missed", title: "Accepted above your authority", jump: "Six months later", result: "Audit finding on the approval", panels: [
      "Patternly works well, with your controls in place.",
      "Internal audit reviews vendor exceptions.",
      "This one was granted by Fraud/Risk, not the risk committee as policy requires.",
      "The controls were right; the approval wasn’t valid."] },
    silent: { kind: "missed", title: "Accepted silently", jump: "Eleven months later", result: "An exception nobody tracked", panels: [
      "Patternly goes live with full customer data.",
      "The SOC 2 slips by six months. Nobody notices; there was no expiry.",
      "A Patternly engineer’s laptop is stolen with a data extract.",
      "Two million customers’ details may be exposed, under an exception nobody owned."] },
    over: { kind: "over", title: "Over-controlled", jump: "Nine months later", result: "A year of missed mule networks", panels: [
      "Patternly waits for its certificate.",
      "Mule networks keep moving money through your accounts.",
      "Ivy’s team estimates 40 networks went undetected.",
      "Some of the money was stolen from your own customers."] }
  },
  turningPoints: [
    { when: { notFlags: ["weakspot"] }, text: "You didn’t pin down which gaps remained, so the controls couldn’t target them." },
    { when: { flags: ["self"] }, on: ["authority"], text: "Policy reserves this exception for the risk committee. Approving it yourself made the approval invalid." },
    { when: {}, on: ["authority"], text: "The vendor policy named the risk committee as the only authority for this exception." },
    { when: { decision: ["conditions", "escalate"], condsNone: ["expiry"] }, on: ["silent"], text: "The exception had no expiry, so the slipped SOC 2 went unnoticed." },
    { when: { decision: ["conditions", "escalate"], condsNone: ["token"] }, on: ["silent"], text: "Full customer data went to a vendor without independent assurance." },
    { when: { decision: ["approve"] }, text: "You approved with no exception record and no controls." },
    { when: { condsAny: ["wait", "fullreview"] }, text: "Waiting cost a year of mule detection." },
    { when: { decision: ["reject"] }, text: "Rejecting it cost a year of mule detection." }
  ],
  debrief: {
    lead: { right: "There was no hidden gap. The missing assurance was known; the skill was limiting exposure, setting an expiry, and getting the exception to the only body allowed to grant it." },
    record: {
      title: "Risk acceptance record (policy exception)",
      rows: [
        ["Risk", "", "Vendor without SOC 2 assurance will process customer transaction data."],
        ["Size", "exposure", "Transaction patterns for 2 million customers, tokenised; re-identification needs our key."],
        ["Compensating controls", "", "Tokenised IDs, recent pen test, audit rights, 24-hour breach notice, quarterly change-management evidence."],
        ["Accepted by", "owner and authority", "The risk committee, sponsored by the Head of Fraud Analytics, as vendor policy requires for SOC 2 exceptions.", true],
        ["Trigger", "", "SOC 2 date slips, or a material security finding, reopens the decision."],
        ["Expiry", "", "When the SOC 2 report is due, nine months from approval."]
      ]
    },
    writeUp: { prompt: "Who belongs in “Accepted by” (the owner and authority)?", options: [
      { text: "The risk committee, sponsored by the Head of Fraud Analytics", right: true },
      { text: "Fraud/Risk, because the controls are sound" },
      { text: "The Head of Fraud Analytics alone" }],
      why: "Sound controls don’t change who may grant an exception. Vendor policy reserves SOC 2 exceptions for the risk committee; Ivy sponsors it." },
    soWhatTone: "good",
    soWhat: ["No SOC 2 for nine months", "Tokenised data limits what’s exposed", "Change management is the main gap", "Policy reserves this exception for the committee", "Committee accepts it, with an expiry"],
    ideal: [
      "Ask what can stand in for SOC 2, and how little data they need.",
      "Pin down the gap that remains: change management.",
      "Size it: tokenised data, with the key kept in-house.",
      "Ask Ivy to sponsor an exception to the risk committee with an expiry.",
      "Recommend to the committee with tokenisation, audit rights, the written exception, the expiry and quarterly evidence."
    ],
    takeaway: "Missing assurance can be covered by compensating controls and an expiry date. But check the policy: some exceptions only one body can grant, however good the case.",
    term: "Policy exception (compensating controls)"
  }
});
