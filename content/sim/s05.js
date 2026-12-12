/* Simulator scenario #5 — "Receipts on demand" (AI expense auto-approval).
   Type: risk present · Level: Foundation. Company and vendor names are fictional. */
(window.SIM_SCENARIOS = window.SIM_SCENARIOS || []).push({
  id: "s05", num: 5, title: "Receipts on demand", subtitle: "AI that reads receipts and approves expense claims",
  type: "risk", area: "payments", level: "Foundation",
  tags: { bok: ["IV.A", "IV.B"], concerns: ["C2"], units: ["m11a"] },
  cast: [
    { id: "lee", name: "Lee", role: "Travel and Expense Manager", tone: "c2" },
    { id: "ama", name: "Ama", role: "Account executive, SpendSense", tone: "c1" }
  ],
  intro: "Finance wants SpendSense to read receipts and approve routine expense claims without a manager. Lee’s team checks 3,000 claims a month. You have 30 minutes.",
  nodes: {
    brief: {
      type: "brief", phase: "brief", title: "Intake request #2352",
      fields: [
        ["Tool", "SpendSense: AI receipt reading and expense auto-approval"],
        ["Requested by", "Lee, Travel and Expense Manager"],
        ["Business case", "Auto-approves about 80% of claims; managers stop rubber-stamping"],
        ["Vendor claim", "“Our AI validates every receipt.”"],
        ["Volume", "About 3,000 claims a month, $1.4M"],
        ["Data", "Receipt images kept by the vendor for 7 years"]
      ],
      prompt: "Before the interview, flag anything you want to dig into. Pick up to three.", pick: 3,
      items: [
        { id: "validates", text: "“Our AI validates every receipt”", good: true, why: "Validates what? That it’s readable, or that it’s real?" },
        { id: "auto", text: "Auto-approves about 80% of claims with no manager", good: true, why: "If no person looks, the receipt check is the only control." },
        { id: "keep", text: "Receipt images kept 7 years", herring: true, why: "A records-retention question. Route it." },
        { id: "rubber", text: "Managers stop rubber-stamping", why: "An honest point: manager review was weak anyway. Context." }
      ],
      next: "opening"
    },
    opening: {
      type: "talk", phase: "opening", dim: "risk",
      lines: [{ who: "lee", say: "Managers approve claims without looking. At least the AI actually reads the receipt.", mood: "open" }],
      prompt: "How do you open?",
      hints: { objective: "What does “validates” mean? Ask what the AI checks before it approves.", scenario: "AI image tools can now make a realistic receipt in seconds. Would this catch one?" },
      choices: [
        { kind: "strong", text: "“When it ‘validates’ a receipt, what does it actually check before approving?”", rapport: 5, set: ["objective"],
          fact: "It reads the merchant, date and total, and checks them against policy limits. It doesn’t check whether the receipt image is genuine.",
          reply: [{ who: "ama", say: "It reads merchant, date and total, and checks them against your policy limits. Clean and within policy, it approves.", mood: "open" }] },
        { kind: "adequate", text: "“How much of your team’s time goes on claims?”", rapport: 3,
          reply: [{ who: "lee", say: "Two people, full time.", mood: "open" }],
          coach: "Useful context. Ask what the AI checks." },
        { kind: "weak", text: "“Does it support mileage claims?”",
          reply: [{ who: "ama", say: "With map integration, yes.", mood: "open" }],
          coach: "A feature question." },
        { kind: "counter", text: "“People will just make up receipts.”", rapport: -15,
          reply: [{ who: "lee", say: "They do that now. At least this is consistent.", mood: "defensive" }],
          coach: "Lee is right that it happens today. Ask whether this tool would catch it." }
      ],
      next: "demo"
    },
    demo: {
      type: "talk", phase: "walkthrough", dim: "evidence",
      lines: [
        { who: "ama", say: "An employee snaps a receipt. The AI reads it in a second.", mood: "neutral" },
        { who: "ama", say: "Dinner, $84, within the limit, approved.", mood: "open" },
        { who: "ama", say: "It also catches duplicates: the same receipt submitted twice.", mood: "open",
          note: { id: "dupe", kind: "clue", label: "Catches the same receipt twice. What about a fake that was never real?" } },
        { who: "lee", say: "Images are kept seven years for audit.", mood: "neutral",
          note: { id: "keep", kind: "herring", label: "Receipt images kept 7 years (route to Records)" } }
      ],
      prompt: "What do you ask?",
      hints: { evidence: "Ask whether it was tested against fake receipts, including AI-generated ones.", notice: "With no manager in the loop, who would ever look at a fake receipt that passed?" },
      choices: [
        { kind: "strong", text: "“Would it catch a receipt made up with an AI image tool, for a meal that never happened?”", set: ["clue"],
          fact: "No. It checks readability, totals, dates and duplicates, not whether the image is genuine; fake-receipt detection is “a future feature.”",
          reply: [{ who: "ama", say: "If it’s within policy and readable… it would approve. Image-forensics detection is on our roadmap.", mood: "hesitant" }] },
        { kind: "adequate", text: "“How accurate is the receipt reading?”", set: ["assurance"],
          reply: [{ who: "ama", say: "99% on totals and dates.", mood: "open" }],
          coach: "Reading a fake receipt accurately doesn’t make it real. Ask what it does about fakes." },
        { kind: "weak", text: "“Does it work offline?”",
          reply: [{ who: "ama", say: "It queues and uploads later.", mood: "open" }],
          coach: "A feature question." }
      ],
      next: "sowhat"
    },
    sowhat: {
      type: "talk", phase: "probe", dim: "conseq", lines: [],
      prompt: "What do you ask next?",
      hints: { sowhat: "With no manager looking, how much could one person claim with fakes in a year?" },
      choices: [
        { kind: "strong", text: "“If someone submitted three fake meals a week inside policy, how long until anyone noticed?”", set: ["sized"],
          fact: "Three fake $80 meals a week is about $12,000 a year per person, and nothing reviews auto-approved claims.",
          reply: [{ who: "lee", say: "Twelve thousand a year each, and nobody looks at approved claims. We’d only find it by accident.", mood: "hesitant" }] },
        { kind: "adequate", text: "“Do you audit approved claims today?”",
          reply: [{ who: "lee", say: "Rarely. No time.", mood: "neutral" }],
          coach: "So nobody would find it. Size the exposure." },
        { kind: "weak", text: "“What currencies does it read?”",
          reply: [{ who: "ama", say: "Most of them.", mood: "neutral" }],
          coach: "Off the risk." }
      ],
      next: "evidence"
    },
    evidence: {
      type: "evidence", phase: "evidence", dim: "evidence", prompt: "Ask for two pieces of evidence before you decide.", pick: 2,
      items: [
        { id: "checks", quality: "strong", label: "List of checks the AI runs before approving", doc: ["Readable merchant, date, total: yes", "Within policy limits: yes", "Duplicate image: yes", "Image authenticity (edited or generated): no"], set: ["clue"] },
        { id: "seeded", quality: "strong", label: "Results of a test with 20 fake receipts your team made", doc: ["20 fake receipts, 10 AI-generated", "Approved automatically: 18", "Flagged: 2 (both duplicates)"], set: ["clue"] },
        { id: "acc", quality: "adequate", label: "Reading-accuracy report", doc: ["Totals read correctly: 99.2%", "Fake receipts: not tested"] },
        { id: "logos", quality: "weak", label: "Client logos and reviews", doc: ["“Saved us hundreds of hours”"] }
      ],
      next: "decision"
    },
    decision: {
      type: "decision", phase: "decision", prompt: "Time to decide. What’s your call on SpendSense?",
      conditions: [
        { id: "forensics", role: "right", text: "Image-authenticity checks (edited or generated receipts), or a person reviews flagged claims" },
        { id: "sample", role: "right", text: "Random sample of auto-approved claims reviewed every month, with card and merchant data" },
        { id: "card", role: "right", text: "Auto-approval only for claims that match a corporate card transaction" },
        { id: "patterns", role: "right", text: "Monthly pattern report: frequent claimants, round amounts, weekend meals" },
        { id: "validate", role: "right", text: "Re-run the fake-receipt test before go-live" },
        { id: "noauto", role: "over", text: "No auto-approval: a manager approves every claim", why: "Managers were already rubber-stamping. That adds work without adding control." },
        { id: "retention", role: "offscope", text: "Shorten receipt retention", why: "A records question. Route it." }
      ],
      weights: { forensics: 0.25, sample: 0.2, card: 0.25, patterns: 0.15, validate: 0.15 }
    }
  },
  endings: [
    { when: { decision: ["reject"] }, ending: "over" },
    { when: { condsAny: ["noauto"] }, ending: "over" },
    { when: { decision: ["conditions", "escalate"], condsAny: ["card", "forensics"], condsAll: ["sample"] }, ending: "caught" },
    { when: { decision: ["conditions", "escalate"], condsAny: ["card", "forensics", "sample", "patterns"] }, ending: "partial" },
    { when: {}, ending: "missed" }
  ],
  outcomes: {
    caught: { kind: "right", title: "Caught at intake", jump: "Six months later", result: "Fake claims stopped early", panels: [
      "A sales rep starts submitting AI-generated meal receipts.",
      "None match a card transaction, so they don’t qualify for auto-approval.",
      "The monthly sample flags the pattern after three claims.",
      "Total exposure: under $300, instead of a year of fakes."] },
    partial: { kind: "missed", title: "Found eventually", jump: "Nine months later", result: "About $30,000 in fake claims", panels: [
      "Several employees learn that generated receipts sail through.",
      "Your monitoring spots a pattern, but only after months.",
      "About $30,000 in fake claims has been paid by then.",
      "The investigation is awkward and the money mostly unrecoverable."] },
    missed: { kind: "missed", title: "Found after the loss", jump: "A year later", result: "About $96,000 in fake claims", panels: [
      "A sales team shares a trick: generated receipts always pass.",
      "Eight people claim fake meals and taxis every week.",
      "Over a year, about $96,000 is paid out. Nobody looks at approved claims.",
      "A whistleblower email finally reaches HR."] },
    over: { kind: "over", title: "Over-controlled", jump: "Three months later", result: "No benefit, same weak control", panels: [
      "Every claim still goes to a manager.",
      "Managers keep approving without looking, as before.",
      "Lee’s team gets no time back.",
      "The AI’s receipt reading is used, but nothing is actually checked."] }
  },
  turningPoints: [
    { when: { flags: ["assurance"], notFlags: ["clue"] }, text: "You asked how accurately it reads receipts. A fake can be read perfectly." },
    { when: { decision: ["conditions", "escalate"], condsNone: ["card", "forensics"] }, on: ["missed", "partial"], text: "Nothing tied claims to a real transaction or checked whether the image was genuine." },
    { when: { decision: ["conditions", "escalate"], condsNone: ["sample"] }, on: ["partial"], text: "Without a regular sample of approved claims, nobody looked at what got through." },
    { when: { decision: ["approve"] }, text: "You approved with no conditions." },
    { when: { condsAny: ["noauto"] }, text: "Sending every claim to a manager kept a control you already knew didn’t work." },
    { when: { decision: ["reject"] }, text: "Rejecting it left the rubber-stamping in place." }
  ],
  debrief: {
    observation: {
      condition: "Eight employees were paid about $96,000 over a year for expense claims backed by AI-generated receipts.",
      criteria: "Expense claims must be supported by genuine receipts and reviewed for policy compliance.",
      cause: "Approval took “validates every receipt” at face value. It checked readability and totals, not authenticity, and nothing reviewed auto-approved claims.",
      effect: "About $96,000 in fraudulent claims and an HR investigation.",
      rec: "Tie auto-approval to card transactions or add authenticity checks, sample approved claims monthly, and re-test with fake receipts before go-live."
    },
    writeUp: { options: [
      { text: "“Validates” was accepted at face value: it checked readability and totals, not authenticity, and nobody reviewed approved claims.", right: true },
      { text: "Employees were dishonest." },
      { text: "The receipt reader misread totals." }],
      why: "The reader read every fake receipt correctly. The gap was what “validates” meant, and that nobody looked at what was approved." },
    soWhat: ["“Validates” means readable, not real", "Generated receipts pass every check", "No manager looks at approved claims", "Fakes spread once people know", "About $96,000 paid out in a year"],
    ideal: [
      "Open by asking what “validates” actually checks.",
      "Ask whether it would catch an AI-generated receipt.",
      "Size it: three fake meals a week is about $12,000 a year per person, with no one looking.",
      "Ask for the list of checks and a test with fake receipts your team made.",
      "Approve with conditions: card matching or authenticity checks, monthly samples, pattern reports and a re-test before go-live."
    ],
    takeaway: "“Validated by AI” needs a definition. Reading a document accurately is not the same as knowing it’s genuine, and generated fakes are now cheap.",
    term: "Document authenticity (generated fakes)"
  }
});
