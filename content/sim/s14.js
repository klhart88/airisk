/* Simulator scenario #14 — "The bot's password" (automation bot with an AI layer on a shared service account).
   Type: risk present · Level: Foundation. Company and vendor names are fictional. */
(window.SIM_SCENARIOS = window.SIM_SCENARIOS || []).push({
  id: "s14", num: 14, title: "The bot’s password", subtitle: "Automation bot with an AI layer, running on a shared service account",
  type: "risk", area: "access", level: "Foundation",
  tags: { bok: ["IV.A"], concerns: ["C7"], units: ["m11a"] },
  cast: [
    { id: "paul", name: "Paul", role: "Finance Operations Manager", tone: "c2" },
    { id: "iris", name: "Iris", role: "Automation lead, BotWorks", tone: "c1" }
  ],
  intro: "Finance Operations wants to add an AI layer to its existing journal-entry bot so it can read supporting documents and post entries. Paul says it’s “just an upgrade.” You have 30 minutes.",
  nodes: {
    brief: {
      type: "brief", phase: "brief", title: "Intake request #2384",
      fields: [
        ["Tool", "BotWorks AI: document-reading layer for the journal-entry bot"],
        ["Requested by", "Paul, Finance Operations Manager"],
        ["Business case", "Posts about 1,500 recurring journal entries a month"],
        ["Vendor claim", "“Drop-in AI for the bots you already run.”"],
        ["Account", "The bot runs on the existing service account “svc_fin_bot”"],
        ["Logs", "Bot logs kept 14 days"]
      ],
      prompt: "Before the interview, flag anything you want to dig into. Pick up to three.", pick: 3,
      items: [
        { id: "svc", text: "Runs on the existing service account “svc_fin_bot”", good: true, why: "Who knows that account’s password, and what can it do?" },
        { id: "logs", text: "Logs kept 14 days", good: true, why: "Would you be able to tell who did what, after the fact?" },
        { id: "dropin", text: "“Drop-in AI”", good: true, why: "An upgrade still changes what the bot can do. That’s a reason to re-review." },
        { id: "volume", text: "1,500 entries a month", why: "The business case." }
      ],
      next: "opening"
    },
    opening: {
      type: "talk", phase: "opening", dim: "risk",
      lines: [{ who: "paul", say: "The bot’s been running for three years. We’re just making it smarter.", mood: "open" }],
      prompt: "How do you open?",
      hints: { sod: "If people can log in as the bot, who actually posted an entry?", objective: "What can the service account do, and who has its password?" },
      choices: [
        { kind: "strong", text: "“What can the service account do in the ledger, and who knows its password?”", rapport: 5, set: ["objective"],
          fact: "The account can post and approve journal entries in any ledger. Its password is in a team spreadsheet.",
          reply: [{ who: "paul", say: "It can post and approve entries anywhere. The password’s in the team spreadsheet, in case the bot breaks overnight.", mood: "neutral" }] },
        { kind: "adequate", text: "“What does the AI layer add?”", rapport: 3,
          reply: [{ who: "iris", say: "It reads invoices and contracts to build the entries itself.", mood: "open" }],
          coach: "Good. Now ask what the account it runs on can do." },
        { kind: "weak", text: "“Which document types can it read?”",
          reply: [{ who: "iris", say: "PDFs, scans and emails.", mood: "open" }],
          coach: "A feature question." },
        { kind: "counter", text: "“Three-year-old bots are always a mess.”", rapport: -15,
          reply: [{ who: "paul", say: "This one’s never caused a problem.", mood: "defensive" }],
          coach: "Ask what it can do instead of judging it." }
      ],
      next: "demo"
    },
    demo: {
      type: "talk", phase: "walkthrough", dim: "evidence",
      lines: [
        { who: "iris", say: "The bot reads a contract, builds the accrual entry and posts it.", mood: "open" },
        { who: "iris", say: "It posts under svc_fin_bot, so the ledger shows the bot as the preparer and approver.", mood: "neutral",
          note: { id: "both", kind: "clue", label: "Bot is both preparer and approver in the ledger" } },
        { who: "paul", say: "Sometimes we log in as the bot to fix a stuck entry.", mood: "neutral",
          note: { id: "shared", kind: "clue", label: "People log in as the bot. Its actions and theirs look the same" } }
      ],
      prompt: "What do you ask?",
      hints: { notice: "If someone posted a fraudulent entry as the bot, how would you know it was a person?" },
      choices: [
        { kind: "strong", text: "“If someone logged in as the bot and posted an entry, could you tell it wasn’t the bot?”", set: ["clue"],
          fact: "No. Everyone who uses the password appears as svc_fin_bot, and logs are kept 14 days.",
          reply: [{ who: "paul", say: "No… it would just say svc_fin_bot. And the logs only go back two weeks.", mood: "hesitant" }] },
        { kind: "adequate", text: "“Does the AI ever make mistakes in entries?”", set: ["assurance"],
          reply: [{ who: "iris", say: "Rarely. It flags low-confidence entries for review.", mood: "open" }],
          coach: "Accuracy matters, but the bigger gap is who can act as the bot." },
        { kind: "weak", text: "“Can it post in multiple currencies?”",
          reply: [{ who: "iris", say: "Yes.", mood: "open" }],
          coach: "A feature question." }
      ],
      next: "sowhat"
    },
    sowhat: {
      type: "talk", phase: "probe", dim: "conseq", lines: [],
      prompt: "What do you ask next?",
      hints: { sowhat: "What could a person do with an account that can post and approve anywhere?" },
      choices: [
        { kind: "strong", text: "“What’s the largest entry that account could post and approve with no one else involved?”", set: ["sized"],
          fact: "There’s no amount limit; the account can post and approve entries of any size in any ledger, including to cash and suspense accounts.",
          reply: [{ who: "paul", say: "There’s no limit. It can post to cash and suspense accounts too.", mood: "hesitant" }] },
        { kind: "adequate", text: "“Who has the spreadsheet with the password?”",
          reply: [{ who: "paul", say: "The whole ops team, about 14 people.", mood: "neutral" }],
          coach: "Fourteen people can act as an unlimited approver. Size what that means." },
        { kind: "weak", text: "“How long would the upgrade take?”",
          reply: [{ who: "iris", say: "Two weeks.", mood: "open" }],
          coach: "Off the risk." }
      ],
      next: "evidence"
    },
    evidence: {
      type: "evidence", phase: "evidence", dim: "evidence", prompt: "Ask for two pieces of evidence before you decide.", pick: 2,
      items: [
        { id: "rights", quality: "strong", label: "Service account permissions", doc: ["Post and approve journal entries: all ledgers", "Amount limit: none", "Interactive login: allowed"], set: ["clue"] },
        { id: "logins", quality: "strong", label: "Login history for svc_fin_bot", doc: ["Logins from staff laptops in the last 14 days: 23", "Entries posted outside the bot’s schedule: 11"], set: ["clue"] },
        { id: "acc", quality: "adequate", label: "AI entry accuracy report", doc: ["Entries correct on first pass: 97%", "Access controls: not covered"] },
        { id: "demo", quality: "weak", label: "Product video", doc: ["Shows document reading"] }
      ],
      next: "decision"
    },
    decision: {
      type: "decision", phase: "decision", prompt: "Time to decide. What’s your call on the upgrade?",
      conditions: [
        { id: "vault", role: "right", text: "Password moved to a vault; no interactive logins as the bot" },
        { id: "least", role: "right", text: "Least privilege: the bot posts only its recurring entry types, and can’t approve its own entries" },
        { id: "logs", role: "right", text: "Bot activity logged and kept for at least a year, reviewed monthly" },
        { id: "validate", role: "right", text: "Confirm the new permissions in a test before go-live" },
        { id: "fix", role: "right", text: "A break-glass process for stuck entries, with named people and logging" },
        { id: "nobot", role: "over", text: "Retire the bot and post all entries manually", why: "The bot itself isn’t the problem. Its account and permissions are." },
        { id: "docs", role: "nice", text: "Sample AI-built entries for accuracy in the first month" }
      ],
      weights: { vault: 0.3, least: 0.3, logs: 0.15, validate: 0.15, fix: 0.1 }
    }
  },
  endings: [
    { when: { decision: ["reject"] }, ending: "over" },
    { when: { condsAny: ["nobot"] }, ending: "over" },
    { when: { decision: ["conditions", "escalate"], condsAll: ["vault", "least"] }, ending: "caught" },
    { when: { decision: ["conditions", "escalate"], condsAny: ["vault", "least", "logs"] }, ending: "partial" },
    { when: {}, ending: "missed" }
  ],
  outcomes: {
    caught: { kind: "right", title: "Caught at intake", jump: "Six months later", result: "Attempt blocked", panels: [
      "An analyst in debt tries the old bot password to post an entry to a suspense account.",
      "The password no longer works; it’s in a vault with no interactive login.",
      "The bot itself can’t approve its own entries anymore.",
      "The failed attempt shows up in the monthly review."] },
    partial: { kind: "missed", title: "Found, but hard to prove", jump: "Eight months later", result: "About $95,000 lost", panels: [
      "An analyst uses the bot account to move money through a suspense account.",
      "Some controls are in place, but the shared password still works.",
      "About $95,000 goes out before a reconciliation flags it.",
      "With 14 people sharing the login, proving who did it is hard."] },
    missed: { kind: "missed", title: "Found after the loss", jump: "Ten months later", result: "About $260,000 lost", panels: [
      "An analyst logs in as the bot and posts entries through a suspense account.",
      "The ledger shows the bot as preparer and approver.",
      "Over ten months, about $260,000 is moved out.",
      "Logs only cover two weeks, so the investigation can’t prove who did it."] },
    over: { kind: "over", title: "Over-controlled", jump: "Two months later", result: "Back to manual, bot back soon", panels: [
      "Retiring the bot means 1,500 manual entries a month.",
      "Month-end slips by three days.",
      "The old bot is quietly switched back on.",
      "Same account, same shared password."] }
  },
  turningPoints: [
    { when: { flags: ["assurance"], notFlags: ["clue"] }, text: "You focused on the AI’s accuracy. The gap was who could act as the bot." },
    { when: { decision: ["conditions", "escalate"], condsNone: ["vault"] }, on: ["missed", "partial"], text: "The shared password still let people act as the bot." },
    { when: { decision: ["conditions", "escalate"], condsNone: ["least"] }, on: ["missed", "partial"], text: "The bot could still prepare and approve entries in any ledger." },
    { when: { decision: ["approve"] }, text: "You approved with no conditions." },
    { when: { condsAny: ["nobot"] }, text: "Retiring the bot brought it back unchanged." },
    { when: { decision: ["reject"] }, text: "Rejecting the upgrade left the old account exactly as it was." }
  ],
  debrief: {
    observation: {
      condition: "An employee used a bot’s shared service account to post and approve entries that moved about $260,000 out through a suspense account.",
      criteria: "Service accounts must be least-privilege, non-interactive, with passwords vaulted and activity logged long enough to investigate.",
      cause: "The AI upgrade was treated as “drop-in.” Nobody reviewed the account it ran on: a shared password, interactive logins, unlimited post-and-approve rights and 14-day logs.",
      effect: "About $260,000 lost, and an investigation that couldn’t identify the person.",
      rec: "Vault the password, block interactive logins, restrict the bot to its own entry types without self-approval, keep logs for a year and test before go-live."
    },
    writeUp: { options: [
      { text: "Nobody reviewed the account the bot ran on: a shared password, unlimited rights and short logs.", right: true },
      { text: "The AI posted incorrect entries." },
      { text: "The analyst was in debt." }],
      why: "The AI’s entries were correct, and personal debt is a motive. The gap was the account’s access and the shared password." },
    soWhat: ["A shared password for the bot", "The account can post and approve anywhere", "People and the bot look the same in the ledger", "Logs last two weeks", "About $260,000 moved, and nobody can prove who"],
    ideal: [
      "Open by asking what the service account can do and who knows its password.",
      "Ask whether a person logging in as the bot would be noticed.",
      "Size it: unlimited post-and-approve rights, including cash and suspense accounts.",
      "Ask for the account’s permissions and login history.",
      "Approve with conditions: a vaulted password, no interactive logins, least privilege, longer logs and a test before go-live."
    ],
    takeaway: "An AI upgrade is a good moment to look at what the bot runs on. Shared passwords on powerful service accounts turn every user into an anonymous approver.",
    term: "Service accounts (non-human identities)"
  }
});
