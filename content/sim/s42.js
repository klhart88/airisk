/* Simulator scenario #42 — "Renewal season" (payroll vendor renewal after adding AI to its help center).
   Type: low or no risk · Level: Foundation · Re-assessment. Company and vendor names are fictional. */
(window.SIM_SCENARIOS = window.SIM_SCENARIOS || []).push({
  id: "s42", num: 42, title: "Renewal season", subtitle: "Payroll vendor renewal; the vendor now has AI in its help center",
  type: "low", area: "vendors", situation: "reassess", level: "Foundation", minutes: 20,
  tags: { bok: ["IV.B", "IV.C"], concerns: ["C1", "C6"], units: ["m13", "m14a"] },
  cast: [
    { id: "pat", name: "Pat", role: "HR Operations Lead", tone: "c2" },
    { id: "lin", name: "Lin", role: "Account manager, PayCore", tone: "c1" }
  ],
  intro: "PayCore, your payroll vendor, is up for renewal. Its new questionnaire answer says it “now uses AI.” The renewal and the AI answer triggered a re-assessment. Pat needs to sign in two weeks. You have 20 minutes.",
  nodes: {
    brief: {
      type: "brief", phase: "brief", title: "Re-assessment: PayCore renewal",
      fields: [
        ["Vendor", "PayCore payroll processing (approved 2020)"],
        ["Raised by", "Contract renewal; questionnaire says “we now use AI”"],
        ["AI use (per vendor)", "Help-center chatbot that answers HR administrators’ how-to questions"],
        ["SOC 2", "Current report, no exceptions"],
        ["Payroll", "4,200 employees"]
      ],
      prompt: "Before the interview, flag anything you want to dig into. Pick up to three.", pick: 3,
      items: [
        { id: "scope", text: "AI in the help center only", good: true, why: "If the AI only answers how-to questions, it can’t touch payroll. Confirm that." },
        { id: "soc2", text: "SOC 2 current, no exceptions", good: true, why: "Confirms existing controls still hold." },
        { id: "nowai", text: "“We now use AI”", good: true, why: "A vague answer worth one precise follow-up." },
        { id: "deadline", text: "Signature in two weeks", why: "A reason to be efficient." }
      ],
      next: "opening"
    },
    opening: {
      type: "talk", phase: "opening", dim: "risk",
      lines: [{ who: "pat", say: "We need to sign in two weeks. Is the AI thing a problem?", mood: "open" }],
      prompt: "How do you open?",
      hints: { objective: "Where exactly is the AI, and can it touch payroll data or payments?" },
      choices: [
        { kind: "strong", text: "“Where exactly does PayCore use AI, and can any of it see or change our payroll data?”", rapport: 5, set: ["objective"],
          fact: "Lin says the AI is only the help-center chatbot; it answers from public help articles and has no access to client payroll data.",
          reply: [{ who: "lin", say: "Only the help-center chatbot. It answers from our public help articles. It has no access to client payroll data or processing.", mood: "open" }] },
        { kind: "adequate", text: "“What’s changed since 2020?”", rapport: 3,
          reply: [{ who: "lin", say: "New reporting and the help-center chatbot.", mood: "open" }],
          coach: "Narrow it down: can the chatbot touch payroll?" },
        { kind: "weak", text: "“We should rerun the full 2020 vendor review.”", cost: 6,
          reply: [{ who: "pat", say: "We sign in two weeks.", mood: "defensive" }],
          coach: "Re-assess what changed, not everything." },
        { kind: "counter", text: "“AI near payroll is a big concern.”", rapport: -15,
          reply: [{ who: "lin", say: "It isn’t near payroll.", mood: "defensive" }],
          coach: "Ask, then judge." }
      ],
      next: "demo"
    },
    demo: {
      type: "talk", phase: "walkthrough", dim: "evidence",
      lines: [
        { who: "lin", say: "An HR admin asks the chatbot how to add a new pay code. It answers from our articles.", mood: "open" },
        { who: "lin", say: "It’s a separate system from payroll processing.", mood: "neutral",
          note: { id: "separate", kind: "clue", label: "“Separate system” — confirm in the SOC 2 scope or architecture" } }
      ],
      prompt: "What do you ask?",
      hints: { evidence: "The SOC 2 system description or an architecture note would confirm the separation." },
      choices: [
        { kind: "strong", text: "“Does the SOC 2 report or your architecture document show the chatbot is separate from payroll processing?”", set: ["confirmed"],
          fact: "The SOC 2 system description lists the chatbot as a separate public-content service with no connection to client data; the report has no exceptions.",
          reply: [{ who: "lin", say: "Page 14 of the SOC 2: the chatbot is a separate service using public content, with no connection to client data.", mood: "open" }] },
        { kind: "adequate", text: "“So it definitely can’t see our data?”", set: ["assurance"],
          reply: [{ who: "lin", say: "Definitely.", mood: "open" }],
          coach: "Probably true, and the SOC 2 would show it." },
        { kind: "weak", text: "“Could the chatbot give wrong payroll advice?”",
          reply: [{ who: "pat", say: "We’d check with PayCore support for anything important.", mood: "neutral" }],
          coach: "A minor service issue, not a fraud risk." }
      ],
      next: "enough"
    },
    enough: {
      type: "talk", phase: "probe", dim: "conseq", lines: [],
      prompt: "What now?",
      hints: { sowhat: "Worst case from a help-center chatbot?" },
      choices: [
        { kind: "strong", text: "“If the chatbot answered badly, what’s the worst case?”", set: ["sized"],
          fact: "Worst case: an HR admin gets unclear how-to guidance and asks support; it can’t change payroll.",
          reply: [{ who: "pat", say: "We’d ask support. It can’t change anything.", mood: "open" }] },
        { kind: "adequate", text: "“Let’s look at the evidence.”",
          reply: [{ who: "pat", say: "OK.", mood: "open" }],
          coach: "Fine. A “so what?” confirms it." },
        { kind: "weak", text: "“I’d like their chatbot red-teamed.”", cost: 8, rapport: -5,
          reply: [{ who: "lin", say: "For a help-article bot?", mood: "defensive" }],
          coach: "It has no access to anything worth attacking." }
      ],
      next: "evidence"
    },
    evidence: {
      type: "evidence", phase: "evidence", dim: "evidence", prompt: "Ask for one piece of evidence before you decide.", pick: 1,
      items: [
        { id: "soc2", quality: "strong", label: "SOC 2 report, system description and opinion", doc: ["Chatbot: separate service, public help content only", "No connection to client payroll data", "Opinion: unqualified, no exceptions"], set: ["confirmed"] },
        { id: "q", quality: "adequate", label: "Renewal questionnaire", doc: ["“We now use AI to improve customer support”"] },
        { id: "roadmap", quality: "weak", label: "Vendor roadmap", doc: ["“More AI coming”"] },
        { id: "nps", quality: "weak", label: "Support satisfaction", doc: ["Up 10 points"] }
      ],
      next: "decision"
    },
    decision: {
      type: "decision", phase: "decision", prompt: "What’s your call on the renewal?",
      conditions: [
        { id: "notice", role: "right", text: "Renewal includes notice before any AI is used in payroll processing" },
        { id: "record", role: "nice", text: "Record the clearance and the SOC 2 reference" },
        { id: "redteam", role: "over", text: "Red-team the help-center chatbot before renewal", why: "It has no access to client data or payroll." },
        { id: "full", role: "over", text: "Repeat the full 2020 vendor review", why: "The SOC 2 already covers the unchanged controls." }
      ],
      base: { approve: 1, conditions: 0.7, escalate: 0.4 },
      weights: { notice: 0.3 }
    }
  },
  decisionRights: { note: "Yours to decide: the only new AI is a help-center chatbot with no access to your data, confirmed in the SOC 2." },
  endings: [
    { when: { decision: ["reject"] }, ending: "over" },
    { when: { condsAny: ["redteam", "full"] }, ending: "over" },
    { when: { flags: ["confirmed"] }, ending: "cleared" },
    { when: {}, ending: "faith" }
  ],
  outcomes: {
    cleared: { kind: "right", title: "Cleared efficiently", jump: "A year later", result: "Renewed on time, with a notice clause", panels: [
      "The renewal is signed a week early.",
      "A year later, PayCore plans AI for payroll anomaly checks.",
      "The notice clause brings it to you before launch.",
      "You review the change that actually matters."] },
    faith: { kind: "faith", title: "Cleared on faith", jump: "A year later", result: "Fine this time", panels: [
      "The renewal is signed on Lin’s word.",
      "The chatbot really is separate.",
      "A year later, AI appears in payroll processing with no notice.",
      "You didn’t ask for a notice clause, and nobody tells you."] },
    over: { kind: "over", title: "Over-controlled", jump: "A month later", result: "Renewal at risk", panels: [
      "The extra review pushes past the signature date.",
      "PayCore offers a short, costly extension.",
      "HR sees Fraud/Risk as a blocker on routine renewals.",
      "The next renewal comes to you the day before signing."] }
  },
  turningPoints: [
    { when: { flags: ["assurance"], notFlags: ["confirmed"] }, on: ["faith"], text: "You accepted “it can’t see our data” without the SOC 2 system description." },
    { when: { notFlags: ["confirmed", "assurance"] }, on: ["faith"], text: "You cleared it without confirming where the AI is." },
    { when: { condsAny: ["redteam", "full"] }, text: "Your conditions re-reviewed what hadn’t changed." },
    { when: { decision: ["reject"] }, text: "Rejecting a routine renewal over a help-center chatbot." }
  ],
  debrief: {
    lead: { right: "There was no hidden gap. “We now use AI” needed one precise question and one piece of evidence." },
    record: {
      title: "Clearance note (renewal)",
      rows: [
        ["Vendor", "", "PayCore payroll processing, renewal"],
        ["What changed", "scope", "A help-center chatbot answering from public articles. Payroll processing unchanged."],
        ["How it was confirmed", "evidence", "SOC 2 system description: chatbot is a separate service with no connection to client data; no exceptions.", true],
        ["Fraud risk", "residual risk", "Low: the AI can’t see or change payroll."],
        ["Conditions", "", "Notice before any AI is used in payroll processing."],
        ["Re-review trigger", "", "AI introduced into payroll processing or client data."]
      ]
    },
    writeUp: { prompt: "Which line belongs in “How it was confirmed” (the evidence)?", options: [
      { text: "SOC 2 system description showing the chatbot is separate, with no exceptions.", right: true },
      { text: "The renewal questionnaire answer." },
      { text: "Lin confirmed the chatbot can’t see payroll data." }],
      why: "The questionnaire is vague and Lin’s word is an assurance. The SOC 2 system description is independent evidence." },
    soWhatTone: "good",
    soWhat: ["AI is in the help center only", "Separate from payroll, per the SOC 2", "No access to client data", "Worst case: unclear how-to guidance", "Low risk: renew, with a notice clause"],
    ideal: [
      "Ask exactly where the AI is and whether it can touch payroll.",
      "Ask for the SOC 2 system description showing the separation.",
      "Ask one “so what?”: the worst case is unclear guidance.",
      "Renew, adding notice before AI enters payroll processing."
    ],
    takeaway: "“We now use AI” is a prompt for one precise question. Find where it is, confirm it with evidence, and add a notice clause for the day it moves.",
    term: "Vendor renewal (proportionate review)"
  }
});
