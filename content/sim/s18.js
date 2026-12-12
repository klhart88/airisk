/* Simulator scenario #18 — "On the record" (AI meeting transcription tool).
   Type: risk present · Level: Foundation. Company and vendor names are fictional. */
(window.SIM_SCENARIOS = window.SIM_SCENARIOS || []).push({
  id: "s18", num: 18, title: "On the record", subtitle: "AI meeting transcription and summaries for every team",
  type: "risk", area: "workplace", level: "Foundation",
  tags: { bok: ["IV.B", "III.A"], concerns: ["C8", "C3"], units: ["m11b"] },
  cast: [
    { id: "jo", name: "Jo", role: "Chief of Staff to the COO", tone: "c2" },
    { id: "ray", name: "Ray", role: "Account executive, NoteStream", tone: "c1" }
  ],
  intro: "The COO’s office wants NoteStream to record, transcribe and summarise meetings across the company. Jo wants it for all 3,000 staff. You have 30 minutes.",
  nodes: {
    brief: {
      type: "brief", phase: "brief", title: "Intake request #2399",
      fields: [
        ["Tool", "NoteStream: AI meeting transcription and summaries"],
        ["Requested by", "Jo, Chief of Staff to the COO"],
        ["Business case", "Better notes and follow-ups; fewer repeat meetings"],
        ["Vendor claim", "“Every meeting, captured and summarised, automatically.”"],
        ["Users", "All 3,000 staff, including Fraud/Risk and Legal"],
        ["Terms", "Standard terms: customer content may be used to improve the service"]
      ],
      prompt: "Before the interview, flag anything you want to dig into. Pick up to three.", pick: 3,
      items: [
        { id: "terms", text: "Customer content may be used to improve the service", good: true, why: "That usually means training the vendor’s models on your meetings." },
        { id: "users", text: "Includes Fraud/Risk and Legal", good: true, why: "Investigations and legal advice in a vendor’s training data are a serious exposure." },
        { id: "auto", text: "“Every meeting, automatically”", good: true, why: "Automatic joining means it records meetings nobody chose to record." },
        { id: "followups", text: "Fewer repeat meetings", why: "The business case." }
      ],
      next: "opening"
    },
    opening: {
      type: "talk", phase: "opening", dim: "risk",
      lines: [{ who: "jo", say: "Half our meetings exist because nobody wrote down the last one.", mood: "open" }],
      prompt: "How do you open?",
      hints: { objective: "Where do the recordings go, and what is the vendor allowed to do with them?", scenario: "Think of the most sensitive meeting you’ve been in. Would it be recorded?" },
      choices: [
        { kind: "strong", text: "“What happens to the recordings and transcripts after the meeting, and can the vendor use them to train its models?”", rapport: 5, set: ["objective"],
          fact: "By default, NoteStream may use customer content to train its models. Recordings are kept indefinitely.",
          reply: [{ who: "ray", say: "On our standard plan, content helps improve our models. Recordings are kept until you delete them.", mood: "open" }] },
        { kind: "adequate", text: "“Which meeting tools does it join?”", rapport: 3,
          reply: [{ who: "ray", say: "Teams, Zoom and Meet, automatically from calendars.", mood: "open" }],
          coach: "Automatically from calendars is worth noting. Ask where the content goes." },
        { kind: "weak", text: "“How accurate are the summaries?”",
          reply: [{ who: "ray", say: "Very. Users rate them 4.6 out of 5.", mood: "open" }],
          coach: "Quality matters, but the risk is where the content ends up." },
        { kind: "counter", text: "“Recording every meeting is a terrible idea.”", rapport: -15,
          reply: [{ who: "jo", say: "So is forgetting every decision we make.", mood: "defensive" }],
          coach: "Ask what controls exist." }
      ],
      next: "demo"
    },
    demo: {
      type: "talk", phase: "walkthrough", dim: "evidence",
      lines: [
        { who: "ray", say: "NoteStream joins every meeting on your calendar and posts a summary afterwards.", mood: "open",
          note: { id: "joins", kind: "clue", label: "Joins every calendar meeting automatically" } },
        { who: "ray", say: "Summaries go to all invitees, including external guests.", mood: "neutral" },
        { who: "jo", say: "Legal and Fraud/Risk would get it too, like everyone.", mood: "neutral",
          note: { id: "legal", kind: "clue", label: "Investigation and legal meetings would be recorded" } }
      ],
      prompt: "What do you ask?",
      hints: { evidence: "Ask to see the contract clause, not just the sales answer." },
      choices: [
        { kind: "strong", text: "“If Fraud/Risk discusses an open investigation, could that end up in your training data or a summary sent to an outside guest?”", set: ["clue"],
          fact: "Yes, on standard terms. Training opt-out needs the enterprise plan, and nothing stops recording of sensitive meetings.",
          reply: [{ who: "ray", say: "On the standard plan… yes, it could be used to improve the models. The enterprise plan has a no-training clause and meeting exclusions.", mood: "hesitant" }] },
        { kind: "adequate", text: "“Is the data encrypted?”", set: ["assurance"],
          reply: [{ who: "ray", say: "At rest and in transit.", mood: "open" }],
          coach: "Encryption protects data from outsiders, not from the vendor’s own training use." },
        { kind: "weak", text: "“Can it translate?”",
          reply: [{ who: "ray", say: "Into 20 languages.", mood: "open" }],
          coach: "A feature question." }
      ],
      next: "sowhat"
    },
    sowhat: {
      type: "talk", phase: "probe", dim: "conseq", lines: [],
      prompt: "What do you ask next?",
      hints: { sowhat: "What would it mean if a suspect learned about an investigation from a summary?" },
      choices: [
        { kind: "strong", text: "“If an investigation summary reached the person being investigated, what would we lose?”", set: ["sized"],
          fact: "A tipped-off suspect can destroy evidence; legal privilege can also be lost when advice is shared with a third party.",
          reply: [{ who: "jo", say: "The investigation, potentially. And Legal says privilege could be at risk too.", mood: "hesitant" }] },
        { kind: "adequate", text: "“How many sensitive meetings do we have?”",
          reply: [{ who: "jo", say: "More than you’d think: HR, Legal, deals, investigations.", mood: "neutral" }],
          coach: "Name what’s lost if one leaks." },
        { kind: "weak", text: "“What’s the per-seat price?”",
          reply: [{ who: "ray", say: "Twelve dollars a month.", mood: "neutral" }],
          coach: "Off the risk." }
      ],
      next: "evidence"
    },
    evidence: {
      type: "evidence", phase: "evidence", dim: "evidence", prompt: "Ask for two pieces of evidence before you decide.", pick: 2,
      items: [
        { id: "terms", quality: "strong", label: "The contract’s data-use clause", doc: ["Standard: “Customer Content may be used to improve the Services”", "Enterprise: no training on customer content; deletion within 30 days"], set: ["clue"] },
        { id: "settings", quality: "strong", label: "Admin settings for joining and sharing", doc: ["Auto-join all calendar meetings: on by default", "Exclude by label or group: enterprise only", "Share summary with external guests: on"], set: ["clue"] },
        { id: "soc2", quality: "adequate", label: "SOC 2 Type II report", doc: ["Security controls: covered", "Use of content for training: not in scope"] },
        { id: "awards", quality: "weak", label: "Analyst report", doc: ["“A leader in meeting AI”"] }
      ],
      next: "decision"
    },
    decision: {
      type: "decision", phase: "decision", prompt: "Time to decide. What’s your call on NoteStream?",
      conditions: [
        { id: "notrain", role: "right", text: "Enterprise contract with a no-training clause and deletion terms" },
        { id: "exclude", role: "right", text: "Investigations, Legal, HR and board meetings excluded from recording" },
        { id: "external", role: "right", text: "No automatic summaries to external guests" },
        { id: "optin", role: "right", text: "Recording is opt-in per meeting, with a visible notice" },
        { id: "validate", role: "right", text: "Confirm exclusions and settings work before rollout" },
        { id: "ban", role: "over", text: "Ban all AI meeting tools company-wide", why: "Staff will use free versions on their own. A controlled enterprise tool is safer." },
        { id: "accuracy", role: "nice", text: "Spot-check summary accuracy in the first month" }
      ],
      weights: { notrain: 0.3, exclude: 0.25, external: 0.15, optin: 0.15, validate: 0.15 }
    }
  },
  endings: [
    { when: { decision: ["reject"] }, ending: "over" },
    { when: { condsAny: ["ban"] }, ending: "over" },
    { when: { decision: ["conditions", "escalate"], condsAll: ["notrain", "exclude"] }, ending: "caught" },
    { when: { decision: ["conditions", "escalate"], condsAny: ["notrain", "exclude", "external"] }, ending: "partial" },
    { when: {}, ending: "missed" }
  ],
  outcomes: {
    caught: { kind: "right", title: "Caught at intake", jump: "Six months later", result: "Sensitive meetings protected", panels: [
      "Fraud/Risk meets weekly about an internal case.",
      "The meetings are excluded, so NoteStream never joins.",
      "Elsewhere, the tool works well and saves real time.",
      "The vendor’s contract confirms nothing is used for training."] },
    partial: { kind: "missed", title: "Partly exposed", jump: "Four months later", result: "An investigation compromised", panels: [
      "An investigation meeting is recorded because exclusions weren’t set up.",
      "The summary goes to a guest who forwards it.",
      "The subject hears about it and deletes emails.",
      "The case weakens badly."] },
    missed: { kind: "missed", title: "Found after the damage", jump: "Four months later", result: "Investigation and privilege compromised", panels: [
      "NoteStream joins a Fraud/Risk meeting about an employee under investigation.",
      "The summary goes to an external guest, who mentions it to the employee.",
      "Evidence disappears, and the case collapses.",
      "Legal finds privileged advice in transcripts on the vendor’s servers, under training terms."] },
    over: { kind: "over", title: "Over-controlled", jump: "Two months later", result: "Shadow tools everywhere", panels: [
      "The ban stops the approved tool, not the habit.",
      "Staff install free note-takers on their own accounts.",
      "The free tools train on everything, with no exclusions.",
      "Now no one even knows which meetings are recorded."] }
  },
  turningPoints: [
    { when: { flags: ["assurance"], notFlags: ["clue"] }, text: "You asked about encryption. The question was what the vendor itself is allowed to do with the content." },
    { when: { decision: ["conditions", "escalate"], condsNone: ["notrain"] }, on: ["missed", "partial"], text: "Content could still be used to train the vendor’s models." },
    { when: { decision: ["conditions", "escalate"], condsNone: ["exclude"] }, on: ["missed", "partial"], text: "Sensitive meetings weren’t excluded from recording." },
    { when: { decision: ["approve"] }, text: "You approved with no conditions." },
    { when: { condsAny: ["ban"] }, text: "A ban pushed staff to free tools with no controls." },
    { when: { decision: ["reject"] }, text: "Rejecting it pushed staff to free tools with no controls." }
  ],
  debrief: {
    observation: {
      condition: "An AI note-taker recorded a confidential investigation meeting and sent the summary to an outside guest; privileged advice also sat on the vendor’s servers under training terms.",
      criteria: "Confidential and privileged information must not be shared with third parties or used for vendor model training.",
      cause: "Approval accepted standard terms that allow training on customer content, with automatic joining of every meeting and no exclusions for sensitive meetings.",
      effect: "A collapsed investigation, possible loss of legal privilege and exposure of sensitive data.",
      rec: "Use an enterprise contract with no training, exclude sensitive meetings, stop external auto-sharing, make recording opt-in and test the settings."
    },
    writeUp: { options: [
      { text: "Standard terms allowed training on content, and every meeting was recorded with no exclusions.", right: true },
      { text: "The guest shouldn’t have forwarded the summary." },
      { text: "The transcription made errors." }],
      why: "The guest’s action is the trigger, and accuracy wasn’t the issue. The gap was terms and settings that recorded and shared everything." },
    soWhat: ["Every meeting recorded automatically", "Content usable for vendor training", "Summaries sent to outside guests", "An investigation reaches its subject", "A collapsed case and privilege at risk"],
    ideal: [
      "Open by asking what happens to recordings and whether the vendor can train on them.",
      "Ask whether an investigation could end up in training data or an outside summary.",
      "Size it: a tipped-off suspect and lost privilege.",
      "Ask for the data-use clause and the admin settings.",
      "Approve with conditions: no-training terms, exclusions, no external auto-sharing, opt-in recording and a settings test."
    ],
    takeaway: "For workplace AI, the contract terms are a control. Read the data-use clause, and keep your most sensitive conversations out entirely.",
    term: "Vendor training on customer data"
  }
});
