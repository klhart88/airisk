/* Simulator scenario #13 — "Learning the model" (AI small-business lending decisions).
   Type: risk present · Level: Advanced. Company and vendor names are fictional. */
(window.SIM_SCENARIOS = window.SIM_SCENARIOS || []).push({
  id: "s13", num: 13, title: "Learning the model", subtitle: "AI that decides small-business loans in minutes",
  type: "risk", area: "decisions", level: "Advanced",
  tags: { bok: ["IV.A", "IV.C"], concerns: ["C5", "C6"], units: ["m11a", "m12", "m14a"] },
  cast: [
    { id: "rachel", name: "Rachel", role: "Head of Small Business Lending", tone: "c2" },
    { id: "sunil", name: "Sunil", role: "Chief data scientist, LendRight", tone: "c1" }
  ],
  intro: "Lending wants LendRight to approve small-business loans up to $75,000 in minutes. Rachel is targeting 3,000 loans in the first year. You have 30 minutes.",
  nodes: {
    brief: {
      type: "brief", phase: "brief", title: "Intake request #2380",
      fields: [
        ["Tool", "LendRight: AI credit and fraud decisions for small-business loans"],
        ["Requested by", "Rachel, Head of Small Business Lending"],
        ["Business case", "3,000 loans in year one; decisions in 5 minutes instead of 5 days"],
        ["Vendor claim", "“Our model learns from every application.”"],
        ["Decision", "Loans up to $75,000 approved and funded automatically"],
        ["Fairness", "Model reviewed for fair-lending compliance by the vendor"]
      ],
      prompt: "Before the interview, flag anything you want to dig into. Pick up to three.", pick: 3,
      items: [
        { id: "learns", text: "“Learns from every application”", good: true, why: "Fraudsters learn too. Who watches how the model changes, and how it performs over time?" },
        { id: "auto", text: "Loans funded automatically up to $75,000", good: true, why: "No person looks at an approved loan before money moves." },
        { id: "fair", text: "Fair-lending review by the vendor", herring: true, why: "Essential, but it belongs to Compliance and Legal. Route it." },
        { id: "volume", text: "3,000 loans in year one", why: "The business case." }
      ],
      next: "opening"
    },
    opening: {
      type: "talk", phase: "opening", dim: "risk",
      lines: [{ who: "rachel", say: "Small businesses can’t wait a week for a decision. Our competitors decide in minutes.", mood: "open" }],
      prompt: "How do you open?",
      hints: { scenario: "Fraud rings submit many applications, see which pass, and adjust. What would show that?", objective: "What does the model see about other applications, and who watches its performance after launch?" },
      choices: [
        { kind: "strong", text: "“Does the model look across applications, for shared phones, addresses or devices, or only at each one alone?”", rapport: 5, set: ["objective"],
          fact: "Each application is scored on its own. There are no checks across applications for shared details.",
          reply: [{ who: "sunil", say: "Each application is scored on its own merits. We don’t link applications to each other.", mood: "neutral" }] },
        { kind: "adequate", text: "“How fast are decisions?”", rapport: 3,
          reply: [{ who: "rachel", say: "Under five minutes for 70% of applications.", mood: "open" }],
          coach: "The value. Ask what the model can and can’t see." },
        { kind: "weak", text: "“Which credit bureaus does it use?”",
          reply: [{ who: "sunil", say: "All three.", mood: "open" }],
          coach: "A data-source question, not the fraud gap." },
        { kind: "counter", text: "“Automated lending always attracts fraud rings.”", rapport: -15,
          reply: [{ who: "sunil", say: "Our fraud rates are below industry average.", mood: "defensive" }],
          coach: "Ask what would detect a ring." }
      ],
      next: "demo"
    },
    demo: {
      type: "talk", phase: "walkthrough", dim: "evidence",
      lines: [
        { who: "sunil", say: "An application arrives. Bank data, credit file, business records. Approved for $60,000 in four minutes.", mood: "open" },
        { who: "sunil", say: "The model retrains monthly on new outcomes.", mood: "neutral",
          note: { id: "retrain", kind: "clue", label: "Retrains monthly. Who checks performance after each change?" } },
        { who: "rachel", say: "Fraud losses usually show up as early defaults, six to nine months in.", mood: "neutral",
          note: { id: "lag", kind: "clue", label: "Fraud shows up 6–9 months later as early default" } },
        { who: "sunil", say: "Our fair-lending testing is done every quarter.", mood: "neutral",
          note: { id: "fair", kind: "herring", label: "Fair-lending testing (route to Compliance)" } }
      ],
      prompt: "What do you ask?",
      hints: { notice: "If losses appear 6–9 months after funding, what would warn you sooner?", evidence: "Ask for results on cases where several applications shared details." },
      choices: [
        { kind: "strong", text: "“If a ring sent 50 applications from shell companies sharing phones and devices, what would flag it, and how soon?”", set: ["clue"],
          fact: "Nothing would flag the link. Each application is scored alone, and fraud shows up only as defaults months later; no one owns drift monitoring.",
          reply: [{ who: "sunil", say: "Individually, each might look fine. We’d see it in default rates… months later. Monitoring after launch is usually the client’s job.", mood: "hesitant" }] },
        { kind: "adequate", text: "“How accurate is the model?”", set: ["assurance"],
          reply: [{ who: "sunil", say: "Gini of 0.71 on credit risk.", mood: "open" }],
          coach: "That’s credit accuracy on honest applicants. A ring that learns the model is a different problem." },
        { kind: "weak", text: "“Can applicants upload documents on mobile?”",
          reply: [{ who: "sunil", say: "Yes.", mood: "open" }],
          coach: "A feature question." }
      ],
      next: "sowhat"
    },
    sowhat: {
      type: "talk", phase: "probe", dim: "conseq", lines: [],
      prompt: "What do you ask next?",
      hints: { sowhat: "How much could be funded before the first default shows up?" },
      choices: [
        { kind: "strong", text: "“How much could a ring be funded before the first defaults appear?”", set: ["sized"],
          fact: "At $60,000 a loan and six to nine months before defaults, a ring of 50 applications could take about $3M before anything shows.",
          reply: [{ who: "rachel", say: "Fifty loans at sixty thousand is three million, and we wouldn’t see it for six months.", mood: "hesitant" }] },
        { kind: "adequate", text: "“What’s our current fraud loss rate?”",
          reply: [{ who: "rachel", say: "Low, but we review every application by hand today.", mood: "neutral" }],
          coach: "That’s the point: the manual review is going away. Size what slips through." },
        { kind: "weak", text: "“What are the interest rates?”",
          reply: [{ who: "rachel", say: "Prime plus four to nine.", mood: "neutral" }],
          coach: "Off the risk." }
      ],
      next: "evidence"
    },
    evidence: {
      type: "evidence", phase: "evidence", dim: "evidence", prompt: "Ask for two pieces of evidence before you decide.", pick: 2,
      items: [
        { id: "links", quality: "strong", label: "Pilot applications that shared phones, addresses or devices", doc: ["Applications sharing a device with another: 37", "Approved: 29", "Business registered in the last 90 days: 31 of them"], set: ["clue"] },
        { id: "monitor", quality: "strong", label: "Model monitoring plan after launch", doc: ["Performance metrics: defined", "Owner at the bank: not assigned", "Review after monthly retraining: none"], set: ["clue"] },
        { id: "gini", quality: "adequate", label: "Model validation report", doc: ["Credit discrimination (Gini): 0.71", "Fraud-ring testing: not covered"] },
        { id: "brochure", quality: "weak", label: "Market share report", doc: ["“Top 3 in small-business AI lending”"] }
      ],
      next: "decision"
    },
    decision: {
      type: "decision", phase: "decision", prompt: "Time to decide. What’s your call on LendRight?",
      conditions: [
        { id: "velocity", role: "right", text: "Checks across applications: shared phones, devices, addresses and new businesses" },
        { id: "monitor", role: "right", text: "A named owner, monthly performance and drift review, and review after each retraining" },
        { id: "early", role: "right", text: "Early-warning measures: first-payment defaults and unusual drawdowns" },
        { id: "limit", role: "right", text: "Lower automatic limits for businesses registered in the last year" },
        { id: "validate", role: "right", text: "Test the cross-application checks with seeded cases before go-live" },
        { id: "manual", role: "over", text: "A person reviews every loan before funding", why: "That brings back the five-day wait. Cross-application checks target the real risk." },
        { id: "fair", role: "offscope", text: "Run your own fair-lending test before approval", why: "Important, but a Compliance question. Route it." }
      ],
      weights: { velocity: 0.3, monitor: 0.25, early: 0.15, limit: 0.15, validate: 0.15 }
    }
  },
  decisionRights: {
    escalate: "optional",
    note: "Either was reasonable. A credit model with fraud exposure in the millions often goes through the model-risk committee anyway; with the right conditions, the fraud controls are within your authority.",
    escalatePanel: "The model-risk committee reviews it two weeks later and adds your monitoring conditions to its own."
  },
  endings: [
    { when: { decision: ["reject"] }, ending: "over" },
    { when: { condsAny: ["manual"] }, ending: "over" },
    { when: { decision: ["conditions", "escalate"], condsAll: ["velocity", "monitor"] }, ending: "caught" },
    { when: { decision: ["conditions", "escalate"], condsAny: ["velocity", "monitor", "early"] }, ending: "partial" },
    { when: {}, ending: "missed" }
  ],
  outcomes: {
    caught: { kind: "right", title: "Caught at intake", jump: "Four months later", result: "Ring stopped after three loans", panels: [
      "A fraud ring registers shell companies and starts applying.",
      "By the fourth application, the shared-device check links them.",
      "The monthly review shows unusual approvals for new businesses.",
      "Three loans are lost; 47 more applications are declined."] },
    partial: { kind: "missed", title: "Caught months later", jump: "Eight months later", result: "About $1.2M lost", panels: [
      "A ring probes the model with small applications, learns what passes, then scales up.",
      "Some of your controls slow it, but the links between applications go unseen.",
      "Early defaults reveal it: about 20 loans, $1.2M.",
      "The model-risk team asks who owned monitoring."] },
    missed: { kind: "missed", title: "Found after the loss", jump: "Nine months later", result: "About $3.1M lost", panels: [
      "A fraud ring learns which applications pass.",
      "Fifty-two shell companies are funded, about $3.1M.",
      "Defaults start in month six; by month nine the pattern is obvious.",
      "Nobody had been reviewing the model since launch."] },
    over: { kind: "over", title: "Over-controlled", jump: "Three months later", result: "Program stalls", panels: [
      "Every loan waits for a person, so decisions take days again.",
      "Volume is a fraction of plan.",
      "Leadership launches a second, “light” product with automatic approvals.",
      "The light product has no fraud review at all."] }
  },
  turningPoints: [
    { when: { flags: ["assurance"], notFlags: ["clue"] }, text: "You asked about credit accuracy. A ring that learns the model needs checks across applications." },
    { when: { decision: ["conditions", "escalate"], condsNone: ["velocity"] }, on: ["missed", "partial"], text: "Nothing linked applications that shared phones, devices or addresses." },
    { when: { decision: ["conditions", "escalate"], condsNone: ["monitor"] }, on: ["missed", "partial"], text: "Nobody owned performance monitoring after launch, even though the model retrains monthly." },
    { when: { decision: ["approve"] }, text: "You approved with no conditions." },
    { when: { condsAny: ["manual"] }, text: "Manual review of every loan led to a second product with no controls." },
    { when: { decision: ["reject"] }, text: "Rejecting it led to a “light” product with no fraud review." }
  ],
  debrief: {
    observation: {
      condition: "A fraud ring obtained about $3.1M in automated small-business loans through 52 shell companies.",
      criteria: "Automated credit decisions must include fraud controls and ongoing model performance monitoring with a named owner.",
      cause: "Approval accepted a model that scored each application alone, with no checks across applications, and no one owned monitoring after monthly retraining.",
      effect: "About $3.1M in losses, discovered only through defaults months later.",
      rec: "Add cross-application checks, assign a monitoring owner with monthly and post-retraining reviews, add early-warning measures, and test with seeded cases."
    },
    writeUp: { options: [
      { text: "Applications were scored alone with no cross-application checks, and nobody owned monitoring after launch.", right: true },
      { text: "The credit model wasn’t accurate enough." },
      { text: "The fraud ring used fake documents." }],
      why: "Credit accuracy was fine for honest applicants, and fake documents are the method. The gap was what the model couldn’t see and that nobody watched it." },
    soWhat: ["Each application scored alone", "A ring learns what passes", "No checks link shared details", "Losses hide until defaults months later", "About $3.1M lost before anyone looks"],
    ideal: [
      "Open by asking whether the model looks across applications.",
      "Ask what would flag a ring of linked shell companies, and how soon.",
      "Size it: about $3M could be funded before the first default.",
      "Ask for linked pilot applications and the monitoring plan.",
      "Approve with conditions: cross-application checks, a monitoring owner, early warnings, lower limits for new businesses and seeded testing."
    ],
    takeaway: "Models that learn are probed by people who learn too. Check what the model can see across cases, and make sure someone owns its performance after launch.",
    term: "Model drift and adversarial probing"
  }
});
