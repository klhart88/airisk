/* Simulator scenario #15 — "Draft and post" (ERP copilot that drafts and posts journal entries).
   Type: risk present · Level: Intermediate. Company and vendor names are fictional. */
(window.SIM_SCENARIOS = window.SIM_SCENARIOS || []).push({
  id: "s15", num: 15, title: "Draft and post", subtitle: "ERP copilot that drafts and posts journal entries for users",
  type: "risk", area: "access", level: "Intermediate",
  tags: { bok: ["IV.A"], concerns: ["C7"], units: ["m11a", "m12"] },
  cast: [
    { id: "nina", name: "Nina", role: "Finance Systems Lead", tone: "c2" },
    { id: "carl", name: "Carl", role: "Product manager, LedgerAssist", tone: "c1" }
  ],
  intro: "Finance wants LedgerAssist, a copilot inside the ERP, so accountants can describe an entry in plain English and have it drafted and posted. Nina wants it for 120 users. You have 30 minutes.",
  nodes: {
    brief: {
      type: "brief", phase: "brief", title: "Intake request #2388",
      fields: [
        ["Tool", "LedgerAssist: AI copilot for the ERP"],
        ["Requested by", "Nina, Finance Systems Lead"],
        ["Business case", "Saves accountants about 4 hours a week each"],
        ["Vendor claim", "“Your copilot can do anything you can do, just faster.”"],
        ["Users", "120 accountants and managers"],
        ["Data", "Prompts processed by the vendor’s cloud language model"]
      ],
      prompt: "Before the interview, flag anything you want to dig into. Pick up to three.", pick: 3,
      items: [
        { id: "anything", text: "“Can do anything you can do”", good: true, why: "Including approving? If it acts with the user’s full rights, segregation of duties depends on how it’s set up." },
        { id: "managers", text: "Users include managers who approve entries", good: true, why: "People who can both prepare and approve need care." },
        { id: "cloud", text: "Prompts processed in the vendor’s cloud", herring: true, why: "A data question for Privacy and Security. Route it." },
        { id: "hours", text: "4 hours a week each", why: "The business case." }
      ],
      next: "opening"
    },
    opening: {
      type: "talk", phase: "opening", dim: "risk",
      lines: [{ who: "nina", say: "Our people spend hours keying entries they could just describe.", mood: "open" }],
      prompt: "How do you open?",
      hints: { sod: "Does the ERP stop someone approving their own entry? Does the copilot respect that?", objective: "What rights does the copilot act with?" },
      choices: [
        { kind: "strong", text: "“Whose rights does the copilot use, and could it help a manager draft, post and approve their own entry?”", rapport: 5, set: ["objective"],
          fact: "The copilot acts with the user’s full rights. For managers, that includes approval, and it can approve in the same request.",
          reply: [{ who: "carl", say: "It acts as the user. If a manager says “post and approve,” it does both.", mood: "open" }] },
        { kind: "adequate", text: "“Which tasks will people use it for most?”", rapport: 3,
          reply: [{ who: "nina", say: "Accruals, reclassifications and corrections.", mood: "open" }],
          coach: "Ask what rights it uses to do them." },
        { kind: "weak", text: "“Does it work in our ERP version?”",
          reply: [{ who: "carl", say: "Yes.", mood: "open" }],
          coach: "An IT question." },
        { kind: "counter", text: "“An AI posting to our ledger? No way.”", rapport: -15,
          reply: [{ who: "nina", say: "People post to it every day. This just helps them.", mood: "defensive" }],
          coach: "Ask how it’s controlled." }
      ],
      next: "demo"
    },
    demo: {
      type: "talk", phase: "walkthrough", dim: "evidence",
      lines: [
        { who: "carl", say: "A manager types: “Reclass $48,000 from marketing to consulting and approve it.”", mood: "neutral" },
        { who: "carl", say: "LedgerAssist drafts the entry, posts it and approves it, all under her login.", mood: "open",
          note: { id: "self", kind: "clue", label: "Copilot posts and approves in one request" } },
        { who: "nina", say: "In the ERP screens, managers can’t approve their own entries.", mood: "neutral",
          note: { id: "bypass", kind: "clue", label: "The ERP screen blocks self-approval. Does the copilot’s route?" } }
      ],
      prompt: "What do you ask?",
      hints: { evidence: "Ask to see the copilot try to approve an entry the same user prepared." },
      choices: [
        { kind: "strong", text: "“The ERP screen blocks self-approval. Does the copilot go through the same check, or around it?”", set: ["clue"],
          fact: "Around it. The copilot uses an API that doesn’t apply the self-approval rule built into the screens.",
          reply: [{ who: "carl", say: "It uses our API connection. That rule lives in the screen logic… so the API doesn’t apply it.", mood: "hesitant" }] },
        { kind: "adequate", text: "“Is everything it does logged?”", set: ["assurance"],
          reply: [{ who: "carl", say: "Every action, under the user’s name.", mood: "open" }],
          coach: "Logging records the self-approval. It doesn’t stop it." },
        { kind: "weak", text: "“Can it explain an entry?”",
          reply: [{ who: "carl", say: "Yes, in plain English.", mood: "open" }],
          coach: "A feature question." }
      ],
      next: "sowhat"
    },
    sowhat: {
      type: "talk", phase: "probe", dim: "conseq", lines: [],
      prompt: "What do you ask next?",
      hints: { sowhat: "What could a manager move with self-approved entries?" },
      choices: [
        { kind: "strong", text: "“How many people could prepare and approve their own entries through the copilot, and up to what amount?”", set: ["sized"],
          fact: "About 35 managers have approval rights up to $250,000 each.",
          reply: [{ who: "nina", say: "Thirty-five managers, with approval up to two hundred fifty thousand each.", mood: "hesitant" }] },
        { kind: "adequate", text: "“Do auditors test self-approval today?”",
          reply: [{ who: "nina", say: "Yes, and the screens pass every year.", mood: "neutral" }],
          coach: "They test the screens. The copilot is a new route around them." },
        { kind: "weak", text: "“What’s the rollout plan?”",
          reply: [{ who: "nina", say: "All 120 users at once.", mood: "open" }],
          coach: "A project question." }
      ],
      next: "evidence"
    },
    evidence: {
      type: "evidence", phase: "evidence", dim: "evidence", prompt: "Ask for two pieces of evidence before you decide.", pick: 2,
      items: [
        { id: "test", quality: "strong", label: "A test: one user prepares and approves an entry through the copilot", doc: ["Entry prepared by: test manager", "Approved by: test manager", "ERP self-approval rule applied: no"], set: ["clue"] },
        { id: "api", quality: "strong", label: "Which ERP controls the API connection applies", doc: ["Field validation: yes", "Approval limits: yes", "Self-approval block: no (screen logic only)"], set: ["clue"] },
        { id: "soc2", quality: "adequate", label: "Vendor SOC 2 report", doc: ["Vendor hosting and access: covered", "Your ERP’s rules: not in scope"] },
        { id: "roi", quality: "weak", label: "ROI calculator", doc: ["“4.1 hours saved per user per week”"] }
      ],
      next: "decision"
    },
    decision: {
      type: "decision", phase: "decision", prompt: "Time to decide. What’s your call on LedgerAssist?",
      conditions: [
        { id: "noapprove", role: "right", text: "The copilot can draft and post, but never approve" },
        { id: "rule", role: "right", text: "Self-approval is blocked at the API level, not just in the screens" },
        { id: "report", role: "right", text: "Monthly report of entries prepared and approved by the same person" },
        { id: "validate", role: "right", text: "Test self-approval through the copilot before go-live" },
        { id: "pilot", role: "right", text: "Start with accountants only; add managers after the test passes" },
        { id: "noAI", role: "over", text: "Copilot can only explain entries, never draft or post them", why: "Drafting and posting are fine. Approval is the duty that must stay separate." },
        { id: "cloud", role: "offscope", text: "Keep prompts out of the vendor’s cloud", why: "A data question. Route it." }
      ],
      weights: { noapprove: 0.3, rule: 0.25, report: 0.15, validate: 0.2, pilot: 0.1 }
    }
  },
  endings: [
    { when: { decision: ["reject"] }, ending: "over" },
    { when: { condsAny: ["noAI"] }, ending: "over" },
    { when: { decision: ["conditions", "escalate"], condsAny: ["noapprove", "rule"], condsAll: ["validate"] }, ending: "caught" },
    { when: { decision: ["conditions", "escalate"], condsAny: ["noapprove", "rule"] }, ending: "unvalidated" },
    { when: {}, ending: "missed" }
  ],
  outcomes: {
    caught: { kind: "right", title: "Caught at intake", jump: "Five months later", result: "Self-approval blocked", panels: [
      "A manager tries to reclassify spending to hide a side arrangement with a supplier.",
      "LedgerAssist drafts the entry but can’t approve it.",
      "It goes to a second approver, who asks for the contract.",
      "There isn’t one. An investigation follows."] },
    unvalidated: { kind: "missed", title: "Right condition, never checked", jump: "Five months later", result: "About $180,000 hidden", panels: [
      "Your conditions are approved.",
      "The API rule is planned for “release two” and never tested.",
      "A manager uses the copilot to post and approve entries hiding $180,000 in payments.",
      "The control was written down but never built."] },
    missed: { kind: "missed", title: "Found after the loss", jump: "Eight months later", result: "About $180,000 hidden", panels: [
      "A manager uses the copilot to post and approve her own reclassifications.",
      "They hide about $180,000 paid to a supplier she has an interest in.",
      "The ERP’s self-approval control still passes its annual test, through the screens.",
      "External audit finds entries prepared and approved by the same person."] },
    over: { kind: "over", title: "Over-controlled", jump: "Two months later", result: "Copilot ignored", panels: [
      "With no drafting or posting, accountants barely use the copilot.",
      "Finance sees no time saving.",
      "Nina gets full rights enabled in the next release.",
      "No self-approval block comes with it."] }
  },
  turningPoints: [
    { when: { flags: ["assurance"], notFlags: ["clue"] }, text: "You accepted logging as a control. It records self-approval but doesn’t stop it." },
    { when: { decision: ["conditions", "escalate"], condsNone: ["noapprove", "rule"] }, on: ["missed"], text: "The copilot could still approve entries the same user prepared." },
    { when: { decision: ["conditions", "escalate"], condsNone: ["validate"] }, on: ["unvalidated"], text: "You didn’t require a test of self-approval through the copilot before go-live." },
    { when: { decision: ["approve"] }, text: "You approved with no conditions." },
    { when: { condsAny: ["noAI"] }, text: "Removing drafting led to full rights later, with no control." },
    { when: { decision: ["reject"] }, text: "Rejecting it led to a later release outside your review." }
  ],
  debrief: {
    observation: {
      condition: "A manager used an ERP copilot to prepare and approve her own entries, hiding about $180,000 paid to a related supplier.",
      criteria: "Journal entries must be approved by someone other than the preparer.",
      cause: "Approval assumed the copilot followed ERP controls. It acted with full user rights through an API that skipped the self-approval rule built into the screens.",
      effect: "About $180,000 concealed and a failed segregation-of-duties control.",
      rec: "Stop the copilot approving, enforce self-approval blocks at the API, report same-person entries monthly, and test before go-live."
    },
    writeUp: { options: [
      { text: "The copilot acted with full user rights through an API that skipped the self-approval rule.", right: true },
      { text: "The copilot drafted incorrect entries." },
      { text: "The manager had a conflict of interest." }],
      why: "The entries were drafted exactly as asked, and the conflict is the motive. The gap was a new route around an existing control." },
    soWhat: ["The copilot acts with the user’s full rights", "Its API skips the self-approval rule", "35 managers can approve their own entries", "Entries hide payments to a related supplier", "About $180,000 concealed"],
    ideal: [
      "Open by asking whose rights the copilot uses, and whether it can approve.",
      "Ask whether it goes through the ERP’s self-approval check or around it.",
      "Size it: 35 managers with approval up to $250,000.",
      "Ask for a self-approval test and the list of controls the API applies.",
      "Approve with conditions: no approvals by the copilot, an API-level block, a monthly report and a test before go-live."
    ],
    takeaway: "A copilot that “does what you can do” can also skip what the screens stop you doing. Check whether existing controls apply on the copilot’s route.",
    term: "Control bypass (new access routes)"
  }
});
