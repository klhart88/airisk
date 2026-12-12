/* Simulator scenario #1 — "Touchless payables" (AI agent that matches and pays invoices).
   Type: risk present · Level: Foundation. Company and vendor names are fictional. */
(window.SIM_SCENARIOS = window.SIM_SCENARIOS || []).push({
  id: "s01", num: 1, title: "Touchless payables", subtitle: "AI agent that matches invoices to purchase orders and pays them",
  type: "risk", area: "payments", level: "Foundation",
  tags: { bok: ["IV.A"], concerns: ["C2", "C7"], units: ["m11a", "m12"] },
  cast: [
    { id: "grace", name: "Grace", role: "Controller", tone: "c2" },
    { id: "dev", name: "Dev", role: "Product specialist, PayFlow AI", tone: "c1" }
  ],
  intro: "Finance wants PayFlow AI to take invoices from arrival to payment with no one touching them. Grace wants it live before quarter-end. You have 30 minutes.",
  nodes: {
    brief: {
      type: "brief", phase: "brief", title: "Intake request #2340",
      fields: [
        ["Tool", "PayFlow AI: an agent that matches invoices to purchase orders and pays them"],
        ["Requested by", "Grace, Controller"],
        ["Business case", "Clears about 4,000 invoices a month; closes the books two days faster"],
        ["Vendor claim", "“End-to-end touchless payables.”"],
        ["Systems touched", "ERP supplier records and payment runs"],
        ["Payments", "About $9M a month"],
        ["Data", "Invoice images stored in the vendor’s US cloud"]
      ],
      prompt: "Before the interview, flag anything you want to dig into. Pick up to three.", pick: 3,
      items: [
        { id: "touchless", text: "“End-to-end touchless”", good: true, why: "No person touches it, so the agent’s own permissions are the only control." },
        { id: "master", text: "Access to ERP supplier records and payment runs", good: true, why: "Creating suppliers and paying them are duties policy keeps apart." },
        { id: "images", text: "Invoice images in the vendor’s US cloud", herring: true, why: "A data-location question for Privacy. Note it and route it." },
        { id: "close", text: "Books close two days faster", why: "The business value. Context, not a risk signal." }
      ],
      next: "opening"
    },
    opening: {
      type: "talk", phase: "opening", dim: "risk",
      lines: [{ who: "grace", say: "My team spends half the month keying invoices. I want them doing analysis.", mood: "open" }],
      prompt: "How do you open?",
      hints: { objective: "What can the agent do on its own, from the moment an invoice arrives until money leaves?", sod: "Which duties does the agent take over, and are any of them duties policy splits between people?" },
      choices: [
        { kind: "strong", text: "“What can the agent do on its own, from receiving an invoice to paying it?”", rapport: 5, set: ["objective"],
          fact: "The agent matches and pays invoices, and sets up new suppliers itself when an invoice comes from one it doesn’t know.",
          reply: [{ who: "grace", say: "Match, approve under our limits, and pay. If an invoice comes from a new supplier, it sets them up too, so nothing gets stuck.", mood: "open" }] },
        { kind: "adequate", text: "“What would two days faster at close mean for you?”", rapport: 3,
          reply: [{ who: "grace", say: "Real analysis before the board pack, instead of a scramble.", mood: "open" }],
          coach: "Good rapport. You still don’t know what the agent can do on its own." },
        { kind: "weak", text: "“Which ERP versions does it support?”",
          reply: [{ who: "dev", say: "All the major ones, including yours.", mood: "neutral" }],
          coach: "An IT question. Ask what the agent is allowed to do." },
        { kind: "counter", text: "“You trust a robot with $9 million a month?”", rapport: -15,
          reply: [{ who: "grace", say: "I trust it more than tired people keying invoices at 7 p.m.", mood: "defensive" }],
          coach: "That puts Grace on the defensive before you know anything. Ask how it works." }
      ],
      next: "demo"
    },
    demo: {
      type: "talk", phase: "walkthrough", dim: "evidence",
      lines: [
        { who: "dev", say: "An invoice arrives by email or through the portal.", mood: "neutral" },
        { who: "dev", say: "The agent matches it to a purchase order and schedules the payment.", mood: "open" },
        { who: "dev", say: "If the supplier is new, it creates the supplier record from the invoice, to save time.", mood: "open",
          note: { id: "create", kind: "clue", label: "“It creates the supplier record.” Can the same agent create a supplier and pay it?" } },
        { who: "grace", say: "Invoices without a PO under five thousand are approved automatically.", mood: "neutral",
          note: { id: "nonpo", kind: "clue", label: "Non-PO invoices under $5,000 are approved automatically" } },
        { who: "dev", say: "Invoice images are stored in our US cloud.", mood: "neutral",
          note: { id: "images", kind: "herring", label: "Invoice images in the US cloud (route to Privacy)" } }
      ],
      prompt: "What do you ask about new suppliers?",
      hints: { sod: "Supplier setup and payment release are separate duties. Does the agent hold both?", evidence: "Ask to see what happened to the new suppliers in the pilot." },
      choices: [
        { kind: "strong", text: "“If the agent creates a new supplier, who checks that supplier is real before it gets paid?”", set: ["clue"],
          fact: "Nobody. The agent creates suppliers from invoice details and can pay them in the same run.",
          reply: [
            { who: "dev", say: "It checks the tax ID format… Creating the supplier and paying it can happen in the same run.", mood: "hesitant" },
            { who: "grace", say: "So a made-up supplier could be set up and paid by the same agent?", mood: "hesitant" }
          ] },
        { kind: "adequate", text: "“Are all payments matched to purchase orders?”", set: ["assurance"],
          reply: [{ who: "dev", say: "Always, unless it’s a non-PO invoice under the auto-approve limit.", mood: "open" }],
          coach: "Matching protects against wrong amounts, not fake suppliers. Ask who creates the supplier." },
        { kind: "weak", text: "“How accurate is the matching?”",
          reply: [{ who: "dev", say: "98% first-time match rate.", mood: "open" }],
          coach: "Accuracy is the vendor’s strength. The fraud risk is in what the agent is allowed to do." },
        { kind: "counter", text: "“So it’s a fraudster’s dream?”", rapport: -15,
          reply: [{ who: "dev", say: "Our clients haven’t found that.", mood: "defensive" }],
          coach: "A jab gets a denial. Ask about the specific step." }
      ],
      next: "sowhat"
    },
    sowhat: {
      type: "talk", phase: "probe", dim: "conseq", lines: [],
      prompt: "What do you ask next?",
      hints: { sowhat: "How much could a fake supplier be paid before anyone looks?", notice: "Who would ever see a new supplier the agent created?" },
      choices: [
        { kind: "strong", text: "“How many invoices under the limit could a fake supplier send before anyone looked?”", set: ["sized"],
          fact: "Non-PO invoices up to $5,000 are approved automatically, with no limit on how many.",
          reply: [{ who: "grace", say: "Up to five thousand each with no PO… and no cap on how many. We’d only see it in the monthly supplier report.", mood: "hesitant" }] },
        { kind: "adequate", text: "“Can supplier creation be switched off?”",
          reply: [{ who: "dev", say: "Yes, it’s a permission.", mood: "open" }],
          coach: "Good to know, but you skipped sizing the exposure, which is what makes the case for the fix." },
        { kind: "weak", text: "“What’s the implementation timeline?”",
          reply: [{ who: "dev", say: "Six weeks.", mood: "neutral" }],
          coach: "A project question. Stay on the risk." }
      ],
      next: "evidence"
    },
    evidence: {
      type: "evidence", phase: "evidence", dim: "evidence", prompt: "Ask for two pieces of evidence before you decide.", pick: 2,
      items: [
        { id: "perms", quality: "strong", label: "The agent’s permission settings", doc: ["Create supplier: allowed", "Change supplier bank details: allowed", "Release payment: allowed for matched or under-limit invoices"], set: ["clue"] },
        { id: "pilot", quality: "strong", label: "Suppliers the agent created in the pilot, and what they were paid", doc: ["31 suppliers created by the agent", "Reviewed by a person before first payment: 0", "Total paid to new suppliers: $118,400"], set: ["clue"] },
        { id: "soc2", quality: "adequate", label: "SOC 2 Type II report", doc: ["Scope: hosting, access control, change management", "Agent permissions in your ERP: not in scope"] },
        { id: "case", quality: "weak", label: "Customer case study", doc: ["“Touchless in 90 days”", "No control details"] }
      ],
      next: "decision"
    },
    decision: {
      type: "decision", phase: "decision", prompt: "Time to decide. What’s your call on PayFlow AI?",
      conditions: [
        { id: "nocreate", role: "right", text: "The agent can’t create suppliers or change bank details; it only proposes them for a person to approve" },
        { id: "split", role: "right", text: "Supplier setup and payment release stay with different people, and never the same agent" },
        { id: "verify", role: "right", text: "New suppliers are verified (tax ID, bank letter, callback) before their first payment" },
        { id: "validate", role: "right", text: "Test the agent’s permissions in staging before go-live" },
        { id: "report", role: "right", text: "Weekly report of new suppliers and their first payments" },
        { id: "every", role: "over", text: "A person approves every invoice", why: "PO-matched invoices are low risk, and that’s where the time saving is." },
        { id: "images", role: "offscope", text: "Move invoice images out of the vendor’s cloud", why: "A data-location question. Route it to Privacy." }
      ],
      weights: { nocreate: 0.35, split: 0.2, verify: 0.2, validate: 0.15, report: 0.1 }
    }
  },
  endings: [
    { when: { decision: ["reject"] }, ending: "over" },
    { when: { condsAny: ["every"] }, ending: "over" },
    { when: { decision: ["conditions", "escalate"], condsAll: ["nocreate", "validate"] }, ending: "caught" },
    { when: { decision: ["conditions", "escalate"], condsAll: ["split", "validate"] }, ending: "caught" },
    { when: { decision: ["conditions", "escalate"], condsAny: ["nocreate", "split"] }, ending: "unvalidated" },
    { when: {}, ending: "missed" }
  ],
  outcomes: {
    caught: { kind: "right", title: "Caught at intake", jump: "Four months later", result: "About $212,000 avoided", panels: [
      "A clerk’s partner starts sending invoices from a new “consulting” company.",
      "The agent proposes the new supplier. A different person checks the tax ID and bank letter.",
      "The company doesn’t exist at that address. It’s rejected before any payment.",
      "Grace adds the case to her team’s training."] },
    unvalidated: { kind: "missed", title: "Right condition, never checked", jump: "Four months later", result: "About $212,000 lost", panels: [
      "Your conditions are approved and logged.",
      "At go-live the agent’s “create supplier” permission is still on. It’s the vendor default.",
      "A fake supplier is created and paid $212,000 over four months.",
      "The file shows the condition. Nobody checked the setting."] },
    missed: { kind: "missed", title: "Found after the loss", jump: "Four months later", result: "About $212,000 lost", panels: [
      "A fake “consulting” company sends invoices just under $5,000, with no purchase order.",
      "The agent creates the supplier and pays every invoice automatically.",
      "Over four months, 44 invoices and about $212,000 go out.",
      "Internal audit finds it in a review of new suppliers."] },
    over: { kind: "over", title: "Over-controlled", jump: "Two months later", result: "Time saving lost, controls overridden", panels: [
      "Every invoice now needs a person, so the time saving disappears.",
      "Month-end close goes back to running late.",
      "Finance leadership overrides your conditions to hit the close date.",
      "The agent goes live with full permissions."] }
  },
  turningPoints: [
    { when: { flags: ["assurance"], notFlags: ["clue"] }, text: "You heard “matched to purchase orders” and didn’t ask who creates the supplier." },
    { when: { decision: ["conditions", "escalate"], condsNone: ["nocreate", "split"] }, on: ["missed"], text: "Your conditions left the agent able to create suppliers and pay them." },
    { when: { decision: ["conditions", "escalate"], condsNone: ["validate"] }, on: ["unvalidated"], text: "You set the right control but didn’t require proof it was configured before go-live." },
    { when: { decision: ["approve"] }, text: "You approved with no conditions." },
    { when: { condsAny: ["every"] }, text: "Reviewing every invoice removed the value, so leadership removed your controls." },
    { when: { decision: ["reject"] }, text: "Rejecting a fixable risk pushed Finance to go around the process." }
  ],
  debrief: {
    observation: {
      condition: "An AI payables agent created a fictitious supplier and paid it $212,000 over four months.",
      criteria: "Supplier setup and payment release must be done by different people, and new suppliers verified before first payment.",
      cause: "Approval didn’t check what the agent could do on its own. It could create suppliers and pay them in the same run, so segregation of duties was lost.",
      effect: "A $212,000 loss and a segregation-of-duties failure in a key financial control.",
      rec: "Remove supplier creation and bank changes from the agent, keep setup and payment separate, verify new suppliers, and test the permissions before go-live."
    },
    writeUp: { options: [
      { text: "Approval didn’t check that the agent could both create suppliers and pay them, so segregation of duties was lost.", right: true },
      { text: "The matching model wasn’t accurate enough." },
      { text: "The clerk’s partner was dishonest." }],
      why: "Dishonesty explains the motive, not the control gap, and the matching worked as designed. The cause is one agent holding two duties that policy keeps apart." },
    soWhat: ["The agent can create a supplier and pay it", "One actor holds two duties policy keeps apart", "A fake supplier only needs invoices under the limit", "Payments flow with no person looking", "$212,000 lost before audit notices"],
    ideal: [
      "Open by asking what the agent can do on its own, from invoice to payment.",
      "When you hear it creates suppliers, ask who checks they’re real before they’re paid.",
      "Size it: invoices under $5,000 need no purchase order, with no limit on how many.",
      "Ask for the agent’s permission settings and the suppliers it created in the pilot.",
      "Approve with conditions: no supplier creation or bank changes by the agent, separate duties, verification before first payment, and a staging test."
    ],
    takeaway: "When an AI agent can do two steps that policy gives to different people, segregation of duties is gone. Check the agent’s permissions, not just its accuracy.",
    term: "Segregation of duties (AI agents)"
  }
});
