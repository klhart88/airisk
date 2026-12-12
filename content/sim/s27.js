/* Simulator scenario #27 — "Words only" (AI writing assistant for marketing copy).
   Type: low or no risk · Level: Foundation. Company and vendor names are fictional. */
(window.SIM_SCENARIOS = window.SIM_SCENARIOS || []).push({
  id: "s27", num: 27, title: "Words only", subtitle: "AI writing assistant for the marketing team",
  type: "low", area: "workplace", level: "Foundation", minutes: 20,
  tags: { bok: ["IV.A"], concerns: ["C1", "C8"], units: ["m01", "m11a"] },
  cast: [
    { id: "elle", name: "Elle", role: "Head of Marketing", tone: "c2" },
    { id: "finn", name: "Finn", role: "Account manager, CopyCraft", tone: "c1" }
  ],
  intro: "Marketing wants CopyCraft, an AI writing assistant, for drafting campaign copy and social posts. Elle has a launch in three weeks. You have 20 minutes.",
  nodes: {
    brief: {
      type: "brief", phase: "brief", title: "Intake request #2425",
      fields: [
        ["Tool", "CopyCraft: AI writing assistant (enterprise plan)"],
        ["Requested by", "Elle, Head of Marketing"],
        ["Business case", "Drafts campaign copy in minutes; 25 marketers"],
        ["Vendor claim", "“On-brand copy, instantly.”"],
        ["Access", "Browser app; no connection to company systems"],
        ["Data", "Enterprise plan: prompts not used for training"]
      ],
      prompt: "Before the interview, flag anything you want to dig into. Pick up to three.", pick: 3,
      items: [
        { id: "access", text: "No connection to company systems", good: true, why: "If true, it can’t reach money, customers or records. Confirm it." },
        { id: "train", text: "Prompts not used for training", good: true, why: "Confirm it’s in the contract, not just the sales deck." },
        { id: "brand", text: "“On-brand copy”", herring: true, why: "Brand accuracy and claims in ads belong to Marketing and Legal review, not a fraud review." },
        { id: "users", text: "25 marketers", why: "Context." }
      ],
      next: "opening"
    },
    opening: {
      type: "talk", phase: "opening", dim: "risk",
      lines: [{ who: "elle", say: "We just need help drafting. Everything still goes through brand and legal review.", mood: "open" }],
      prompt: "How do you open?",
      hints: { objective: "Can it reach anything a fraudster wants? Systems, payments, customer data?", scenario: "If the honest answer is “nothing,” confirm it and move on." },
      choices: [
        { kind: "strong", text: "“Can CopyCraft connect to or act in any of our systems, or is it just text in, text out?”", rapport: 5, set: ["objective"],
          fact: "Finn says it’s a browser app with no integrations; it doesn’t send, post or connect to anything.",
          reply: [{ who: "finn", say: "Text in, text out. No integrations on your plan. It doesn’t post or send anything.", mood: "open" }] },
        { kind: "adequate", text: "“How much time will it save?”", rapport: 3,
          reply: [{ who: "elle", say: "Maybe a day a week per person on first drafts.", mood: "open" }],
          coach: "Fine, but confirm what it can reach first." },
        { kind: "weak", text: "“What fraud controls does CopyCraft have?”",
          reply: [{ who: "finn", say: "It… writes copy. There’s nothing to defraud.", mood: "neutral" }],
          coach: "A fraud question for a writing tool. Find out what it can reach before hunting for fraud." },
        { kind: "counter", text: "“AI-written marketing could get us sued.”", rapport: -15,
          reply: [{ who: "elle", say: "That’s why Legal reviews everything.", mood: "defensive" }],
          coach: "Legal already owns that. Stay on what’s yours to check." }
      ],
      next: "demo"
    },
    demo: {
      type: "talk", phase: "walkthrough", dim: "evidence",
      lines: [
        { who: "finn", say: "Elle types a brief, and CopyCraft drafts three options.", mood: "open" },
        { who: "finn", say: "On the enterprise plan, prompts aren’t used for training.", mood: "neutral",
          note: { id: "train", kind: "clue", label: "“Not used for training” — confirm it’s in the contract" } },
        { who: "elle", say: "We’d never paste customer data in. It’s just campaign ideas.", mood: "neutral" }
      ],
      prompt: "What do you ask?",
      hints: { evidence: "Two facts make this low risk: no integrations and no training. Ask to see both." },
      choices: [
        { kind: "strong", text: "“Can I see the enterprise terms on training, and the admin page showing no integrations are enabled?”", set: ["confirmed"],
          fact: "The contract says customer content isn’t used for training, and the admin page shows integrations disabled.",
          reply: [{ who: "finn", say: "Here’s the clause, and here’s your admin page: integrations off, and they can only be enabled by your IT admin.", mood: "open" }] },
        { kind: "adequate", text: "“So no training on our data, right?”", set: ["assurance"],
          reply: [{ who: "finn", say: "Right, not on enterprise.", mood: "open" }],
          coach: "Probably true, and easy to prove. Ask for the clause." },
        { kind: "weak", text: "“Could someone use it to write phishing emails?”",
          reply: [{ who: "finn", say: "They could use any word processor for that.", mood: "neutral" }],
          coach: "Not a risk this tool adds." }
      ],
      next: "enough"
    },
    enough: {
      type: "talk", phase: "probe", dim: "conseq",
      lines: [{ who: "elle", say: "Anything else you need?", mood: "open" }],
      prompt: "Elle has a launch coming. What now?",
      hints: { sowhat: "Worst case for a drafting tool, with Legal still reviewing?" },
      choices: [
        { kind: "strong", text: "“What’s the worst case if a draft is wrong, and who would catch it?”", set: ["sized"],
          fact: "Worst case is a poor draft, which brand and legal review catches before anything is published.",
          reply: [{ who: "elle", say: "A bad draft. Brand and Legal see everything before it goes out.", mood: "open" }] },
        { kind: "adequate", text: "“Let’s look at the evidence.”",
          reply: [{ who: "elle", say: "Great.", mood: "open" }],
          coach: "Fine. One “so what?” question would confirm the impact is small." },
        { kind: "weak", text: "“I’ll need the vendor’s security questionnaire, pen test and incident history.”", cost: 8, rapport: -5,
          reply: [{ who: "finn", say: "That’ll take a few weeks.", mood: "hesitant" }, { who: "elle", say: "For a writing tool? We launch in three weeks.", mood: "defensive" }],
          coach: "A full security review isn’t yours to run here, and it isn’t needed for fraud. IT Security can check their standard items." }
      ],
      next: "evidence"
    },
    evidence: {
      type: "evidence", phase: "evidence", dim: "evidence", prompt: "Ask for one piece of evidence before you decide.", pick: 1,
      items: [
        { id: "terms", quality: "strong", label: "Enterprise contract clause and admin settings", doc: ["Customer content not used for training", "Integrations: disabled; IT admin only", "Data deleted 30 days after the contract ends"], set: ["confirmed"] },
        { id: "soc2", quality: "adequate", label: "SOC 2 report", doc: ["Clean opinion", "Doesn’t cover your settings"] },
        { id: "fraud", quality: "weak", label: "Vendor fraud policy", doc: ["Generic policy"] },
        { id: "samples", quality: "weak", label: "Sample outputs", doc: ["Three nicely written ads"] }
      ],
      next: "decision"
    },
    decision: {
      type: "decision", phase: "decision", prompt: "What’s your call on CopyCraft?",
      conditions: [
        { id: "nocustomer", role: "right", text: "Usage note: no customer or confidential data in prompts" },
        { id: "legal", role: "nice", text: "Confirm drafts stay in the existing brand and legal review" },
        { id: "trigger", role: "nice", text: "Re-review if integrations are ever enabled" },
        { id: "review", role: "over", text: "Fraud/Risk reviews a sample of drafts monthly", why: "There’s no fraud risk in draft copy to review." },
        { id: "pentest", role: "over", text: "Penetration test before approval", why: "A browser writing tool with no integrations doesn’t warrant it from a fraud perspective." }
      ],
      base: { approve: 1, conditions: 0.8, escalate: 0.4 },
      weights: { nocustomer: 0.2 }
    }
  },
  decisionRights: { note: "Clearly yours to decide: no system access, no money and no customer data, with training excluded by contract. Clearing tools like this quickly keeps people bringing you the risky ones." },
  endings: [
    { when: { decision: ["reject"] }, ending: "over" },
    { when: { condsAny: ["review", "pentest"] }, ending: "over" },
    { when: { flags: ["confirmed"] }, ending: "cleared" },
    { when: {}, ending: "faith" }
  ],
  outcomes: {
    cleared: { kind: "right", title: "Cleared efficiently", jump: "Three weeks later", result: "Launch on time", panels: [
      "CopyCraft is live in two days.",
      "Marketing drafts the launch campaign in half the time.",
      "Legal review works as before.",
      "Elle tells other leaders the review was quick and clear."] },
    faith: { kind: "faith", title: "Cleared on faith", jump: "Three weeks later", result: "Fine this time", panels: [
      "CopyCraft goes live, and nothing goes wrong.",
      "The training terms really are in the contract, but you never saw them.",
      "A month later, a similar tool’s rep makes the same promise; that one isn’t in the contract.",
      "Without the habit of checking, you’d have cleared it too."] },
    over: { kind: "over", title: "Over-controlled", jump: "Five weeks later", result: "Launch slips, free tools spread", panels: [
      "The extra review takes five weeks.",
      "Marketers start using free AI writing tools on personal accounts.",
      "Those tools train on everything typed in.",
      "Elle’s next request goes around Fraud/Risk."] }
  },
  turningPoints: [
    { when: { flags: ["assurance"], notFlags: ["confirmed"] }, on: ["faith"], text: "You accepted “no training on enterprise” without seeing the clause." },
    { when: { notFlags: ["confirmed", "assurance"] }, on: ["faith"], text: "You cleared it without confirming what it can reach or how data is used." },
    { when: { condsAny: ["review", "pentest"] }, text: "Your conditions treated a writing tool like a payment system." },
    { when: { decision: ["reject"] }, text: "Rejecting a low-risk tool pushed staff to free tools." }
  ],
  debrief: {
    lead: { right: "There was no hidden gap. The skill was confirming that with evidence and clearing it quickly." },
    record: {
      title: "Clearance note",
      rows: [
        ["Tool", "", "CopyCraft AI writing assistant, enterprise plan, 25 marketers"],
        ["What it can do", "scope", "Drafts text in a browser. No integrations; can’t post, send or reach company systems."],
        ["How it was confirmed", "evidence", "Enterprise contract clause (no training) and admin page showing integrations disabled.", true],
        ["Fraud risk", "residual risk", "Low: no path to money, systems or customer data."],
        ["Conditions", "", "No customer or confidential data in prompts; drafts stay in brand and legal review."],
        ["Re-review trigger", "", "Integrations enabled, or a change to the data terms."]
      ]
    },
    writeUp: { prompt: "Which line belongs in “How it was confirmed” (the evidence)?", options: [
      { text: "Enterprise contract clause on training and the admin page showing integrations disabled.", right: true },
      { text: "Finn confirmed there’s no training on the enterprise plan." },
      { text: "CopyCraft is a well-known brand." }],
      why: "A clearance rests on evidence of the facts that make it low risk. A sales answer is an assurance, and a brand name is neither." },
    soWhatTone: "good",
    soWhat: ["Text in, text out, confirmed", "No integrations and no training on your data", "Worst case: a weak draft", "Brand and legal review catch it", "Low risk: clear it with a trigger"],
    ideal: [
      "Open by asking whether it can connect to or act in any system.",
      "Ask to see the training clause and the integration settings.",
      "Ask one “so what?”: the worst case is a weak draft that legal review catches.",
      "Approve with a short usage note and a trigger if integrations are enabled."
    ],
    takeaway: "Low risk still needs evidence. Confirm the two or three facts that make it low risk, then get out of the way.",
    term: "Clearance note (low-risk approval)"
  }
});
