/* Simulator scenario #30 — "Explain yourself" (upgrade adds AI explanations to an existing fraud-rule engine).
   Type: low or no risk · Level: Intermediate · Re-assessment. Company and vendor names are fictional. */
(window.SIM_SCENARIOS = window.SIM_SCENARIOS || []).push({
  id: "s30", num: 30, title: "Explain yourself", subtitle: "Fraud-rule engine upgrade that adds AI explanations to alerts",
  type: "low", area: "vendors", situation: "reassess", level: "Intermediate", minutes: 22,
  tags: { bok: ["IV.C"], concerns: ["C5", "C6"], units: ["m14a"] },
  cast: [
    { id: "ted", name: "Ted", role: "Fraud Strategy Manager", tone: "c2" },
    { id: "lou", name: "Lou", role: "Product manager, RuleGuard", tone: "c1" }
  ],
  intro: "Your own fraud-rule engine, RuleGuard, has a new version that adds AI-written explanations to alerts. Because it’s “AI in a fraud control,” it triggered a re-assessment. You have 22 minutes.",
  nodes: {
    brief: {
      type: "brief", phase: "brief", title: "Re-assessment: RuleGuard 9.0",
      fields: [
        ["Tool", "RuleGuard fraud-rule engine (approved 2021), version 9.0"],
        ["Raised by", "Automatic trigger: AI feature added to a fraud control"],
        ["What’s new", "AI writes plain-English explanations of each alert for analysts"],
        ["Decisioning", "Vendor says rules and scores are unchanged"],
        ["Users", "40 fraud analysts"]
      ],
      prompt: "Before the interview, flag anything you want to dig into. Pick up to three.", pick: 3,
      items: [
        { id: "unchanged", text: "“Rules and scores are unchanged”", good: true, why: "The key fact. If decisions are identical, the risk is small. Prove it." },
        { id: "explain", text: "AI writes explanations for analysts", good: true, why: "Explanations don’t decide, but could a wrong one mislead an analyst?" },
        { id: "trigger", text: "Triggered automatically", herring: true, why: "A good trigger. It doesn’t mean there’s a problem, only that you should look." },
        { id: "users", text: "40 analysts", why: "Context." }
      ],
      next: "opening"
    },
    opening: {
      type: "talk", phase: "opening", dim: "risk",
      lines: [{ who: "ted", say: "My analysts spend minutes working out why an alert fired. This tells them in a sentence.", mood: "open" }],
      prompt: "How do you open?",
      hints: { objective: "Does the AI touch the decision, or only describe it?" },
      choices: [
        { kind: "strong", text: "“Does the AI change any alert decision or score, or only describe decisions the rules already made?”", rapport: 5, set: ["objective"],
          fact: "Lou says the AI only reads the rule results and writes a summary; it has no access to scores or rules.",
          reply: [{ who: "lou", say: "It only reads which rules fired and writes a summary. It can’t touch scores, rules or decisions.", mood: "open" }] },
        { kind: "adequate", text: "“How long do analysts spend per alert?”", rapport: 3,
          reply: [{ who: "ted", say: "About four minutes; this could save one.", mood: "open" }],
          coach: "The value. Ask whether it touches decisions." },
        { kind: "weak", text: "“We should re-validate the whole engine.”",
          reply: [{ who: "ted", say: "The whole thing? It was validated last year.", mood: "neutral" }],
          coach: "Only re-validate what changed. Find out what that is first." },
        { kind: "counter", text: "“AI inside a fraud control is a red flag.”", rapport: -15,
          reply: [{ who: "ted", say: "It’s inside the help text, not the control.", mood: "defensive" }],
          coach: "Ask before concluding." }
      ],
      next: "demo"
    },
    demo: {
      type: "talk", phase: "walkthrough", dim: "evidence",
      lines: [
        { who: "lou", say: "An alert fires. Next to it: “Flagged because the card was used in two countries within an hour.”", mood: "open" },
        { who: "lou", say: "We ran 9.0 alongside 8.4 on a month of your traffic: same alerts.", mood: "neutral",
          note: { id: "same", kind: "clue", label: "Side-by-side run claims identical decisions — ask for the results" } }
      ],
      prompt: "What do you ask?",
      hints: { evidence: "The side-by-side results prove the key fact." },
      choices: [
        { kind: "strong", text: "“Can I see the side-by-side results and the change log for 9.0?”", set: ["confirmed"],
          fact: "The side-by-side run shows identical alerts and scores on 1.2 million transactions; the change log lists only the explanation feature.",
          reply: [{ who: "lou", say: "Here: 1.2 million transactions, zero differences in alerts or scores. The change log has the explanation feature and minor fixes.", mood: "open" }] },
        { kind: "adequate", text: "“So nothing else changed?”", set: ["assurance"],
          reply: [{ who: "lou", say: "Nothing that affects decisions.", mood: "open" }],
          coach: "Likely true. The results would prove it." },
        { kind: "weak", text: "“Could the explanation be wrong?”",
          reply: [{ who: "lou", say: "Rarely, and analysts see the rules that fired right next to it.", mood: "neutral" }],
          coach: "Fair, but the rules are shown alongside, so analysts can check it." }
      ],
      next: "enough"
    },
    enough: {
      type: "talk", phase: "probe", dim: "conseq", lines: [],
      prompt: "What now?",
      hints: { sowhat: "Worst case if an explanation is wrong?" },
      choices: [
        { kind: "strong", text: "“If an explanation is wrong, what’s the worst case, and what would catch it?”", set: ["sized"],
          fact: "Worst case: an analyst misreads an alert; the fired rules are displayed alongside, and decisions are unchanged.",
          reply: [{ who: "ted", say: "An analyst might misread it, but the actual rules are right there. The alert still fires either way.", mood: "open" }] },
        { kind: "adequate", text: "“Let’s look at the evidence.”",
          reply: [{ who: "ted", say: "Sure.", mood: "open" }],
          coach: "Fine. A quick “so what?” confirms the impact is small." },
        { kind: "weak", text: "“Let’s re-run last year’s full validation on 9.0.”", cost: 8, rapport: -5,
          reply: [{ who: "ted", say: "That’s three months for a help-text feature.", mood: "defensive" }],
          coach: "Re-validate what changed, not everything." }
      ],
      next: "evidence"
    },
    evidence: {
      type: "evidence", phase: "evidence", dim: "evidence", prompt: "Ask for one piece of evidence before you decide.", pick: 1,
      items: [
        { id: "side", quality: "strong", label: "Side-by-side results and 9.0 change log", doc: ["1.2M transactions: 0 differences in alerts or scores", "Change log: explanation feature, two minor UI fixes"], set: ["confirmed"] },
        { id: "release", quality: "adequate", label: "Release notes", doc: ["“AI explanations for every alert”"] },
        { id: "survey", quality: "weak", label: "Analyst preview feedback", doc: ["“Really helpful”"] },
        { id: "soc2", quality: "weak", label: "Vendor SOC 2", doc: ["Clean opinion"] }
      ],
      next: "decision"
    },
    decision: {
      type: "decision", phase: "decision", prompt: "What’s your call on RuleGuard 9.0?",
      conditions: [
        { id: "show", role: "right", text: "Keep the fired rules displayed next to every AI explanation" },
        { id: "sample", role: "nice", text: "Analysts flag wrong explanations in the first month" },
        { id: "trigger", role: "nice", text: "Re-review if AI ever influences scores or decisions" },
        { id: "full", role: "over", text: "Full re-validation of the rule engine", why: "Decisions are proven identical. Only the explanations changed." },
        { id: "delay", role: "over", text: "Delay the upgrade by a quarter", why: "There’s no risk to offset the lost analyst time." }
      ],
      base: { approve: 1, conditions: 0.7, escalate: 0.4 },
      weights: { show: 0.3 }
    }
  },
  decisionRights: { note: "Yours to decide: the change is to explanations, and you proved decisions are identical." },
  endings: [
    { when: { decision: ["reject"] }, ending: "over" },
    { when: { condsAny: ["full", "delay"] }, ending: "over" },
    { when: { flags: ["confirmed"] }, ending: "cleared" },
    { when: {}, ending: "faith" }
  ],
  outcomes: {
    cleared: { kind: "right", title: "Cleared efficiently", jump: "Two months later", result: "Faster analysts, same decisions", panels: [
      "RuleGuard 9.0 goes live the next week.",
      "Analysts handle 20% more alerts a day.",
      "Alert decisions match 8.4 exactly.",
      "Ted brings the next AI feature to you before it ships."] },
    faith: { kind: "faith", title: "Cleared on faith", jump: "Six months later", result: "Fine this time", panels: [
      "9.0 goes live, and decisions are unchanged.",
      "You never saw the side-by-side results.",
      "Version 10 claims the same, but changes a scoring threshold.",
      "Without the habit of checking, it goes through."] },
    over: { kind: "over", title: "Over-controlled", jump: "Three months later", result: "Months lost for help text", panels: [
      "A full re-validation takes a quarter.",
      "Analysts keep spending four minutes per alert.",
      "Fraud Strategy starts batching upgrades to avoid reviews.",
      "The next batch includes real decision changes, all at once."] }
  },
  turningPoints: [
    { when: { flags: ["assurance"], notFlags: ["confirmed"] }, on: ["faith"], text: "You accepted “nothing else changed” without seeing the side-by-side results." },
    { when: { notFlags: ["confirmed", "assurance"] }, on: ["faith"], text: "You cleared it without proving decisions were unchanged." },
    { when: { condsAny: ["full", "delay"] }, text: "You re-validated everything instead of what changed." },
    { when: { decision: ["reject"] }, text: "Rejecting a safe upgrade taught the team to batch changes." }
  ],
  debrief: {
    lead: { right: "There was no hidden gap. The re-assessment trigger did its job; your job was to check what changed and clear it." },
    record: {
      title: "Clearance note",
      rows: [
        ["Tool", "", "RuleGuard fraud-rule engine, version 9.0"],
        ["What changed", "scope", "AI writes explanations of alerts. Rules, scores and decisions unchanged."],
        ["How it was confirmed", "evidence", "Side-by-side run on 1.2M transactions with zero differences, and the change log.", true],
        ["Fraud risk", "residual risk", "Low: explanations can’t change decisions; fired rules shown alongside."],
        ["Conditions", "", "Keep fired rules displayed next to every explanation."],
        ["Re-review trigger", "", "Any change that lets AI influence scores or decisions."]
      ]
    },
    writeUp: { prompt: "Which line belongs in “How it was confirmed” (the evidence)?", options: [
      { text: "Side-by-side run on 1.2M transactions with zero differences, and the change log.", right: true },
      { text: "The release notes describe it as an explanation feature." },
      { text: "Analysts found it helpful." }],
      why: "Release notes are the vendor’s description and feedback is about value. The side-by-side run proves decisions didn’t change." },
    soWhatTone: "good",
    soWhat: ["AI only describes decisions", "Decisions proven identical", "Fired rules shown next to explanations", "Worst case: a misread explanation", "Low risk: clear it, with a trigger for decision changes"],
    ideal: [
      "Open by asking whether the AI changes decisions or only describes them.",
      "Ask for the side-by-side results and the change log.",
      "Ask one “so what?”: a wrong explanation doesn’t change the alert.",
      "Approve, keeping the fired rules visible, with a trigger for any decision change."
    ],
    takeaway: "A re-assessment trigger means “look,” not “there’s a problem.” Re-validate what changed, prove the rest didn’t, and clear it.",
    term: "Proportionate re-assessment"
  }
});
