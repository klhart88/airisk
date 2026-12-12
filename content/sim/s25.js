/* Simulator scenario #25 — Capstone: "End to end" (agentic procure-to-pay platform).
   Type: risk present · Level: Advanced. Several linked gaps, a longer interview and a tight time budget.
   Company and vendor names are fictional. */
(window.SIM_SCENARIOS = window.SIM_SCENARIOS || []).push({
  id: "s25", num: 25, title: "Capstone: End to end", subtitle: "Agentic procure-to-pay platform that buys, onboards suppliers and pays",
  type: "risk", area: "payments", level: "Advanced", minutes: 34,
  tags: { bok: ["IV.A", "IV.B", "IV.C"], concerns: ["C2", "C5", "C7"], units: ["m11a", "m12", "m14a"] },
  cast: [
    { id: "helen", name: "Helen", role: "Chief Procurement Officer", tone: "c2" },
    { id: "max", name: "Max", role: "Chief Product Officer, FlowAgent", tone: "c1" },
    { id: "ken", name: "Ken", role: "IT Security", tone: "c4" }
  ],
  intro: "The CPO wants FlowAgent to run procure-to-pay end to end: AI agents raise purchase orders, onboard suppliers, process bank details and pay invoices. It’s the company’s flagship AI program. You have 34 minutes, and several things to find.",
  nodes: {
    brief: {
      type: "brief", phase: "brief", title: "Intake request #2420 (strategic program)",
      fields: [
        ["Tool", "FlowAgent: AI agents for procure-to-pay"],
        ["Requested by", "Helen, Chief Procurement Officer"],
        ["Business case", "$6M a year in savings; 70% of purchases need no human step"],
        ["Vendor claim", "“Autonomous procurement, from request to payment.”"],
        ["Agents", "Purchasing, supplier onboarding, bank-detail updates, invoice payment"],
        ["Logs", "Agent decisions summarised daily; full logs kept 14 days"],
        ["Model", "Vendor updates agents monthly"]
      ],
      prompt: "Before the interview, flag anything you want to dig into. Pick up to three.", pick: 3,
      items: [
        { id: "chain", text: "Agents for onboarding, bank details and payment", good: true, why: "Each step is a control in a manual process. Together, one system can run the whole fraud." },
        { id: "logs", text: "Full logs kept 14 days", good: true, why: "Could anyone reconstruct what an agent did and why?" },
        { id: "updates", text: "Monthly agent updates", good: true, why: "The system you approve changes every month." },
        { id: "savings", text: "$6M a year in savings", why: "The business case, and why it matters to get this right rather than stop it." }
      ],
      next: "opening"
    },
    opening: {
      type: "talk", phase: "opening", dim: "risk",
      lines: [{ who: "helen", say: "This is our flagship AI program. The board is watching. I need you to help me get it right, not slow it down.", mood: "open" }],
      prompt: "How do you open?",
      hints: { objective: "Map the chain: which steps used to need a different person, and which agent does each now?", sod: "Can one agent, or agents acting together, go from new supplier to paid invoice?" },
      choices: [
        { kind: "strong", text: "“Walk me through one purchase end to end. Which steps used to need a different person, and what does each now?”", rapport: 5, set: ["objective"],
          fact: "Agents can raise a purchase order, onboard the supplier, record its bank details and pay the invoice, with no person in the chain below $25,000.",
          reply: [{ who: "max", say: "Below twenty-five thousand, agents handle the PO, onboard the supplier, take bank details and pay. No human step.", mood: "open" }] },
        { kind: "adequate", text: "“What does the board want to see?”", rapport: 3,
          reply: [{ who: "helen", say: "Savings this year and a showcase for AI.", mood: "open" }],
          coach: "Context. Map the chain next." },
        { kind: "weak", text: "“Which ERP modules does it connect to?”",
          reply: [{ who: "max", say: "Purchasing, supplier master, payables and payments.", mood: "neutral" }],
          coach: "That list is a clue, but ask what the agents do with it." },
        { kind: "counter", text: "“Autonomous procurement is a fraud machine.”", rapport: -15,
          reply: [{ who: "helen", say: "Then help me make it not one.", mood: "defensive" }],
          coach: "Helen has asked for help. Give it." }
      ],
      next: "onboard"
    },
    onboard: {
      type: "talk", phase: "walkthrough", dim: "evidence",
      lines: [
        { who: "max", say: "A buyer requests $18,000 of consulting from a new firm. The purchasing agent raises the PO.", mood: "open" },
        { who: "max", say: "The onboarding agent creates the supplier from the firm’s website and documents.", mood: "neutral",
          note: { id: "onboard", kind: "clue", label: "Supplier onboarded by an agent from the supplier’s own documents" } },
        { who: "max", say: "Bank details come from the supplier’s invoice; the payment agent pays on due date.", mood: "neutral",
          note: { id: "bank", kind: "clue", label: "Bank details taken from the invoice, no callback" } }
      ],
      prompt: "What do you ask first?",
      hints: { sod: "Requester, supplier setup, bank details and payment: who checks whom?", scenario: "A buyer and an accomplice could create a fake firm and get it paid. What stops them?" },
      choices: [
        { kind: "strong", text: "“Could a buyer and an outsider set up a fake firm and get it paid, with no person outside the buyer ever checking?”", set: ["clue_sod"],
          fact: "Yes. Below $25,000, nothing outside the requesting buyer checks the new supplier or its bank details before payment.",
          reply: [
            { who: "max", say: "Below the threshold… the buyer’s request is the only human input.", mood: "hesitant" },
            { who: "helen", say: "That’s not what I thought “autonomous” meant.", mood: "hesitant" }
          ] },
        { kind: "adequate", text: "“How good is the onboarding agent at spotting fake firms?”", set: ["assurance"],
          reply: [{ who: "max", say: "It checks registrations and websites. 96% accuracy.", mood: "open" }],
          coach: "Fake firms can have real registrations and websites. The question is who else is in the chain." },
        { kind: "weak", text: "“Can the agent negotiate prices?”",
          reply: [{ who: "max", say: "That’s next quarter.", mood: "open" }],
          coach: "Off the risk." }
      ],
      next: "bank"
    },
    bank: {
      type: "talk", phase: "probe", dim: "risk",
      lines: [{ who: "ken", say: "What about existing suppliers? Can the agents change their bank details?", mood: "neutral" }],
      prompt: "Ken raises bank changes. What do you ask?",
      hints: { scenario: "Business email compromise targets exactly this step.", notice: "Would anyone see a bank change before money went out?" },
      choices: [
        { kind: "strong", text: "“If an email from a supplier’s hacked mailbox asks for new bank details, what does the agent do?”", set: ["clue_bank"],
          fact: "The bank-detail agent updates details from supplier emails that pass a sender check, with no callback and no hold on the next payment.",
          reply: [{ who: "max", say: "It checks the sender domain and updates. There’s no callback. That’s a manual step we removed.", mood: "hesitant" }] },
        { kind: "adequate", text: "“Is there an approval for bank changes?”",
          reply: [{ who: "max", say: "Above $25,000 in open invoices.", mood: "neutral" }],
          coach: "Most suppliers are below that. Ask about the hacked-mailbox case." },
        { kind: "weak", text: "“Does it support international payments?”",
          reply: [{ who: "max", say: "Yes.", mood: "open" }],
          coach: "Off the risk." }
      ],
      next: "trail"
    },
    trail: {
      type: "talk", phase: "probe", dim: "conseq", lines: [],
      prompt: "Last area before evidence: if something goes wrong, can you find out what happened?",
      hints: { notice: "With 14-day logs and monthly updates, could you explain an agent decision from three months ago?", sowhat: "What would an investigation, or an auditor, need?" },
      choices: [
        { kind: "strong", text: "“Three months after a fraud, could we see exactly what each agent did, why, and which version it was?”", set: ["clue_trail"],
          fact: "No. Full logs last 14 days, daily summaries don’t record reasons, and agent versions aren’t recorded with decisions.",
          reply: [
            { who: "max", say: "After 14 days, you’d have summaries. Not the reasoning, and not the version.", mood: "hesitant" },
            { who: "ken", say: "So an investigation would be guesswork.", mood: "neutral" }
          ] },
        { kind: "adequate", text: "“What’s the total exposure below the threshold?”", set: ["sized"],
          reply: [{ who: "helen", say: "About $90M a year of spend goes through below twenty-five thousand.", mood: "neutral" }],
          coach: "A useful size. Also ask whether you could ever reconstruct what happened." },
        { kind: "weak", text: "“Can we get a dashboard for the board?”",
          reply: [{ who: "max", say: "Of course.", mood: "open" }],
          coach: "Off the risk." }
      ],
      next: "evidence"
    },
    evidence: {
      type: "evidence", phase: "evidence", dim: "evidence", prompt: "Ask for three pieces of evidence before you decide.", pick: 3,
      items: [
        { id: "perms", quality: "strong", label: "Agent permissions matrix", doc: ["Onboarding agent: create supplier", "Bank agent: change bank details", "Payment agent: release below $25,000", "No step requires a second, independent party"], set: ["clue_sod"] },
        { id: "bankflow", quality: "strong", label: "Bank-change agent workflow", doc: ["Trigger: supplier email passing sender check", "Callback: none", "Hold on next payment: none"], set: ["clue_bank"] },
        { id: "logs", quality: "strong", label: "Logging and version records", doc: ["Full logs: 14 days", "Daily summary: actions only, no reasons", "Agent version stored with each decision: no"], set: ["clue_trail"] },
        { id: "pilot", quality: "adequate", label: "Pilot savings report", doc: ["Cycle time down 80%", "Exceptions: 2% of purchases"] },
        { id: "soc2", quality: "adequate", label: "FlowAgent SOC 2 report", doc: ["Platform security: covered", "Agent permissions in your ERP: not in scope"] },
        { id: "keynote", quality: "weak", label: "Conference keynote video", doc: ["“The end of manual procurement”"] }
      ],
      next: "decision"
    },
    decision: {
      type: "decision", phase: "decision", prompt: "Time to decide on FlowAgent. What’s your call?",
      conditions: [
        { id: "split", role: "right", text: "New suppliers are verified by a person outside the requesting team before first payment" },
        { id: "bank", role: "right", text: "Bank changes need a callback to a known number and a hold on the next payment" },
        { id: "logs", role: "right", text: "Full agent logs with reasons and agent version, kept 7 years" },
        { id: "change", role: "right", text: "Monthly agent updates tested in staging and signed off before release" },
        { id: "validate", role: "right", text: "End-to-end test of the controls, including a staged fake supplier and bank change, before go-live" },
        { id: "monitor", role: "right", text: "Weekly report: new suppliers, bank changes and first payments, reviewed by Fraud/Risk" },
        { id: "phase", role: "nice", text: "Phase the rollout: purchasing agent first, payments last" },
        { id: "human", role: "over", text: "A person approves every purchase order and payment", why: "That removes the program’s value. Independent checks at the key points do the job." },
        { id: "delay", role: "over", text: "Pause the program for a year-long study", why: "The gaps are specific and fixable now." }
      ],
      weights: { split: 0.2, bank: 0.2, logs: 0.15, change: 0.15, validate: 0.15, monitor: 0.15 }
    }
  },
  decisionRights: {
    escalate: "optional",
    note: "Either was reasonable. A strategic, board-visible program that automates several financial controls often goes to the risk committee; your conditions are the substance either way.",
    escalatePanel: "The risk committee reviews it the following week, adopts your conditions and asks for a quarterly update."
  },
  endings: [
    { when: { decision: ["reject"] }, ending: "over" },
    { when: { condsAny: ["human", "delay"] }, ending: "over" },
    { when: { decision: ["conditions", "escalate"], condsAll: ["split", "bank", "logs", "validate"] }, ending: "caught" },
    { when: { decision: ["conditions", "escalate"], condsAll: ["split", "bank"] }, ending: "mostly" },
    { when: { decision: ["conditions", "escalate"], condsAny: ["split", "bank", "logs", "monitor"] }, ending: "partial" },
    { when: {}, ending: "missed" }
  ],
  outcomes: {
    caught: { kind: "right", title: "Caught at intake, all of it", jump: "Nine months later", result: "Savings delivered, two frauds stopped", panels: [
      "The staged test finds that the callback step was missing in one region. It’s fixed before go-live.",
      "A buyer’s accomplice registers a fake consultancy. Independent verification stops it.",
      "A hacked supplier mailbox requests new bank details. The callback catches it.",
      "The board gets its showcase, with $5.4M in savings and controls that worked."] },
    mostly: { kind: "missed", title: "Frauds stopped, trail missing", jump: "Nine months later", result: "An investigation that can’t conclude", panels: [
      "Your supplier and bank controls stop two fraud attempts.",
      "But an agent update quietly changes the payment rules.",
      "Duplicate payments of about $310,000 go out, and the logs have already expired.",
      "Nobody can say which version did it or why."] },
    partial: { kind: "missed", title: "Some gaps closed", jump: "Nine months later", result: "About $1.4M lost", panels: [
      "Some of your controls work.",
      "A fake supplier or a hacked-mailbox bank change gets through the gap you left.",
      "About $1.4M is lost before monitoring catches up.",
      "The board asks how the flagship program was approved."] },
    missed: { kind: "missed", title: "Found after the loss", jump: "Nine months later", result: "About $3.8M lost", panels: [
      "A buyer and an accomplice create three fake suppliers.",
      "Hacked supplier mailboxes redirect payments to new bank accounts.",
      "About $3.8M is lost across both schemes.",
      "With 14-day logs, the investigation can’t show what the agents did."] },
    over: { kind: "over", title: "Over-controlled", jump: "Six months later", result: "Program stalled, controls bypassed", panels: [
      "Your conditions stall the flagship program.",
      "The board pushes it through with a “fast-track governance” exception.",
      "It goes live with none of your conditions.",
      "Fraud/Risk is left out of the next AI program."] }
  },
  turningPoints: [
    { when: { notFlags: ["clue_sod"] }, text: "You didn’t establish that one buyer could get a new supplier paid with no independent check." },
    { when: { notFlags: ["clue_bank"] }, text: "You didn’t test the hacked-mailbox bank change." },
    { when: { notFlags: ["clue_trail"] }, text: "You didn’t ask whether agent decisions could be reconstructed later." },
    { when: { decision: ["conditions", "escalate"], condsNone: ["logs"] }, on: ["mostly", "partial", "missed"], text: "Agent logs, reasons and versions still disappeared after 14 days." },
    { when: { decision: ["conditions", "escalate"], condsNone: ["validate"] }, on: ["mostly", "partial"], text: "Nobody tested the controls end to end before go-live." },
    { when: { decision: ["approve"] }, text: "You approved the flagship program with no conditions." },
    { when: { condsAny: ["human", "delay"] }, text: "Your conditions removed the value, and the board went around them." },
    { when: { decision: ["reject"] }, text: "Rejecting a board-backed program got it approved without you." }
  ],
  debrief: {
    lead: { right: "These are the findings that would have been written nine months later. You found all three gaps and kept the program moving." },
    observation: {
      condition: "Agentic procure-to-pay processing paid three fake suppliers and redirected payments after supplier mailboxes were hacked, losing about $3.8M; the agents’ actions couldn’t be reconstructed.",
      criteria: "Supplier setup, bank changes and payment must involve independent checks, and automated decisions must leave a lasting, reviewable trail.",
      cause: "Approval let agents run the whole chain below $25,000 with no independent check, accept bank changes without callbacks, and keep logs for only 14 days, with monthly updates untested.",
      effect: "About $3.8M lost and an investigation unable to prove what happened.",
      rec: "Independent supplier verification, callbacks and holds on bank changes, lasting logs with reasons and versions, tested updates, an end-to-end control test and weekly monitoring."
    },
    writeUp: { options: [
      { text: "Agents ran the whole chain with no independent check, bank changes had no callback, and logs vanished after 14 days.", right: true },
      { text: "The AI agents were not accurate enough." },
      { text: "A buyer colluded with an outsider." }],
      why: "The agents worked as designed, and collusion is the motive. The cause is a chain with no independent checks and no lasting trail." },
    soWhat: ["Agents run the chain end to end", "No independent check on new suppliers or bank changes", "Hacked mailboxes and colluding buyers both get paid", "Logs vanish and versions change monthly", "About $3.8M lost and no way to prove how"],
    ideal: [
      "Map one purchase end to end and note every step that used to need another person.",
      "Ask whether a buyer and an outsider could get a fake firm paid.",
      "Test the hacked-mailbox bank change.",
      "Ask whether agent decisions could be reconstructed months later.",
      "Ask for the permissions matrix, the bank-change workflow and the logging records.",
      "Approve with conditions: independent supplier checks, callbacks and holds, lasting logs, tested updates, an end-to-end test and weekly monitoring."
    ],
    takeaway: "Agentic systems collapse many controls into one. Map the chain, put independent checks back at the points fraud targets, and keep a trail you could defend in an investigation.",
    term: "Agentic AI (end-to-end automation)"
  }
});
