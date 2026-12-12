/* Simulator scenario #20 — "Ninety percent" (new AI fraud-detection vendor replacing legacy rules).
   Type: risk present · Level: Intermediate. Company and vendor names are fictional. */
(window.SIM_SCENARIOS = window.SIM_SCENARIOS || []).push({
  id: "s20", num: 20, title: "Ninety percent", subtitle: "New AI fraud-detection vendor replacing your legacy rules",
  type: "risk", area: "vendors", level: "Intermediate",
  tags: { bok: ["IV.B", "IV.C"], concerns: ["C2", "C4"], units: ["m11b", "m14a"] },
  cast: [
    { id: "sam", name: "Samir", role: "Head of Fraud Operations", tone: "c2" },
    { id: "fay", name: "Fay", role: "Sales director, Sentinel AI", tone: "c1" }
  ],
  intro: "Fraud Operations wants to replace its legacy card-fraud rules with Sentinel AI. The vendor promises 90% detection. Samir wants to switch off the old rules on day one to save license costs. You have 30 minutes.",
  nodes: {
    brief: {
      type: "brief", phase: "brief", title: "Intake request #2407",
      fields: [
        ["Tool", "Sentinel AI: machine-learning card-fraud detection"],
        ["Requested by", "Samir, Head of Fraud Operations"],
        ["Business case", "Replace legacy rules; save $400,000 a year in licenses and analyst time"],
        ["Vendor claim", "“Detects 90% of fraud with half the false alarms.”"],
        ["Cutover", "Legacy rules switched off on day one"],
        ["Volume", "About $2.4B in card spend a year"]
      ],
      prompt: "Before the interview, flag anything you want to dig into. Pick up to three.", pick: 3,
      items: [
        { id: "ninety", text: "“Detects 90% of fraud”", good: true, why: "On whose data? Another bank’s fraud isn’t your fraud." },
        { id: "cutover", text: "Legacy rules off on day one", good: true, why: "No fallback, and no way to compare old and new." },
        { id: "half", text: "“Half the false alarms”", good: true, why: "Also a claim to test on your own data." },
        { id: "save", text: "Saves $400,000 a year", why: "The business case." }
      ],
      next: "opening"
    },
    opening: {
      type: "talk", phase: "opening", dim: "risk",
      lines: [{ who: "sam", say: "Our rules are fifteen years old. Fraudsters know them better than we do.", mood: "open" }],
      prompt: "How do you open?",
      hints: { evidence: "Where does 90% come from? Whose transactions, which fraud types, what period?", better: "Is there a way to prove it on your data before you switch off the old rules?" },
      choices: [
        { kind: "strong", text: "“Where does the 90% come from: whose data, which fraud types, and has it been run on our transactions?”", rapport: 5, set: ["objective"],
          fact: "The 90% comes from a pooled benchmark of other clients’ data. It hasn’t been run on your transactions.",
          reply: [{ who: "fay", say: "It’s from our consortium benchmark across 30 issuers. We haven’t run it on your data yet.", mood: "neutral" }] },
        { kind: "adequate", text: "“Why replace the rules now?”", rapport: 3,
          reply: [{ who: "sam", say: "License renewal is due, and losses are creeping up.", mood: "open" }],
          coach: "Ask where the vendor’s number comes from." },
        { kind: "weak", text: "“Does it support contactless?”",
          reply: [{ who: "fay", say: "All channels.", mood: "open" }],
          coach: "A feature question." },
        { kind: "counter", text: "“Every vendor says 90%.”", rapport: -15,
          reply: [{ who: "fay", say: "Ours is audited.", mood: "defensive" }],
          coach: "Ask what was audited." }
      ],
      next: "demo"
    },
    demo: {
      type: "talk", phase: "walkthrough", dim: "evidence",
      lines: [
        { who: "fay", say: "Sentinel scores every transaction in 40 milliseconds.", mood: "open" },
        { who: "fay", say: "Our benchmark shows 90% detection across the consortium.", mood: "open",
          note: { id: "bench", kind: "clue", label: "90% is a consortium benchmark, not your data" } },
        { who: "sam", say: "We’ll turn the old rules off at go-live and redeploy two analysts.", mood: "neutral",
          note: { id: "off", kind: "clue", label: "Legacy rules off at go-live: no side-by-side comparison" } }
      ],
      prompt: "What do you ask?",
      hints: { better: "Running both side by side for a few weeks would show the real number." },
      choices: [
        { kind: "strong", text: "“Could we run Sentinel alongside the rules on our own transactions first, and compare what each catches?”", set: ["clue"],
          fact: "A side-by-side run is possible in 6–8 weeks. The vendor admits detection varies widely by portfolio.",
          reply: [{ who: "fay", say: "We can do a shadow run. Detection does vary by portfolio… some clients see 70%.", mood: "hesitant" }] },
        { kind: "adequate", text: "“Who audited the benchmark?”", set: ["assurance"],
          reply: [{ who: "fay", say: "A big-four firm.", mood: "open" }],
          coach: "The audit confirms the benchmark was calculated correctly, not that it applies to you." },
        { kind: "weak", text: "“How fast is the scoring?”",
          reply: [{ who: "fay", say: "Forty milliseconds.", mood: "open" }],
          coach: "Speed isn’t the risk." }
      ],
      next: "sowhat"
    },
    sowhat: {
      type: "talk", phase: "probe", dim: "conseq", lines: [],
      prompt: "What do you ask next?",
      hints: { sowhat: "If real detection is 70% instead of 90%, what’s the difference in losses?" },
      choices: [
        { kind: "strong", text: "“If detection on our portfolio is 70%, not 90%, what does that cost us in a year?”", set: ["sized"],
          fact: "Attempted fraud is about $12M a year; each 10 points of detection is about $1.2M in losses.",
          reply: [{ who: "sam", say: "We see about twelve million in attempted fraud a year. Twenty points lower is about two and a half million more in losses.", mood: "hesitant" }] },
        { kind: "adequate", text: "“What do the rules catch today?”",
          reply: [{ who: "sam", say: "About 75%, we think.", mood: "neutral" }],
          coach: "So the switch could even be worse. Size the gap." },
        { kind: "weak", text: "“Can it explain decisions to customers?”",
          reply: [{ who: "fay", say: "Yes, reason codes.", mood: "open" }],
          coach: "Off the risk." }
      ],
      next: "evidence"
    },
    evidence: {
      type: "evidence", phase: "evidence", dim: "evidence", prompt: "Ask for two pieces of evidence before you decide.", pick: 2,
      items: [
        { id: "shadow", quality: "strong", label: "Results of a 4-week shadow run on a sample of your transactions", doc: ["Sentinel detection: 71%", "Legacy rules detection: 74%", "Fraud caught by rules but missed by Sentinel: mostly card-testing"], set: ["clue"] },
        { id: "method", quality: "strong", label: "Benchmark method", doc: ["30 issuers, pooled", "Weighted toward large credit portfolios", "Your mix (debit, small business): under-represented"], set: ["clue"] },
        { id: "audit", quality: "adequate", label: "Benchmark audit letter", doc: ["Calculation verified", "Applicability to individual clients: not assessed"] },
        { id: "gartner", quality: "weak", label: "Analyst ranking", doc: ["“Visionary” quadrant"] }
      ],
      next: "decision"
    },
    decision: {
      type: "decision", phase: "decision", prompt: "Time to decide. What’s your call on Sentinel AI?",
      conditions: [
        { id: "parallel", role: "right", text: "Run side by side on your data for at least 8 weeks before retiring the rules" },
        { id: "criteria", role: "right", text: "Set go/no-go criteria in advance: detection and false alarms at least as good as today" },
        { id: "keep", role: "right", text: "Keep rules that catch fraud types Sentinel misses (such as card testing)" },
        { id: "monitor", role: "right", text: "Monthly detection report after cutover, with a rollback plan" },
        { id: "contract", role: "right", text: "Contract terms tied to detection on your data, not the benchmark" },
        { id: "never", role: "over", text: "Keep both systems running permanently", why: "That doubles cost forever. A side-by-side run with clear criteria answers the question." },
        { id: "codes", role: "nice", text: "Check reason codes for customer communications" }
      ],
      weights: { parallel: 0.3, criteria: 0.2, keep: 0.2, monitor: 0.15, contract: 0.15 }
    }
  },
  endings: [
    { when: { decision: ["reject"] }, ending: "over" },
    { when: { condsAny: ["never"] }, ending: "over" },
    { when: { decision: ["conditions", "escalate"], condsAll: ["parallel", "keep"] }, ending: "caught" },
    { when: { decision: ["conditions", "escalate"], condsAny: ["parallel", "monitor", "keep"] }, ending: "partial" },
    { when: {}, ending: "missed" }
  ],
  outcomes: {
    caught: { kind: "right", title: "Caught at intake", jump: "Six months later", result: "Losses down, no blind spot", panels: [
      "The side-by-side run shows Sentinel misses card testing.",
      "The card-testing rules stay; Sentinel replaces the rest.",
      "Combined detection reaches 86%, up from 74%.",
      "Samir still saves most of the license cost."] },
    partial: { kind: "missed", title: "Blind spot found late", jump: "Five months later", result: "About $900,000 in extra losses", panels: [
      "The rules are retired before card testing is understood.",
      "Fraudsters find the gap within weeks.",
      "Monitoring shows rising losses, and some rules are restored.",
      "About $900,000 in extra losses by then."] },
    missed: { kind: "missed", title: "Found after the loss", jump: "Nine months later", result: "About $2.4M in extra losses", panels: [
      "The rules are switched off on day one.",
      "Sentinel catches 71%, not 90%, and misses card testing entirely.",
      "Losses rise by about $2.4M over nine months.",
      "There’s no baseline to prove it, and no rollback plan."] },
    over: { kind: "over", title: "Over-controlled", jump: "Six months later", result: "Double cost, no decision", panels: [
      "Both systems run, with no end date.",
      "Analysts handle two queues of alerts.",
      "The savings never arrive.",
      "Finance cuts Sentinel at renewal without any data."] }
  },
  turningPoints: [
    { when: { flags: ["assurance"], notFlags: ["clue"] }, text: "You accepted that the benchmark was audited. That says it was calculated correctly, not that it applies to you." },
    { when: { decision: ["conditions", "escalate"], condsNone: ["parallel"] }, on: ["missed", "partial"], text: "The rules were retired without testing Sentinel on your own data." },
    { when: { decision: ["conditions", "escalate"], condsNone: ["keep"] }, on: ["partial"], text: "Rules that caught what Sentinel missed were switched off." },
    { when: { decision: ["approve"] }, text: "You approved with no conditions." },
    { when: { condsAny: ["never"] }, text: "Running both forever cost too much and ended without data." },
    { when: { decision: ["reject"] }, text: "Rejecting it left fifteen-year-old rules in place." }
  ],
  debrief: {
    observation: {
      condition: "After legacy rules were switched off, the new AI fraud model detected 71% of fraud instead of the promised 90%, adding about $2.4M in losses.",
      criteria: "Replacement fraud controls must be validated on the organisation’s own data before existing controls are retired.",
      cause: "Approval relied on a pooled vendor benchmark, with no side-by-side run on your transactions and no go/no-go criteria before the rules were switched off.",
      effect: "About $2.4M in extra fraud losses and no baseline to prove it.",
      rec: "Run side by side on your data with criteria set in advance, keep rules for gaps, monitor detection after cutover, and tie contract terms to your results."
    },
    writeUp: { options: [
      { text: "Approval relied on a pooled vendor benchmark, with no side-by-side run on our data before the rules were retired.", right: true },
      { text: "The vendor’s model was poor." },
      { text: "Fraudsters changed tactics." }],
      why: "The model was fine for the portfolios it was built on, and fraudsters always adapt. The gap was not testing it on your data before removing the old control." },
    soWhat: ["90% comes from other banks’ data", "Your portfolio isn’t like theirs", "The old rules are switched off on day one", "Card testing goes undetected", "About $2.4M in extra losses"],
    ideal: [
      "Open by asking where the 90% comes from and whether it was run on your data.",
      "Ask to run Sentinel side by side with the rules first.",
      "Size it: each 10 points of detection is about $1.2M a year.",
      "Ask for shadow-run results and the benchmark method.",
      "Approve with conditions: an 8-week side-by-side run, go/no-go criteria, keep rules for gaps, monitoring and contract terms tied to your data."
    ],
    takeaway: "A vendor’s performance figure is a hypothesis about your data. Prove it side by side before you retire the control you have.",
    term: "Champion–challenger testing"
  }
});
