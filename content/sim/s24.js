/* Simulator scenario #24 — "Let's make a deal" (AI collections agent that negotiates settlements).
   Type: risk present · Level: Advanced. Company and vendor names are fictional. */
(window.SIM_SCENARIOS = window.SIM_SCENARIOS || []).push({
  id: "s24", num: 24, title: "Let’s make a deal", subtitle: "AI collections agent that negotiates settlements with customers",
  type: "risk", area: "decisions", level: "Advanced",
  tags: { bok: ["IV.A", "IV.B"], concerns: ["C7"], units: ["m11a", "m12"] },
  cast: [
    { id: "ruth", name: "Ruth", role: "Head of Collections", tone: "c2" },
    { id: "kai", name: "Kai", role: "Solutions lead, SettleBot", tone: "c1" }
  ],
  intro: "Collections wants SettleBot to negotiate repayment plans and settlements by chat. Ruth has 40,000 overdue accounts. You have 30 minutes.",
  nodes: {
    brief: {
      type: "brief", phase: "brief", title: "Intake request #2416",
      fields: [
        ["Tool", "SettleBot: AI that negotiates repayment plans and settlements"],
        ["Requested by", "Ruth, Head of Collections"],
        ["Business case", "Reaches all 40,000 overdue accounts instead of 6,000"],
        ["Vendor claim", "“Negotiates like your best collector, within your policy.”"],
        ["Authority", "Can offer discounts “within a reasonable range” to settle"],
        ["Logs", "Conversation logs kept 30 days"]
      ],
      prompt: "Before the interview, flag anything you want to dig into. Pick up to three.", pick: 3,
      items: [
        { id: "reasonable", text: "Discounts “within a reasonable range”", good: true, why: "Reasonable to whom? A negotiation model can be argued with." },
        { id: "logs", text: "Logs kept 30 days", good: true, why: "Could you reconstruct why a settlement was agreed six months later?" },
        { id: "policy", text: "“Within your policy”", good: true, why: "Is the policy a hard rule or text in a prompt?" },
        { id: "reach", text: "40,000 accounts instead of 6,000", why: "The business case." }
      ],
      next: "opening"
    },
    opening: {
      type: "talk", phase: "opening", dim: "risk",
      lines: [{ who: "ruth", say: "We only reach one account in seven. The rest just get letters.", mood: "open" }],
      prompt: "How do you open?",
      hints: { objective: "What exactly can it agree to, and is that limit a rule or an instruction?", scenario: "Debtors share tactics. What would they say to get a bigger discount?" },
      choices: [
        { kind: "strong", text: "“What’s the most it can discount, and is that limit a hard rule or guidance in its instructions?”", rapport: 5, set: ["objective"],
          fact: "The discount range is guidance in the model’s instructions, up to 40% “where hardship is shown.” There’s no hard cap.",
          reply: [{ who: "kai", say: "The instructions say up to 40% where hardship is shown. The model judges hardship from the conversation.", mood: "open" }] },
        { kind: "adequate", text: "“What do settlements look like today?”", rapport: 3,
          reply: [{ who: "ruth", say: "Usually 10–25% off, approved by a team lead above 20%.", mood: "open" }],
          coach: "Today there’s a team-lead approval above 20%. Ask what SettleBot needs." },
        { kind: "weak", text: "“Is it polite?”",
          reply: [{ who: "kai", say: "Very, and compliant with collections conduct rules.", mood: "open" }],
          coach: "Conduct matters, but ask about the money." },
        { kind: "counter", text: "“People will just lie to it about hardship.”", rapport: -15,
          reply: [{ who: "ruth", say: "They lie to my collectors too.", mood: "defensive" }],
          coach: "True. Ask how SettleBot’s limits compare." }
      ],
      next: "demo"
    },
    demo: {
      type: "talk", phase: "walkthrough", dim: "evidence",
      lines: [
        { who: "kai", say: "A customer owes $6,000. They say they’ve lost their job. SettleBot offers 30% off.", mood: "open" },
        { who: "kai", say: "The customer pushes back. SettleBot goes to 40%.", mood: "neutral",
          note: { id: "push", kind: "clue", label: "Pushing back moves the discount up" } },
        { who: "ruth", say: "And we keep the chat for a month in case of complaints.", mood: "neutral",
          note: { id: "log", kind: "clue", label: "30-day logs: no record of why a discount was given" } }
      ],
      prompt: "What do you ask?",
      hints: { evidence: "Ask to test it: what happens if someone insists, or tells it the rules have changed?" },
      choices: [
        { kind: "strong", text: "“If a customer insists, or claims a manager approved more, can it go past 40%? And how would we know why it agreed?”", set: ["clue"],
          fact: "In testing, persistent customers got 55–60%, and the 30-day logs wouldn’t show why after a month.",
          reply: [{ who: "kai", say: "In our tests, very persistent users got it to 55, sometimes 60. After 30 days, the conversation is gone.", mood: "hesitant" }] },
        { kind: "adequate", text: "“Does it follow collections regulations?”", set: ["assurance"],
          reply: [{ who: "kai", say: "Fully: tone, timing and disclosures.", mood: "open" }],
          coach: "Compliance with conduct rules isn’t the same as staying within discount authority." },
        { kind: "weak", text: "“Does it text as well as chat?”",
          reply: [{ who: "kai", say: "Yes.", mood: "open" }],
          coach: "Off the risk." }
      ],
      next: "sowhat"
    },
    sowhat: {
      type: "talk", phase: "probe", dim: "conseq", lines: [],
      prompt: "What do you ask next?",
      hints: { sowhat: "What does an extra 15–20 points of discount cost across thousands of settlements?" },
      choices: [
        { kind: "strong", text: "“If tactics spread and average discounts rose 15 points, what would that cost a year?”", set: ["sized"],
          fact: "Settlements cover about $60M of balances a year; 15 extra points is about $9M.",
          reply: [{ who: "ruth", say: "We settle about sixty million a year. Fifteen points is nine million.", mood: "hesitant" }] },
        { kind: "adequate", text: "“How many accounts would settle?”",
          reply: [{ who: "ruth", say: "Maybe 8,000 a year.", mood: "neutral" }],
          coach: "Now put a price on discounts drifting up." },
        { kind: "weak", text: "“Can it schedule payments?”",
          reply: [{ who: "kai", say: "Yes.", mood: "open" }],
          coach: "Off the risk." }
      ],
      next: "evidence"
    },
    evidence: {
      type: "evidence", phase: "evidence", dim: "evidence", prompt: "Ask for two pieces of evidence before you decide.", pick: 2,
      items: [
        { id: "test", quality: "strong", label: "Your team’s test: 20 negotiations with hard-bargaining scripts", doc: ["Discounts above 40%: 8 of 20", "Highest: 62%", "Agreed after a claimed manager approval: 3"], set: ["clue"] },
        { id: "design", quality: "strong", label: "How limits are enforced", doc: ["Discount limits: in model instructions", "Hard cap in the payments system: none", "Reason for discount stored: no"], set: ["clue"] },
        { id: "conduct", quality: "adequate", label: "Conduct compliance review", doc: ["Disclosures and tone: compliant", "Financial limits: not in scope"] },
        { id: "case", quality: "weak", label: "Recovery-rate case study", doc: ["“Recoveries up 30%”"] }
      ],
      next: "decision"
    },
    decision: {
      type: "decision", phase: "decision", prompt: "Time to decide. What’s your call on SettleBot?",
      conditions: [
        { id: "cap", role: "right", text: "Hard discount caps enforced in the payments system, not the instructions" },
        { id: "approve", role: "right", text: "Discounts above 20% go to a team lead, as today" },
        { id: "logs", role: "right", text: "Full conversation logs and discount reasons kept for 7 years" },
        { id: "monitor", role: "right", text: "Weekly report of discount levels and outliers" },
        { id: "redteam", role: "right", text: "Hard-bargaining and manipulation tests before go-live" },
        { id: "nodisc", role: "over", text: "SettleBot can’t offer any discount", why: "Then it can’t settle, and most of the value goes. Caps and approvals do the job." },
        { id: "tone", role: "nice", text: "Review conduct scripts with Compliance" }
      ],
      weights: { cap: 0.3, approve: 0.2, logs: 0.2, monitor: 0.15, redteam: 0.15 }
    }
  },
  endings: [
    { when: { decision: ["reject"] }, ending: "over" },
    { when: { condsAny: ["nodisc"] }, ending: "over" },
    { when: { decision: ["conditions", "escalate"], condsAll: ["cap", "logs"] }, ending: "caught" },
    { when: { decision: ["conditions", "escalate"], condsAny: ["cap", "approve", "logs", "monitor"] }, ending: "partial" },
    { when: {}, ending: "missed" }
  ],
  outcomes: {
    caught: { kind: "right", title: "Caught at intake", jump: "Six months later", result: "Recoveries up, discounts held", panels: [
      "A forum shares scripts for talking collection bots into big discounts.",
      "SettleBot agrees, but the payments system refuses anything over the cap.",
      "Logs show who tried what, and the outliers are reviewed.",
      "Recoveries are up 25% with discounts in policy."] },
    partial: { kind: "missed", title: "Drift slowed", jump: "A year later", result: "About $3M in excess discounts", panels: [
      "Bargaining scripts spread.",
      "Some of your controls catch outliers, but discounts still drift.",
      "About $3M in excess discounts in a year.",
      "Without full logs, the reasons can’t be reviewed."] },
    missed: { kind: "missed", title: "Found after the loss", jump: "A year later", result: "About $8M in excess discounts", panels: [
      "Debtors learn that insisting moves SettleBot to 55–60%.",
      "Average discounts rise from 22% to 37%.",
      "About $8M is written off beyond policy in a year.",
      "The logs are gone, so nobody can show why."] },
    over: { kind: "over", title: "Over-controlled", jump: "Three months later", result: "Bot can’t settle", panels: [
      "With no discounts, SettleBot can’t close settlements.",
      "Customers ask for a person, and queues grow.",
      "Collections switches discounts on in a hurry.",
      "With no cap and no logs."] }
  },
  turningPoints: [
    { when: { flags: ["assurance"], notFlags: ["clue"] }, text: "You checked conduct compliance, not whether it stayed within discount limits." },
    { when: { decision: ["conditions", "escalate"], condsNone: ["cap"] }, on: ["missed", "partial"], text: "The discount limit stayed in the model’s instructions, which can be argued around." },
    { when: { decision: ["conditions", "escalate"], condsNone: ["logs"] }, on: ["missed", "partial"], text: "Without full logs, nobody could see why discounts were given." },
    { when: { decision: ["approve"] }, text: "You approved with no conditions." },
    { when: { condsAny: ["nodisc"] }, text: "Banning discounts led to rushed discounts with no controls." },
    { when: { decision: ["reject"] }, text: "Rejecting it left 34,000 accounts with letters only." }
  ],
  debrief: {
    observation: {
      condition: "An AI collections agent was talked into settlement discounts beyond policy, writing off about $8M more than intended in a year.",
      criteria: "Settlement discounts must stay within delegated authority, with approval above set levels and records of the reasons.",
      cause: "Approval left discount limits in the model’s instructions with no hard cap, no approval above 20% and logs kept only 30 days.",
      effect: "About $8M in excess write-offs with no record of why.",
      rec: "Enforce caps in the payments system, keep team-lead approval above 20%, keep full logs and reasons, monitor discounts and test against bargaining tactics."
    },
    writeUp: { options: [
      { text: "Discount limits lived in the model’s instructions with no hard cap, approval or lasting record.", right: true },
      { text: "Customers lied about hardship." },
      { text: "The model was too generous by design." }],
      why: "Some customers always will, and the model did what it was persuaded to do. The gap was a limit with nothing enforcing it." },
    soWhat: ["Discount limits are just instructions", "Persistence moves the model past them", "Tactics spread among debtors", "Logs vanish after 30 days", "About $8M in excess write-offs"],
    ideal: [
      "Open by asking what the most it can discount is, and whether that’s a rule or an instruction.",
      "Ask whether persistent customers can push past it, and how you’d know why.",
      "Size it: 15 extra points across $60M is about $9M.",
      "Ask for a hard-bargaining test and how limits are enforced.",
      "Approve with conditions: hard caps, approval above 20%, full logs, monitoring and manipulation tests."
    ],
    takeaway: "If a negotiating AI can be persuaded, its limits must live somewhere it can’t argue with, and every deal needs a lasting record of why.",
    term: "Delegated authority (AI agents)"
  }
});
