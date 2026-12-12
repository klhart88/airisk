/* Simulator scenario #8 — "Looks genuine" (AI KYC document review).
   Type: risk present · Level: Intermediate. Company and vendor names are fictional. */
(window.SIM_SCENARIOS = window.SIM_SCENARIOS || []).push({
  id: "s08", num: 8, title: "Looks genuine", subtitle: "AI that reviews identity and address documents for new customers",
  type: "risk", area: "identity", level: "Intermediate",
  tags: { bok: ["IV.B"], concerns: ["C2", "C4"], units: ["m11b", "m13"] },
  cast: [
    { id: "ben", name: "Ben", role: "KYC Operations Lead", tone: "c2" },
    { id: "lia", name: "Lia", role: "Data scientist, DocTrust", tone: "c1" }
  ],
  intro: "KYC Operations wants DocTrust to review passports, licences and proof-of-address documents, replacing a team of reviewers. Ben has a three-week backlog. You have 30 minutes.",
  nodes: {
    brief: {
      type: "brief", phase: "brief", title: "Intake request #2361",
      fields: [
        ["Tool", "DocTrust: AI review of identity and address documents"],
        ["Requested by", "Ben, KYC Operations Lead"],
        ["Business case", "Clears the backlog; reviews in 30 seconds instead of 2 days"],
        ["Vendor claim", "“Trained on 40 million documents. Spots what humans miss.”"],
        ["Decision", "Approved documents complete KYC with no human review"],
        ["Data", "Model hosted in the vendor’s EU data center"]
      ],
      prompt: "Before the interview, flag anything you want to dig into. Pick up to three.", pick: 3,
      items: [
        { id: "trained", text: "“Trained on 40 million documents”", good: true, why: "Genuine documents, forged ones, or both? Volume isn’t the same as knowing what fakes look like." },
        { id: "nohuman", text: "Approved documents complete KYC with no human review", good: true, why: "The model is the whole control for anything it approves." },
        { id: "eu", text: "Model hosted in the EU", herring: true, why: "A data-transfer question for Privacy. Note it and route it." },
        { id: "speed", text: "30 seconds instead of 2 days", why: "The business case." }
      ],
      next: "opening"
    },
    opening: {
      type: "talk", phase: "opening", dim: "risk",
      lines: [{ who: "ben", say: "We’re three weeks behind. Good customers are walking away.", mood: "open" }],
      prompt: "How do you open?",
      hints: { objective: "What does the model decide alone, and what happens to documents it isn’t sure about?", evidence: "What was it trained on? A model that has never seen a forgery can’t learn to spot one." },
      choices: [
        { kind: "strong", text: "“What does it decide alone, and what was it trained on: genuine documents, forgeries or both?”", rapport: 5, set: ["objective"],
          fact: "The model approves documents with no review. It was trained mainly on genuine documents labelled for data extraction.",
          reply: [{ who: "lia", say: "Approved documents go straight through. The training set is mostly genuine documents, labelled for reading fields accurately.", mood: "open" }] },
        { kind: "adequate", text: "“How many documents are in the backlog?”", rapport: 3,
          reply: [{ who: "ben", say: "About 9,000.", mood: "open" }],
          coach: "Context. Ask what the model decides on its own." },
        { kind: "weak", text: "“How many countries’ documents does it read?”",
          reply: [{ who: "lia", say: "Over 190.", mood: "open" }],
          coach: "Coverage isn’t the risk. Fakes are." },
        { kind: "counter", text: "“AI can’t tell a good forgery from the real thing.”", rapport: -15,
          reply: [{ who: "lia", say: "Neither can tired reviewers in week three of a backlog.", mood: "defensive" }],
          coach: "Fair point from Lia. Ask how it was tested on forgeries." }
      ],
      next: "demo"
    },
    demo: {
      type: "talk", phase: "walkthrough", dim: "evidence",
      lines: [
        { who: "lia", say: "Here’s a driving licence. Fields extracted, layout matches the template, approved.", mood: "open" },
        { who: "lia", say: "It checks fonts, layout and data consistency against the template for each document type.", mood: "neutral",
          note: { id: "template", kind: "clue", label: "Checks against templates. Was it tested on forgeries made from those same templates?" } },
        { who: "ben", say: "And utility bills for proof of address go through the same way.", mood: "neutral",
          note: { id: "bills", kind: "clue", label: "Utility bills are easy to fake with AI tools" } },
        { who: "lia", say: "Everything is processed in our EU data center.", mood: "neutral",
          note: { id: "eu", kind: "herring", label: "EU processing (route to Privacy)" } }
      ],
      prompt: "What do you ask?",
      hints: { evidence: "Ask for results on known forgeries, not overall accuracy.", scenario: "Fraud rings buy template-perfect fakes. What would those look like to a template check?" },
      choices: [
        { kind: "strong", text: "“How does it do on known forgeries, including template-perfect fakes and AI-made utility bills?”", set: ["clue"],
          fact: "It has never been tested on a forgery set. Template-perfect fakes would pass the layout check.",
          reply: [{ who: "lia", say: "We haven’t run a dedicated forgery benchmark. A fake built on the right template… would likely pass the layout check.", mood: "hesitant" }] },
        { kind: "adequate", text: "“How accurate is it overall?”", set: ["assurance"],
          reply: [{ who: "lia", say: "99.1% field accuracy.", mood: "open" }],
          coach: "That’s reading accuracy. A perfectly read forgery is still a forgery." },
        { kind: "weak", text: "“Can it read handwriting?”",
          reply: [{ who: "lia", say: "Mostly.", mood: "neutral" }],
          coach: "A feature question." }
      ],
      next: "sowhat"
    },
    sowhat: {
      type: "talk", phase: "probe", dim: "conseq", lines: [],
      prompt: "What do you ask next?",
      hints: { sowhat: "What does a customer who passes KYC get access to?" },
      choices: [
        { kind: "strong", text: "“What can a customer do once KYC is complete, and would a forged identity ever get a second look?”", set: ["sized"],
          fact: "Passing KYC opens full accounts with payments; no later step re-checks the identity documents.",
          reply: [{ who: "ben", say: "Full account, payments, a debit card. Nothing looks at the documents again.", mood: "hesitant" }] },
        { kind: "adequate", text: "“Do you see forged documents today?”",
          reply: [{ who: "ben", say: "A few a week, and they’re getting better.", mood: "neutral" }],
          coach: "Good signal. Size what a forged identity gets once it passes." },
        { kind: "weak", text: "“What’s the price per document?”",
          reply: [{ who: "lia", say: "About forty cents.", mood: "neutral" }],
          coach: "Off the risk." }
      ],
      next: "evidence"
    },
    evidence: {
      type: "evidence", phase: "evidence", dim: "evidence", prompt: "Ask for two pieces of evidence before you decide.", pick: 2,
      items: [
        { id: "forgery", quality: "strong", label: "Results on your team’s set of 50 known forgeries", doc: ["50 forged documents from past cases", "Approved by the model: 31", "Utility bills approved: 14 of 15"], set: ["clue"] },
        { id: "train", quality: "strong", label: "Description of the training data", doc: ["40M documents, labelled for field extraction", "Forged examples: under 0.1%", "No forgery-detection benchmark"], set: ["clue"] },
        { id: "acc", quality: "adequate", label: "Accuracy report", doc: ["Field accuracy: 99.1%", "Forgery detection: not measured"] },
        { id: "clients", quality: "weak", label: "Client list", doc: ["“Trusted by 120 fintechs”"] }
      ],
      next: "decision"
    },
    decision: {
      type: "decision", phase: "decision", prompt: "Time to decide. What’s your call on DocTrust?",
      conditions: [
        { id: "forgerytest", role: "right", text: "Pass a forgery test on your own known-fraud set before go-live" },
        { id: "review", role: "right", text: "A person reviews flagged documents and a random 5% sample of approvals" },
        { id: "datacheck", role: "right", text: "Cross-check identity data with an external source (credit file or registry)" },
        { id: "bills", role: "right", text: "Proof of address from utility bills only alongside a data check" },
        { id: "monitor", role: "right", text: "Monitor fraud on accounts opened through the model, by document type" },
        { id: "allhuman", role: "over", text: "A person reviews every document the model approves", why: "That brings the backlog back. Sampling plus data checks do the job." },
        { id: "eu", role: "offscope", text: "Move processing out of the EU", why: "A data-transfer question. Route it." }
      ],
      weights: { forgerytest: 0.3, review: 0.2, datacheck: 0.25, bills: 0.1, monitor: 0.15 }
    }
  },
  endings: [
    { when: { decision: ["reject"] }, ending: "over" },
    { when: { condsAny: ["allhuman"] }, ending: "over" },
    { when: { decision: ["conditions", "escalate"], condsAll: ["forgerytest", "datacheck"] }, ending: "caught" },
    { when: { decision: ["conditions", "escalate"], condsAny: ["forgerytest", "datacheck", "review"] }, ending: "partial" },
    { when: {}, ending: "missed" }
  ],
  outcomes: {
    caught: { kind: "right", title: "Caught at intake", jump: "Six months later", result: "Forged identities stopped", panels: [
      "The forgery test fails at first. DocTrust tunes the model on your fraud set and retests.",
      "A fraud ring submits template-perfect licences with made-up identities.",
      "The external data check finds no record of those people.",
      "The applications are declined and reported."] },
    partial: { kind: "missed", title: "Some got through", jump: "Six months later", result: "About 150 fraudulent accounts", panels: [
      "A fraud ring submits template-perfect licences and AI-made utility bills.",
      "Your sampling catches some, but most pass.",
      "About 150 accounts open and are used to move stolen money.",
      "The regulator asks how the model was validated for fraud."] },
    missed: { kind: "missed", title: "Found after the loss", jump: "Six months later", result: "About 420 fraudulent accounts", panels: [
      "A fraud ring learns that template-perfect fakes pass.",
      "About 420 accounts open on forged identities.",
      "They’re used for loan fraud and mule payments.",
      "The regulator asks for the model validation behind the approval."] },
    over: { kind: "over", title: "Over-controlled", jump: "Two months later", result: "Backlog back, model sidelined", panels: [
      "Every approval still waits for a person.",
      "The backlog returns within a month.",
      "Ben switches review off “temporarily” to catch up.",
      "The temporary change has no forgery test behind it."] }
  },
  turningPoints: [
    { when: { flags: ["assurance"], notFlags: ["clue"] }, text: "You asked about overall accuracy. A forgery can be read perfectly and still be fake." },
    { when: { decision: ["conditions", "escalate"], condsNone: ["forgerytest"] }, on: ["missed", "partial"], text: "Nobody tested the model on forgeries before it went live." },
    { when: { decision: ["conditions", "escalate"], condsNone: ["datacheck"] }, on: ["missed", "partial"], text: "Nothing checked that the identity on the document actually exists." },
    { when: { decision: ["approve"] }, text: "You approved with no conditions." },
    { when: { condsAny: ["allhuman"] }, text: "Reviewing every approval brought the backlog back, and the controls were switched off." },
    { when: { decision: ["reject"] }, text: "Rejecting it left a backlog that pushed the team to cut corners." }
  ],
  debrief: {
    observation: {
      condition: "About 420 accounts were opened with forged identity documents that the AI review approved.",
      criteria: "Customer identification rules require reasonable steps to verify that customers are who they say they are.",
      cause: "Approval relied on field-reading accuracy. The model was trained mostly on genuine documents and never tested on forgeries, and nothing checked the identity against an external source.",
      effect: "About 420 fraudulent accounts, loan fraud and mule activity, and regulatory scrutiny.",
      rec: "Require a forgery test on known fraud, external data checks, sampling of approvals and fraud monitoring by document type."
    },
    writeUp: { options: [
      { text: "Approval relied on reading accuracy; the model was never tested on forgeries and identities weren’t checked externally.", right: true },
      { text: "The fraud ring’s forgeries were too good to catch." },
      { text: "Reviewers trusted the model too much." }],
      why: "“Too good to catch” is what testing on forgeries is for, and no reviewer saw these documents. The gap was validation and an external check." },
    soWhat: ["Trained to read documents, not to spot fakes", "Template-perfect forgeries pass the layout check", "No external check on the identity", "Fake customers get full accounts", "About 420 fraudulent accounts and a regulator asking questions"],
    ideal: [
      "Open by asking what the model decides alone and what it was trained on.",
      "Ask how it does on known forgeries, including AI-made utility bills.",
      "Size it: a passed identity gets a full account and is never checked again.",
      "Ask for results on your own forgery set and the training-data description.",
      "Approve with conditions: a forgery test, external data checks, sampling and monitoring."
    ],
    takeaway: "A model can only be trusted for what it was tested on. Accuracy at reading a document says nothing about spotting a fake one.",
    term: "Model validation (fit for purpose)"
  }
});
