/* Simulator scenario #21 — "Leading AI models" (SaaS vendor that uses an outside language-model provider).
   Type: risk present · Level: Intermediate. Company and vendor names are fictional. */
(window.SIM_SCENARIOS = window.SIM_SCENARIOS || []).push({
  id: "s21", num: 21, title: "Leading AI models", subtitle: "Customer analytics vendor that quietly relies on an outside AI provider",
  type: "risk", area: "vendors", level: "Intermediate",
  tags: { bok: ["IV.B"], concerns: ["C3", "C4", "C8"], units: ["m11b", "m13"] },
  cast: [
    { id: "amy", name: "Amy", role: "Head of Customer Insights", tone: "c2" },
    { id: "rob", name: "Rob", role: "Account executive, InsightHub", tone: "c1" }
  ],
  intro: "Customer Insights wants InsightHub to analyse customer complaints and account notes with AI. The vendor says it uses “leading AI models.” You have 30 minutes.",
  nodes: {
    brief: {
      type: "brief", phase: "brief", title: "Intake request #2411",
      fields: [
        ["Tool", "InsightHub: AI analysis of complaints and account notes"],
        ["Requested by", "Amy, Head of Customer Insights"],
        ["Business case", "Spots complaint trends in days instead of quarters"],
        ["Vendor claim", "“Powered by leading AI models.”"],
        ["Data sent", "Complaints and account notes, including names, account numbers and fraud-case notes"],
        ["Hosting", "InsightHub cloud (US)"]
      ],
      prompt: "Before the interview, flag anything you want to dig into. Pick up to three.", pick: 3,
      items: [
        { id: "leading", text: "“Leading AI models”", good: true, why: "Whose? The data may go to another company you have no contract with." },
        { id: "data", text: "Account numbers and fraud-case notes", good: true, why: "Fraud-case notes describe your controls. Where do they end up?" },
        { id: "us", text: "Hosted in the US", good: true, why: "InsightHub is in the US. Is the AI provider?" },
        { id: "trends", text: "Trends in days", why: "The business case." }
      ],
      next: "opening"
    },
    opening: {
      type: "talk", phase: "opening", dim: "risk",
      lines: [{ who: "amy", say: "We read complaints by hand. By the time we see a trend, it’s old news.", mood: "open" }],
      prompt: "How do you open?",
      hints: { objective: "Which company actually runs the AI, and where does the data go?", evidence: "Ask for the subprocessor list and a data-flow diagram." },
      choices: [
        { kind: "strong", text: "“Which company runs the AI model, and where does our data go when it’s analysed?”", rapport: 5, set: ["objective"],
          fact: "InsightHub sends data to a third-party AI provider through an API. Rob can’t name the provider’s data location.",
          reply: [{ who: "rob", say: "We use a third-party model through an API. I’d need to check exactly where it processes.", mood: "hesitant" }] },
        { kind: "adequate", text: "“How long does analysis take?”", rapport: 3,
          reply: [{ who: "rob", say: "Overnight for a full year of complaints.", mood: "open" }],
          coach: "Ask whose AI it is." },
        { kind: "weak", text: "“Can we build dashboards?”",
          reply: [{ who: "rob", say: "Unlimited.", mood: "open" }],
          coach: "A feature question." },
        { kind: "counter", text: "“You’re just a wrapper around someone else’s AI.”", rapport: -15,
          reply: [{ who: "rob", say: "We add a lot of value.", mood: "defensive" }],
          coach: "Ask the question without the label." }
      ],
      next: "demo"
    },
    demo: {
      type: "talk", phase: "walkthrough", dim: "evidence",
      lines: [
        { who: "rob", say: "Complaints flow in nightly. The AI tags themes and sentiment.", mood: "open" },
        { who: "rob", say: "Our provider may change models as better ones come out.", mood: "neutral",
          note: { id: "change", kind: "clue", label: "Provider and models can change without notice" } },
        { who: "amy", say: "Fraud-case notes are in the same feed. They explain why accounts were blocked.", mood: "neutral",
          note: { id: "notes", kind: "clue", label: "Fraud-case notes, describing your controls, go to an unknown provider" } }
      ],
      prompt: "What do you ask?",
      hints: { evidence: "A contract with InsightHub doesn’t bind its provider unless the terms flow down." },
      choices: [
        { kind: "strong", text: "“Is the AI provider named in your subprocessor list, does it keep or train on our data, and would you tell us if it changed?”", set: ["clue"],
          fact: "The provider isn’t on the subprocessor list, its retention terms aren’t passed down, and there’s no duty to notify changes.",
          reply: [{ who: "rob", say: "It’s… not on the list yet. Their standard API terms apply. And no, there’s no notice clause.", mood: "hesitant" }] },
        { kind: "adequate", text: "“Is our data encrypted?”", set: ["assurance"],
          reply: [{ who: "rob", say: "In transit and at rest.", mood: "open" }],
          coach: "Encryption doesn’t tell you which company receives it, or what they can do with it." },
        { kind: "weak", text: "“Which languages does it handle?”",
          reply: [{ who: "rob", say: "Most major ones.", mood: "open" }],
          coach: "Off the risk." }
      ],
      next: "sowhat"
    },
    sowhat: {
      type: "talk", phase: "probe", dim: "conseq", lines: [],
      prompt: "What do you ask next?",
      hints: { sowhat: "What could someone learn from a year of fraud-case notes?" },
      choices: [
        { kind: "strong", text: "“If a year of fraud-case notes leaked from an unknown provider, what could a fraudster learn?”", set: ["sized"],
          fact: "The notes describe detection rules, thresholds and account-block reasons: a guide to avoiding detection.",
          reply: [{ who: "amy", say: "Our thresholds, why we block accounts, what triggers a review. A playbook, basically.", mood: "hesitant" }] },
        { kind: "adequate", text: "“How many customers’ data is involved?”",
          reply: [{ who: "amy", say: "About 400,000 a year.", mood: "neutral" }],
          coach: "Large. Add what the fraud notes would reveal." },
        { kind: "weak", text: "“What’s the contract length?”",
          reply: [{ who: "rob", say: "Two years.", mood: "neutral" }],
          coach: "Off the risk." }
      ],
      next: "evidence"
    },
    evidence: {
      type: "evidence", phase: "evidence", dim: "evidence", prompt: "Ask for two pieces of evidence before you decide.", pick: 2,
      items: [
        { id: "subs", quality: "strong", label: "Subprocessor list and data-flow diagram", doc: ["Listed: cloud host, email provider", "AI model provider: not listed", "Data-flow diagram: not available"], set: ["clue"] },
        { id: "terms", quality: "strong", label: "The AI provider’s API terms that apply", doc: ["Retention: up to 30 days for abuse monitoring", "Processing region: not guaranteed", "Notice of model changes: none"], set: ["clue"] },
        { id: "soc2", quality: "adequate", label: "InsightHub SOC 2 report", doc: ["InsightHub controls: covered", "Subservice organisations: excluded (carve-out)"] },
        { id: "logos", quality: "weak", label: "Customer logos", doc: ["“Trusted by leading brands”"] }
      ],
      next: "decision"
    },
    decision: {
      type: "decision", phase: "decision", prompt: "Time to decide. What’s your call on InsightHub?",
      conditions: [
        { id: "name", role: "right", text: "AI provider named as a subprocessor, with a data-flow diagram" },
        { id: "flow", role: "right", text: "No-training and retention terms flow down to the AI provider" },
        { id: "notice", role: "right", text: "Contractual notice before changing AI provider or model" },
        { id: "exclude", role: "right", text: "Fraud-case notes and account numbers removed before data is sent" },
        { id: "region", role: "right", text: "Processing region confirmed and fixed" },
        { id: "nodata", role: "over", text: "Send no customer data at all", why: "That removes the tool’s purpose. Removing fraud notes and identifiers handles the main risk." },
        { id: "dash", role: "nice", text: "Agree dashboard access roles" }
      ],
      weights: { name: 0.2, flow: 0.25, notice: 0.15, exclude: 0.25, region: 0.15 }
    }
  },
  endings: [
    { when: { decision: ["reject"] }, ending: "over" },
    { when: { condsAny: ["nodata"] }, ending: "over" },
    { when: { decision: ["conditions", "escalate"], condsAll: ["exclude", "flow"] }, ending: "caught" },
    { when: { decision: ["conditions", "escalate"], condsAny: ["exclude", "flow", "name", "notice"] }, ending: "partial" },
    { when: {}, ending: "missed" }
  ],
  outcomes: {
    caught: { kind: "right", title: "Caught at intake", jump: "Eight months later", result: "Exposure contained", panels: [
      "InsightHub’s AI provider suffers a breach of retained API data.",
      "Your data held no fraud-case notes or account numbers.",
      "The terms you required limited retention, so little was exposed.",
      "You learn of it through the notice clause, not the news."] },
    partial: { kind: "missed", title: "Partly exposed", jump: "Eight months later", result: "Customer data exposed", panels: [
      "The AI provider suffers a breach of retained data.",
      "Some of your conditions helped, but not all gaps were closed.",
      "Customer complaints with account details are exposed.",
      "You learn about it from the news."] },
    missed: { kind: "missed", title: "Found after the damage", jump: "Eight months later", result: "Fraud playbook and customer data exposed", panels: [
      "An AI provider you’d never heard of has a breach.",
      "A year of complaints, account numbers and fraud-case notes is exposed.",
      "Fraud attempts start targeting your exact thresholds.",
      "Regulators ask why the provider wasn’t on your vendor list."] },
    over: { kind: "over", title: "Over-controlled", jump: "Three months later", result: "Tool unused, data spread anyway", panels: [
      "With no customer data allowed, InsightHub has nothing to analyse.",
      "Amy’s team starts pasting complaints into a public chatbot.",
      "Fraud notes go with them.",
      "There are no terms at all with that provider."] }
  },
  turningPoints: [
    { when: { flags: ["assurance"], notFlags: ["clue"] }, text: "You asked about encryption, not about which company received the data." },
    { when: { decision: ["conditions", "escalate"], condsNone: ["exclude"] }, on: ["missed", "partial"], text: "Fraud-case notes and account numbers still went to the AI provider." },
    { when: { decision: ["conditions", "escalate"], condsNone: ["flow"] }, on: ["missed", "partial"], text: "Your terms with InsightHub didn’t bind its AI provider." },
    { when: { decision: ["approve"] }, text: "You approved with no conditions." },
    { when: { condsAny: ["nodata"] }, text: "Banning data pushed staff to a public chatbot." },
    { when: { decision: ["reject"] }, text: "Rejecting it pushed staff to a public chatbot." }
  ],
  debrief: {
    observation: {
      condition: "Complaints, account numbers and fraud-case notes were exposed in a breach at an AI provider used by a vendor but never disclosed as a subprocessor.",
      criteria: "Vendors must disclose subprocessors handling your data, and contract terms must flow down to them.",
      cause: "Approval accepted “leading AI models” without naming the provider, flowing down terms, or excluding fraud-case notes from the data sent.",
      effect: "Customer data exposed, fraud controls revealed, and regulatory questions.",
      rec: "Name AI providers as subprocessors, flow down no-training and retention terms, require notice of changes, remove fraud notes and identifiers, and fix the region."
    },
    writeUp: { options: [
      { text: "The AI provider wasn’t named, terms didn’t flow down, and fraud-case notes were sent to it.", right: true },
      { text: "The AI provider had weak security." },
      { text: "InsightHub was breached." }],
      why: "InsightHub wasn’t breached, and the provider’s security is outside your control. The gap was not knowing who had your data, or limiting what they got." },
    soWhat: ["“Leading AI models” hides a fourth party", "Your terms don’t reach it", "Fraud-case notes go with the data", "The provider is breached", "Your fraud playbook is public"],
    ideal: [
      "Open by asking which company runs the model and where the data goes.",
      "Ask whether the provider is a listed subprocessor, keeps or trains on data, and whether changes are notified.",
      "Size it: fraud notes are a guide to beating your controls.",
      "Ask for the subprocessor list and the provider’s terms.",
      "Approve with conditions: name the provider, flow down terms, notice of changes, remove fraud notes and identifiers, fix the region."
    ],
    takeaway: "Many AI products are built on someone else’s model. Find the fourth party, and make sure your terms, and your data limits, reach it.",
    term: "Fourth-party (subprocessor) risk"
  }
});
