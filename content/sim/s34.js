/* Simulator scenario #34 — "One weak document" (AI ID verification with a higher false-accept rate on one document type).
   Type: acknowledged risk · Level: Advanced. Company and vendor names are fictional. */
(window.SIM_SCENARIOS = window.SIM_SCENARIOS || []).push({
  id: "s34", num: 34, title: "One weak document", subtitle: "AI ID verification that’s weaker on one type of document",
  type: "ack", area: "identity", level: "Advanced",
  tags: { bok: ["IV.B", "IV.C"], concerns: ["C2", "C4"], units: ["m11b", "m14b"] },
  cast: [
    { id: "anya", name: "Anya", role: "Head of Onboarding", tone: "c2" },
    { id: "tomas", name: "Tomas", role: "Head of Research, IDGuard", tone: "c1" }
  ],
  intro: "Onboarding wants IDGuard for identity checks. Its independent test is strong overall, but it’s noticeably weaker on one older state ID card. Anya can accept onboarding risk within her limits. You have 30 minutes.",
  nodes: {
    brief: {
      type: "brief", phase: "brief", title: "Intake request #2445",
      fields: [
        ["Tool", "IDGuard: AI identity document and selfie verification"],
        ["Requested by", "Anya, Head of Onboarding"],
        ["Business case", "Onboarding in 5 minutes; 30% fewer drop-offs"],
        ["Independent test", "Fake documents accepted: 0.4% overall, 3.1% on the older state ID card"],
        ["Share", "The older ID card is about 6% of applicants"],
        ["Authority", "Head of Onboarding may accept up to $100K a year in expected onboarding fraud loss"]
      ],
      prompt: "Before the interview, flag anything you want to dig into. Pick up to three.", pick: 3,
      items: [
        { id: "older", text: "3.1% false accepts on the older ID card", good: true, why: "A known, specific weak spot: exactly what compensating controls are for." },
        { id: "share", text: "6% of applicants use that card", good: true, why: "Small enough to treat differently without slowing most customers." },
        { id: "authority", text: "Anya may accept up to $100K a year", good: true, why: "Once you size the risk, this decides whether she can accept it." },
        { id: "drop", text: "30% fewer drop-offs", why: "The business case." }
      ],
      next: "opening"
    },
    opening: {
      type: "talk", phase: "opening", dim: "risk",
      lines: [{ who: "anya", say: "IDGuard beat every other vendor in the independent test. It’s just that one card.", mood: "open" }],
      prompt: "How do you open?",
      hints: { objective: "The weak spot is already known. Ask why, and what could be done for that card alone." },
      choices: [
        { kind: "strong", text: "“Why is it weaker on that card, and could applicants using it take an extra step without slowing everyone else?”", rapport: 5, set: ["objective"],
          fact: "The older card has fewer security features to check. IDGuard can route that card type to an extra data check or to a person.",
          reply: [{ who: "tomas", say: "It has fewer security features to check. We can route that card type to an extra data check, or to your team.", mood: "open" }] },
        { kind: "adequate", text: "“How did it compare with other vendors?”", rapport: 3,
          reply: [{ who: "anya", say: "Best overall by a distance.", mood: "open" }],
          coach: "Good to know. Now focus on the weak spot." },
        { kind: "weak", text: "“Can we re-test it ourselves on every document type?”", cost: 6,
          reply: [{ who: "anya", say: "The independent test already did that.", mood: "neutral" }],
          coach: "The independent test already found the weak spot. Act on it rather than repeat it." },
        { kind: "counter", text: "“3.1% is unacceptable.”", rapport: -15,
          reply: [{ who: "anya", say: "Our manual team is worse than that on the same card.", mood: "defensive" }],
          coach: "Compared with what? Size it, then shrink it." }
      ],
      next: "demo"
    },
    demo: {
      type: "talk", phase: "walkthrough", dim: "evidence",
      lines: [
        { who: "tomas", say: "Here’s an older card. Fewer features to check, so our confidence is lower.", mood: "neutral" },
        { who: "tomas", say: "Fraud rings know which cards are weaker. They’ll shift to that one if nothing changes.", mood: "neutral",
          note: { id: "shift", kind: "clue", label: "Fraudsters will shift to the weaker card" } }
      ],
      prompt: "Tomas is being candid. What do you ask?",
      hints: { sowhat: "If fraud shifts to the weak card, how much could it cost, with and without an extra step?" },
      choices: [
        { kind: "strong", text: "“If fraud shifts to that card, what’s the expected loss with and without an extra data check?”", set: ["weakspot"],
          fact: "Pilot modelling: about $180K a year if nothing changes; about $40K with an external data check on that card.",
          reply: [{ who: "tomas", say: "On your pilot volumes, about $180K a year without changes. With an external data check on that card, about $40K.", mood: "open" }] },
        { kind: "adequate", text: "“Will the vendor fix the card?”", set: ["claim"],
          reply: [{ who: "tomas", say: "We’re working on it. Maybe next year.", mood: "neutral" }],
          coach: "Maybe isn’t a control. Ask what to do in the meantime." },
        { kind: "weak", text: "“Which other cards are weak?”",
          reply: [{ who: "tomas", say: "None, according to the test.", mood: "neutral" }],
          coach: "The test already answered that." }
      ],
      next: "size"
    },
    size: {
      type: "talk", phase: "probe", dim: "conseq", lines: [],
      prompt: "What do the numbers tell you about who can accept it?",
      hints: { sowhat: "Compare each figure with the $100K Anya may accept." },
      choices: [
        { kind: "strong", text: "“So with the extra check it’s about $40K, within Anya’s $100K. Without it, $180K is above her authority?”", set: ["sized"],
          fact: "With the extra check, expected loss (~$40K) is within Anya’s authority; without it (~$180K), it would need the risk committee.",
          reply: [{ who: "anya", say: "Right. With the extra check, it’s mine to sign. Without it, it goes to committee.", mood: "open" }] },
        { kind: "adequate", text: "“Is $40K a lot for us?”",
          reply: [{ who: "anya", say: "Less than we lose today on that card.", mood: "neutral" }],
          coach: "Good context. Compare it with her authority too." },
        { kind: "weak", text: "“Numbers like these are just guesses.”",
          reply: [{ who: "tomas", say: "They’re estimates, from your pilot.", mood: "neutral" }],
          coach: "Estimates are what risk acceptance is built on. Use them." }
      ],
      next: "owner"
    },
    owner: {
      type: "talk", phase: "probe", dim: "risk", lines: [],
      prompt: "How do you close out?",
      hints: { better: "Shrink the weak spot, then put the acceptance with the right person, with a trigger." },
      choices: [
        { kind: "strong", text: "“Anya, with the extra check on that card, will you accept the remaining risk in writing, with a trigger on that card’s fraud rate?”", set: ["owner"],
          reply: [{ who: "anya", say: "Yes. It’s within my limit, and it’s my process.", mood: "open" }] },
        { kind: "adequate", text: "“Fraud/Risk will monitor that card.”", set: ["fr_owns"],
          reply: [{ who: "anya", say: "Thanks.", mood: "open" }],
          coach: "Monitoring helps, but Anya owns onboarding and its benefit." },
        { kind: "weak", text: "“Let’s go live and watch it.”", set: ["noowner"],
          reply: [{ who: "anya", say: "Fine.", mood: "open" }],
          coach: "No owner and no trigger means nobody acts when it grows." }
      ],
      next: "evidence"
    },
    evidence: {
      type: "evidence", phase: "evidence", dim: "evidence", prompt: "Ask for two pieces of evidence before you decide.", pick: 2,
      items: [
        { id: "test", quality: "strong", label: "Independent test results by document type", doc: ["Overall false accepts: 0.4%", "Older state ID card: 3.1%", "All other types: under 0.6%"], set: ["weakspot"] },
        { id: "model", quality: "strong", label: "Loss model with and without the extra data check", doc: ["No change: about $180K a year", "With external data check on that card: about $40K"], set: ["weakspot"] },
        { id: "compare", quality: "adequate", label: "Vendor comparison", doc: ["IDGuard best overall of 5 vendors"] },
        { id: "promo", quality: "weak", label: "Vendor roadmap slide", doc: ["“Older-card model improvements coming”"] }
      ],
      next: "decision"
    },
    decision: {
      type: "decision", phase: "decision", prompt: "What’s your call on IDGuard?",
      conditions: [
        { id: "stepup", role: "right", text: "Applicants using the older card get an external data check before the account opens" },
        { id: "monitor", role: "right", text: "Monthly fraud rate for accounts opened with that card" },
        { id: "accept", role: "right", text: "Written risk acceptance by the Head of Onboarding" },
        { id: "trigger", role: "right", text: "Trigger: fraud rate on that card above twice the forecast reopens the decision" },
        { id: "review", role: "right", text: "Re-test when the vendor updates its older-card model" },
        { id: "turnaway", role: "over", text: "Reject applicants using the older card", why: "Turning away genuine customers for their ID card raises fairness and complaint risks. The extra check handles it." },
        { id: "allmanual", role: "over", text: "Send every application to a person as well", why: "The weakness is one card. Treat that card." }
      ],
      weights: { stepup: 0.3, monitor: 0.15, accept: 0.25, trigger: 0.2, review: 0.1 }
    }
  },
  decisionRights: { note: "This was Anya’s to accept, because with the extra data check the expected loss (about $40K) is within her $100K limit. Without the check, it (about $180K) would have needed the risk committee." },
  endings: [
    { when: { decision: ["reject"] }, ending: "over" },
    { when: { condsAny: ["turnaway", "allmanual"] }, ending: "over" },
    { when: { decision: ["conditions", "escalate"], condsAll: ["stepup", "accept", "trigger"] }, ending: "documented" },
    { when: { decision: ["conditions", "escalate"], condsAll: ["accept"], condsNone: ["stepup"] }, ending: "authority" },
    { when: {}, ending: "silent" }
  ],
  outcomes: {
    documented: { kind: "right", title: "Accepted and documented", jump: "Six months later", result: "Fraud shift absorbed, within forecast", panels: [
      "IDGuard goes live; most customers onboard in five minutes.",
      "Fraud rings shift to the older card, as predicted.",
      "The extra data check stops most of them; losses stay near $40K a year.",
      "The trigger never fires. Anya’s acceptance is on file."] },
    authority: { kind: "missed", title: "Accepted above authority", jump: "Six months later", result: "About $90K lost in six months", panels: [
      "Anya signs the acceptance, but without the extra check.",
      "Fraud shifts to the older card. Losses run at about $180K a year.",
      "That was above her $100K authority from the start.",
      "Internal audit raises a finding on the acceptance."] },
    silent: { kind: "missed", title: "Accepted silently", jump: "Six months later", result: "Losses nobody owned", panels: [
      "IDGuard goes live with no plan for the older card.",
      "Fraud shifts to it within weeks.",
      "Losses grow past $90K in six months before anyone looks.",
      "There’s no acceptance and no trigger on record."] },
    over: { kind: "over", title: "Over-controlled", jump: "Four months later", result: "Customers turned away, complaints rising", panels: [
      "Applicants with the older card are rejected or queued.",
      "Most of them are genuine, often older customers.",
      "Complaints rise, and a regulator asks about fair access.",
      "The controls are rolled back in a hurry."] }
  },
  turningPoints: [
    { when: { notFlags: ["weakspot"] }, text: "You didn’t size the loss with and without an extra check." },
    { when: { notFlags: ["sized"] }, text: "You didn’t compare the expected loss with Anya’s authority." },
    { when: {}, on: ["authority"], text: "Without the extra check, expected loss (about $180K) was above Anya’s $100K authority." },
    { when: { decision: ["conditions", "escalate"], condsNone: ["accept"] }, on: ["silent"], text: "Nobody accepted the leftover risk in writing." },
    { when: { decision: ["approve"] }, text: "You approved with no plan for the known weak spot." },
    { when: { condsAny: ["turnaway", "allmanual"] }, text: "Your conditions treated every applicant, or every older-card holder, as a suspect." },
    { when: { decision: ["reject"] }, text: "Rejecting the best tool tested kept the worse manual process." }
  ],
  debrief: {
    lead: { right: "There was no hidden gap. The weakness was known and published; the skill was shrinking it so it fell within the owner’s authority, then documenting it." },
    record: {
      title: "Risk acceptance record",
      rows: [
        ["Risk", "", "Fake versions of the older state ID card pass IDGuard more often (3.1% vs. 0.4%)."],
        ["Size", "expected loss", "About $180K a year with no change; about $40K with an external data check on that card."],
        ["Compensating controls", "", "External data check for that card, monthly fraud rate by document type, re-test on model updates."],
        ["Accepted by", "owner and authority", "The Head of Onboarding, because expected loss with the controls (about $40K) is within her $100K limit.", true],
        ["Trigger", "", "Fraud rate on that card above twice the forecast reopens the decision."],
        ["Review date", "", "Six months after launch, or on the vendor’s model update."]
      ]
    },
    writeUp: { prompt: "Who belongs in “Accepted by” (the owner and authority)?", options: [
      { text: "The Head of Onboarding, because with the controls the expected loss is within her limit", right: true },
      { text: "The risk committee, because any known weakness must go there" },
      { text: "Fraud/Risk, because it found the weakness" }],
      why: "Known weaknesses don’t automatically go to committee: the size decides. With the extra check, it’s within Anya’s authority. Fraud/Risk reviews; it doesn’t own." },
    soWhatTone: "good",
    soWhat: ["One card is weaker than the rest", "Fraud will shift to it", "About $180K a year with no change, $40K with a data check", "With the check, it’s within the owner’s limit", "The owner accepts it, with a trigger"],
    ideal: [
      "Ask why it’s weaker on that card and whether that card alone can take an extra step.",
      "Size the loss with and without the extra check.",
      "Compare both figures with Anya’s $100K authority.",
      "Ask Anya to accept the rest in writing with a trigger.",
      "Approve with conditions: the extra check, monitoring, the acceptance, the trigger and a re-test on updates."
    ],
    takeaway: "Who can accept a risk depends on its size after controls. Shrink the weak spot first; it may bring the decision within the owner’s authority.",
    term: "Delegated risk authority"
  }
});
