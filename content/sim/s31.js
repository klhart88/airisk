/* Simulator scenario #31 — "Mostly right" (generative AI FAQ chatbot with no account actions).
   Type: acknowledged risk · Level: Foundation. Company and vendor names are fictional. */
(window.SIM_SCENARIOS = window.SIM_SCENARIOS || []).push({
  id: "s31", num: 31, title: "Mostly right", subtitle: "Generative AI chatbot that answers customer questions, with no account access",
  type: "ack", area: "decisions", level: "Foundation",
  tags: { bok: ["IV.A", "IV.C"], concerns: ["C1", "C2"], units: ["m11a", "m14b"] },
  cast: [
    { id: "sara", name: "Sara", role: "Digital Service Manager", tone: "c2" },
    { id: "niko", name: "Niko", role: "Product lead, AskWell", tone: "c1" }
  ],
  intro: "Digital Service wants AskWell to answer customer questions on the website: fees, opening hours, how-to guides. It can’t see or change accounts. Sara wants it live this month. You have 30 minutes.",
  nodes: {
    brief: {
      type: "brief", phase: "brief", title: "Intake request #2437",
      fields: [
        ["Tool", "AskWell: generative AI FAQ chatbot for the website"],
        ["Requested by", "Sara, Digital Service Manager"],
        ["Business case", "Answers 60% of simple questions; 9,000 fewer calls a month"],
        ["Vendor claim", "“Accurate answers from your own content.”"],
        ["Access", "Public help pages and fee schedule only; no account access"],
        ["Known limit", "Generative answers can occasionally be wrong"]
      ],
      prompt: "Before the interview, flag anything you want to dig into. Pick up to three.", pick: 3,
      items: [
        { id: "wrong", text: "Answers can occasionally be wrong", good: true, why: "The real, leftover risk. A wrong answer about fees can cost customers money and trigger complaints." },
        { id: "access", text: "No account access", good: true, why: "That rules out fraud through the bot. Confirm it." },
        { id: "own", text: "“From your own content”", good: true, why: "Grounded in your pages lowers the risk. How is it enforced?" },
        { id: "calls", text: "9,000 fewer calls a month", why: "The value at stake." }
      ],
      next: "opening"
    },
    opening: {
      type: "talk", phase: "opening", dim: "risk",
      lines: [{ who: "sara", say: "Most calls are “what’s the fee for” or “how do I.” A bot should answer those.", mood: "open" }],
      prompt: "How do you open?",
      hints: { objective: "Confirm what it can and can’t do, then find the risk that’s left.", scenario: "With no account access, fraud through the bot is unlikely. What harm is left?" },
      choices: [
        { kind: "strong", text: "“Can it see or change any account? And if not, what’s the worst a wrong answer could do?”", rapport: 5, set: ["objective"],
          fact: "No account access. The remaining risk is wrong answers, especially about fees and eligibility, which can mislead customers.",
          reply: [{ who: "niko", say: "No account access at all. The real risk is a wrong answer, say a fee quoted incorrectly.", mood: "open" }] },
        { kind: "adequate", text: "“What questions do customers ask most?”", rapport: 3,
          reply: [{ who: "sara", say: "Fees, cards, opening hours, and how to reset a password.", mood: "open" }],
          coach: "Fees are on that list. Ask what happens when it gets one wrong." },
        { kind: "weak", text: "“Could fraudsters use it to take over accounts?”",
          reply: [{ who: "niko", say: "It has no account access.", mood: "neutral" }],
          coach: "Confirm access first. The real leftover risk here isn’t fraud." },
        { kind: "counter", text: "“Chatbots make things up.”", rapport: -15,
          reply: [{ who: "niko", say: "Sometimes. That’s why we ground it in your content.", mood: "defensive" }],
          coach: "It’s true, and Niko knows it. Ask how often and what limits it." }
      ],
      next: "demo"
    },
    demo: {
      type: "talk", phase: "walkthrough", dim: "evidence",
      lines: [
        { who: "niko", say: "A customer asks about overdraft fees. AskWell answers from your fee schedule and links it.", mood: "open" },
        { who: "niko", say: "In testing, about 2% of answers had an error, mostly on fees after a page changed.", mood: "neutral",
          note: { id: "rate", kind: "clue", label: "About 2% of answers wrong, mostly fees after page changes" } }
      ],
      prompt: "Niko has been open about the error rate. What do you ask?",
      hints: { evidence: "Where do the errors cluster, and what would catch them?" },
      choices: [
        { kind: "strong", text: "“Where do the errors come from, and what would we see if one started repeating?”", set: ["weakspot"],
          fact: "Errors cluster on fees when the fee page changes; nothing currently checks answers after content updates.",
          reply: [{ who: "niko", say: "Mostly when your fee page changes and the bot’s index is a day behind. Nothing checks answers after an update.", mood: "neutral" }] },
        { kind: "adequate", text: "“Is 2% good?”", set: ["claim"],
          reply: [{ who: "niko", say: "Better than most.", mood: "open" }],
          coach: "Compared with what? Ask where the errors happen." },
        { kind: "weak", text: "“Can it do small talk?”",
          reply: [{ who: "niko", say: "A little.", mood: "open" }],
          coach: "Off the risk." }
      ],
      next: "size"
    },
    size: {
      type: "talk", phase: "probe", dim: "conseq", lines: [],
      prompt: "How big is the leftover risk?",
      hints: { sowhat: "How many wrong answers a month, and what do they cost?" },
      choices: [
        { kind: "strong", text: "“At 2%, how many wrong answers a month, and what does a wrong fee answer cost us?”", set: ["sized"],
          fact: "About 300 wrong answers a month; most are minor, but a wrong fee answer means a complaint and usually a refund of about $35.",
          reply: [{ who: "sara", say: "About three hundred a month. A wrong fee answer usually means a complaint and a thirty-five dollar refund.", mood: "neutral" }] },
        { kind: "adequate", text: "“Do human agents get things wrong too?”",
          reply: [{ who: "sara", say: "Sure, maybe 1–3%.", mood: "neutral" }],
          coach: "A fair comparison. Put a cost on it too." },
        { kind: "weak", text: "“Let’s not worry about numbers.”",
          reply: [{ who: "sara", say: "OK.", mood: "open" }],
          coach: "Without a size, nobody can accept it knowingly." }
      ],
      next: "owner"
    },
    owner: {
      type: "talk", phase: "probe", dim: "risk", lines: [],
      prompt: "How would you handle what’s left?",
      hints: { better: "Shrink the weak spot (fees after page changes), then get the owner to accept the rest." },
      choices: [
        { kind: "strong", text: "“Refresh the bot when fee pages change, sample answers weekly, and Sara accepts the rest in writing with a complaint trigger?”", set: ["owner"],
          reply: [{ who: "sara", say: "That’s reasonable. I own the channel, so I’ll sign it.", mood: "open" }] },
        { kind: "adequate", text: "“Fraud/Risk will monitor complaints.”", set: ["fr_owns"],
          reply: [{ who: "sara", say: "Thanks.", mood: "open" }],
          coach: "Monitoring helps, but Sara owns the channel and the benefit, so she should own the risk." },
        { kind: "weak", text: "“Let’s just launch and see.”", set: ["noowner"],
          reply: [{ who: "sara", say: "Fine by me.", mood: "open" }],
          coach: "Nobody owns the leftover risk, so nobody watches it." }
      ],
      next: "evidence"
    },
    evidence: {
      type: "evidence", phase: "evidence", dim: "evidence", prompt: "Ask for two pieces of evidence before you decide.", pick: 2,
      items: [
        { id: "test", quality: "strong", label: "Test results by topic", doc: ["Overall error rate: 2.1%", "Fee questions after a page change: 9%", "Everything else: under 1%"], set: ["weakspot"] },
        { id: "access", quality: "strong", label: "Integration settings", doc: ["Sources: public help pages and fee schedule", "Account access: none"] },
        { id: "csat", quality: "adequate", label: "Satisfaction from other clients", doc: ["4.3 out of 5"] },
        { id: "brochure", quality: "weak", label: "Brochure", doc: ["“Always accurate”"] }
      ],
      next: "decision"
    },
    decision: {
      type: "decision", phase: "decision", prompt: "What’s your call on AskWell?",
      conditions: [
        { id: "refresh", role: "right", text: "Re-index the bot whenever fee or product pages change" },
        { id: "sample", role: "right", text: "Weekly sample of answers on fees and eligibility" },
        { id: "handoff", role: "right", text: "Easy handoff to a person, and a note that the fee schedule is the official source" },
        { id: "accept", role: "right", text: "Written risk acceptance by the Digital Service Manager" },
        { id: "trigger", role: "right", text: "Trigger: complaints about bot answers above 20 a month reopen the decision" },
        { id: "zero", role: "over", text: "No launch until errors are zero", why: "No channel, human or AI, gets to zero. The point is to size and own it." },
        { id: "nofees", role: "over", text: "The bot can’t answer any fee questions", why: "That removes a third of the value. Refreshing on page changes fixes the weak spot." }
      ],
      weights: { refresh: 0.25, sample: 0.15, handoff: 0.1, accept: 0.3, trigger: 0.2 }
    }
  },
  decisionRights: { note: "This was the business owner’s risk to accept, not the committee’s: no account access, small and sized losses, and a clear trigger. Your job was to size it, shrink the weak spot and make sure Sara owns it." },
  endings: [
    { when: { decision: ["reject"] }, ending: "over" },
    { when: { condsAny: ["zero", "nofees"] }, ending: "over" },
    { when: { decision: ["conditions", "escalate"], condsAll: ["refresh", "accept", "trigger"] }, ending: "documented" },
    { when: {}, ending: "silent" }
  ],
  outcomes: {
    documented: { kind: "right", title: "Accepted and documented", jump: "Four months later", result: "Calls down, errors managed", panels: [
      "AskWell answers 9,000 questions a month that used to be calls.",
      "A fee change goes live; the bot re-indexes the same day.",
      "The weekly sample catches one confusing answer, which is fixed.",
      "Complaints stay under the trigger. Sara’s acceptance is on file."] },
    silent: { kind: "missed", title: "Accepted silently", jump: "Three months later", result: "A complaints spike nobody owned", panels: [
      "A fee change goes live; the bot keeps quoting the old fee for a week.",
      "Hundreds of customers are told the wrong amount.",
      "Complaints spike, and refunds follow.",
      "Leadership asks who accepted the risk of wrong answers. Nobody did."] },
    over: { kind: "over", title: "Over-controlled", jump: "Three months later", result: "No launch, calls keep coming", panels: [
      "The bot waits for a standard no channel can meet.",
      "Call volumes stay high.",
      "A product team adds a different chatbot to their own pages.",
      "It has no refresh, no sampling and no owner."] }
  },
  turningPoints: [
    { when: { notFlags: ["weakspot"] }, text: "You didn’t find where the errors cluster, so the controls couldn’t target them." },
    { when: { notFlags: ["sized"] }, text: "You didn’t size the leftover risk, so nobody could accept it knowingly." },
    { when: { decision: ["conditions", "escalate"], condsNone: ["accept"] }, on: ["silent"], text: "Nobody accepted the leftover risk in writing." },
    { when: { decision: ["conditions", "escalate"], condsNone: ["refresh"] }, on: ["silent"], text: "The bot wasn’t refreshed when fee pages changed, the known weak spot." },
    { when: { decision: ["approve"] }, text: "You approved with no record of the leftover risk." },
    { when: { condsAny: ["zero", "nofees"] }, text: "Your conditions demanded zero risk or removed the value." },
    { when: { decision: ["reject"] }, text: "Rejecting it led to an unreviewed chatbot elsewhere." }
  ],
  debrief: {
    lead: { right: "There was no hidden gap. The risk of wrong answers was real and known; the skill was shrinking it and getting the owner to accept the rest." },
    record: {
      title: "Risk acceptance record",
      rows: [
        ["Risk", "", "The chatbot occasionally gives wrong answers, mostly on fees after page changes."],
        ["Size", "expected impact", "About 300 wrong answers a month at 2%; fee errors cause complaints and refunds of about $35."],
        ["Compensating controls", "", "Re-index on page changes, weekly answer sampling, easy handoff and a link to the official fee schedule."],
        ["Accepted by", "owner and authority", "The Digital Service Manager, who owns the channel and its benefit; within her authority.", true],
        ["Trigger", "", "More than 20 complaints a month about bot answers reopens the decision."],
        ["Review date", "", "Three months after launch."]
      ]
    },
    writeUp: { prompt: "Who belongs in “Accepted by” (the owner and authority)?", options: [
      { text: "The Digital Service Manager, who owns the channel and its benefit", right: true },
      { text: "Fraud/Risk, because it reviewed the tool" },
      { text: "The vendor, because the errors come from its model" }],
      why: "The person who owns the benefit owns the risk. Fraud/Risk reviews and monitors, and the vendor can’t accept risk on your behalf." },
    soWhatTone: "good",
    soWhat: ["No account access, so no fraud path", "About 2% of answers are wrong", "Errors cluster on fees after page changes", "Re-indexing and sampling shrink that", "The business owner accepts the rest, with a trigger"],
    ideal: [
      "Confirm it has no account access, then ask what a wrong answer could do.",
      "Ask where the errors cluster.",
      "Size it: about 300 wrong answers a month, fee errors costing refunds.",
      "Shrink the weak spot and ask Sara to accept the rest in writing.",
      "Approve with conditions: re-indexing, sampling, handoff, a written acceptance and a complaint trigger."
    ],
    takeaway: "Some risks are worth taking. Size them, shrink the weak spot, and make sure the person who owns the benefit signs for what’s left.",
    term: "Risk acceptance (residual risk)"
  }
});
