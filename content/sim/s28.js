/* Simulator scenario #28 — "Suggestions only" (AI code-review assistant for internal developers).
   Type: low or no risk · Level: Intermediate. Company and vendor names are fictional. */
(window.SIM_SCENARIOS = window.SIM_SCENARIOS || []).push({
  id: "s28", num: 28, title: "Suggestions only", subtitle: "AI code-review assistant for internal developers",
  type: "low", area: "workplace", level: "Intermediate", minutes: 22,
  tags: { bok: ["IV.A"], concerns: ["C7"], units: ["m11a"] },
  cast: [
    { id: "raj", name: "Rajiv", role: "Engineering Manager, Payments Platform", tone: "c2" },
    { id: "wen", name: "Wen", role: "Solutions engineer, ReviewBot", tone: "c1" }
  ],
  intro: "The payments engineering team wants ReviewBot to comment on code changes. Because it touches payments code, someone sent it to you. You have 22 minutes.",
  nodes: {
    brief: {
      type: "brief", phase: "brief", title: "Intake request #2429",
      fields: [
        ["Tool", "ReviewBot: AI comments on code changes"],
        ["Requested by", "Rajiv, Engineering Manager, Payments Platform"],
        ["Business case", "Faster reviews; catches common bugs earlier"],
        ["Vendor claim", "“An expert reviewer on every pull request.”"],
        ["Access", "Read access to repositories; posts comments"],
        ["Process today", "Every change needs approval from two engineers before merging"]
      ],
      prompt: "Before the interview, flag anything you want to dig into. Pick up to three.", pick: 3,
      items: [
        { id: "read", text: "Read access; posts comments", good: true, why: "If it can only read and comment, it can’t change payment code. Confirm it can’t merge or push." },
        { id: "twoeng", text: "Two-engineer approval before merging", good: true, why: "The existing control. Does ReviewBot change it?" },
        { id: "payments", text: "It sees payments code", herring: true, why: "Code confidentiality is a security question. Route it; it’s not a fraud path if the tool can’t change anything." },
        { id: "faster", text: "Faster reviews", why: "The business case." }
      ],
      next: "opening"
    },
    opening: {
      type: "talk", phase: "opening", dim: "risk",
      lines: [{ who: "raj", say: "Reviews are our bottleneck. ReviewBot just leaves comments.", mood: "open" }],
      prompt: "How do you open?",
      hints: { objective: "The fraud question for payments code: can this tool change what gets deployed?", sod: "Does it count as one of the two approvers?" },
      choices: [
        { kind: "strong", text: "“Can ReviewBot approve, merge or push code, or count as one of the two approvals?”", rapport: 5, set: ["objective"],
          fact: "Wen says it can only read and comment; it can’t approve, merge or push, and doesn’t count toward the two approvals.",
          reply: [{ who: "wen", say: "Read and comment only. It can’t approve or merge, and it isn’t a reviewer for branch rules.", mood: "open" }] },
        { kind: "adequate", text: "“What does it catch?”", rapport: 3,
          reply: [{ who: "wen", say: "Common bugs, security smells and style issues.", mood: "open" }],
          coach: "Useful, but first confirm what it can change." },
        { kind: "weak", text: "“Has it been tested against fraud in payment code?”",
          reply: [{ who: "wen", say: "It doesn’t write or deploy code. It comments.", mood: "neutral" }],
          coach: "Confirm what it can do before asking fraud questions." },
        { kind: "counter", text: "“AI near payments code makes me nervous.”", rapport: -15,
          reply: [{ who: "raj", say: "It’s near it the way a linter is near it.", mood: "defensive" }],
          coach: "Confirm what it can do; let that set the level of concern." }
      ],
      next: "demo"
    },
    demo: {
      type: "talk", phase: "walkthrough", dim: "evidence",
      lines: [
        { who: "wen", say: "A developer opens a pull request. ReviewBot comments in a minute.", mood: "open" },
        { who: "wen", say: "Two engineers still approve before it can merge.", mood: "neutral",
          note: { id: "rules", kind: "clue", label: "Two human approvals still required — confirm in branch rules" } },
        { who: "raj", say: "It can’t push anything. It doesn’t have write access.", mood: "neutral" }
      ],
      prompt: "What do you ask?",
      hints: { evidence: "Two settings prove it: the app’s permissions and the branch protection rules." },
      choices: [
        { kind: "strong", text: "“Can you show me ReviewBot’s permissions and the branch rules requiring two human approvals?”", set: ["confirmed"],
          fact: "App permissions: read contents and write comments only. Branch rules: two approvals from engineers; apps excluded.",
          reply: [{ who: "raj", say: "Here: read contents, write comments. And the branch rule needs two engineer approvals; apps can’t approve.", mood: "open" }] },
        { kind: "adequate", text: "“So it definitely can’t merge?”", set: ["assurance"],
          reply: [{ who: "raj", say: "Definitely.", mood: "open" }],
          coach: "Probably right. The settings would prove it in a minute." },
        { kind: "weak", text: "“Could a developer ignore its comments?”",
          reply: [{ who: "raj", say: "Yes, like any reviewer’s comment.", mood: "neutral" }],
          coach: "That’s fine. The two human approvals are the control." }
      ],
      next: "enough"
    },
    enough: {
      type: "talk", phase: "probe", dim: "conseq", lines: [],
      prompt: "What now?",
      hints: { sowhat: "If its comment is wrong, what happens?" },
      choices: [
        { kind: "strong", text: "“If it gives a bad suggestion, what stops it reaching production?”", set: ["sized"],
          fact: "A bad suggestion is just a comment; two engineers still review and approve every change.",
          reply: [{ who: "raj", say: "It’s a comment. Two engineers still decide.", mood: "open" }] },
        { kind: "adequate", text: "“Let’s look at the evidence.”",
          reply: [{ who: "raj", say: "Sure.", mood: "open" }],
          coach: "Fine. A quick “so what?” confirms the impact is small." },
        { kind: "weak", text: "“I’d like fraud testing on every payment change it reviews.”", cost: 8, rapport: -5,
          reply: [{ who: "raj", say: "For a comment bot?", mood: "defensive" }],
          coach: "That treats a commenter like a deployer. The existing review process is the control." }
      ],
      next: "evidence"
    },
    evidence: {
      type: "evidence", phase: "evidence", dim: "evidence", prompt: "Ask for one piece of evidence before you decide.", pick: 1,
      items: [
        { id: "perms", quality: "strong", label: "ReviewBot app permissions and branch protection rules", doc: ["App: read contents, write comments", "Branch rule: 2 engineer approvals; apps excluded", "Direct pushes: blocked"], set: ["confirmed"] },
        { id: "soc2", quality: "adequate", label: "Vendor SOC 2", doc: ["Clean opinion", "Your settings: not covered"] },
        { id: "bugs", quality: "weak", label: "Bug-catch statistics", doc: ["“Finds 30% more bugs”"] },
        { id: "fraudtest", quality: "weak", label: "Vendor fraud-testing statement", doc: ["Not applicable to comment-only tools"] }
      ],
      next: "decision"
    },
    decision: {
      type: "decision", phase: "decision", prompt: "What’s your call on ReviewBot?",
      conditions: [
        { id: "keep", role: "right", text: "Keep ReviewBot read-and-comment only; apps never count as approvers" },
        { id: "security", role: "nice", text: "Refer code confidentiality terms to Information Security" },
        { id: "trigger", role: "nice", text: "Re-review if it’s ever given write or merge rights" },
        { id: "fraud", role: "over", text: "Fraud/Risk review of every payments change it comments on", why: "The two-engineer approval is the control. Comments don’t change code." },
        { id: "parallel", role: "over", text: "Six-month trial on non-payments code first", why: "The risk doesn’t depend on which code it reads." }
      ],
      base: { approve: 1, conditions: 0.7, escalate: 0.4 },
      weights: { keep: 0.3 }
    }
  },
  decisionRights: { note: "Yours to decide: read-and-comment access and unchanged human approvals, both confirmed. Payments code sounds risky, but this tool can’t change it." },
  endings: [
    { when: { decision: ["reject"] }, ending: "over" },
    { when: { condsAny: ["fraud", "parallel"] }, ending: "over" },
    { when: { flags: ["confirmed"] }, ending: "cleared" },
    { when: {}, ending: "faith" }
  ],
  outcomes: {
    cleared: { kind: "right", title: "Cleared efficiently", jump: "Two months later", result: "Faster reviews, controls intact", panels: [
      "ReviewBot goes live the same week.",
      "Review times fall by a third.",
      "Two engineers still approve every payments change.",
      "Rajiv asks you to look at their deployment pipeline next, which does matter."] },
    faith: { kind: "faith", title: "Cleared on faith", jump: "Two months later", result: "Fine this time", panels: [
      "ReviewBot goes live, and nothing goes wrong.",
      "It is read-only, but you never saw the permissions.",
      "A later version asks for write access “to suggest fixes,” and an admin accepts.",
      "Without a confirmed baseline, nobody notices the change."] },
    over: { kind: "over", title: "Over-controlled", jump: "Two months later", result: "Engineers route around you", panels: [
      "Your conditions slow every payments change.",
      "Engineers move ReviewBot to a personal account to avoid the review.",
      "Code is now shared with a tool nobody manages.",
      "Engineering stops inviting Fraud/Risk to design reviews."] }
  },
  turningPoints: [
    { when: { flags: ["assurance"], notFlags: ["confirmed"] }, on: ["faith"], text: "You accepted “it can’t merge” without seeing the permissions and branch rules." },
    { when: { notFlags: ["confirmed", "assurance"] }, on: ["faith"], text: "You cleared it without confirming what it could change." },
    { when: { condsAny: ["fraud", "parallel"] }, text: "Your conditions treated a commenter like a deployer." },
    { when: { decision: ["reject"] }, text: "Rejecting it pushed engineers to unmanaged accounts." }
  ],
  debrief: {
    lead: { right: "There was no hidden gap. “Payments code” sounded risky, but the tool couldn’t change anything; you proved that and cleared it." },
    record: {
      title: "Clearance note",
      rows: [
        ["Tool", "", "ReviewBot AI code comments, Payments Platform team"],
        ["What it can do", "scope", "Read code and post comments. Can’t approve, merge or push."],
        ["How it was confirmed", "evidence", "App permissions (read and comment) and branch rules (two engineer approvals; apps excluded).", true],
        ["Fraud risk", "residual risk", "Low: no ability to change what is deployed."],
        ["Conditions", "", "Read-and-comment only; apps never count as approvers. Confidentiality referred to Information Security."],
        ["Re-review trigger", "", "Any request for write, merge or approval rights."]
      ]
    },
    writeUp: { prompt: "Which line belongs in “How it was confirmed” (the evidence)?", options: [
      { text: "App permissions (read and comment) and branch rules requiring two engineer approvals.", right: true },
      { text: "Rajiv confirmed it can’t push code." },
      { text: "ReviewBot finds 30% more bugs." }],
      why: "The clearance rests on the settings that keep it from changing code. A manager’s word and a bug statistic don’t show that." },
    soWhatTone: "good",
    soWhat: ["Read and comment only, confirmed", "Two engineers still approve every change", "Worst case: a bad suggestion", "Humans decide whether to use it", "Low risk: clear it with a trigger"],
    ideal: [
      "Open by asking whether it can approve, merge or push, or counts as an approver.",
      "Ask to see the app permissions and branch rules.",
      "Ask one “so what?”: a bad suggestion is just a comment.",
      "Approve, keeping it read-only, with a trigger for any new rights."
    ],
    takeaway: "Sensitive surroundings don’t make a tool risky. What the tool can change does. Confirm it, then clear it.",
    term: "Least privilege (read-only tools)"
  }
});
