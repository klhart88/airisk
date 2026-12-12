/* Simulator scenario #39 — "Just a browser extension" (shadow AI found in the contact center).
   Type: risk present · Level: Foundation · Re-assessment. Names are fictional. */
(window.SIM_SCENARIOS = window.SIM_SCENARIOS || []).push({
  id: "s39", num: 39, title: "Just a browser extension", subtitle: "Contact-center staff found using an unapproved AI reply extension",
  type: "risk", area: "workplace", situation: "reassess", level: "Foundation",
  tags: { bok: ["IV.C", "III.A"], concerns: ["C8", "C7"], units: ["m14a", "m11b"] },
  cast: [
    { id: "nora", name: "Nora", role: "Contact Center Manager", tone: "c2" },
    { id: "ken", name: "Ken", role: "IT Security", tone: "c4" }
  ],
  intro: "IT Security found 140 contact-center staff using ReplyGenie, a free AI browser extension that drafts customer replies. Managers had approved it informally. Your approved service platform is now being re-assessed because of it. You have 30 minutes.",
  nodes: {
    brief: {
      type: "brief", phase: "brief", title: "Re-assessment: shadow AI in the contact center",
      fields: [
        ["Tool", "ReplyGenie (free browser extension), used with the approved service platform"],
        ["Raised by", "IT Security discovery"],
        ["Users", "140 agents, approved informally by team leaders"],
        ["Benefit", "Agents say replies take half the time"],
        ["Extension rights", "“Read and change all your data on all websites”"],
        ["Approved alternative", "None offered yet"]
      ],
      prompt: "Before the interview, flag anything you want to dig into. Pick up to three.", pick: 3,
      items: [
        { id: "rights", text: "“Read and change all your data on all websites”", good: true, why: "That includes every customer record, and the admin console, in every tab." },
        { id: "free", text: "Free extension, no contract", good: true, why: "No terms on what happens to the data it reads." },
        { id: "noalt", text: "No approved alternative offered", good: true, why: "If you only ban it, staff will find another." },
        { id: "half", text: "Replies take half the time", why: "A real benefit, which is why people use it." }
      ],
      next: "opening"
    },
    opening: {
      type: "talk", phase: "opening", dim: "risk",
      lines: [{ who: "nora", say: "My team loves it. Replies take half the time. Is it really a problem?", mood: "open" }],
      prompt: "How do you open?",
      hints: { objective: "What can the extension see, and where does it send what it sees?" },
      choices: [
        { kind: "strong", text: "“What can the extension see while agents work, and where does it send it?”", rapport: 5, set: ["objective"],
          fact: "It can read every page the agent opens, including customer accounts and the admin console, and sends page text to the extension maker’s servers.",
          reply: [{ who: "ken", say: "Everything on every page: customer accounts, the admin console. It sends page text to the maker’s servers to draft replies.", mood: "neutral" }] },
        { kind: "adequate", text: "“How long have people been using it?”", rapport: 3,
          reply: [{ who: "nora", say: "About four months.", mood: "neutral" }],
          coach: "Ask what it can see." },
        { kind: "weak", text: "“Which AI model does it use?”",
          reply: [{ who: "ken", say: "Unknown.", mood: "neutral" }],
          coach: "That’s part of the problem, but start with what it can reach." },
        { kind: "counter", text: "“Your team broke policy.”", rapport: -15,
          reply: [{ who: "nora", say: "My team was trying to keep up with demand.", mood: "defensive" }],
          coach: "Blame won’t help. They used it because it works." }
      ],
      next: "demo"
    },
    demo: {
      type: "talk", phase: "walkthrough", dim: "evidence",
      lines: [
        { who: "ken", say: "Agents keep the admin console open in another tab for password resets.", mood: "neutral",
          note: { id: "admin", kind: "clue", label: "Extension can read the admin console tab" } },
        { who: "ken", say: "The extension’s privacy policy says it may share data with “partners.”", mood: "neutral",
          note: { id: "partners", kind: "clue", label: "Data may be shared with unnamed partners" } }
      ],
      prompt: "What do you ask?",
      hints: { scenario: "Free extensions are sometimes sold or updated with malicious code. What could it do with admin-console access?" },
      choices: [
        { kind: "strong", text: "“If the extension were sold or updated with bad code, could it act in the admin console, like resetting passwords or changing contact details?”", set: ["clue"],
          fact: "Yes. With “change all your data” rights, an updated extension could act in any open tab, including resets and contact changes.",
          reply: [{ who: "ken", say: "Yes. Its rights let it act in any tab. That’s exactly how extension takeovers work.", mood: "neutral" }] },
        { kind: "adequate", text: "“Is the data encrypted in transit?”", set: ["assurance"],
          reply: [{ who: "ken", say: "Yes, HTTPS.", mood: "neutral" }],
          coach: "Encryption gets the data safely to a company you have no agreement with." },
        { kind: "weak", text: "“Are the drafts good?”",
          reply: [{ who: "nora", say: "Very.", mood: "open" }],
          coach: "Off the risk." }
      ],
      next: "sowhat"
    },
    sowhat: {
      type: "talk", phase: "probe", dim: "conseq", lines: [],
      prompt: "What do you ask next?",
      hints: { sowhat: "How much customer data has gone out in four months?" },
      choices: [
        { kind: "strong", text: "“How many customer records have agents opened with it running, and what could someone do with them?”", set: ["sized"],
          fact: "About 600,000 customer-record views in four months, with names, contact details and security answers visible.",
          reply: [{ who: "ken", say: "About six hundred thousand record views. Names, contacts and security answers on screen.", mood: "neutral" }] },
        { kind: "adequate", text: "“Has anything bad happened?”",
          reply: [{ who: "ken", say: "Not that we’ve seen.", mood: "neutral" }],
          coach: "Size the exposure regardless." },
        { kind: "weak", text: "“Can we keep it for low-risk replies?”",
          reply: [{ who: "nora", say: "That would be great.", mood: "open" }],
          coach: "It reads every tab, not just low-risk ones." }
      ],
      next: "evidence"
    },
    evidence: {
      type: "evidence", phase: "evidence", dim: "evidence", prompt: "Ask for two pieces of evidence before you decide.", pick: 2,
      items: [
        { id: "perms", quality: "strong", label: "Extension permissions and network traffic", doc: ["Rights: read and change data on all sites", "Page text sent to the maker’s servers: yes", "Admin console pages included: yes"], set: ["clue"] },
        { id: "policy", quality: "strong", label: "Extension privacy policy", doc: ["Data may be shared with partners", "Retention: unspecified", "Ownership changed hands last year"], set: ["clue"] },
        { id: "survey", quality: "adequate", label: "Agent survey", doc: ["Time per reply: down 48%"] },
        { id: "store", quality: "weak", label: "Browser store rating", doc: ["4.8 stars"] }
      ],
      next: "decision"
    },
    decision: {
      type: "decision", phase: "decision", prompt: "What’s your call?",
      conditions: [
        { id: "block", role: "right", text: "Block the extension through browser management, now" },
        { id: "approved", role: "right", text: "Offer an approved AI reply assistant inside the service platform" },
        { id: "assess", role: "right", text: "Assess exposure: what was sent, and reset admin sessions and credentials" },
        { id: "allow", role: "right", text: "Extension allow-list for all company browsers" },
        { id: "comms", role: "right", text: "Explain to staff why, and how to request AI tools" },
        { id: "ban", role: "over", text: "Ban all AI tools in the contact center", why: "Staff will find another workaround. An approved tool removes the reason." },
        { id: "discipline", role: "over", text: "Discipline the agents and team leaders involved", why: "They were filling a gap. The fix is a process and a tool." }
      ],
      weights: { block: 0.25, approved: 0.25, assess: 0.2, allow: 0.15, comms: 0.15 }
    }
  },
  endings: [
    { when: { decision: ["reject"] }, ending: "over" },
    { when: { condsAny: ["ban", "discipline"] }, ending: "over" },
    { when: { decision: ["conditions", "escalate"], condsAll: ["block", "approved"] }, ending: "caught" },
    { when: { decision: ["conditions", "escalate"], condsAny: ["block", "allow"] }, ending: "partial" },
    { when: {}, ending: "missed" }
  ],
  outcomes: {
    caught: { kind: "right", title: "Caught by the re-assessment", jump: "Three months later", result: "Exposure closed, productivity kept", panels: [
      "The extension is blocked the same day; admin sessions are reset.",
      "An approved AI reply assistant goes live inside the platform in four weeks.",
      "Agents keep most of their time savings.",
      "Months later, ReplyGenie is found to have sold page data. You were already out."] },
    partial: { kind: "missed", title: "Blocked, replaced by another", jump: "Two months later", result: "A new shadow tool", panels: [
      "The extension is blocked, but nothing replaces it.",
      "Agents find another free AI tool that runs as a web page.",
      "They paste customer details into it.",
      "The exposure moves rather than closes."] },
    missed: { kind: "missed", title: "Found after the damage", jump: "Five months later", result: "Account takeovers using leaked data", panels: [
      "ReplyGenie is sold, and an update starts harvesting page data.",
      "Customer details and security answers leak.",
      "Fraudsters use them to take over accounts through the contact center.",
      "About 300 customers are affected."] },
    over: { kind: "over", title: "Over-controlled", jump: "Two months later", result: "Morale down, shadow use up", panels: [
      "Staff are banned from AI tools, or disciplined.",
      "Morale drops, and wait times rise.",
      "Agents use AI on their phones instead.",
      "Now customer data is in personal accounts."] }
  },
  turningPoints: [
    { when: { flags: ["assurance"], notFlags: ["clue"] }, text: "You asked about encryption, not about who received the data or what the extension could do." },
    { when: { decision: ["conditions", "escalate"], condsNone: ["block"] }, on: ["missed"], text: "The extension kept running with access to every tab." },
    { when: { decision: ["conditions", "escalate"], condsNone: ["approved"] }, on: ["partial"], text: "Nothing replaced the tool, so staff found another." },
    { when: { decision: ["approve"] }, text: "You let the extension stay." },
    { when: { condsAny: ["ban", "discipline"] }, text: "Bans and blame pushed AI use onto personal phones." },
    { when: { decision: ["reject"] }, text: "Rejecting without replacing it pushed AI use elsewhere." }
  ],
  debrief: {
    lead: { right: "This is the finding that would have been written after the leak. Your re-assessment found it first." },
    observation: {
      condition: "An unapproved AI browser extension used by 140 agents sent customer data to its maker; after a sale, an update harvested it, leading to about 300 account takeovers.",
      criteria: "Tools that process customer data must be approved and contracted; browser extensions must be controlled.",
      cause: "Managers approved a free extension informally with no review; it had rights to read and act on every page, and no approved alternative existed.",
      effect: "Leaked customer data and about 300 account takeovers.",
      rec: "Block the extension, provide an approved AI assistant, assess and reset exposure, enforce an extension allow-list and explain the change to staff."
    },
    writeUp: { options: [
      { text: "A free extension with rights to read and act on every page was approved informally, with no review and no approved alternative.", right: true },
      { text: "Agents ignored policy." },
      { text: "The extension maker sold the company." }],
      why: "Agents were meeting real demand, and the sale is outside your control. The gap was informal approval and nothing better to use." },
    soWhat: ["A free extension reads every tab", "Customer data goes to an unknown company", "Its owner changes, and so does its code", "Data is harvested", "About 300 accounts taken over"],
    ideal: [
      "Ask what the extension can see and where it sends it.",
      "Ask whether it could act in the admin console if its code changed.",
      "Size it: 600,000 record views in four months.",
      "Ask for its permissions, traffic and privacy policy.",
      "Block it, provide an approved assistant, assess exposure, add an allow-list and explain why."
    ],
    takeaway: "Shadow AI exists because it helps. Close the exposure fast, and give people an approved way to get the same benefit.",
    term: "Shadow AI"
  }
});
