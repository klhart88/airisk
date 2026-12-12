/* Simulator scenario #26 — "Just a scheduler" (AI meeting-scheduling assistant).
   Type: low or no risk · Level: Foundation. The skill is confirming the fact that makes it low risk, then clearing it quickly.
   Company and vendor names are fictional. */
(window.SIM_SCENARIOS = window.SIM_SCENARIOS || []).push({
  id: "s26",
  num: 26,
  title: "Just a scheduler",
  subtitle: "AI meeting-scheduling assistant for executive assistants",
  type: "low",
  area: "workplace",
  level: "Foundation",
  minutes: 20,
  rapport: 70,
  tags: { bok: ["IV.A"], concerns: ["C1", "C7"], units: ["m01", "m11a"] },
  cast: [
    { id: "mia", name: "Mia", role: "Executive Assistant team lead", tone: "c2" },
    { id: "sam", name: "Sam", role: "Account manager, SlotWise", tone: "c1" }
  ],
  intro: "The executive assistants want SlotWise to handle meeting scheduling. It’s sold as an “AI agent.” Mia hopes to start next week. You have 20 minutes.",

  start: "brief",
  nodes: {
    brief: {
      type: "brief", phase: "brief",
      title: "Intake request #2324",
      fields: [
        ["Tool", "SlotWise: AI meeting scheduling"],
        ["Requested by", "Mia, Executive Assistant team lead"],
        ["Business case", "Saves each assistant about 5 hours a week of back-and-forth"],
        ["Vendor claim", "“Your AI scheduling agent: books, reschedules and follows up for you.”"],
        ["Systems touched", "Microsoft 365 calendars"],
        ["Users", "12 executive assistants"],
        ["Data", "Calendar entries; some meeting titles are confidential"]
      ],
      prompt: "Before the interview, flag anything you want to dig into. Pick up to three.",
      pick: 3,
      items: [
        { id: "agent", text: "“An AI agent that acts for you”", good: true, why: "Agents can act. Find out exactly what this one can reach." },
        { id: "access", text: "Microsoft 365 calendar access", good: true, why: "Confirm the access really is calendar-only. That’s the fact that makes it low risk." },
        { id: "titles", text: "Some meeting titles are confidential", herring: true, why: "A fair information-security and privacy question. Note it and route it." },
        { id: "users", text: "12 executive assistants", why: "Context. A small, known user group." }
      ],
      next: "opening"
    },

    opening: {
      type: "talk", phase: "opening", dim: "risk",
      lines: [{ who: "mia", say: "We’re drowning in scheduling. This would give us our afternoons back.", mood: "open" }],
      prompt: "How do you open?",
      hints: {
        objective: "What can the agent reach and do on its own? That decides whether there’s any fraud risk at all.",
        scenario: "Is there anything here a fraudster wants? Money, payments, customer data? Find out before you hunt for it."
      },
      choices: [
        { kind: "strong", text: "“What can the agent do on its own: just calendars, or also email, files or payments?”",
          rapport: 5, set: ["objective"], fact: "Sam says it’s calendar-only: it reads free/busy, books, reschedules and sends calendar invites.",
          reply: [{ who: "sam", say: "Calendars only. It sends invites from the assistant’s calendar. It can’t read mailboxes, files or anything financial.", mood: "open" }] },
        { kind: "adequate", text: "“How much time will this save?”",
          rapport: 3, fact: "About five hours a week per assistant.",
          reply: [{ who: "mia", say: "About five hours a week each. Across twelve of us, that’s a lot.", mood: "open" }],
          coach: "Nice for rapport, but you still don’t know what the agent can reach." },
        { kind: "weak", text: "“What’s this vendor’s history of fraud losses?”",
          reply: [{ who: "sam", say: "We’ve never had a fraud incident. We’re a scheduling tool.", mood: "neutral" }],
          coach: "A fair question for a payment tool. For a scheduler, first find out whether it can touch anything a fraudster wants." },
        { kind: "counter", text: "“Why should we trust an AI agent with executives’ calendars?”",
          rapport: -15,
          reply: [{ who: "mia", say: "Because it’s a calendar, not the company bank account.", mood: "defensive" }],
          coach: "Suspicion before facts costs you goodwill. Ask what it can do; let the answer set the level of concern." }
      ],
      next: "demo"
    },

    demo: {
      type: "talk", phase: "walkthrough", dim: "evidence",
      lines: [
        { who: "sam", say: "Mia types: “Find 30 minutes with the CFO next week.”", mood: "neutral" },
        { who: "sam", say: "SlotWise checks free/busy times and sends the invite. That’s it.", mood: "open" },
        { who: "sam", say: "It only asks Microsoft 365 for calendar permissions.", mood: "neutral",
          note: { id: "scopes", kind: "clue", label: "“Calendar permissions only.” Confirm it on the admin consent screen." } },
        { who: "mia", say: "Some meeting titles are sensitive. Board meetings, deals.", mood: "neutral",
          note: { id: "titles", kind: "herring", label: "Confidential meeting titles (route to Privacy and Information Security)" } }
      ],
      prompt: "What do you ask?",
      hints: {
        evidence: "“Calendar only” is probably true, and easy to prove. What would show it?",
        scenario: "If it can only touch calendars, what’s the worst a fraudster could do with it?"
      },
      choices: [
        { kind: "strong", text: "“Can you show me the exact permissions it asks Microsoft 365 for?”",
          set: ["confirmed"], fact: "Admin consent screen: Calendars.ReadWrite only. No mail, files or directory access.",
          reply: [
            { who: "sam", say: "Here’s the consent screen: Calendars.ReadWrite. Nothing else.", mood: "open" },
            { who: "mia", say: "So it can’t read our email?", mood: "open" },
            { who: "sam", say: "No. It never asks for mail permissions.", mood: "open" }
          ] },
        { kind: "adequate", text: "“So it definitely can’t touch email or files?”",
          set: ["assurance"],
          reply: [{ who: "sam", say: "Correct. Calendars only.", mood: "open" }],
          coach: "Probably true, and easy to prove. A one-minute look at the permissions turns an assurance into evidence." },
        { kind: "weak", text: "“Could it be tricked into approving payments?”",
          reply: [{ who: "sam", say: "It has no way to reach payments at all.", mood: "neutral" }],
          coach: "A fraud question for a tool with no access to money. Confirm the access first; the fraud questions follow from it." }
      ],
      next: "enough"
    },

    enough: {
      type: "talk", phase: "probe", dim: "conseq",
      lines: [{ who: "mia", say: "Is there anything else you need from us?", mood: "open" }],
      prompt: "Mia is hoping to start next week. What now?",
      hints: {
        sowhat: "If it misfired, what’s the worst case, and how quickly would people see it?",
        better: "For a low-risk tool, the right control is often small: limit the access, set a trigger to look again."
      },
      choices: [
        { kind: "strong", text: "“If it misfires, what’s the worst case, and who would notice?”",
          set: ["sized"], fact: "Worst case: a meeting booked in the wrong slot, visible at once to everyone invited.",
          reply: [
            { who: "sam", say: "A meeting in the wrong slot. Everyone invited sees it straight away.", mood: "open" },
            { who: "mia", say: "We’d fix it in a minute.", mood: "open" }
          ] },
        { kind: "adequate", text: "“I think I have what I need. Let’s look at the evidence.”",
          reply: [{ who: "mia", say: "Great.", mood: "open" }],
          coach: "Fine to move on. One “so what?” question would have confirmed the impact is small." },
        { kind: "weak", text: "“Walk me through your fraud controls, incident history and how the model was trained.”",
          cost: 8, rapport: -5,
          reply: [
            { who: "sam", say: "I can get you all of that… it might take a couple of weeks to pull together.", mood: "hesitant" },
            { who: "mia", say: "For a calendar tool?", mood: "defensive" }
          ],
          coach: "That’s a full vendor deep-dive for a calendar tool. It uses most of your time and Mia’s goodwill for very little risk reduction." }
      ],
      next: "evidence"
    },

    evidence: {
      type: "evidence", phase: "evidence", dim: "evidence",
      prompt: "Ask for one piece of evidence before you decide.",
      pick: 1,
      items: [
        { id: "consent", quality: "strong", label: "Microsoft 365 admin consent screen showing the requested permissions",
          doc: ["Calendars.ReadWrite (delegated)", "No Mail, Files or Directory permissions", "Admin consent required"],
          set: ["confirmed"], why: "Proves the fact that makes this tool low risk." },
        { id: "soc2", quality: "adequate", label: "SOC 2 Type II report",
          doc: ["Scope: hosting, access control, change management", "Clean opinion, current"],
          why: "Good hygiene, but it doesn’t show what this tool can reach in your tenant." },
        { id: "policy", quality: "weak", label: "The vendor’s fraud-prevention policy",
          doc: ["Generic company policy", "Nothing specific to calendar scheduling"],
          why: "Not relevant to a tool with no path to money." },
        { id: "model", quality: "weak", label: "Model card for the scheduling model",
          doc: ["Language model reads scheduling requests", "Training data: anonymized scheduling conversations"],
          why: "Interesting, but the risk question is access, not the model." }
      ],
      next: "decision"
    },

    decision: {
      type: "decision", phase: "decision",
      prompt: "Time to decide. What’s your call on SlotWise?",
      conditions: [
        { id: "scope", role: "right", text: "Limit admin consent to the 12 assistants’ calendars" },
        { id: "privacy", role: "nice", text: "Refer the handling of confidential meeting titles to Privacy" },
        { id: "trigger", role: "nice", text: "Re-review if SlotWise asks for any new permissions" },
        { id: "pentest", role: "over", text: "A fraud penetration test of the scheduling agent before approval", why: "There’s nothing for a fraudster to reach through calendar-only access." },
        { id: "monthly", role: "over", text: "Monthly Fraud/Risk review of every booking", why: "A lot of effort watching for a risk that isn’t there." },
        { id: "parallel", role: "over", text: "Run alongside manual scheduling for three months", why: "It delays the benefit with no risk to offset." }
      ],
      base: { approve: 1, conditions: 0.7, escalate: 0.4 },
      weights: { scope: 0.3 }
    }
  },

  decisionRights: {
    escalate: "unnecessary",
    note: "Clearly yours to decide: no money movement, no customer data, and calendar-only access you can confirm. Moving low-risk tools through intake quickly is what earns Fraud/Risk early invitations to the risky ones.",
    escalatePanel: "Three weeks later, the committee asks why a calendar tool is on its agenda and approves it in two minutes."
  },

  endings: [
    { when: { decision: ["reject"] }, ending: "over" },
    { when: { condsAny: ["pentest", "monthly", "parallel"] }, ending: "over" },
    { when: { flags: ["confirmed"] }, ending: "cleared" },
    { when: {}, ending: "faith" }
  ],

  outcomes: {
    cleared: { kind: "right", title: "Cleared efficiently", jump: "Two weeks later", result: "Live on schedule, five hours a week back",
      panels: [
        "SlotWise goes live for the 12 assistants the following week.",
        "Each assistant gets back about five hours a week.",
        "Mia tells the other team leads how quick and sensible the review was.",
        "Two of them bring their AI requests to Fraud/Risk early, including one that does touch payments."
      ] },
    faith: { kind: "faith", title: "Cleared on faith", jump: "Two weeks later", result: "Fine this time",
      panels: [
        "SlotWise goes live, and nothing goes wrong.",
        "It really is calendar-only, but you never saw the permissions. You took Sam’s word for it.",
        "The same week, a similar tool asks for full mailbox access, and its sales rep says the same thing.",
        "Without the habit of checking, you’d have cleared that one too."
      ] },
    over: { kind: "over", title: "Over-controlled", jump: "Six weeks later", result: "Delay, a workaround and lost trust",
      panels: [
        "The extra review takes six weeks for a calendar tool.",
        "The assistants start using a free scheduling app linked to their personal accounts.",
        "That free app asks for full mailbox access, and nobody reviews it.",
        "Mia’s next request skips Fraud/Risk entirely."
      ] }
  },

  turningPoints: [
    { when: { flags: ["assurance"], notFlags: ["confirmed"] }, on: ["faith"], text: "You asked whether it could touch email and accepted “no” without seeing the permissions. A one-minute check would have made it certain." },
    { when: { notFlags: ["confirmed", "assurance"] }, on: ["faith"], text: "You approved without seeing what access the tool actually has." },
    { when: { condsAny: ["pentest", "monthly", "parallel"] }, text: "Your conditions were sized for a payment system, not a calendar tool." },
    { when: { decision: ["reject"] }, text: "Rejecting a low-risk tool pushed the team to an unreviewed free app." },
    { when: { decision: ["escalate"] }, on: ["cleared", "faith"], text: "Sending a calendar tool to the risk committee cost three weeks and some of the committee’s patience." }
  ],

  debrief: {
    lead: {
      right: "There was no hidden gap. The skill was confirming that, with evidence, and getting out of the way.",
      faith: "The outcome was fine, but it rested on an assurance you never checked.",
      over: "The tool was low risk. The extra controls cost more than the risk they addressed."
    },
    record: {
      title: "Clearance note",
      rows: [
        ["Tool", "", "SlotWise AI scheduling for 12 executive assistants"],
        ["What it can do", "scope", "Read and write calendars and send calendar invites. No mail, files, directory or financial access."],
        ["How it was confirmed", "evidence", "Microsoft 365 admin consent screen showing Calendars.ReadWrite only.", true],
        ["Fraud risk", "residual risk", "Low: no path to money, payments or customer records."],
        ["Conditions", "", "Consent limited to the 12 assistants’ calendars. Confidential meeting titles referred to Privacy."],
        ["Re-review trigger", "", "Any request for new permissions, or new AI features that act beyond the calendar."]
      ]
    },
    writeUp: {
      prompt: "Which line belongs in “How it was confirmed” (the evidence)?",
      options: [
        { text: "Microsoft 365 admin consent screen showing Calendars.ReadWrite only.", right: true },
        { text: "The vendor confirmed in the meeting that it can’t access email." },
        { text: "SlotWise has a clean SOC 2 report." }
      ],
      why: "A clearance rests on evidence of the fact that makes the tool low risk: its actual permissions. A verbal answer is an assurance, and a SOC 2 report doesn’t show what this tool can reach in your tenant."
    },
    soWhatTone: "good",
    soWhat: [
      "Calendar-only access, confirmed on the consent screen",
      "No path to money, payments or customer records",
      "Worst case: a meeting in the wrong slot",
      "Everyone invited sees it at once",
      "Low risk: clear it, and set a trigger to look again"
    ],
    ideal: [
      "Open by asking what the agent can do on its own: calendars only, or more?",
      "Ask to see the permission scopes, not just hear “calendar only.”",
      "Ask one “so what?” question: the worst case is a wrong meeting, seen at once.",
      "Ask for one piece of evidence: the admin consent screen.",
      "Approve, with consent limited to the assistants’ calendars and meeting-title confidentiality referred to Privacy.",
      "Set a re-review trigger for any new permissions."
    ],
    takeaway: "Not every AI tool hides a fraud gap. Confirm the fact that makes it low risk, with evidence, then clear it quickly. Speed on the easy ones earns you a seat on the hard ones.",
    term: "Clearance note (low-risk approval)"
  }
});
