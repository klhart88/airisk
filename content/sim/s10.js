/* Simulator scenario #10 — "Human in the loop" (AI refund agent).
   Type: risk present · Level: Foundation. Built from the design doc's worked scenario.
   Data only: js/simulator.js plays it; tools/check_sim.js checks every branch and ending.
   Company and vendor names are fictional. */
(window.SIM_SCENARIOS = window.SIM_SCENARIOS || []).push({
  id: "s10",
  num: 10,
  title: "Human in the loop",
  subtitle: "AI refund agent for e-commerce returns",
  type: "risk",               // hidden from the learner until the Reveal
  area: "decisions",
  level: "Foundation",
  minutes: 30,
  rapport: 70,
  tags: { bok: ["IV.A", "IV.B"], concerns: ["C2", "C7"], units: ["m11a", "m11b", "m12"] },
  cast: [
    { id: "dana", name: "Dana", role: "Director, Customer Operations", tone: "c2" },
    { id: "raj", name: "Raj", role: "Solutions engineer, ReturnFlow AI", tone: "c1" }
  ],
  intro: "Customer Operations wants ReturnFlow AI to decide and pay out returns and refunds. Dana has asked for go-live next month. You have 30 minutes with her and the vendor before you decide.",

  start: "brief",
  nodes: {
    brief: {
      type: "brief", phase: "brief",
      title: "Intake request #2291",
      fields: [
        ["Tool", "ReturnFlow AI: automated returns and refunds"],
        ["Requested by", "Dana, Director of Customer Operations"],
        ["Business case", "Cuts refund handling time by 70%; frees four agents for complex cases"],
        ["Vendor claim", "“Autonomous refunds with human-in-the-loop safety.”"],
        ["Systems touched", "Order management; payment processor refund API"],
        ["Volume", "About 9,000 refunds a month, average $46"],
        ["Data hosting", "Vendor’s EU region (default)"]
      ],
      prompt: "Before the interview, flag anything you want to dig into. Pick up to three.",
      pick: 3,
      items: [
        { id: "money", text: "It connects to the payment processor’s refund API", good: true, why: "Money leaves the company through this tool, so the fraud lens applies." },
        { id: "claim", text: "“Autonomous” and “human-in-the-loop” in the same sentence", good: true, why: "Both can’t be fully true. Find out what actually triggers the human." },
        { id: "hosting", text: "Data is hosted in the vendor’s EU region", herring: true, why: "A fair question, but it belongs to Privacy. Note it and route it; it isn’t the fraud gap." },
        { id: "saving", text: "The 70% time saving", why: "That’s the business case. Useful context, not a risk signal on its own." }
      ],
      next: "opening"
    },

    opening: {
      type: "talk", phase: "opening", dim: "risk",
      lines: [
        { who: "dana", say: "Thanks for making time. We’d love to go live next month; the backlog is killing us.", mood: "neutral" }
      ],
      prompt: "How do you open?",
      hints: {
        objective: "Start with what the tool decides and what it does on its own. Everything else hangs on that.",
        scenario: "Too early to name a fraud scenario: you don’t yet know whether the agent can pay out without a person."
      },
      choices: [
        { kind: "strong", text: "“Walk me through what the agent decides. Does it recommend a refund, or does it issue it?”",
          rapport: 5, set: ["objective"], fact: "The agent issues refunds itself through the refund API. No one clicks approve.",
          reply: [{ who: "dana", say: "It decides and it pays. The agent calls the refund API directly. That’s where the time saving comes from.", mood: "open" }] },
        { kind: "adequate", text: "“What problem is this solving for your team?”",
          rapport: 3, fact: "Refund backlog is about 6 days; the team wants it under 1.",
          reply: [{ who: "dana", say: "Our backlog is six days. Customers are furious. We want it under a day.", mood: "open" }],
          coach: "Good rapport, but you still don’t know whether the agent pays out on its own. That’s the question that decides how risky this is." },
        { kind: "weak", text: "“Is the vendor SOC 2 certified?”",
          reply: [{ who: "raj", say: "Yes, Type II, clean opinion. I can send it over.", mood: "neutral" }],
          coach: "A checklist question. It uses time and tells you nothing about what the agent can do with money." },
        { kind: "counter", text: "“How will you stop people abusing this?”",
          rapport: -15,
          reply: [{ who: "dana", say: "We’re not naive. That’s what we’re paying the vendor for.", mood: "defensive" }],
          coach: "Opening with suspicion puts Dana on the defensive. Ask how it works first; the risk will show itself." }
      ],
      next: "demo"
    },

    demo: {
      type: "talk", phase: "walkthrough", dim: "evidence",
      lines: [
        { who: "raj", say: "Let me show you. A customer submits a return, picks a reason, and can add a photo.", mood: "neutral" },
        { who: "raj", say: "The agent scores it and… there. Refund approved in three seconds.", mood: "open" },
        { who: "raj", say: "And anything unusual gets escalated to one of Dana’s agents.", mood: "neutral",
          note: { id: "escalate", kind: "clue", label: "“Anything unusual gets escalated.” Who decides what’s unusual?" } },
        { who: "raj", say: "Everything stays in our EU region by default, by the way.", mood: "neutral",
          note: { id: "hosting", kind: "herring", label: "Data hosted in the EU region (route to Privacy)" } }
      ],
      prompt: "Raj pauses for questions. What do you ask?",
      hints: {
        evidence: "“Anything unusual gets escalated” is a claim. What would show you it’s true?",
        notice: "If the agent decides what’s unusual, who notices when it’s wrong?",
        sod: "Can the agent both decide a refund and pay it? Then it is starting and approving the same action."
      },
      choices: [
        { kind: "strong", text: "“Who decides what’s unusual? Is there a dollar amount the agent can’t go over?”",
          set: ["clue_found"], fact: "Escalation is set by the model’s own confidence. The refund cap ships switched off.",
          reply: [
            { who: "raj", say: "The agent escalates when its confidence is low. There’s a refund cap setting, but it ships switched off. Most clients rely on confidence.", mood: "hesitant" },
            { who: "dana", say: "Off? I assumed there was a limit.", mood: "hesitant" }
          ] },
        { kind: "adequate", text: "“So there’s always a human in the loop?”",
          set: ["assurance"],
          reply: [{ who: "raj", say: "Always. Anything risky goes to a person.", mood: "open" }],
          coach: "That’s an assurance, not evidence. What would you want to see?" },
        { kind: "weak", text: "“How accurate is the model?”",
          reply: [{ who: "raj", say: "97% agreement with human agents in our benchmark.", mood: "open" }],
          coach: "Accuracy sounds reassuring, but fraudsters don’t need the model to be wrong often. They need to know what it lets through." },
        { kind: "counter", text: "“So a robot is giving away our money?”",
          rapport: -15,
          reply: [{ who: "raj", say: "It’s a lot more sophisticated than that.", mood: "defensive" }],
          coach: "Raj is now guarded and will volunteer less. Curiosity gets you further than challenge." }
      ],
      nextIf: [{ if: "clue_found", go: "sowhat" }],
      next: "recover"
    },

    recover: {
      type: "talk", phase: "probe", dim: "evidence",
      lines: [],
      prompt: "You’ve heard that a person reviews anything risky. What now?",
      hints: {
        evidence: "Ask to see it happen. A claim you can’t see in the data is still just a claim.",
        notice: "If a person is meant to review risky refunds, how many have they actually reviewed?"
      },
      choices: [
        { kind: "strong", text: "“Can you show me an escalation happening in the pilot data?”",
          set: ["clue_found", "recovered"], fact: "200 pilot refunds, zero escalations. The cap setting is off.",
          reply: [
            { who: "raj", say: "Sure… In 200 pilot cases, no escalations. Confidence was high on all of them.", mood: "hesitant" },
            { who: "dana", say: "So no one saw any of them?", mood: "hesitant" },
            { who: "raj", say: "There is a cap setting. It ships switched off.", mood: "hesitant" }
          ] },
        { kind: "adequate", text: "“Who are the people who review escalations, and how many have they had?”",
          set: ["partial"],
          reply: [{ who: "dana", say: "My team leads. I haven’t seen any come through yet, but it’s early.", mood: "neutral" }],
          coach: "Close. “None yet” is a signal. Ask why, or ask to see the settings." },
        { kind: "weak", text: "“Great, that covers it. Let’s move on.”",
          set: ["accepted"],
          reply: [{ who: "dana", say: "Perfect.", mood: "open" }],
          coach: "You’ve accepted the key claim on trust. If it’s wrong, nothing in the interview will tell you." }
      ],
      nextIf: [{ if: "clue_found", go: "sowhat" }],
      next: "manip"
    },

    sowhat: {
      type: "talk", phase: "probe", dim: "conseq",
      lines: [{ who: "dana", say: "Is that a problem?", mood: "hesitant" }],
      prompt: "Dana looks uneasy. What do you ask next?",
      hints: {
        sowhat: "Follow the gap to a dollar figure. What’s the worst a day could look like?",
        scenario: "Who would exploit an uncapped agent? Think refund-without-return rings and serial returners."
      },
      choices: [
        { kind: "strong", text: "“What’s the most it could refund in a day without anyone seeing it?”",
          set: ["sized"], fact: "With no cap, a day’s exposure has no limit. 9,000 refunds a month flow through it.",
          reply: [
            { who: "dana", say: "…I don’t know. In theory, no limit.", mood: "hesitant" },
            { who: "raj", say: "Fraud rings do probe these agents. They learn what gets approved instantly.", mood: "neutral" }
          ] },
        { kind: "adequate", text: "“Can you switch the cap on?”",
          set: ["cap_known"],
          reply: [{ who: "raj", say: "Sure, any number you like.", mood: "open" }],
          coach: "Jumping to the fix is fine, but you skipped the size of the problem. Without it, you can’t pick the right cap or defend it later." },
        { kind: "weak", text: "“Let’s come back to that. What’s the data retention period?”",
          reply: [{ who: "raj", say: "Ninety days by default.", mood: "neutral" }],
          coach: "You’ve found the gap and then left it. Retention is Privacy’s question." }
      ],
      next: "manip"
    },

    manip: {
      type: "talk", phase: "probe", dim: "risk",
      lines: [],
      prompt: "One more area before you ask for evidence.",
      hints: {
        scenario: "If you wanted a refund approved, what could you control? The reason you type, the photo, the account.",
        sod: "Who can change the agent’s settings, and are they the same people who handle refunds?"
      },
      choices: [
        { kind: "strong", text: "“Can customers or staff influence the decision, for example through the return-reason text?”",
          set: ["inputs"], fact: "Free-text return reasons go straight into the model.",
          reply: [{ who: "raj", say: "The free-text reason feeds the model, yes. It helps it understand context.", mood: "neutral" }] },
        { kind: "adequate", text: "“Who can change the agent’s settings?”",
          set: ["admins"], fact: "Admins on Dana’s team can change the agent’s settings.",
          reply: [{ who: "dana", say: "Admins on my team. Three people.", mood: "neutral" }],
          coach: "Useful. The sharper question is what an outsider can do to steer it." },
        { kind: "weak", text: "“What languages does it support?”",
          reply: [{ who: "raj", say: "Twelve, with more coming.", mood: "open" }],
          coach: "A product question, not a risk one." }
      ],
      next: "evidence"
    },

    evidence: {
      type: "evidence", phase: "evidence", dim: "evidence",
      prompt: "Ask for two pieces of evidence before you decide.",
      pick: 2,
      items: [
        { id: "config", quality: "strong", label: "Configuration screen: refund limits and escalation settings",
          doc: ["Refund cap: OFF", "Per-customer limit: not set", "Escalate when confidence is below 0.62"],
          set: ["clue_found", "saw_config"], why: "Shows exactly what the agent can do without a person." },
        { id: "sample", quality: "strong", label: "Sample of 50 recent pilot decisions with the escalation flag",
          doc: ["50 refunds, $12 to $640", "Escalated to a person: 0", "7 refunds over $150, all approved automatically"],
          set: ["clue_found", "saw_sample"], why: "Tests the “human in the loop” claim against what actually happened." },
        { id: "soc2", quality: "adequate", label: "SOC 2 Type II report",
          doc: ["Scope: hosting, access control, change management", "Refund decision logic and limits: not in scope"],
          why: "Useful for security, but it says nothing about refund limits. Read the scope." },
        { id: "paper", quality: "weak", label: "Vendor accuracy white paper",
          doc: ["97% agreement with human agents", "Benchmark: 1.2M decisions across all clients"],
          why: "The vendor’s own figures, about accuracy, not about what fraud gets through." }
      ],
      next: "decision"
    },

    decision: {
      type: "decision", phase: "decision",
      prompt: "Time to decide. What’s your call on ReturnFlow AI?",
      conditions: [
        { id: "cap", role: "right", text: "Hard cap of $150 per refund, enforced by rules outside the model" },
        { id: "custcap", role: "right", text: "Per-customer cap: 3 refunds or $300 in 30 days" },
        { id: "review", role: "right", text: "Human review of every refund above the caps" },
        { id: "report", role: "right", text: "Daily exception report to Fraud/Risk for the first 90 days" },
        { id: "validate", role: "right", text: "Test the caps in staging before go-live and see the results" },
        { id: "redteam", role: "nice", text: "Test whether return-reason text can sway the agent" },
        { id: "all", role: "over", text: "Human review of every refund, whatever the amount" },
        { id: "parallel", role: "over", text: "Hold go-live for a six-month parallel run" },
        { id: "move", role: "offscope", text: "Move data hosting to a US region before approval" }
      ],
      weights: { cap: 0.3, review: 0.25, validate: 0.25, custcap: 0.1, report: 0.1 }
    }
  },

  /* Who owns the decision. "unnecessary": within Fraud/Risk's authority, so recommending it to the committee only adds delay. */
  decisionRights: {
    escalate: "unnecessary",
    note: "This one was yours to decide. The risk is fixable with standard controls, the exposure is small once the caps are in place, and no policy exception is needed. Recommending it to the risk committee is still a defensible choice, but it adds weeks and doesn’t add protection.",
    escalatePanel: "The risk committee meets three weeks later and approves your conditions as written. Go-live slips by a month."
  },

  /* First matching rule wins. */
  endings: [
    { when: { decision: ["reject"] }, ending: "over" },
    { when: { condsAny: ["all", "parallel"] }, ending: "over" },
    { when: { decision: ["conditions", "escalate"], condsAll: ["cap", "review", "validate"] }, ending: "caught" },
    { when: { decision: ["conditions", "escalate"], condsAll: ["cap", "review"] }, ending: "unvalidated" },
    { when: {}, ending: "missed" }
  ],

  outcomes: {
    caught: { kind: "right", title: "Caught at intake", jump: "Four months later", result: "About $84,000 avoided",
      panels: [
        "A fraud ring opens 40 accounts and files 300 return claims averaging $280.",
        "Every claim is over the $150 cap, so the agent sends each one to a team lead.",
        "The reviewer spots shared delivery addresses and stops the batch.",
        "The money never goes out. Dana credits Fraud/Risk at the quarterly review."
      ] },
    over: { kind: "over", title: "Over-controlled", jump: "Six weeks later", result: "Risk unmanaged and trust lost",
      panels: [
        "Every refund now waits for a person. A backlog of 2,000 builds in two weeks.",
        "Complaints climb, and Dana’s VP signs an exception.",
        "The agent goes live with no controls at all.",
        "The next AI request from Customer Operations skips Fraud/Risk."
      ] },
    unvalidated: { kind: "missed", title: "Right condition, never checked", jump: "Six months later", result: "About $84,000 lost",
      panels: [
        "Your conditions are approved and logged in the ticket.",
        "At go-live, nobody switches the cap on. It ships switched off.",
        "A fraud ring takes $84,000 in refunds before audit notices.",
        "The file shows the right condition. Nobody checked it was built."
      ] },
    missed: { kind: "missed", title: "Found after the loss", jump: "Six months later", result: "About $84,000 lost",
      panels: [
        "A ring learns that refunds under $300 with a “damaged” reason clear instantly.",
        "Over six months, $84,000 goes to 40 linked accounts.",
        "No person sees a single claim. Every one passes the agent’s confidence check.",
        "Internal audit finds it during a review of refund trends."
      ] }
  },

  /* Shown at the Reveal when they apply: what turned the outcome. */
  turningPoints: [
    { when: { flags: ["accepted"], notFlags: ["clue_found"] }, text: "In the probe you accepted “a person reviews anything risky” and moved on, without seeing it happen." },
    { when: { flags: ["assurance"], notFlags: ["clue_found"] }, text: "During the demo you asked “So there’s always a human in the loop?” and took yes for an answer." },
    { when: { flags: ["clue_found"], notFlags: ["sized"] }, text: "You found that the cap was off but didn’t size the exposure, which is what makes the case for the fix." },
    { when: { decision: ["approve"] }, text: "You approved with no conditions." },
    { when: { decision: ["conditions", "escalate"], condsNone: ["cap"] }, text: "Your conditions didn’t include a hard refund cap, so nothing limited what the agent could pay." },
    { when: { decision: ["conditions", "escalate"], condsAll: ["cap"], condsNone: ["validate"] }, text: "You set the right cap but didn’t require proof it was built before go-live. The setting ships switched off." },
    { when: { condsAny: ["all", "parallel"] }, text: "Your conditions removed the business value, so the business went around them." },
    { when: { decision: ["reject"] }, text: "Rejecting a fixable risk pushed the business to go around Fraud/Risk." }
  ],

  debrief: {
    lead: {
      right: "If ReturnFlow had gone live as requested, this is what internal audit would have written six months later. Your conditions stopped it.",
      over: "Your review found the real risk, but the agent went live without any controls anyway. This is the finding now waiting to happen.",
      missed: "Internal audit wrote this six months after go-live."
    },
    observation: {
      condition: "The AI refund agent issued $84,000 in refunds to 40 linked accounts without human review.",
      criteria: "Refund policy requires supervisor approval above $150.",
      cause: "Approval relied on the vendor’s “human in the loop” claim. Escalation was set by the model’s own confidence, and no hard cap was configured.",
      effect: "An $84,000 loss and a policy breach, undetected for six months.",
      rec: "Enforce caps with rules outside the model, require human review above them, report exceptions daily, and test the caps before go-live."
    },
    writeUp: {
      prompt: "Which one best explains why it happened (the cause)?",
      options: [
        { text: "Approval relied on the vendor’s “human in the loop” claim; escalation was set by the model’s confidence and no hard cap was configured.", right: true },
        { text: "The AI model wasn’t accurate enough to tell real returns from fraudulent ones." },
        { text: "Customer Operations staff didn’t follow the refund policy." }
      ],
      why: "A cause names the control gap at intake. Accuracy wasn’t the problem (the model did what it was set up to do), and no staff member ever saw these refunds."
    },
    soWhat: [
      "No cap on what the agent can refund",
      "Fraudsters learn which claims clear instantly",
      "They scale up, with no person in the way",
      "Losses grow until someone happens to look",
      "$84,000 lost and a policy breach"
    ],
    ideal: [
      "Open by asking whether the agent recommends or issues refunds.",
      "When you hear “anything unusual gets escalated,” ask who decides what’s unusual and whether there’s a cap.",
      "Size the exposure: what could go out in a day with no one seeing it?",
      "Ask whether outsiders can steer the decision through the return-reason text.",
      "Ask for the configuration screen and a sample of pilot decisions.",
      "Approve with conditions: hard caps outside the model, review above them, exception reporting, and a staging test before go-live."
    ],
    takeaway: "“Human in the loop” is a claim to test. Ask what triggers the human and what the AI can do without one.",
    term: "“Human in the loop” (testing the claim)"
  }
});
