/* Simulator scenario #2 — "Bank details by email" (AI assistant for the accounts payable mailbox).
   Type: risk present · Level: Foundation. Business email compromise through an AI that updates supplier records.
   Company and vendor names are fictional. */
(window.SIM_SCENARIOS = window.SIM_SCENARIOS || []).push({
  id: "s02",
  num: 2,
  title: "Bank details by email",
  subtitle: "AI assistant that reads the payables mailbox and updates supplier records",
  type: "risk",
  area: "payments",
  level: "Foundation",
  minutes: 30,
  rapport: 70,
  tags: { bok: ["IV.A", "I.C"], concerns: ["C2", "C7"], units: ["m11a", "m12"] },
  cast: [
    { id: "tom", name: "Tom", role: "Accounts Payable Manager", tone: "c2" },
    { id: "lena", name: "Lena", role: "Solutions consultant, InboxPilot", tone: "c1" }
  ],
  intro: "Accounts Payable wants InboxPilot to read the supplier mailbox and keep supplier records up to date. Tom’s team is buried in email. You have 30 minutes with him and the vendor.",

  start: "brief",
  nodes: {
    brief: {
      type: "brief", phase: "brief",
      title: "Intake request #2318",
      fields: [
        ["Tool", "InboxPilot AP: AI assistant for the accounts payable mailbox"],
        ["Requested by", "Tom, Accounts Payable Manager"],
        ["Business case", "Handles about 1,200 supplier emails a week; frees two clerks"],
        ["Vendor claim", "“Reads supplier emails and keeps your records up to date automatically.”"],
        ["Systems touched", "AP mailbox; ERP supplier records (write access)"],
        ["Payments", "About $3.5M a week to 900 suppliers"],
        ["Data", "Mailbox contents kept by the vendor for 7 years"]
      ],
      prompt: "Before the interview, flag anything you want to dig into. Pick up to three.",
      pick: 3,
      items: [
        { id: "write", text: "Write access to ERP supplier records", good: true, why: "Supplier records include bank details, which decide where payments go." },
        { id: "auto", text: "“Keeps your records up to date automatically”", good: true, why: "Automatically from an email means an email can change a record. Which records?" },
        { id: "keep", text: "Mailbox contents kept for 7 years", herring: true, why: "A records-retention and privacy question. Note it and route it." },
        { id: "volume", text: "About 1,200 supplier emails a week", why: "Business context, not a risk signal." }
      ],
      next: "opening"
    },

    opening: {
      type: "talk", phase: "opening", dim: "risk",
      lines: [{ who: "tom", say: "We’re two weeks behind on supplier email. This would get us current.", mood: "open" }],
      prompt: "How do you open?",
      hints: {
        objective: "Which records can it change on its own? Start there.",
        scenario: "If an email can change a supplier record, what would a fraudster put in that email?"
      },
      choices: [
        { kind: "strong", text: "“Which records can it change on its own, and does that include bank details?”",
          rapport: 5, set: ["objective"], fact: "InboxPilot can change any supplier record from an email, including bank details.",
          reply: [{ who: "tom", say: "Anything in the supplier record. Bank-detail changes are the most common request, actually.", mood: "open" }] },
        { kind: "adequate", text: "“What’s slowing your team down today?”",
          rapport: 3, fact: "Two clerks spend most of their week on supplier email.",
          reply: [{ who: "tom", say: "Volume. Two clerks spend all week on the mailbox: invoices, address changes, bank changes.", mood: "open" }],
          coach: "Useful, and he mentioned bank changes. Ask whether the assistant makes those on its own." },
        { kind: "weak", text: "“Does it integrate with our ERP?”",
          reply: [{ who: "lena", say: "Natively. Setup takes about a week.", mood: "open" }],
          coach: "An IT question. What matters for fraud is what the integration lets it change." },
        { kind: "counter", text: "“So any email can change where we send money?”",
          rapport: -15,
          reply: [{ who: "tom", say: "That’s a bit dramatic. Let them show you how it works.", mood: "defensive" }],
          coach: "The instinct is right, but the tone isn’t. Ask it as a question about how it works." }
      ],
      next: "demo"
    },

    demo: {
      type: "talk", phase: "walkthrough", dim: "evidence",
      lines: [
        { who: "lena", say: "Here’s a supplier email: “We’ve changed banks, please update our details.”", mood: "neutral" },
        { who: "lena", say: "InboxPilot reads it, matches the supplier and updates the record. Done in seconds.", mood: "open" },
        { who: "lena", say: "It checks that the sender’s address matches the supplier on file.", mood: "neutral",
          note: { id: "sender", kind: "clue", label: "“The sender’s address matches.” What if the supplier’s real mailbox is hacked?" } },
        { who: "tom", say: "We used to call suppliers back on bank changes, but it takes forever.", mood: "neutral",
          note: { id: "callback", kind: "clue", label: "“We used to call suppliers back.” Is the callback being dropped?" } },
        { who: "lena", say: "And everything is kept for seven years for your auditors.", mood: "neutral",
          note: { id: "keep", kind: "herring", label: "Mailbox kept 7 years (route to Privacy/Records)" } }
      ],
      prompt: "What do you ask about the bank change?",
      hints: {
        evidence: "“The sender matches” is a claim about one check. What proves the request is genuine?",
        scenario: "Most business email compromise uses the supplier’s own hacked mailbox, so the address matches.",
        notice: "If a fraudulent bank change goes through, when would anyone notice? After the payment run?"
      },
      choices: [
        { kind: "strong", text: "“What if the email comes from the supplier’s own hacked mailbox? Is there a callback before bank details change?”",
          set: ["clue_bec"], fact: "No callback. A matching sender address is the only check, and a hacked supplier mailbox passes it.",
          reply: [
            { who: "lena", say: "If their own mailbox is compromised, the address would match… The callback isn’t part of the automated flow.", mood: "hesitant" },
            { who: "tom", say: "We’d stop doing callbacks. That’s most of the time saving.", mood: "hesitant" }
          ] },
        { kind: "adequate", text: "“Is the sender check reliable?”",
          set: ["sender_ok"],
          reply: [{ who: "lena", say: "Very. It blocks look-alike domains too.", mood: "open" }],
          coach: "It blocks look-alikes, but what about a real supplier mailbox that’s been hacked? That’s how most of this fraud works." },
        { kind: "weak", text: "“How accurate is the invoice reading?”",
          reply: [{ who: "lena", say: "99% on line items in our benchmark.", mood: "open" }],
          coach: "Invoice accuracy matters to Tom. The fraud risk is in the bank change." },
        { kind: "counter", text: "“Fraudsters are going to love this.”",
          rapport: -15,
          reply: [{ who: "lena", say: "Our clients haven’t found that.", mood: "defensive" }],
          coach: "A jab, not a question. Ask what happens when the email itself is the fraud." }
      ],
      nextIf: [{ if: "clue_bec", go: "sowhat" }],
      next: "recover"
    },

    recover: {
      type: "talk", phase: "probe", dim: "evidence",
      lines: [],
      prompt: "You’ve heard that the sender check is reliable. What now?",
      hints: {
        evidence: "Pick a real case and walk through it. What confirmed the last bank change was genuine?",
        notice: "Who sees a bank change before money goes to the new account?"
      },
      choices: [
        { kind: "strong", text: "“Walk me through the last bank-change request in the pilot. What confirmed it was genuine?”",
          set: ["clue_bec", "recovered"], fact: "In the pilot, the matching sender address was the only confirmation. No one called the supplier.",
          reply: [
            { who: "lena", say: "It matched the sender… that was the confirmation.", mood: "hesitant" },
            { who: "tom", say: "No one called them. Should we have?", mood: "hesitant" }
          ] },
        { kind: "adequate", text: "“Who sees bank changes after they’re made?”",
          set: ["report_known"],
          reply: [{ who: "tom", say: "They show up in the weekly change report.", mood: "neutral" }],
          coach: "A weekly report finds the fraud after the payment run. Ask what stops it before." },
        { kind: "weak", text: "“Sounds solid. Let’s move on.”",
          set: ["accepted"],
          reply: [{ who: "tom", say: "Great.", mood: "open" }],
          coach: "You’ve accepted the key check on trust. If it’s wrong, the first sign will be a missing payment." }
      ],
      nextIf: [{ if: "clue_bec", go: "sowhat" }],
      next: "manip"
    },

    sowhat: {
      type: "talk", phase: "probe", dim: "conseq",
      lines: [{ who: "tom", say: "Is that a real risk for us?", mood: "hesitant" }],
      prompt: "Tom wants to know if it matters. What do you ask?",
      hints: {
        sowhat: "How much could go to a changed account before anyone notices?",
        notice: "When would the real supplier notice? When their payment doesn’t arrive."
      },
      choices: [
        { kind: "strong", text: "“How much could go to a changed account in the next payment run before anyone notices?”",
          set: ["sized"], fact: "The weekly run is about $3.5M; the largest suppliers get six figures each, paid to whatever account is on file.",
          reply: [
            { who: "tom", say: "Our weekly run is about three and a half million. The big suppliers get six figures each.", mood: "hesitant" },
            { who: "tom", say: "And we’d only know when the real supplier chased us.", mood: "hesitant" }
          ] },
        { kind: "adequate", text: "“Can bank changes be switched off in the assistant?”",
          set: ["off_known"],
          reply: [{ who: "lena", say: "Yes, it’s a setting per record type.", mood: "open" }],
          coach: "Good to know, but you jumped to the fix. Sizing the exposure is what makes the case for it." },
        { kind: "weak", text: "“What does the license cost?”",
          reply: [{ who: "lena", say: "Per mailbox, per year. I’ll send a quote.", mood: "neutral" }],
          coach: "Procurement will ask that. Your question is what’s at stake." }
      ],
      next: "manip"
    },

    manip: {
      type: "talk", phase: "probe", dim: "risk",
      lines: [],
      prompt: "One more area before evidence: who can do what?",
      hints: {
        sod: "Can the assistant change a bank detail and also release a payment to it?",
        notice: "When a bank detail changes, does anyone see it before the payment run?"
      },
      choices: [
        { kind: "strong", text: "“Can the assistant change a bank detail and also release a payment to it?”",
          set: ["sod"], fact: "The assistant only updates records; AP staff release payments in the ERP, where a changed bank detail shows only as a small flag.",
          reply: [
            { who: "lena", say: "No. It updates records. Your team releases payments in the ERP.", mood: "neutral" },
            { who: "tom", say: "Although honestly, nobody looks at the change flag on the payment screen.", mood: "hesitant" }
          ] },
        { kind: "adequate", text: "“Who can change the assistant’s rules?”",
          reply: [{ who: "tom", say: "Me and one admin.", mood: "neutral" }],
          coach: "Useful. The sharper question is what the assistant can do end to end with money." },
        { kind: "weak", text: "“Does it work on mobile?”",
          reply: [{ who: "lena", say: "There’s an approval app, yes.", mood: "open" }],
          coach: "A product question, not a risk one." }
      ],
      next: "evidence"
    },

    evidence: {
      type: "evidence", phase: "evidence", dim: "evidence",
      prompt: "Ask for two pieces of evidence before you decide.",
      pick: 2,
      items: [
        { id: "flow", quality: "strong", label: "Bank-change workflow settings",
          doc: ["Bank detail changes: applied automatically when the sender matches", "Callback to supplier: not configured", "Hold on first payment to new details: off"],
          set: ["clue_bec", "saw_flow"], why: "Shows exactly what happens between an email and a changed bank account." },
        { id: "sample", quality: "strong", label: "The last 20 bank-change requests from the pilot, with how each was confirmed",
          doc: ["20 changes, all applied automatically", "Confirmed by callback: 0", "2 came from domains registered in the last 30 days"],
          set: ["clue_bec", "saw_sample"], why: "Tests the sender check against what actually happened." },
        { id: "soc2", quality: "adequate", label: "SOC 2 Type II report",
          doc: ["Scope: hosting, access control, change management", "How bank changes are confirmed: not in scope"],
          why: "Useful for security, but silent on bank-change confirmation. Read the scope." },
        { id: "video", quality: "weak", label: "Recorded product demo",
          doc: ["Shows invoice reading and record updates", "No bank-change exceptions shown"],
          why: "A demo shows the happy path, not the fraud path." }
      ],
      next: "decision"
    },

    decision: {
      type: "decision", phase: "decision",
      prompt: "Time to decide. What’s your call on InboxPilot?",
      conditions: [
        { id: "person", role: "right", text: "Bank-detail changes are never applied automatically: the assistant prepares them and a person confirms" },
        { id: "callback", role: "right", text: "Call the supplier back on a number already on file, never one from the email, before any bank change" },
        { id: "hold", role: "right", text: "Hold the first payment to new bank details, and alert the supplier’s existing contact" },
        { id: "validate", role: "right", text: "Before go-live, test the workflow with a staged fake bank-change email" },
        { id: "report", role: "right", text: "Daily report of bank changes to Fraud/Risk for the first 90 days" },
        { id: "noupdates", role: "over", text: "Turn off all automatic record updates, not just bank details", why: "Address and contact changes are low risk, and that time saving is real." },
        { id: "noemail", role: "over", text: "Stop accepting invoices by email until a supplier portal exists", why: "That removes the tool’s main value. Controls on bank changes do the job." },
        { id: "retention", role: "offscope", text: "Shorten mailbox retention from 7 years before approval", why: "A records and privacy question. Route it to its owner." }
      ],
      weights: { person: 0.3, callback: 0.3, hold: 0.15, validate: 0.15, report: 0.1 }
    }
  },

  decisionRights: {
    escalate: "unnecessary",
    note: "This one was yours to decide. The risk is well known, the controls are standard (a person, a callback and a hold), and no policy exception is needed. Recommending it to the risk committee adds weeks without adding protection.",
    escalatePanel: "The risk committee meets three weeks later and approves your conditions as written. The backlog keeps growing in the meantime."
  },

  endings: [
    { when: { decision: ["reject"] }, ending: "over" },
    { when: { condsAny: ["noupdates", "noemail"] }, ending: "over" },
    { when: { decision: ["conditions", "escalate"], condsAll: ["callback", "validate"] }, ending: "caught" },
    { when: { decision: ["conditions", "escalate"], condsAll: ["person", "validate"] }, ending: "caught" },
    { when: { decision: ["conditions", "escalate"], condsAny: ["callback", "person"] }, ending: "unvalidated" },
    { when: {}, ending: "missed" }
  ],

  outcomes: {
    caught: { kind: "right", title: "Caught at intake", jump: "Five months later", result: "$486,000 payment saved",
      panels: [
        "A supplier’s mailbox is hacked. A convincing email asks InboxPilot to change their bank details.",
        "The assistant prepares the change, and AP calls the supplier on the number on file.",
        "The supplier never sent it. The change is rejected, and the next $486,000 payment goes to the right account.",
        "Fraud/Risk warns the supplier, whose other customers weren’t so lucky."
      ] },
    unvalidated: { kind: "missed", title: "Right condition, never checked", jump: "Five months later", result: "About $486,000 lost",
      panels: [
        "Your conditions are approved and logged in the ticket.",
        "During setup, the confirmation step is left out of the automated flow “until phase two.”",
        "A hacked supplier mailbox changes their bank details, and the next run pays $486,000 to the fraudster.",
        "The file shows the right condition. Nobody checked it was built."
      ] },
    missed: { kind: "missed", title: "Found after the loss", jump: "Five months later", result: "About $486,000 lost",
      panels: [
        "A supplier’s mailbox is hacked. The fraudulent email comes from their real address.",
        "InboxPilot matches the sender and updates the bank details in seconds.",
        "The next payment run sends $486,000 to the fraudster’s account.",
        "The supplier calls a month later asking where their payment is."
      ] },
    over: { kind: "over", title: "Over-controlled", jump: "Two months later", result: "Time saving lost, workaround in place",
      panels: [
        "With its main features switched off, AP sees little benefit from the tool.",
        "The team goes back to manual processing and the backlog returns.",
        "Staff start forwarding supplier emails to a free AI tool on their own.",
        "Bank-change requests now pass through a tool nobody reviewed."
      ] }
  },

  turningPoints: [
    { when: { flags: ["sender_ok"], notFlags: ["clue_bec"] }, text: "You accepted “the sender check is reliable” without asking about hacked supplier mailboxes, the most common route for this fraud." },
    { when: { flags: ["accepted"], notFlags: ["clue_bec"] }, text: "You moved on without seeing how a real bank change was confirmed." },
    { when: { decision: ["conditions", "escalate"], condsNone: ["callback", "person"] }, on: ["missed"], text: "Your conditions didn’t put a person or a callback between an email and a bank change." },
    { when: { decision: ["conditions", "escalate"], condsNone: ["validate"] }, on: ["unvalidated"], text: "You set the right control but didn’t require proof it was built before go-live." },
    { when: { decision: ["approve"] }, text: "You approved with no conditions." },
    { when: { condsAny: ["noupdates", "noemail"] }, text: "Your conditions removed the business value, so the team found its own workaround." },
    { when: { decision: ["reject"] }, text: "Rejecting a fixable risk pushed the team toward an unreviewed tool." }
  ],

  debrief: {
    lead: {
      right: "If InboxPilot had gone live as requested, this is what internal audit would have written five months later. Your conditions stopped it.",
      missed: "Internal audit wrote this five months after go-live.",
      over: "Your review found the real risk, but bank-change emails now flow through a tool nobody reviewed. This is the finding waiting to happen."
    },
    observation: {
      condition: "A supplier’s bank details were changed automatically from an email sent from the supplier’s hacked mailbox, and $486,000 was paid to a fraudster.",
      criteria: "The supplier-change procedure requires a callback to a known number before bank details change.",
      cause: "Approval accepted the vendor’s sender-address check as enough. The callback was dropped from the automated flow, and first payments to new details weren’t held.",
      effect: "A $486,000 loss, probably unrecoverable, and a damaged supplier relationship.",
      rec: "Require a person and a callback to a number on file for every bank change, hold first payments to new details, and test the flow before go-live."
    },
    writeUp: {
      prompt: "Which one best explains why it happened (the cause)?",
      options: [
        { text: "Approval accepted the sender-address check as enough; the callback was dropped and first payments to new details weren’t held.", right: true },
        { text: "The AP team should have spotted the fraudulent email." },
        { text: "The AI misread the supplier’s email." }
      ],
      why: "The email came from the supplier’s real address, so nobody misread anything, and no person ever saw it. The gap was the missing callback and hold."
    },
    soWhat: [
      "An email can change where money goes",
      "A hacked supplier mailbox passes the sender check",
      "Bank details change with no callback",
      "The next payment run pays the fraudster",
      "$486,000 lost, and usually not recoverable"
    ],
    ideal: [
      "Open by asking which records the assistant can change on its own, including bank details.",
      "When you hear “the sender matches,” ask about the supplier’s own hacked mailbox and whether there’s a callback.",
      "Size the exposure: how much could go to a changed account in the next payment run?",
      "Check segregation: the assistant changes records, people release payments, and nobody reads the change flag.",
      "Ask for the bank-change workflow settings and the pilot’s bank-change history.",
      "Approve with conditions: a person and a callback for every bank change, a hold on first payments, a staged test before go-live, and a daily report."
    ],
    takeaway: "Any tool that can change where money goes needs a check outside the channel the request came in on. For bank details, that means a callback to a number you already have.",
    term: "Out-of-band verification (callback)"
  }
});
