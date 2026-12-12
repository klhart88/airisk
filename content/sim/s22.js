/* Simulator scenario #22 — "New in this release" (approved CRM vendor switches on AI agent features).
   Type: risk present · Level: Intermediate · Re-assessment. Company and vendor names are fictional. */
(window.SIM_SCENARIOS = window.SIM_SCENARIOS || []).push({
  id: "s22", num: 22, title: "New in this release", subtitle: "Your approved CRM adds AI agents that can update customer records",
  type: "risk", area: "lifecycle", situation: "reassess", level: "Intermediate",
  tags: { bok: ["IV.C"], concerns: ["C5", "C6", "C7"], units: ["m14a", "m14b"] },
  cast: [
    { id: "gina", name: "Gina", role: "CRM Product Owner", tone: "c2" },
    { id: "hal", name: "Hal", role: "Customer success manager, CloudCRM", tone: "c1" }
  ],
  intro: "CloudCRM was approved four years ago as a database. Its latest release adds AI agents that can update customer records in bulk. Gina wants to switch them on. Someone flagged it to you from the release notes. You have 30 minutes.",
  nodes: {
    brief: {
      type: "brief", phase: "brief", title: "Re-assessment: CloudCRM release 24.3",
      fields: [
        ["Tool", "CloudCRM (approved 2022), new AI agent features"],
        ["Raised by", "Release notes spotted by IT; Gina wants to enable them"],
        ["What changed", "AI agents can update customer contact details in bulk from emails and calls"],
        ["Original approval", "Database for sales and service; no automation on contact details"],
        ["Default", "Agent features switched on for all admins"],
        ["Users", "450 service staff"]
      ],
      prompt: "Before the interview, flag anything you want to dig into. Pick up to three.", pick: 3,
      items: [
        { id: "contact", text: "Agents update contact details in bulk", good: true, why: "Changing a customer’s email or phone is the first step of account takeover." },
        { id: "original", text: "Original approval had no automation on contact details", good: true, why: "The tool you approved isn’t the tool you have now." },
        { id: "default", text: "Switched on by default for admins", good: true, why: "It may already be live." },
        { id: "users", text: "450 service staff", why: "Context." }
      ],
      next: "opening"
    },
    opening: {
      type: "talk", phase: "opening", dim: "risk",
      lines: [{ who: "gina", say: "It’s the same CRM we’ve had for years. This is just a new feature.", mood: "open" }],
      prompt: "How do you open?",
      hints: { objective: "Compare what was approved with what the tool can do now.", notice: "Is it already on? Who would know?" },
      choices: [
        { kind: "strong", text: "“What can the agents do that the CRM couldn’t when we approved it, and are they already switched on?”", rapport: 5, set: ["objective"],
          fact: "The agents can change customer emails and phones in bulk from inbound messages. They were switched on for admins at release, two weeks ago.",
          reply: [{ who: "hal", say: "They read emails and call notes and update contact details, in bulk if needed. They went live for admins with the release two weeks ago.", mood: "neutral" }] },
        { kind: "adequate", text: "“What else is in the release?”", rapport: 3,
          reply: [{ who: "hal", say: "Reports, dashboards and the agents.", mood: "open" }],
          coach: "Focus on what changed for risk: the agents." },
        { kind: "weak", text: "“Has the price changed?”",
          reply: [{ who: "hal", say: "Agents are free this year.", mood: "open" }],
          coach: "Off the risk." },
        { kind: "counter", text: "“Why did nobody tell us about this?”", rapport: -15,
          reply: [{ who: "gina", say: "It was in the release notes.", mood: "defensive" }],
          coach: "The gap is real, but blame shuts the conversation down. Ask what changed." }
      ],
      next: "demo"
    },
    demo: {
      type: "talk", phase: "walkthrough", dim: "evidence",
      lines: [
        { who: "hal", say: "A customer emails: “I have a new phone number.” The agent updates the record.", mood: "open" },
        { who: "hal", say: "It matches the email to the customer by name.", mood: "neutral",
          note: { id: "match", kind: "clue", label: "Matches by name, not by a verified channel" } },
        { who: "gina", say: "The bank’s one-time codes go to whatever phone is on the CRM record.", mood: "neutral",
          note: { id: "otp", kind: "clue", label: "One-time codes go to the phone in the CRM" } }
      ],
      prompt: "What do you ask?",
      hints: { scenario: "Change the phone number, and the one-time codes go to the fraudster." },
      choices: [
        { kind: "strong", text: "“If a fraudster emails a customer’s new phone number, does the agent change it, and do our security codes then go to the fraudster?”", set: ["clue"],
          fact: "Yes. The agent updates the phone from any email that matches the customer’s name, and security codes go to that phone.",
          reply: [
            { who: "hal", say: "If the name matches… yes, it would update.", mood: "hesitant" },
            { who: "gina", say: "And the codes would go to the new phone.", mood: "hesitant" }
          ] },
        { kind: "adequate", text: "“Was the release security tested?”", set: ["assurance"],
          reply: [{ who: "hal", say: "Full penetration test, clean.", mood: "open" }],
          coach: "A pen test checks for hacking, not for a feature doing exactly what it’s designed to do for the wrong person." },
        { kind: "weak", text: "“Can agents draft replies too?”",
          reply: [{ who: "hal", say: "Next release.", mood: "open" }],
          coach: "Off the risk." }
      ],
      next: "sowhat"
    },
    sowhat: {
      type: "talk", phase: "probe", dim: "conseq", lines: [],
      prompt: "What do you ask next?",
      hints: { sowhat: "It may already be happening. How many changes has it made?" },
      choices: [
        { kind: "strong", text: "“How many contact changes have the agents made in the last two weeks, and has anyone checked them?”", set: ["sized"],
          fact: "The agents have made about 1,900 contact changes in two weeks; nobody has reviewed them.",
          reply: [{ who: "gina", say: "About nineteen hundred. Nobody’s looked at them.", mood: "hesitant" }] },
        { kind: "adequate", text: "“How would we switch the agents off?”",
          reply: [{ who: "hal", say: "One toggle for each permission.", mood: "open" }],
          coach: "Good to know. First, size what’s already happened." },
        { kind: "weak", text: "“What’s on the roadmap?”",
          reply: [{ who: "hal", say: "More agents.", mood: "open" }],
          coach: "Off the risk." }
      ],
      next: "evidence"
    },
    evidence: {
      type: "evidence", phase: "evidence", dim: "evidence", prompt: "Ask for two pieces of evidence before you decide.", pick: 2,
      items: [
        { id: "changes", quality: "strong", label: "Contact changes made by agents since the release", doc: ["1,912 changes", "Phone or email changed from a new sender address: 214", "Followed by a password reset within 48 hours: 11"], set: ["clue"] },
        { id: "contract", quality: "strong", label: "Your CloudCRM contract’s change terms", doc: ["Notice of new features: release notes only", "New AI features: on by default", "Right to opt out: yes, per feature"], set: ["clue"] },
        { id: "pen", quality: "adequate", label: "Release penetration test", doc: ["No critical vulnerabilities", "Business-logic misuse: not in scope"] },
        { id: "notes", quality: "weak", label: "Release notes", doc: ["“AI agents keep your data fresh.”"] }
      ],
      next: "decision"
    },
    decision: {
      type: "decision", phase: "decision", prompt: "What’s your call on the CloudCRM agents?",
      conditions: [
        { id: "pause", role: "right", text: "Switch off agent contact changes now, until controls are in place" },
        { id: "verify", role: "right", text: "Contact changes need confirmation through the existing verified channel" },
        { id: "lookback", role: "right", text: "Review the 1,900 changes already made, starting with those followed by resets" },
        { id: "notice", role: "right", text: "Contract clause: notice and opt-in for new AI features" },
        { id: "trigger", role: "right", text: "Release notes reviewed for AI features; changes trigger re-assessment" },
        { id: "remove", role: "over", text: "Replace CloudCRM", why: "The CRM itself is fine. The new feature needs controls." },
        { id: "reports", role: "nice", text: "Review the new dashboards’ access" }
      ],
      weights: { pause: 0.25, verify: 0.25, lookback: 0.2, notice: 0.15, trigger: 0.15 }
    }
  },
  endings: [
    { when: { decision: ["reject"] }, ending: "over" },
    { when: { condsAny: ["remove"] }, ending: "over" },
    { when: { decision: ["conditions", "escalate"], condsAll: ["verify", "lookback"] }, ending: "caught" },
    { when: { decision: ["conditions", "escalate"], condsAny: ["pause", "verify", "lookback"] }, ending: "partial" },
    { when: {}, ending: "missed" }
  ],
  outcomes: {
    caught: { kind: "right", title: "Caught in time", jump: "One month later", result: "Takeovers stopped, eleven accounts recovered", panels: [
      "The lookback finds 11 accounts where a fraudster changed the phone, then reset the password.",
      "Those accounts are locked and customers contacted.",
      "With verification on, new attempts fail.",
      "A notice clause now covers every new AI feature."] },
    partial: { kind: "missed", title: "Slowed, not cleaned up", jump: "Two months later", result: "About $340,000 lost", panels: [
      "Future changes are controlled, but nobody reviews what already happened.",
      "Fraudsters use accounts they had already taken over.",
      "About $340,000 leaves 11 accounts.",
      "The changes were sitting in the log the whole time."] },
    missed: { kind: "missed", title: "Found after the loss", jump: "Three months later", result: "About $1.1M lost", panels: [
      "Fraudsters learn the CRM updates phone numbers from email.",
      "Security codes go to their phones, and they reset passwords.",
      "About $1.1M leaves 37 accounts.",
      "The feature was never re-assessed; it arrived in a release."] },
    over: { kind: "over", title: "Over-controlled", jump: "Six months later", result: "Costly migration, risk unchanged", panels: [
      "A CRM replacement project starts.",
      "The agents stay on during the 18-month migration.",
      "Nothing verifies contact changes in the meantime.",
      "The new CRM has its own AI agents too."] }
  },
  turningPoints: [
    { when: { flags: ["assurance"], notFlags: ["clue"] }, text: "You asked about the pen test. The risk was the feature doing its job for the wrong person." },
    { when: { decision: ["conditions", "escalate"], condsNone: ["verify"] }, on: ["missed", "partial"], text: "Contact changes still didn’t need a verified channel." },
    { when: { decision: ["conditions", "escalate"], condsNone: ["lookback"] }, on: ["missed", "partial"], text: "Nobody reviewed the changes the agents had already made." },
    { when: { decision: ["approve"] }, text: "You approved the feature as it was." },
    { when: { condsAny: ["remove"] }, text: "Replacing the CRM left the agents running for 18 months." },
    { when: { decision: ["reject"] }, text: "Rejecting the feature on paper didn’t switch it off." }
  ],
  debrief: {
    lead: { right: "This is the finding that would have been written once the takeovers were discovered. Your re-assessment found it first." },
    observation: {
      condition: "AI agents added to an approved CRM changed customers’ phone numbers from fraudulent emails, enabling account takeovers and about $1.1M in losses.",
      criteria: "Material changes to approved applications, especially new AI capabilities, must trigger re-assessment; changes to contact details must be verified.",
      cause: "New AI features arrived switched on in a vendor release. Nobody re-assessed them, and the agents updated contact details from unverified emails.",
      effect: "About $1.1M lost across 37 accounts.",
      rec: "Pause agent contact changes, require verification through existing channels, review changes already made, and add contract notice and re-assessment triggers."
    },
    writeUp: { options: [
      { text: "New AI features arrived on by default in a release, nobody re-assessed them, and contact changes weren’t verified.", right: true },
      { text: "The vendor didn’t security-test the release." },
      { text: "Customers’ email accounts were hacked." }],
      why: "The release passed its security test, and some customer mailboxes will always be hacked. The gap was an unreviewed change to an approved tool." },
    soWhat: ["New AI features arrive in a release", "They’re on by default", "Agents change phone numbers from email", "Security codes go to fraudsters", "About $1.1M lost"],
    ideal: [
      "Open by comparing what was approved with what the tool can do now.",
      "Ask whether a fraudster’s email would change a phone number, and where codes then go.",
      "Size it: 1,900 changes already made, none reviewed.",
      "Ask for the changes made since release and the contract’s change terms.",
      "Pause the feature, require verification, review past changes, and add notice and re-assessment triggers."
    ],
    takeaway: "Approval is a snapshot. When a vendor adds AI to a tool you approved, re-assess it, and check what it has already done.",
    term: "Re-assessment triggers (vendor releases)"
  }
});
