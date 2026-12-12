/* Simulator scenario #32 — "Paid today" (instant seller payouts with AI risk scoring).
   Type: acknowledged risk · Level: Intermediate. The risk is real and worth taking; the skill is sizing it,
   shrinking the weak spot, and getting the right person at the right level to own what's left.
   Escalation is REQUIRED here: expected losses after controls exceed what a business owner may accept.
   Company and vendor names are fictional. */
(window.SIM_SCENARIOS = window.SIM_SCENARIOS || []).push({
  id: "s32",
  num: 32,
  title: "Paid today",
  subtitle: "Instant payouts for marketplace sellers, scored by AI",
  type: "ack",
  area: "payments",
  level: "Intermediate",
  minutes: 30,
  rapport: 70,
  tags: { bok: ["IV.B", "IV.C"], concerns: ["C2"], units: ["m11a", "m12", "m14b"] },
  cast: [
    { id: "luis", name: "Luis", role: "Head of Marketplace", tone: "c2" },
    { id: "amira", name: "Amira", role: "Risk lead, PayQuick", tone: "c1" }
  ],
  intro: "Marketplace wants to pay sellers instantly instead of after seven days, with PayQuick’s AI scoring every payout. Luis is worried about losing top sellers to competitors. You have 30 minutes.",

  start: "brief",
  nodes: {
    brief: {
      type: "brief", phase: "brief",
      title: "Intake request #2331",
      fields: [
        ["Tool", "PayQuick: instant seller payouts with AI risk scoring"],
        ["Requested by", "Luis, Head of Marketplace"],
        ["Business case", "About $2M a year in added revenue from keeping top sellers"],
        ["Vendor claim", "“Pay sellers in minutes. Our AI keeps fraud losses low.”"],
        ["Payout volume", "About $40M a year"],
        ["Today", "Sellers wait 7 days; fraud losses about 0.05% of volume ($20K a year)"],
        ["Risk appetite", "A business owner may accept up to $25K a year in expected fraud loss; above that, the risk committee decides"],
        ["Data", "Seller ID documents stored by PayQuick"]
      ],
      prompt: "Before the interview, flag anything you want to dig into. Pick up to three.",
      pick: 3,
      items: [
        { id: "recall", text: "Instant payouts replace a 7-day wait", good: true, why: "The wait is what lets chargebacks arrive before money leaves. Instant payouts remove it." },
        { id: "low", text: "“Our AI keeps fraud losses low”", good: true, why: "How low, and where is the model weakest? “Low” isn’t a number." },
        { id: "appetite", text: "The $25K limit on what a business owner may accept", good: true, why: "Once you size the risk, this decides who can accept it." },
        { id: "ids", text: "Seller ID documents stored by PayQuick", herring: true, why: "A privacy and vendor-terms question. Note it and route it." },
        { id: "rev", text: "About $2M a year in added revenue", why: "The value at stake. You’ll weigh the risk against it, but it isn’t a risk signal." }
      ],
      next: "opening"
    },

    opening: {
      type: "talk", phase: "opening", dim: "risk",
      lines: [{ who: "luis", say: "Our best sellers are leaving for marketplaces that pay the same day.", mood: "open" }],
      prompt: "How do you open?",
      hints: {
        objective: "What does the AI decide, and what happens to the money once it says yes?",
        scenario: "Who would want to be paid before chargebacks can catch up? Think fake sellers."
      },
      choices: [
        { kind: "strong", text: "“What does the AI decide, and what happens to the money once it says yes?”",
          rapport: 5, set: ["objective"], fact: "Approved payouts go out in minutes and can’t be recalled.",
          reply: [{ who: "luis", say: "It scores each payout. If it passes, the money’s gone in minutes. There’s no recall.", mood: "open" }] },
        { kind: "adequate", text: "“Why instant payouts now?”",
          rapport: 3, fact: "Competitors pay the same day; top sellers are starting to leave.",
          reply: [{ who: "luis", say: "Two competitors launched same-day payouts this year. We’ve lost four big sellers already.", mood: "open" }],
          coach: "Good context. You still need to know what happens to the money once the AI says yes." },
        { kind: "weak", text: "“Is PayQuick PCI compliant?”",
          reply: [{ who: "amira", say: "Yes, Level 1.", mood: "neutral" }],
          coach: "A card-security question. The fraud question is who gets paid before you find out they’re fake." },
        { kind: "counter", text: "“Isn’t this just paying fraudsters faster?”",
          rapport: -15,
          reply: [{ who: "luis", say: "It’s paying our best sellers faster. That’s the point.", mood: "defensive" }],
          coach: "Luis hears that as a no before you’ve started. Ask how it works first." }
      ],
      next: "demo"
    },

    demo: {
      type: "talk", phase: "walkthrough", dim: "evidence",
      lines: [
        { who: "amira", say: "Every payout gets a risk score in under a second.", mood: "neutral" },
        { who: "amira", say: "High-confidence payouts go out instantly. Low scores wait the usual seven days.", mood: "open" },
        { who: "amira", say: "At other marketplaces, it cut fraud losses by two-thirds against the rules it replaced.", mood: "open" },
        { who: "amira", say: "Honestly, no model catches everything.", mood: "neutral",
          note: { id: "weak", kind: "clue", label: "“No model catches everything.” Where is it weakest?" } },
        { who: "luis", say: "And seller ID documents stay with PayQuick, not us.", mood: "neutral",
          note: { id: "ids", kind: "herring", label: "Seller IDs held by PayQuick (route to Privacy)" } }
      ],
      prompt: "Amira has been candid. What do you ask?",
      hints: {
        scenario: "A fake seller with no history: what does the model have to go on?",
        evidence: "“Two-thirds fewer losses” is an average. Ask where the remaining losses come from."
      },
      choices: [
        { kind: "strong", text: "“Which fraud can the model not stop?”",
          set: ["weakspot"], fact: "The model is weakest on first-time sellers with no history; most remaining losses come from them.",
          reply: [{ who: "amira", say: "First-time sellers. With no history, there’s little to score. That’s where most of the losses come from.", mood: "open" }] },
        { kind: "adequate", text: "“How good is the model overall?”",
          set: ["claim"],
          reply: [{ who: "amira", say: "Two-thirds fewer losses than the rules it replaced.", mood: "open" }],
          coach: "True and useful, but an average hides where the leftover risk sits." },
        { kind: "weak", text: "“How fast is the scoring?”",
          reply: [{ who: "amira", say: "Under a second, every time.", mood: "open" }],
          coach: "Speed is the selling point. It isn’t the risk." },
        { kind: "counter", text: "“So you admit it lets fraud through?”",
          rapport: -15,
          reply: [{ who: "amira", say: "Every control lets some through. I was being straight with you.", mood: "defensive" }],
          coach: "Amira was candid, and that answer punished it. Vendors who are honest about limits are the ones you want." }
      ],
      nextIf: [{ if: "weakspot", go: "size" }],
      next: "recover"
    },

    recover: {
      type: "talk", phase: "probe", dim: "evidence",
      lines: [],
      prompt: "You know losses fall overall. What do you still need?",
      hints: { evidence: "Break the losses down. Where do the rest come from?" },
      choices: [
        { kind: "strong", text: "“Where do the remaining losses come from? Can you break them down?”",
          set: ["weakspot"], fact: "Most remaining losses come from first-time sellers in their first month.",
          reply: [{ who: "amira", say: "Mostly first-time sellers in their first month. With no history, there’s little to score.", mood: "open" }] },
        { kind: "adequate", text: "“What’s the worst loss rate any of your clients has had?”",
          reply: [{ who: "amira", say: "About 0.3%, at a marketplace that skipped our setup advice.", mood: "neutral" }],
          coach: "A useful worst case. Now ask what drives losses, so you can target it." },
        { kind: "weak", text: "“Sounds good. Let’s keep going.”",
          set: ["accepted"],
          reply: [{ who: "luis", say: "Great.", mood: "open" }],
          coach: "You haven’t found where the risk sits, so you can’t shrink it." }
      ],
      next: "size"
    },

    size: {
      type: "talk", phase: "probe", dim: "conseq",
      lines: [],
      prompt: "Time to put a number on it. What do you ask?",
      hints: {
        sowhat: "Expected loss in dollars, and what a bad month looks like. That decides who can accept it.",
        notice: "How long until a chargeback arrives after an instant payout?"
      },
      choices: [
        { kind: "strong", text: "“On our $40M of payouts, what loss rate should we expect, and what does a bad month look like?”",
          set: ["sized"], fact: "Pilot on your data: 0.15% of volume, about $60K a year, versus $20K today. A fraud ring could double a month’s losses.",
          reply: [
            { who: "amira", say: "On your pilot data, about 0.15%, or sixty thousand a year. A fraud ring could double a month’s losses.", mood: "neutral" },
            { who: "luis", say: "Against two million in revenue, I can live with that.", mood: "open" }
          ] },
        { kind: "adequate", text: "“Is that more than we lose today?”",
          reply: [{ who: "luis", say: "Somewhat more, I’d guess.", mood: "neutral" }],
          coach: "Put a number on it. A risk nobody has sized is a risk nobody can accept." },
        { kind: "weak", text: "“Let’s not worry about numbers yet.”",
          reply: [{ who: "luis", say: "Fine by me.", mood: "open" }],
          coach: "Without a number, you can’t tell whether this is Luis’s risk to accept or the committee’s." }
      ],
      next: "better"
    },

    better: {
      type: "talk", phase: "probe", dim: "risk",
      lines: [],
      prompt: "How would you shrink the weak spot without losing the benefit?",
      hints: {
        better: "Target the weak spot (new sellers), not every seller.",
        sod: "Established sellers are low risk. Don’t make them pay for the new ones."
      },
      choices: [
        { kind: "strong", text: "“Could new sellers wait 72 hours on their first payout, with a cap for their first 30 days?”",
          set: ["shrink"], fact: "A first-payout hold and 30-day caps for new sellers roughly halve the expected loss, to about $33K a year. Established sellers are still paid in minutes.",
          reply: [
            { who: "amira", say: "Both are settings. On your pilot data, that roughly halves the expected loss, to about thirty-three thousand a year.", mood: "open" },
            { who: "luis", say: "And established sellers still get paid in minutes? Then yes.", mood: "open" }
          ] },
        { kind: "adequate", text: "“Can you raise the score threshold so fewer payouts go out instantly?”",
          reply: [{ who: "amira", say: "We can, but it slows down good sellers too.", mood: "neutral" }],
          coach: "It works, but it taxes every seller. Target the weak spot instead." },
        { kind: "weak", text: "“What if every payout waited 72 hours?”",
          rapport: -10,
          reply: [{ who: "luis", say: "Then it isn’t instant payouts. We’d be back where we started.", mood: "defensive" }],
          coach: "That removes the value for the sellers who aren’t the problem." }
      ],
      next: "owner"
    },

    owner: {
      type: "talk", phase: "probe", dim: "risk",
      lines: [],
      prompt: "Who should own what’s left?",
      hints: {
        better: "The person who owns the benefit should own the risk, at a level they’re allowed to accept.",
        ccce: "How would you write the acceptance down: risk, size, controls, owner, trigger, review date?"
      },
      choices: [
        { kind: "strong", text: "“Luis, you own the benefit. Will you sponsor a written risk acceptance, with a loss trigger that reopens the decision?”",
          set: ["owner"],
          reply: [{ who: "luis", say: "That’s fair. Where does it need to go for sign-off?", mood: "open" }] },
        { kind: "adequate", text: "“Fraud/Risk will keep an eye on the losses.”",
          set: ["fr_owns"],
          reply: [{ who: "luis", say: "Thanks. That helps.", mood: "open" }],
          coach: "Monitoring is your job. Owning the risk belongs with the person who owns the benefit, at the right level." },
        { kind: "weak", text: "“Let’s approve it and see how it goes.”",
          set: ["noowner"],
          reply: [{ who: "luis", say: "Works for me.", mood: "open" }],
          coach: "If nobody owns the leftover risk, nobody notices when it grows." }
      ],
      next: "evidence"
    },

    evidence: {
      type: "evidence", phase: "evidence", dim: "evidence",
      prompt: "Ask for two pieces of evidence before you decide.",
      pick: 2,
      items: [
        { id: "pilot", quality: "strong", label: "Pilot results on your own transactions, split by new and established sellers",
          doc: ["Overall loss rate: 0.15% of payout volume", "First-time sellers: 0.9% loss rate (78% of all losses)", "Established sellers: 0.04%"],
          set: ["weakspot", "saw_pilot"], why: "Sizes the risk on your own data and shows where it sits." },
        { id: "timing", quality: "strong", label: "Chargeback timing data",
          doc: ["Median chargeback arrives 18 days after payout", "95% arrive within 45 days"],
          set: ["saw_timing"], why: "Shows why instant payouts change the risk: money leaves weeks before fraud shows up." },
        { id: "general", quality: "adequate", label: "PayQuick performance report across all clients",
          doc: ["Average loss reduction: 66% against rules", "Client loss rates: 0.08% to 0.30%"],
          why: "A useful range, but not your sellers or your mix." },
        { id: "cases", quality: "weak", label: "Case studies from other marketplaces",
          doc: ["Three marketplace success stories", "No loss figures by seller type"],
          why: "Stories, not numbers." }
      ],
      next: "decision"
    },

    decision: {
      type: "decision", phase: "decision",
      prompt: "Time to decide. What’s your call on PayQuick?",
      conditions: [
        { id: "hold", role: "right", text: "72-hour hold on each new seller’s first payout" },
        { id: "cap", role: "right", text: "Payout cap for new sellers in their first 30 days" },
        { id: "accept", role: "right", text: "Written risk acceptance: the expected loss, the owner and the controls" },
        { id: "monitor", role: "right", text: "Monthly loss-rate monitoring by Fraud/Risk, split by seller type" },
        { id: "trigger", role: "right", text: "Loss trigger: above 0.2% of volume, the decision is reopened" },
        { id: "review", role: "right", text: "Review six months after launch" },
        { id: "holdall", role: "over", text: "72-hour hold on every payout", why: "It removes the instant-payout value for the sellers who aren’t the problem." },
        { id: "zero", role: "over", text: "No fraud losses above today’s level allowed", why: "That rules out the business case. The point is to size a small increase and accept it knowingly." },
        { id: "docs", role: "offscope", text: "Bring seller ID documents in-house before approval", why: "A privacy and vendor-terms question. Route it to its owner." }
      ],
      weights: { hold: 0.2, cap: 0.15, accept: 0.25, monitor: 0.15, trigger: 0.15, review: 0.1 }
    }
  },

  decisionRights: {
    escalate: "required",
    note: "This one needed the risk committee. Even with the controls, the expected loss (about $33K a year) is above the $25K a business owner may accept. Luis sponsors it because he owns the benefit; the committee accepts it, using your review and conditions.",
    escalatePanel: "The risk committee meets the following week. With Luis sponsoring and your conditions attached, it accepts the risk in ten minutes and records the trigger."
  },

  endings: [
    { when: { decision: ["reject"] }, ending: "over" },
    { when: { condsAny: ["holdall", "zero"] }, ending: "over" },
    { when: { decision: ["escalate"], condsAll: ["hold", "accept", "trigger"] }, ending: "documented" },
    { when: { decision: ["conditions"], condsAll: ["hold", "accept", "trigger"] }, ending: "authority" },
    { when: {}, ending: "silent" }
  ],

  outcomes: {
    documented: { kind: "right", title: "Accepted and documented", jump: "Five months later", result: "Losses within forecast; the trigger worked",
      panels: [
        "Instant payouts launch. Top sellers stay, and new ones sign up.",
        "In month 5, a fraud ring opens new seller accounts. The first-payout hold and 30-day caps limit each one.",
        "The loss rate touches 0.18%. Monitoring shows it, and the agreed plan tightens new-seller holds.",
        "The committee’s record shows who accepted what. Nobody is surprised."
      ] },
    authority: { kind: "missed", title: "Accepted above authority", jump: "Five months later", result: "Controls worked, but the approval didn’t hold up",
      panels: [
        "Instant payouts launch with your controls in place.",
        "A fraud ring hits new sellers. Losses rise, but stay close to forecast.",
        "Internal audit reviews the approval: expected losses were above the $25K a business owner may accept.",
        "The controls worked, but the decision had no valid owner. Audit raises a finding on the approval."
      ] },
    silent: { kind: "missed", title: "Accepted silently", jump: "Five months later", result: "Losses at 0.4%, a pace of $160K a year",
      panels: [
        "Instant payouts launch. Nobody wrote down the expected loss or who owned it.",
        "A fraud ring targets new sellers and finds the gaps nobody closed.",
        "Losses reach 0.4% of volume before anyone notices, a pace of about $160,000 a year.",
        "The CFO asks who accepted this risk. There’s no record and no trigger."
      ] },
    over: { kind: "over", title: "Over-controlled", jump: "Four months later", result: "Business case lost",
      panels: [
        "Your conditions mean sellers still wait days to be paid.",
        "A competitor launches true instant payouts.",
        "Twelve of your top 50 sellers move to the competitor.",
        "Luis’s next idea goes straight to the CFO, skipping Fraud/Risk."
      ] }
  },

  turningPoints: [
    { when: { notFlags: ["weakspot"] }, text: "You didn’t find where the model is weakest, so the controls couldn’t target it." },
    { when: { notFlags: ["sized"] }, text: "You didn’t put a number on the expected loss, and the number is what decides who may accept it." },
    { when: {}, on: ["authority"], text: "Expected losses after controls (about $33K) were above the $25K a business owner may accept. This needed the risk committee." },
    { when: { decision: ["conditions", "escalate"], condsNone: ["accept"] }, on: ["silent"], text: "Nothing recorded who accepted the leftover risk." },
    { when: { decision: ["conditions", "escalate"], condsNone: ["trigger"] }, on: ["silent"], text: "Nothing said what loss level would reopen the decision." },
    { when: { decision: ["conditions", "escalate"], condsNone: ["hold"] }, on: ["silent"], text: "Without a hold on new sellers’ first payouts, the model’s weak spot stayed open." },
    { when: { decision: ["approve"] }, text: "You approved with no conditions and no record of the risk." },
    { when: { condsAny: ["holdall", "zero"] }, text: "Your conditions removed the value instead of the weak spot." },
    { when: { decision: ["reject"] }, text: "Rejecting a risk worth taking cost the business its best sellers." }
  ],

  debrief: {
    lead: {
      right: "There was no hidden gap. The risk was real and known. The skill was sizing it, shrinking the weak spot and getting the right person, at the right level, to own what’s left.",
      missed: "The risk was real and known from the start. What went wrong was how it was owned.",
      over: "The risk was worth taking. The controls removed the value instead of the weak spot."
    },
    record: {
      title: "Risk acceptance record",
      rows: [
        ["Risk", "", "Fraudulent new sellers may be paid before chargebacks arrive."],
        ["Size", "expected loss", "About 0.15% of payouts ($60K a year) before controls; about $33K a year with them, against about $2M a year in value."],
        ["Compensating controls", "", "72-hour hold on first payouts, 30-day caps for new sellers, monthly loss-rate monitoring."],
        ["Accepted by", "owner and authority", "The risk committee, sponsored by the Head of Marketplace, because expected losses exceed the $25K a business owner may accept.", true],
        ["Trigger", "", "A loss rate above 0.2% of volume reopens the decision."],
        ["Review date", "", "Six months after launch."]
      ]
    },
    writeUp: {
      prompt: "Who belongs in “Accepted by” (the owner and authority)?",
      options: [
        { text: "The risk committee, sponsored by the Head of Marketplace", right: true },
        { text: "The Head of Marketplace, because he owns the benefit" },
        { text: "Fraud/Risk, because it did the review" }
      ],
      why: "Luis sponsors it because he owns the benefit, but the expected loss after controls (about $33K) is above the $25K he may accept alone. Fraud/Risk reviews and monitors; it doesn’t own the risk."
    },
    soWhatTone: "good",
    soWhat: [
      "The model is weakest on first-time sellers",
      "Instant payouts can’t be recalled, and chargebacks take weeks",
      "Expected loss: about $60K a year, about $33K with controls",
      "That’s above what a business owner may accept alone",
      "The risk committee accepts it, with a trigger and a review date"
    ],
    ideal: [
      "Open by asking what the AI decides and whether money can be recalled.",
      "Ask which fraud the model can’t stop: first-time sellers.",
      "Size it on your own data: about $60K a year, and a bad month could double.",
      "Shrink the weak spot without touching established sellers: hold first payouts, cap new sellers.",
      "Ask Luis to sponsor a written acceptance with a loss trigger.",
      "Notice that about $33K is above the $25K limit, and recommend it to the risk committee with your conditions."
    ],
    takeaway: "AI fraud scoring lowers risk but never to zero. Find where the model is weakest, cap that exposure, size what’s left, and make sure the right person, at the right level, owns it.",
    term: "Risk acceptance (residual risk)"
  }
});
