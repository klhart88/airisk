/* Simulator scenario #29 — "Just a forecast" (AI demand forecasting for inventory).
   Type: low or no risk · Level: Intermediate. Company and vendor names are fictional. */
(window.SIM_SCENARIOS = window.SIM_SCENARIOS || []).push({
  id: "s29", num: 29, title: "Just a forecast", subtitle: "AI demand forecasting for inventory planners",
  type: "low", area: "decisions", level: "Intermediate", minutes: 22,
  tags: { bok: ["IV.A"], concerns: ["C1", "C7"], units: ["m01", "m11a"] },
  cast: [
    { id: "oli", name: "Oli", role: "Head of Supply Planning", tone: "c2" },
    { id: "pia", name: "Pia", role: "Data scientist, DemandSight", tone: "c1" }
  ],
  intro: "Supply Planning wants DemandSight to forecast demand for 8,000 products. It was flagged because it “uses AI to drive purchasing.” You have 22 minutes.",
  nodes: {
    brief: {
      type: "brief", phase: "brief", title: "Intake request #2433",
      fields: [
        ["Tool", "DemandSight: AI demand forecasting"],
        ["Requested by", "Oli, Head of Supply Planning"],
        ["Business case", "Fewer stock-outs and less excess stock"],
        ["Vendor claim", "“AI that drives your purchasing decisions.”"],
        ["Output", "Weekly forecast report to 12 planners"],
        ["Purchasing", "Planners raise purchase orders in the ERP, with existing approvals"]
      ],
      prompt: "Before the interview, flag anything you want to dig into. Pick up to three.", pick: 3,
      items: [
        { id: "drives", text: "“Drives your purchasing decisions”", good: true, why: "Does it raise orders, or inform people who do? That decides the risk." },
        { id: "planners", text: "Planners raise orders with existing approvals", good: true, why: "If people still act, the existing controls still apply. Confirm it." },
        { id: "accuracy", text: "Forecast accuracy", herring: true, why: "A business-performance question for Planning, not a fraud gap." },
        { id: "skus", text: "8,000 products", why: "Context." }
      ],
      next: "opening"
    },
    opening: {
      type: "talk", phase: "opening", dim: "risk",
      lines: [{ who: "oli", say: "We forecast in spreadsheets. We’re always wrong in one direction or the other.", mood: "open" }],
      prompt: "How do you open?",
      hints: { objective: "Does the AI place orders, or produce a report that people act on?" },
      choices: [
        { kind: "strong", text: "“Does DemandSight place orders itself, or produce forecasts that planners act on?”", rapport: 5, set: ["objective"],
          fact: "Pia says it only produces a forecast report; it has no connection to the ERP purchasing module.",
          reply: [{ who: "pia", say: "Forecasts only. It writes a report. It has no access to your purchasing system.", mood: "open" }] },
        { kind: "adequate", text: "“How accurate are the forecasts?”", rapport: 3,
          reply: [{ who: "pia", say: "About 20% better than spreadsheets in pilots.", mood: "open" }],
          coach: "A business question. Ask what it can actually do." },
        { kind: "weak", text: "“Could a supplier manipulate the forecast?”",
          reply: [{ who: "pia", say: "It uses your sales history. Suppliers don’t feed it.", mood: "neutral" }],
          coach: "Confirm what it does before looking for manipulation." },
        { kind: "counter", text: "“AI-driven purchasing sounds risky.”", rapport: -15,
          reply: [{ who: "oli", say: "It doesn’t purchase anything.", mood: "defensive" }],
          coach: "Ask, then judge." }
      ],
      next: "demo"
    },
    demo: {
      type: "talk", phase: "walkthrough", dim: "evidence",
      lines: [
        { who: "pia", say: "Every Monday, planners get a report: forecast, confidence, suggested order quantity.", mood: "open" },
        { who: "oli", say: "Planners decide, then raise the PO in the ERP. Approvals as today.", mood: "neutral",
          note: { id: "flow", kind: "clue", label: "Output is a report; people raise orders — confirm there’s no ERP connection" } }
      ],
      prompt: "What do you ask?",
      hints: { evidence: "A data-flow diagram would show whether anything goes back into the ERP." },
      choices: [
        { kind: "strong", text: "“Can I see the data flow: what comes in, and confirmation that nothing goes back into purchasing?”", set: ["confirmed"],
          fact: "The data flow shows sales history in, a report out to planners, and no write connection to the ERP.",
          reply: [{ who: "pia", say: "Here. Sales history in, report out. The integration account is read-only on sales tables.", mood: "open" }] },
        { kind: "adequate", text: "“So it can’t place orders?”", set: ["assurance"],
          reply: [{ who: "pia", say: "Correct.", mood: "open" }],
          coach: "Probably right, and easy to prove with the data flow." },
        { kind: "weak", text: "“What if a planner over-orders on purpose?”",
          reply: [{ who: "oli", say: "That’s a risk today too, and PO approvals cover it.", mood: "neutral" }],
          coach: "An existing risk with existing controls, not one this tool adds." }
      ],
      next: "enough"
    },
    enough: {
      type: "talk", phase: "probe", dim: "conseq", lines: [],
      prompt: "What now?",
      hints: { sowhat: "If the forecast is wrong, what’s the impact, and is it a fraud impact?" },
      choices: [
        { kind: "strong", text: "“If a forecast is badly wrong, what happens, and who catches it?”", set: ["sized"],
          fact: "A bad forecast means a poor order suggestion; planners and PO approvals still decide, and the impact is business performance, not fraud.",
          reply: [{ who: "oli", say: "We’d order too much or too little, same as today. Planners and approvals still decide.", mood: "open" }] },
        { kind: "adequate", text: "“Let’s look at the evidence.”",
          reply: [{ who: "oli", say: "Sure.", mood: "open" }],
          coach: "Fine. A “so what?” would confirm the impact isn’t a fraud one." },
        { kind: "weak", text: "“I’ll need a model validation of forecast accuracy before approval.”", cost: 8, rapport: -5,
          reply: [{ who: "oli", say: "That’s our job to judge, not a fraud question.", mood: "defensive" }],
          coach: "Forecast accuracy is the business’s risk to manage, not a control gap for you." }
      ],
      next: "evidence"
    },
    evidence: {
      type: "evidence", phase: "evidence", dim: "evidence", prompt: "Ask for one piece of evidence before you decide.", pick: 1,
      items: [
        { id: "flow", quality: "strong", label: "Data-flow diagram and integration account rights", doc: ["In: sales history (read-only)", "Out: weekly report to planners", "Write access to ERP: none"], set: ["confirmed"] },
        { id: "accuracy", quality: "weak", label: "Forecast accuracy report", doc: ["20% lower error than spreadsheets"] },
        { id: "soc2", quality: "adequate", label: "Vendor SOC 2", doc: ["Clean opinion"] },
        { id: "model", quality: "weak", label: "Model documentation", doc: ["Gradient-boosted forecasting model"] }
      ],
      next: "decision"
    },
    decision: {
      type: "decision", phase: "decision", prompt: "What’s your call on DemandSight?",
      conditions: [
        { id: "readonly", role: "right", text: "Integration stays read-only; no write access to purchasing" },
        { id: "trigger", role: "nice", text: "Re-review if it’s ever connected to raise orders automatically" },
        { id: "validation", role: "over", text: "Independent validation of forecast accuracy before go-live", why: "Accuracy is a business question, not a fraud control." },
        { id: "review", role: "over", text: "Fraud/Risk reviews suggested orders monthly", why: "Planners and PO approvals already control ordering." }
      ],
      base: { approve: 1, conditions: 0.7, escalate: 0.4 },
      weights: { readonly: 0.3 }
    }
  },
  decisionRights: { note: "Yours to decide: it informs people who act through existing approvals, and you confirmed it has no write access." },
  endings: [
    { when: { decision: ["reject"] }, ending: "over" },
    { when: { condsAny: ["validation", "review"] }, ending: "over" },
    { when: { flags: ["confirmed"] }, ending: "cleared" },
    { when: {}, ending: "faith" }
  ],
  outcomes: {
    cleared: { kind: "right", title: "Cleared efficiently", jump: "Two months later", result: "Live, with a trigger in place", panels: [
      "DemandSight goes live in a week.",
      "Stock-outs fall, and so does excess stock.",
      "A year later, Oli asks to connect it to place orders automatically.",
      "The trigger you set brings that change back to you for review."] },
    faith: { kind: "faith", title: "Cleared on faith", jump: "A year later", result: "Fine, until it changed", panels: [
      "DemandSight goes live, and nothing goes wrong.",
      "A year later, IT quietly connects it to place orders.",
      "There’s no record of what was originally approved, or why.",
      "Nobody re-assesses the change."] },
    over: { kind: "over", title: "Over-controlled", jump: "Three months later", result: "Delay with no risk reduced", panels: [
      "Validation and monthly reviews delay go-live by a quarter.",
      "Planners keep using spreadsheets.",
      "Oli sees Fraud/Risk as a blocker for analytics tools.",
      "The next request comes to you after it’s already live."] }
  },
  turningPoints: [
    { when: { flags: ["assurance"], notFlags: ["confirmed"] }, on: ["faith"], text: "You accepted “it can’t place orders” without seeing the data flow." },
    { when: { notFlags: ["confirmed", "assurance"] }, on: ["faith"], text: "You cleared it without confirming what it connects to." },
    { when: { condsAny: ["validation", "review"] }, text: "Your conditions addressed business accuracy, not a fraud risk." },
    { when: { decision: ["reject"] }, text: "Rejecting it treated decision support as decision-making." }
  ],
  debrief: {
    lead: { right: "There was no hidden gap. “AI that drives purchasing” meant a report people act on. You proved it and set a trigger for the day it changes." },
    record: {
      title: "Clearance note",
      rows: [
        ["Tool", "", "DemandSight AI demand forecasting, 12 planners"],
        ["What it can do", "scope", "Reads sales history and produces a weekly report. Can’t raise or change orders."],
        ["How it was confirmed", "evidence", "Data-flow diagram and read-only integration account.", true],
        ["Fraud risk", "residual risk", "Low: people raise orders through existing approvals."],
        ["Conditions", "", "Integration stays read-only."],
        ["Re-review trigger", "", "Any connection that lets it raise orders automatically."]
      ]
    },
    writeUp: { prompt: "Which line belongs in “How it was confirmed” (the evidence)?", options: [
      { text: "Data-flow diagram and the read-only integration account.", right: true },
      { text: "Forecast accuracy is 20% better than spreadsheets." },
      { text: "Oli said planners still raise orders." }],
      why: "Accuracy doesn’t show what it can reach, and Oli’s statement is an assurance. The data flow proves it." },
    soWhatTone: "good",
    soWhat: ["A report, not an ordering system", "Read-only access, confirmed", "People raise orders with existing approvals", "Worst case: a poor suggestion", "Low risk: clear it, with a trigger for automation"],
    ideal: [
      "Open by asking whether it places orders or informs people.",
      "Ask to see the data flow and confirm there’s no write access.",
      "Ask one “so what?”: a bad forecast is a business issue, not fraud.",
      "Approve with read-only access and a trigger for any automation."
    ],
    takeaway: "Decision support and decision-making are different risks. Confirm which you’re looking at, and set a trigger for the day it changes.",
    term: "Decision support vs. automated decisions"
  }
});
