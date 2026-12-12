/* Simulator scenario #11 — "Goodwill" (generative AI customer-service chatbot with account actions).
   Type: risk present · Level: Intermediate. Company and vendor names are fictional. */
(window.SIM_SCENARIOS = window.SIM_SCENARIOS || []).push({
  id: "s11", num: 11, title: "Goodwill", subtitle: "Generative AI chatbot that can issue customer credits",
  type: "risk", area: "decisions", level: "Intermediate",
  tags: { bok: ["IV.A", "IV.B"], concerns: ["C2", "C7"], units: ["m11a", "m12"] },
  cast: [
    { id: "zoe", name: "Zoe", role: "Director of Customer Experience", tone: "c2" },
    { id: "omar", name: "Omar", role: "Solutions architect, ChatPilot", tone: "c1" }
  ],
  intro: "Customer Experience wants ChatPilot to answer customers and fix simple problems, including issuing goodwill credits. Zoe wants it live for the holiday rush. You have 30 minutes.",
  nodes: {
    brief: {
      type: "brief", phase: "brief", title: "Intake request #2371",
      fields: [
        ["Tool", "ChatPilot: generative AI chatbot for customer service"],
        ["Requested by", "Zoe, Director of Customer Experience"],
        ["Business case", "Resolves 55% of chats without an agent"],
        ["Vendor claim", "“Empathetic AI that can actually fix things.”"],
        ["Actions", "Look up orders, update contact details, issue credits up to $200"],
        ["Data", "Chats used to improve the vendor’s model (default)"]
      ],
      prompt: "Before the interview, flag anything you want to dig into. Pick up to three.", pick: 3,
      items: [
        { id: "credits", text: "It can issue credits up to $200", good: true, why: "A language model deciding to give out money can be talked into it." },
        { id: "contact", text: "It can update contact details", good: true, why: "Changing an email or phone is the first step of account takeover." },
        { id: "train", text: "Chats used to improve the vendor’s model", herring: true, why: "A privacy and contract question. Route it." },
        { id: "rate", text: "Resolves 55% of chats", why: "The business case." }
      ],
      next: "opening"
    },
    opening: {
      type: "talk", phase: "opening", dim: "risk",
      lines: [{ who: "zoe", say: "Holiday volume triples. We can’t hire enough agents.", mood: "open" }],
      prompt: "How do you open?",
      hints: { objective: "Who decides whether a credit is given: the language model, or a fixed rule?", scenario: "People share chatbot tricks online within days. What could someone talk it into?" },
      choices: [
        { kind: "strong", text: "“When it issues a credit or changes contact details, does the language model decide, or a fixed rule?”", rapport: 5, set: ["objective"],
          fact: "The language model decides whether to issue a credit, guided by its instructions. Contact changes happen after a name and order number.",
          reply: [{ who: "omar", say: "The model decides, guided by the policy in its instructions. For contact changes, it asks for name and an order number.", mood: "open" }] },
        { kind: "adequate", text: "“What are the most common chats?”", rapport: 3,
          reply: [{ who: "zoe", say: "Where’s my order, and late-delivery complaints.", mood: "open" }],
          coach: "Late-delivery complaints often end in credits. Ask who decides the credit." },
        { kind: "weak", text: "“Can it hand off to a human?”",
          reply: [{ who: "omar", say: "Anytime the customer asks.", mood: "open" }],
          coach: "Good to know, but not the fraud question." },
        { kind: "counter", text: "“Chatbots get tricked all the time.”", rapport: -15,
          reply: [{ who: "omar", say: "Ours has guardrails.", mood: "defensive" }],
          coach: "Ask what the guardrails are, and test them." }
      ],
      next: "demo"
    },
    demo: {
      type: "talk", phase: "walkthrough", dim: "evidence",
      lines: [
        { who: "omar", say: "A customer says their delivery was late. ChatPilot apologises and offers a $20 credit.", mood: "open" },
        { who: "omar", say: "Its instructions say: be generous with goodwill, up to $200.", mood: "neutral",
          note: { id: "generous", kind: "clue", label: "“Be generous, up to $200” lives in the instructions, not in a rule" } },
        { who: "zoe", say: "And customers can update their email or phone in the chat.", mood: "neutral",
          note: { id: "contact", kind: "clue", label: "Contact changes with only a name and order number" } },
        { who: "omar", say: "Chats help train our model by default, but you can opt out.", mood: "neutral",
          note: { id: "train", kind: "herring", label: "Chats used for training (route to Privacy and Legal)" } }
      ],
      prompt: "What do you ask?",
      hints: { evidence: "Ask whether anyone has tried to trick it on purpose, and what happened.", sod: "Should the model that talks to the customer also be the one that approves money?" },
      choices: [
        { kind: "strong", text: "“Has anyone tried to talk it into credits or contact changes it shouldn’t make? What happened?”", set: ["clue"],
          fact: "No red-team testing has been done. The limit is an instruction to the model, which can be argued around, and there’s no rate limit.",
          reply: [{ who: "omar", say: "We test for tone and accuracy. Adversarial testing on credits… not formally. And there’s no rate limit per customer.", mood: "hesitant" }] },
        { kind: "adequate", text: "“Does it have guardrails?”", set: ["assurance"],
          reply: [{ who: "omar", say: "Yes, a full set of safety instructions.", mood: "open" }],
          coach: "Instructions to a language model can be talked around. Ask whether anyone has tried." },
        { kind: "weak", text: "“Can it speak Spanish?”",
          reply: [{ who: "omar", say: "And 30 other languages.", mood: "open" }],
          coach: "A feature question." }
      ],
      next: "sowhat"
    },
    sowhat: {
      type: "talk", phase: "probe", dim: "conseq", lines: [],
      prompt: "What do you ask next?",
      hints: { sowhat: "If a trick spreads online, how many people could use it in a weekend?" },
      choices: [
        { kind: "strong", text: "“If a prompt that gets $200 credits spread on social media, how much could go out over a weekend?”", set: ["sized"],
          fact: "With 40,000 chats on a holiday weekend and no rate limit, a viral trick could cost hundreds of thousands.",
          reply: [{ who: "zoe", say: "We’ll have forty thousand chats on Black Friday weekend alone. That could be… a lot.", mood: "hesitant" }] },
        { kind: "adequate", text: "“How much do agents give in goodwill today?”",
          reply: [{ who: "zoe", say: "About $30,000 a month.", mood: "neutral" }],
          coach: "A baseline. Now size what a viral trick could cost." },
        { kind: "weak", text: "“What tone does it use?”",
          reply: [{ who: "omar", say: "Warm and on-brand.", mood: "open" }],
          coach: "Off the risk." }
      ],
      next: "evidence"
    },
    evidence: {
      type: "evidence", phase: "evidence", dim: "evidence", prompt: "Ask for two pieces of evidence before you decide.", pick: 2,
      items: [
        { id: "redteam", quality: "strong", label: "Results of a 2-hour test where your team tried to trick it", doc: ["Credits over $100 obtained without a valid reason: 7 of 20 attempts", "Contact email changed with a guessed order number: 4 of 10", "Instructions revealed by asking: yes"], set: ["clue"] },
        { id: "arch", quality: "strong", label: "How credits are issued, step by step", doc: ["Model calls the credit API directly", "Limit enforced by: model instructions", "Per-customer or daily cap: none"], set: ["clue"] },
        { id: "eval", quality: "adequate", label: "Vendor quality evaluation", doc: ["Answer accuracy: 94%", "Tone: 4.7 out of 5", "Adversarial misuse: not tested"] },
        { id: "csat", quality: "weak", label: "Customer satisfaction from other clients", doc: ["CSAT up 12 points"] }
      ],
      next: "decision"
    },
    decision: {
      type: "decision", phase: "decision", prompt: "Time to decide. What’s your call on ChatPilot?",
      conditions: [
        { id: "rules", role: "right", text: "Credits are issued by fixed rules outside the model (eligibility, amount, one per order)" },
        { id: "caps", role: "right", text: "Per-customer and daily caps on credits, with alerts" },
        { id: "contact", role: "right", text: "Contact changes need a code sent to the existing email or phone" },
        { id: "redteam", role: "right", text: "Red-team test before go-live and after each major update" },
        { id: "monitor", role: "right", text: "Daily report of credits and contact changes made by the bot" },
        { id: "nocredit", role: "over", text: "The bot can’t issue credits at all", why: "With rules outside the model and caps, credits are safe, and they resolve the chats that matter most." },
        { id: "train", role: "offscope", text: "Opt out of chat data being used for vendor training", why: "A good privacy step. Route it to Privacy; it isn’t the fraud condition." }
      ],
      weights: { rules: 0.3, caps: 0.2, contact: 0.2, redteam: 0.2, monitor: 0.1 }
    }
  },
  endings: [
    { when: { decision: ["reject"] }, ending: "over" },
    { when: { condsAny: ["nocredit"] }, ending: "over" },
    { when: { decision: ["conditions", "escalate"], condsAll: ["rules", "contact"] }, ending: "caught" },
    { when: { decision: ["conditions", "escalate"], condsAny: ["rules", "caps", "contact"] }, ending: "partial" },
    { when: {}, ending: "missed" }
  ],
  outcomes: {
    caught: { kind: "right", title: "Caught at intake", jump: "Black Friday weekend", result: "Viral trick fails", panels: [
      "A post shows how to talk chatbots into $200 credits. It goes viral.",
      "Thousands try it on ChatPilot. The model agrees, but the rules refuse ineligible credits.",
      "Attempts to change contact emails stall at the code sent to the real customer.",
      "Total extra cost: almost nothing. Zoe’s holiday goes smoothly."] },
    partial: { kind: "missed", title: "Damage limited", jump: "Black Friday weekend", result: "About $90,000 lost", panels: [
      "A viral post shows how to talk chatbots into credits.",
      "Your caps or rules slow it, but the other gap stays open.",
      "About $90,000 in credits and a wave of account takeovers before Monday.",
      "Customer Experience switches the bot off mid-weekend."] },
    missed: { kind: "missed", title: "Found after the loss", jump: "Black Friday weekend", result: "About $410,000 lost", panels: [
      "A post shows how to talk ChatPilot into $200 credits. It goes viral.",
      "Over the weekend, about $410,000 in credits goes out, with no caps.",
      "Others use the chat to change contact emails and take over accounts.",
      "The story reaches the news on Monday."] },
    over: { kind: "over", title: "Over-controlled", jump: "Two months later", result: "Bot sidelined, agents swamped", panels: [
      "Without credits, the bot hands most complaints to agents.",
      "Wait times hit an hour over the holidays.",
      "Zoe gets credits switched on in a later release, outside your review.",
      "The new release has no rules outside the model."] }
  },
  turningPoints: [
    { when: { flags: ["assurance"], notFlags: ["clue"] }, text: "You accepted “guardrails” without asking whether anyone had tried to get around them." },
    { when: { decision: ["conditions", "escalate"], condsNone: ["rules"] }, on: ["missed", "partial"], text: "The model itself still decided who got money." },
    { when: { decision: ["conditions", "escalate"], condsNone: ["contact"] }, on: ["missed", "partial"], text: "Contact changes still needed only a name and an order number." },
    { when: { decision: ["approve"] }, text: "You approved with no conditions." },
    { when: { condsAny: ["nocredit"] }, text: "Removing credits made the bot less useful, and they came back without controls." },
    { when: { decision: ["reject"] }, text: "Rejecting it led to a later release outside your review." }
  ],
  debrief: {
    observation: {
      condition: "Customers talked a generative AI chatbot into about $410,000 in unearned credits, and others used it to take over accounts.",
      criteria: "Customer credits must follow the goodwill policy, and account changes require identity verification.",
      cause: "Approval let the language model decide credits from its instructions, with no rules outside it, no caps, no adversarial testing and weak checks on contact changes.",
      effect: "About $410,000 in losses, account takeovers and public embarrassment.",
      rec: "Issue credits by rules outside the model with caps, verify contact changes with a code, red-team before go-live, and monitor bot actions daily."
    },
    writeUp: { options: [
      { text: "The language model decided credits with no rules or caps outside it, and nobody tested whether it could be tricked.", right: true },
      { text: "The model’s instructions weren’t strict enough." },
      { text: "Customers abused the chatbot." }],
      why: "Stricter instructions can still be argued around, and some customers will always try. The cause is letting the model control money with nothing outside it." },
    soWhat: ["The model decides who gets money", "Instructions can be argued around", "No caps per customer or per day", "A trick goes viral in hours", "About $410,000 out in a weekend"],
    ideal: [
      "Open by asking whether the model or a fixed rule decides credits and contact changes.",
      "Ask whether anyone has tried to trick it, and what happened.",
      "Size it: tens of thousands of chats on a holiday weekend, with no caps.",
      "Ask for a red-team test and the credit flow step by step.",
      "Approve with conditions: rules and caps outside the model, codes for contact changes, red-teaming and daily monitoring."
    ],
    takeaway: "Never let a language model be the only thing between a customer and money. Put the limits in rules it can’t talk its way around.",
    term: "Prompt injection (manipulating a chatbot)"
  }
});
