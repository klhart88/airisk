/* Simulator scenario #37 — "The emergency path" (home-built access-request tool after its owner left).
   Type: risk present · Level: Foundation · Re-assessment. Names are fictional. */
(window.SIM_SCENARIOS = window.SIM_SCENARIOS || []).push({
  id: "s37", num: 37, title: "The emergency path", subtitle: "Home-built access-request tool whose original owner has left",
  type: "risk", area: "access", situation: "reassess", level: "Foundation",
  tags: { bok: ["IV.C"], concerns: ["C6", "C7"], units: ["m14a"] },
  cast: [
    { id: "mo", name: "Mo", role: "IT Service Manager (new owner)", tone: "c2" },
    { id: "beth", name: "Beth", role: "Developer", tone: "c1" }
  ],
  intro: "AccessDesk, a home-built tool for requesting system access, has a new owner after its creator left. IT wants to add an AI assistant to it. The change of owner triggered a re-assessment. You have 30 minutes.",
  nodes: {
    brief: {
      type: "brief", phase: "brief", title: "Re-assessment: AccessDesk",
      fields: [
        ["Tool", "AccessDesk, home-built access-request tool (in use since 2019)"],
        ["Raised by", "Change of owner, plus a planned AI assistant"],
        ["New owner", "Mo, IT Service Manager, owner for 3 weeks"],
        ["Documentation", "None beyond a 2019 approval email"],
        ["Planned change", "AI assistant suggests and submits access requests"],
        ["Volume", "About 1,500 access grants a month"]
      ],
      prompt: "Before the interview, flag anything you want to dig into. Pick up to three.", pick: 3,
      items: [
        { id: "nodocs", text: "No documentation beyond a 2019 email", good: true, why: "Nobody may know how it really works now, including any shortcuts." },
        { id: "newowner", text: "New owner for 3 weeks", good: true, why: "The person accountable didn’t build it and may not know its quirks." },
        { id: "ai", text: "AI assistant will submit requests", good: true, why: "Adding automation to something nobody fully understands multiplies any hidden gap." },
        { id: "volume", text: "1,500 grants a month", why: "Context." }
      ],
      next: "opening"
    },
    opening: {
      type: "talk", phase: "opening", dim: "risk",
      lines: [{ who: "mo", say: "I’ve inherited it. It seems to work. We just want to add the AI assistant.", mood: "open" }],
      prompt: "How do you open?",
      hints: { objective: "Before adding AI, ask how access is granted today, including any way around approval.", notice: "Is every grant approved? How would you know?" },
      choices: [
        { kind: "strong", text: "“Before the AI: is there any way to grant access without a manager’s approval today?”", rapport: 5, set: ["objective"],
          fact: "There’s an “emergency” path that grants access immediately without approval; Mo didn’t know about it until Beth mentioned it.",
          reply: [
            { who: "beth", say: "There’s an emergency path. It grants access immediately and skips approval.", mood: "neutral" },
            { who: "mo", say: "I didn’t know that existed.", mood: "hesitant" }
          ] },
        { kind: "adequate", text: "“What will the AI assistant do?”", rapport: 3,
          reply: [{ who: "beth", say: "Suggest the right access for a role and submit it.", mood: "open" }],
          coach: "Ask about the tool as it is before adding to it." },
        { kind: "weak", text: "“Which AI model will it use?”",
          reply: [{ who: "beth", say: "Our enterprise model.", mood: "open" }],
          coach: "Off the risk." },
        { kind: "counter", text: "“Undocumented tools are a liability.”", rapport: -15,
          reply: [{ who: "mo", say: "I didn’t write it. I’m trying to fix that.", mood: "defensive" }],
          coach: "Mo is on your side. Ask questions." }
      ],
      next: "demo"
    },
    demo: {
      type: "talk", phase: "walkthrough", dim: "evidence",
      lines: [
        { who: "beth", say: "The emergency path was for outages. You tick “emergency” and access is granted at once.", mood: "neutral",
          note: { id: "emergency", kind: "clue", label: "Emergency path grants access with no approval" } },
        { who: "beth", say: "A provisioning script uses it too, for new joiners.", mood: "neutral",
          note: { id: "script", kind: "clue", label: "An automation script uses the emergency path routinely" } }
      ],
      prompt: "What do you ask?",
      hints: { evidence: "How often is “emergency” actually used, and by whom?" },
      choices: [
        { kind: "strong", text: "“How often was the emergency path used last year, by whom, and is anything reviewed afterwards?”", set: ["clue"],
          fact: "About 300 uses last year, mostly by the provisioning script; nothing is reviewed after the fact.",
          reply: [{ who: "beth", say: "About 300 times, mostly the script. Nobody reviews them.", mood: "hesitant" }] },
        { kind: "adequate", text: "“Is the tool secure?”", set: ["assurance"],
          reply: [{ who: "beth", say: "It’s behind single sign-on.", mood: "open" }],
          coach: "Sign-on controls who uses it, not whether they can skip approval." },
        { kind: "weak", text: "“Can the AI explain access requests?”",
          reply: [{ who: "beth", say: "Yes.", mood: "open" }],
          coach: "Off the risk." }
      ],
      next: "sowhat"
    },
    sowhat: {
      type: "talk", phase: "probe", dim: "conseq", lines: [],
      prompt: "What do you ask next?",
      hints: { sowhat: "What kind of access can the emergency path grant?" },
      choices: [
        { kind: "strong", text: "“What can be granted through the emergency path, including access to payments or finance systems?”", set: ["sized"],
          fact: "Any role, including payment release and finance admin, can be granted through the emergency path.",
          reply: [{ who: "beth", say: "Any role. Payment release, finance admin, all of it.", mood: "hesitant" }] },
        { kind: "adequate", text: "“Has anyone abused it?”",
          reply: [{ who: "mo", say: "We wouldn’t know.", mood: "hesitant" }],
          coach: "Exactly. Size what could be granted." },
        { kind: "weak", text: "“When does the AI project start?”",
          reply: [{ who: "mo", say: "Next month.", mood: "open" }],
          coach: "Off the risk." }
      ],
      next: "evidence"
    },
    evidence: {
      type: "evidence", phase: "evidence", dim: "evidence", prompt: "Ask for two pieces of evidence before you decide.", pick: 2,
      items: [
        { id: "uses", quality: "strong", label: "Emergency-path grants in the last year", doc: ["Total: 301", "By the provisioning script: 268", "By people: 33, including 4 payment-release roles"], set: ["clue"] },
        { id: "code", quality: "strong", label: "Code review of the approval logic", doc: ["Emergency flag skips approval", "No review queue for emergency grants", "Script uses a shared admin account"], set: ["clue"] },
        { id: "sso", quality: "adequate", label: "Sign-on configuration", doc: ["Single sign-on enforced"] },
        { id: "email", quality: "weak", label: "2019 approval email", doc: ["“Looks good, go ahead”"] }
      ],
      next: "decision"
    },
    decision: {
      type: "decision", phase: "decision", prompt: "What’s your call on AccessDesk and the AI assistant?",
      conditions: [
        { id: "close", role: "right", text: "Emergency grants need approval within 24 hours or are removed automatically" },
        { id: "script", role: "right", text: "Provisioning script moved to a normal, approved route" },
        { id: "lookback", role: "right", text: "Review last year’s 33 human emergency grants, starting with payment roles" },
        { id: "docs", role: "right", text: "Document how the tool works before the AI is added" },
        { id: "aiapproval", role: "right", text: "AI can suggest and submit, never approve or use the emergency path" },
        { id: "noai", role: "over", text: "No AI assistant ever", why: "The assistant is fine with limits. The emergency path is the real gap." },
        { id: "rebuild", role: "over", text: "Rebuild the tool from scratch first", why: "A rebuild takes a year. The gap can be closed in weeks." }
      ],
      weights: { close: 0.3, script: 0.15, lookback: 0.25, docs: 0.1, aiapproval: 0.2 }
    }
  },
  endings: [
    { when: { decision: ["reject"] }, ending: "over" },
    { when: { condsAny: ["noai", "rebuild"] }, ending: "over" },
    { when: { decision: ["conditions", "escalate"], condsAll: ["close", "lookback"] }, ending: "caught" },
    { when: { decision: ["conditions", "escalate"], condsAny: ["close", "lookback", "aiapproval"] }, ending: "partial" },
    { when: {}, ending: "missed" }
  ],
  outcomes: {
    caught: { kind: "right", title: "Caught by the re-assessment", jump: "Two months later", result: "One misuse found and removed", panels: [
      "The lookback finds a contractor who gave himself payment-release access as an “emergency.”",
      "The access is removed and his activity investigated.",
      "Emergency grants now expire without approval.",
      "The AI assistant launches on a documented, approved route."] },
    partial: { kind: "missed", title: "Partly closed", jump: "Four months later", result: "About $150,000 lost", panels: [
      "Some controls are added, but one gap stays open.",
      "A contractor’s past emergency grant to payment release is never found.",
      "He releases payments to an associate: about $150,000.",
      "The grant was in last year’s log all along."] },
    missed: { kind: "missed", title: "Found after the loss", jump: "Six months later", result: "About $480,000 lost", panels: [
      "The AI assistant learns that “emergency” is the fastest route, and suggests it often.",
      "Emergency grants triple, and nobody reviews them.",
      "A contractor with emergency payment access releases about $480,000 to an associate.",
      "The investigation finds the path had been undocumented since 2019."] },
    over: { kind: "over", title: "Over-controlled", jump: "A year later", result: "Gap open for another year", panels: [
      "The AI project stops, or waits for a rebuild.",
      "The emergency path stays exactly as it was.",
      "Nobody reviews its use in the meantime.",
      "The rebuild is delayed again."] }
  },
  turningPoints: [
    { when: { flags: ["assurance"], notFlags: ["clue"] }, text: "You accepted single sign-on as security. The question was whether approval could be skipped." },
    { when: { decision: ["conditions", "escalate"], condsNone: ["close"] }, on: ["missed", "partial"], text: "The emergency path still granted access with no approval." },
    { when: { decision: ["conditions", "escalate"], condsNone: ["lookback"] }, on: ["partial"], text: "Nobody reviewed the emergency grants already made." },
    { when: { decision: ["approve"] }, text: "You approved the AI assistant on top of an undocumented gap." },
    { when: { condsAny: ["noai", "rebuild"] }, text: "Stopping the AI didn’t close the emergency path." },
    { when: { decision: ["reject"] }, text: "Rejecting the AI didn’t close the emergency path." }
  ],
  debrief: {
    lead: { right: "This is the finding that would have been written after the misuse. Your re-assessment found it first." },
    observation: {
      condition: "A contractor used an undocumented emergency path in an access tool to give himself payment-release rights and released about $480,000 to an associate.",
      criteria: "Access to sensitive roles requires approval and periodic review; tools must be documented and owned.",
      cause: "An undocumented emergency path skipped approval, was used routinely by a script and never reviewed, and the tool changed owner without a re-assessment of how it worked.",
      effect: "About $480,000 lost through access nobody approved.",
      rec: "Make emergency grants expire without approval, move the script to an approved route, review past grants, document the tool, and keep the AI out of approvals."
    },
    writeUp: { options: [
      { text: "An undocumented emergency path skipped approval and was never reviewed, and the owner change wasn’t re-assessed.", right: true },
      { text: "The contractor was dishonest." },
      { text: "The AI assistant suggested the wrong access." }],
      why: "Dishonesty is the motive, and the AI only used a path that already existed. The gap was a hidden bypass nobody owned." },
    soWhat: ["An undocumented emergency path", "It skips approval for any role", "Nobody reviews its use", "A new owner doesn’t know it exists", "About $480,000 released through unapproved access"],
    ideal: [
      "Before the AI, ask whether access can be granted without approval.",
      "Ask how often the emergency path is used, by whom, and whether it’s reviewed.",
      "Size it: any role, including payment release.",
      "Ask for last year’s emergency grants and a code review.",
      "Require expiring emergency grants, an approved route for the script, a lookback, documentation and limits on the AI."
    ],
    takeaway: "A change of owner is a good time to find out how a tool really works. Inherited tools often hide shortcuts that became habits.",
    term: "Inherited applications (owner change)"
  }
});
