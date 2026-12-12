/* Simulator scenario #16 — "Preferred supplier" (AI sourcing tool for procurement).
   Type: risk present · Level: Intermediate. Company and vendor names are fictional. */
(window.SIM_SCENARIOS = window.SIM_SCENARIOS || []).push({
  id: "s16", num: 16, title: "Preferred supplier", subtitle: "AI sourcing tool that ranks suppliers for buyers",
  type: "risk", area: "access", level: "Intermediate",
  tags: { bok: ["IV.A"], concerns: ["C7"], units: ["m11a"] },
  cast: [
    { id: "dan", name: "Dan", role: "Procurement Director", tone: "c2" },
    { id: "mei", name: "Mei", role: "Customer success, SourceIQ", tone: "c1" }
  ],
  intro: "Procurement wants SourceIQ to rank suppliers on every sourcing event and speed up awards. Buyers keep the final say. You have 30 minutes.",
  nodes: {
    brief: {
      type: "brief", phase: "brief", title: "Intake request #2392",
      fields: [
        ["Tool", "SourceIQ: AI supplier ranking for sourcing events"],
        ["Requested by", "Dan, Procurement Director"],
        ["Business case", "Awards in 3 days instead of 3 weeks; 4% average savings"],
        ["Vendor claim", "“Objective, data-driven awards. Buyers stay in control.”"],
        ["Spend", "About $180M a year through sourcing events"],
        ["Data", "Supplier pricing shared with the vendor’s benchmark pool"]
      ],
      prompt: "Before the interview, flag anything you want to dig into. Pick up to three.", pick: 3,
      items: [
        { id: "control", text: "“Buyers stay in control”", good: true, why: "In control how? Can a buyer award against the ranking without explaining why?" },
        { id: "spend", text: "$180M a year through sourcing", good: true, why: "Steering even a small share to a favoured supplier is a lot of money." },
        { id: "pool", text: "Pricing shared with a benchmark pool", herring: true, why: "A confidentiality and contract question. Route it to Legal." },
        { id: "fast", text: "Awards in 3 days", why: "The business case." }
      ],
      next: "opening"
    },
    opening: {
      type: "talk", phase: "opening", dim: "risk",
      lines: [{ who: "dan", say: "Our buyers spend weeks on spreadsheets. SourceIQ makes awards objective.", mood: "open" }],
      prompt: "How do you open?",
      hints: { objective: "What happens when a buyer picks a supplier the AI ranked lower?", scenario: "Bid rigging and kickbacks usually need one buyer to steer awards. What would stop that here?" },
      choices: [
        { kind: "strong", text: "“What happens when a buyer awards to a supplier the AI ranked lower?”", rapport: 5, set: ["objective"],
          fact: "Buyers can override the ranking with one click. No reason is required and nobody reviews overrides.",
          reply: [{ who: "mei", say: "One click. Buyers know things the data doesn’t, so we don’t ask for a reason.", mood: "open" }] },
        { kind: "adequate", text: "“How are suppliers scored?”", rapport: 3,
          reply: [{ who: "mei", say: "Price, quality history, delivery and risk ratings.", mood: "open" }],
          coach: "Ask what happens when a buyer disagrees." },
        { kind: "weak", text: "“Can suppliers bid on mobile?”",
          reply: [{ who: "mei", say: "Yes.", mood: "open" }],
          coach: "A feature question." },
        { kind: "counter", text: "“Buyers will just game it.”", rapport: -15,
          reply: [{ who: "dan", say: "My buyers are professionals.", mood: "defensive" }],
          coach: "Ask what the tool records, not what people might do." }
      ],
      next: "demo"
    },
    demo: {
      type: "talk", phase: "walkthrough", dim: "evidence",
      lines: [
        { who: "mei", say: "Three bids come in. SourceIQ ranks them: A, B, C.", mood: "open" },
        { who: "mei", say: "The buyer can award to any of them. Here she picks C.", mood: "neutral",
          note: { id: "override", kind: "clue", label: "Award against the ranking with no reason" } },
        { who: "dan", say: "Buyers also add new suppliers to events themselves.", mood: "neutral",
          note: { id: "add", kind: "clue", label: "Buyers add suppliers, with no conflict-of-interest check" } },
        { who: "mei", say: "Pricing goes into our benchmark pool, anonymised.", mood: "neutral",
          note: { id: "pool", kind: "herring", label: "Benchmark pool (route to Legal)" } }
      ],
      prompt: "What do you ask?",
      hints: { notice: "If one buyer kept awarding against the ranking to the same supplier, what would show it?" },
      choices: [
        { kind: "strong", text: "“If a buyer kept awarding against the ranking to the same supplier, would anyone see it? Are suppliers checked against employees?”", set: ["clue"],
          fact: "No override report exists, and suppliers aren’t checked against employee or related-party records.",
          reply: [{ who: "mei", say: "There’s no override report out of the box. And conflict checks are outside our scope.", mood: "hesitant" }] },
        { kind: "adequate", text: "“How objective is the ranking?”", set: ["assurance"],
          reply: [{ who: "mei", say: "Fully data-driven, audited for bias.", mood: "open" }],
          coach: "The ranking can be perfect and still be ignored. Ask about overrides." },
        { kind: "weak", text: "“Which categories does it handle?”",
          reply: [{ who: "mei", say: "Most indirect spend.", mood: "open" }],
          coach: "A feature question." }
      ],
      next: "sowhat"
    },
    sowhat: {
      type: "talk", phase: "probe", dim: "conseq", lines: [],
      prompt: "What do you ask next?",
      hints: { sowhat: "How much could one buyer steer in a year?" },
      choices: [
        { kind: "strong", text: "“How much spend does one buyer award in a year, with no second approval?”", set: ["sized"],
          fact: "Senior buyers award up to $8M a year each, with no second approval below $500,000 per event.",
          reply: [{ who: "dan", say: "Senior buyers handle up to eight million a year. Below half a million an event, there’s no second sign-off.", mood: "hesitant" }] },
        { kind: "adequate", text: "“Have you had procurement fraud before?”",
          reply: [{ who: "dan", say: "A kickback case three years ago.", mood: "neutral" }],
          coach: "Size what one buyer could steer now." },
        { kind: "weak", text: "“What savings do other clients see?”",
          reply: [{ who: "mei", say: "About 4%.", mood: "open" }],
          coach: "The value, not the risk." }
      ],
      next: "evidence"
    },
    evidence: {
      type: "evidence", phase: "evidence", dim: "evidence", prompt: "Ask for two pieces of evidence before you decide.", pick: 2,
      items: [
        { id: "pilot", quality: "strong", label: "Pilot awards made against the ranking, by buyer and supplier", doc: ["Awards against the ranking: 22 of 140", "One buyer: 9 of the 22", "7 of those 9 to the same supplier"], set: ["clue"] },
        { id: "conflict", quality: "strong", label: "Supplier records matched against employee addresses and bank accounts", doc: ["Suppliers added in the pilot: 18", "Match to an employee address: 1 (the same supplier)"], set: ["clue"] },
        { id: "bias", quality: "adequate", label: "Ranking-model audit", doc: ["Ranking consistent and explainable", "Buyer overrides: not covered"] },
        { id: "savings", quality: "weak", label: "Savings case study", doc: ["“$12M saved in year one”"] }
      ],
      next: "decision"
    },
    decision: {
      type: "decision", phase: "decision", prompt: "Time to decide. What’s your call on SourceIQ?",
      conditions: [
        { id: "reason", role: "right", text: "Awards against the ranking need a written reason and a second approver" },
        { id: "coi", role: "right", text: "New suppliers checked against employee and related-party records" },
        { id: "report", role: "right", text: "Quarterly override report by buyer and supplier, reviewed by Fraud/Risk" },
        { id: "validate", role: "right", text: "Test the override workflow before go-live" },
        { id: "rotate", role: "nice", text: "Rotate buyers across categories every two years" },
        { id: "lowest", role: "over", text: "Buyers must always award to the top-ranked supplier", why: "Buyers do know things the data doesn’t. Make overrides visible instead." },
        { id: "pool", role: "offscope", text: "Opt out of the benchmark pool", why: "A confidentiality question. Route it to Legal." }
      ],
      weights: { reason: 0.3, coi: 0.25, report: 0.25, validate: 0.2 }
    }
  },
  endings: [
    { when: { decision: ["reject"] }, ending: "over" },
    { when: { condsAny: ["lowest"] }, ending: "over" },
    { when: { decision: ["conditions", "escalate"], condsAll: ["reason", "coi"] }, ending: "caught" },
    { when: { decision: ["conditions", "escalate"], condsAny: ["reason", "coi", "report"] }, ending: "partial" },
    { when: {}, ending: "missed" }
  ],
  outcomes: {
    caught: { kind: "right", title: "Caught at intake", jump: "Five months later", result: "Conflict stopped at the door", panels: [
      "A buyer adds a new supplier to a facilities event.",
      "The conflict check matches its bank account to the buyer’s brother.",
      "The buyer’s next award against the ranking needs a reason and a second approver.",
      "An investigation starts before any award is made."] },
    partial: { kind: "missed", title: "Found, but late", jump: "A year later", result: "About $1.1M overpaid", panels: [
      "A buyer steers awards to a company his brother owns.",
      "Some controls are in place, but the link isn’t spotted for months.",
      "About $1.1M is overpaid against better bids.",
      "The contracts are hard to unwind."] },
    missed: { kind: "missed", title: "Found after the loss", jump: "Two years later", result: "About $2.6M overpaid", panels: [
      "A buyer adds his brother’s company and awards it work against the ranking.",
      "Every override is one click, with no reason.",
      "Over two years, about $2.6M is paid above better bids.",
      "A losing supplier complains to the CEO."] },
    over: { kind: "over", title: "Over-controlled", jump: "Three months later", result: "Bad awards, tool bypassed", panels: [
      "Buyers must pick the top-ranked supplier, even when they know it can’t deliver.",
      "Two awards go wrong and projects slip.",
      "Buyers start running sourcing outside SourceIQ.",
      "Off-system awards have no ranking and no record."] }
  },
  turningPoints: [
    { when: { flags: ["assurance"], notFlags: ["clue"] }, text: "You asked how objective the ranking was. The gap was buyers overriding it unseen." },
    { when: { decision: ["conditions", "escalate"], condsNone: ["reason"] }, on: ["missed", "partial"], text: "Awards against the ranking still needed no reason or second approver." },
    { when: { decision: ["conditions", "escalate"], condsNone: ["coi"] }, on: ["missed", "partial"], text: "New suppliers weren’t checked against employee records." },
    { when: { decision: ["approve"] }, text: "You approved with no conditions." },
    { when: { condsAny: ["lowest"] }, text: "Forcing the top-ranked choice pushed sourcing off the system." },
    { when: { decision: ["reject"] }, text: "Rejecting it left sourcing on spreadsheets with no record at all." }
  ],
  debrief: {
    observation: {
      condition: "A buyer awarded about $2.6M of work to his brother’s company against the AI ranking over two years.",
      criteria: "Awards must be justified, conflicts of interest declared and checked, and exceptions reviewed.",
      cause: "Approval accepted “buyers stay in control” without making overrides visible: no reasons, no second approver, no override report and no conflict checks on new suppliers.",
      effect: "About $2.6M overpaid and a conflict-of-interest fraud.",
      rec: "Require reasons and second approval for overrides, check new suppliers for conflicts, review overrides quarterly and test before go-live."
    },
    writeUp: { options: [
      { text: "Overrides needed no reason or second approval, and new suppliers weren’t checked for conflicts.", right: true },
      { text: "The AI ranking was biased." },
      { text: "The buyer didn’t declare his conflict." }],
      why: "The ranking was right; it was ignored. Not declaring is the misconduct; the control gap is that nothing checked or reviewed it." },
    soWhat: ["One-click overrides with no reason", "Buyers add suppliers with no conflict check", "No one reviews awards against the ranking", "A related company wins work for two years", "About $2.6M overpaid"],
    ideal: [
      "Open by asking what happens when a buyer awards against the ranking.",
      "Ask whether repeated overrides would be seen, and whether suppliers are checked against employees.",
      "Size it: up to $8M a year per buyer, no second approval below $500,000.",
      "Ask for pilot overrides by buyer and a conflict match on suppliers.",
      "Approve with conditions: reasons and a second approver, conflict checks, an override report and a test."
    ],
    takeaway: "“Humans stay in control” is only a control if overriding the AI leaves a trail someone reviews.",
    term: "Conflict of interest (procurement)"
  }
});
