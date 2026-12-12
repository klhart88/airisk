/* Simulator scenario #17 — "By quarter-end" (executive-sponsored AI commission calculator).
   Type: risk present · Level: Intermediate. Company and vendor names are fictional. */
(window.SIM_SCENARIOS = window.SIM_SCENARIOS || []).push({
  id: "s17", num: 17, title: "By quarter-end", subtitle: "AI commission calculator the sales leader needs before quarter-end",
  type: "risk", area: "access", level: "Intermediate",
  tags: { bok: ["IV.A"], concerns: ["C2", "C7"], units: ["m11a"] },
  cast: [
    { id: "vince", name: "Vince", role: "Chief Revenue Officer", tone: "c2" },
    { id: "tara", name: "Tara", role: "Implementation consultant, PayComp AI", tone: "c1" }
  ],
  intro: "The Chief Revenue Officer wants PayComp AI live before quarter-end so commission disputes stop. He has told you he “doesn’t need a long review.” You have 30 minutes.",
  rapport: 60,
  nodes: {
    brief: {
      type: "brief", phase: "brief", title: "Intake request #2395 (marked urgent)",
      fields: [
        ["Tool", "PayComp AI: commission calculation from deal data"],
        ["Requested by", "Vince, Chief Revenue Officer"],
        ["Business case", "Ends spreadsheet disputes; pays 220 reps accurately and on time"],
        ["Vendor claim", "“AI reads your deals and calculates commission automatically.”"],
        ["Inputs", "Deal records in the CRM, which reps can edit"],
        ["Commission paid", "About $14M a year"]
      ],
      prompt: "Before the interview, flag anything you want to dig into. Pick up to three.", pick: 3,
      items: [
        { id: "inputs", text: "Deal records that reps can edit", good: true, why: "If the people paid by the numbers can change the numbers, the calculation is only as honest as they are." },
        { id: "urgent", text: "Marked urgent; “doesn’t need a long review”", good: true, why: "Pressure is a signal to stay focused, not to skip the key question." },
        { id: "auto", text: "“Calculates automatically”", good: true, why: "From which fields, and who checks them?" },
        { id: "reps", text: "220 reps", why: "Context." }
      ],
      next: "opening"
    },
    opening: {
      type: "talk", phase: "opening", dim: "risk",
      lines: [{ who: "vince", say: "I need this live in three weeks. My reps are furious about late commissions. Let’s keep this short.", mood: "defensive" }],
      prompt: "Vince is impatient. How do you open?",
      hints: { objective: "Stay brief and specific: which data does the AI use, and who can change it?", better: "Showing you can move fast on the easy parts earns you room for the one that matters." },
      choices: [
        { kind: "strong", text: "“I can keep this quick. One question matters most: which deal fields drive commission, and who can change them?”", rapport: 10, set: ["objective"],
          fact: "Commission is driven by deal value, close date and product mix, all of which reps can edit in the CRM until the deal is paid.",
          reply: [{ who: "vince", say: "Fair. Value, close date and product mix. Reps can edit their deals until the commission is paid.", mood: "neutral" }] },
        { kind: "adequate", text: "“What’s causing the disputes today?”", rapport: 3,
          reply: [{ who: "vince", say: "Spreadsheet errors and slow corrections.", mood: "neutral" }],
          coach: "Fine, but Vince wants speed. Get to the inputs." },
        { kind: "weak", text: "“Let’s start with the vendor’s security certifications.”", rapport: -5,
          reply: [{ who: "vince", say: "This is exactly the kind of thing I didn’t want.", mood: "defensive" }],
          coach: "Under time pressure, lead with the question that matters most." },
        { kind: "counter", text: "“Urgency doesn’t change our process.”", rapport: -15,
          reply: [{ who: "vince", say: "Then I’ll take it to the CFO.", mood: "defensive" }],
          coach: "True, but it turns a review into a standoff. Show him you can be fast and still focused." }
      ],
      next: "demo"
    },
    demo: {
      type: "talk", phase: "walkthrough", dim: "evidence",
      lines: [
        { who: "tara", say: "PayComp reads the CRM nightly, applies the plan rules and calculates commission.", mood: "open" },
        { who: "tara", say: "If a rep edits a deal, commission recalculates automatically.", mood: "neutral",
          note: { id: "edit", kind: "clue", label: "Rep edits recalculate commission automatically" } },
        { who: "vince", say: "Finance pays whatever PayComp says at month-end.", mood: "neutral",
          note: { id: "pay", kind: "clue", label: "Finance pays the calculated amount with no check of the inputs" } }
      ],
      prompt: "What do you ask?",
      hints: { sod: "The people paid by the numbers can change the numbers. What stops that?", notice: "Would anyone see a close date moved into the quarter?" },
      choices: [
        { kind: "strong", text: "“If a rep moved a close date into the quarter or raised a deal value, would anyone see it before commission is paid?”", set: ["clue"],
          fact: "No. Edits aren’t compared with signed contracts or billing, and there’s no change log review.",
          reply: [{ who: "tara", say: "The CRM keeps a field history, but nobody reviews it, and PayComp doesn’t compare with billing.", mood: "hesitant" }] },
        { kind: "adequate", text: "“Is the calculation accurate?”", set: ["assurance"],
          reply: [{ who: "tara", say: "100% against the plan rules in testing.", mood: "open" }],
          coach: "A perfect calculation on edited inputs pays the wrong amount perfectly." },
        { kind: "weak", text: "“Can reps see their commission in real time?”",
          reply: [{ who: "tara", say: "Yes, on a dashboard.", mood: "open" }],
          coach: "A feature question." }
      ],
      next: "sowhat"
    },
    sowhat: {
      type: "talk", phase: "probe", dim: "conseq", lines: [],
      prompt: "What do you ask next?",
      hints: { sowhat: "What does a small inflation across many reps cost?" },
      choices: [
        { kind: "strong", text: "“If a few reps inflated deals by 10% each quarter, what would that cost, and how would we claw it back?”", set: ["sized"],
          fact: "Commission is about $14M a year; a 10% inflation by a fifth of reps is about $280,000 a year, and clawback after payment is hard.",
          reply: [{ who: "vince", say: "Maybe a quarter of a million a year… and clawing it back from reps is a nightmare.", mood: "hesitant" }] },
        { kind: "adequate", text: "“Do reps dispute commissions often?”",
          reply: [{ who: "vince", say: "Constantly, in their favour.", mood: "neutral" }],
          coach: "Size what inflated inputs could cost." },
        { kind: "weak", text: "“When is the next plan change?”",
          reply: [{ who: "vince", say: "January.", mood: "neutral" }],
          coach: "Off the risk." }
      ],
      next: "evidence"
    },
    evidence: {
      type: "evidence", phase: "evidence", dim: "evidence", prompt: "Ask for two pieces of evidence before you decide.", pick: 2,
      items: [
        { id: "edits", quality: "strong", label: "Last quarter’s deal edits after close, compared with billing", doc: ["Deals edited after close: 61", "Value above billed amount: 14", "Close date moved into the quarter: 9"], set: ["clue"] },
        { id: "rules", quality: "strong", label: "Which CRM fields PayComp reads, and who can edit them", doc: ["Deal value, close date, product mix", "Editable by: deal owner (the rep) until paid"], set: ["clue"] },
        { id: "calc", quality: "adequate", label: "Calculation test results", doc: ["Plan rules applied correctly: 100%", "Input accuracy: not tested"] },
        { id: "nps", quality: "weak", label: "Rep satisfaction survey from another client", doc: ["“Finally, commissions I trust”"] }
      ],
      next: "decision"
    },
    decision: {
      type: "decision", phase: "decision", prompt: "Time to decide. What’s your call on PayComp AI?",
      conditions: [
        { id: "lock", role: "right", text: "PayComp uses billed and contract data, or deal fields lock at close" },
        { id: "review", role: "right", text: "Finance reviews post-close edits above a threshold before paying" },
        { id: "log", role: "right", text: "Monthly report of deal edits by rep, reviewed outside Sales" },
        { id: "clawback", role: "right", text: "Commission plan includes a clear clawback clause" },
        { id: "validate", role: "right", text: "Reconcile one month of PayComp results to billing before go-live" },
        { id: "manual", role: "over", text: "Finance recalculates every commission by hand as a check", why: "That brings back the spreadsheet. Locking inputs fixes the root cause." },
        { id: "delay", role: "over", text: "Delay go-live until next financial year", why: "The risk is fixable in three weeks with locked inputs." }
      ],
      weights: { lock: 0.35, review: 0.2, log: 0.15, clawback: 0.1, validate: 0.2 }
    }
  },
  endings: [
    { when: { decision: ["reject"] }, ending: "over" },
    { when: { condsAny: ["manual", "delay"] }, ending: "over" },
    { when: { decision: ["conditions", "escalate"], condsAll: ["lock", "validate"] }, ending: "caught" },
    { when: { decision: ["conditions", "escalate"], condsAny: ["lock", "review", "log"] }, ending: "partial" },
    { when: {}, ending: "missed" }
  ],
  outcomes: {
    caught: { kind: "right", title: "Caught at intake, on time", jump: "Two quarters later", result: "Live on schedule, inputs locked", panels: [
      "PayComp goes live in three weeks, using billed amounts.",
      "A rep edits a deal value after close. Commission doesn’t change.",
      "The first-month reconciliation matches billing to the cent.",
      "Vince tells the CFO the review was “quick and actually useful.”"] },
    partial: { kind: "missed", title: "Inflation slowed", jump: "A year later", result: "About $120,000 overpaid", panels: [
      "Reps learn that edits after close still move commission.",
      "Your review catches some, but not all.",
      "About $120,000 is overpaid in a year.",
      "Clawback disputes poison morale on the sales floor."] },
    missed: { kind: "missed", title: "Found after the loss", jump: "A year later", result: "About $310,000 overpaid", panels: [
      "Reps share a trick: edit the deal value after close, before payday.",
      "PayComp recalculates, and Finance pays.",
      "Over a year, about $310,000 is overpaid to 40 reps.",
      "Audit finds deal values that don’t match billing."] },
    over: { kind: "over", title: "Over-controlled", jump: "Two months later", result: "Escalated over your head", panels: [
      "Your conditions push go-live back by months, or keep the spreadsheets.",
      "Vince takes it to the CFO, who approves it as requested.",
      "It goes live with reps able to edit inputs.",
      "Fraud/Risk is seen as the team that slows Sales down."] }
  },
  turningPoints: [
    { when: { flags: ["assurance"], notFlags: ["clue"] }, text: "You checked the calculation. The gap was in the inputs reps could edit." },
    { when: { decision: ["conditions", "escalate"], condsNone: ["lock"] }, on: ["missed", "partial"], text: "Commission still came from fields the reps could change." },
    { when: { decision: ["approve"] }, text: "Under pressure, you approved with no conditions." },
    { when: { condsAny: ["manual", "delay"] }, text: "Your conditions cost the timeline, and the CFO overrode them." },
    { when: { decision: ["reject"] }, text: "Rejecting a fixable risk under executive pressure got you overruled." }
  ],
  debrief: {
    lead: { right: "This is the finding audit would have written a year later. A focused, fast review stopped it without missing the deadline." },
    observation: {
      condition: "About $310,000 in commission was overpaid to 40 reps who edited deal values and close dates after close.",
      criteria: "Commission must be based on verified revenue, and people paid by a calculation must not control its inputs.",
      cause: "Under time pressure, approval checked the calculation but not the inputs. Reps could edit the fields that drove their own commission, and nothing compared them with billing.",
      effect: "About $310,000 overpaid, painful clawbacks and damaged trust in the sales team.",
      rec: "Base commission on billed or locked data, review post-close edits, report edits by rep, add a clawback clause and reconcile to billing before go-live."
    },
    writeUp: { options: [
      { text: "Reps could edit the fields that drove their own commission, and nothing compared them with billing.", right: true },
      { text: "The commission calculation was wrong." },
      { text: "The review was rushed by the executive." }],
      why: "The calculation was perfect. Time pressure explains why it was missed, but the cause is the control gap: people paid by the inputs could change them." },
    soWhat: ["Reps can edit the deals that pay them", "Commission recalculates automatically", "Finance pays what the AI says", "Small inflations add up across 220 reps", "About $310,000 overpaid in a year"],
    ideal: [
      "Under pressure, open with the single question that matters: which fields drive commission and who can change them?",
      "Ask whether edits after close would be seen before payment.",
      "Size it: small inflations across reps add up to hundreds of thousands.",
      "Ask for post-close edits compared with billing.",
      "Approve on time with conditions: locked or billed inputs, edit reviews and a reconciliation before go-live."
    ],
    takeaway: "Executive pressure is a reason to focus, not to skip. Ask the one question that matters, and you can often say yes on time.",
    term: "Input integrity (who controls the data)"
  }
});
