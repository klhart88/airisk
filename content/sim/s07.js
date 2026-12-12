/* Simulator scenario #7 — "Sounds like me" (voice biometrics for call-center authentication).
   Type: risk present · Level: Intermediate. Company and vendor names are fictional. */
(window.SIM_SCENARIOS = window.SIM_SCENARIOS || []).push({
  id: "s07", num: 7, title: "Sounds like me", subtitle: "Voice biometrics that authenticate callers to the contact center",
  type: "risk", area: "identity", level: "Intermediate",
  tags: { bok: ["IV.A", "IV.B"], concerns: ["C2", "C4"], units: ["m11b", "m13"] },
  cast: [
    { id: "hana", name: "Hana", role: "Head of Contact Center", tone: "c2" },
    { id: "victor", name: "Victor", role: "Sales engineer, VoiceKey", tone: "c1" }
  ],
  intro: "The contact center wants VoiceKey to recognise customers by their voice, replacing security questions. Hana says callers hate the questions. You have 30 minutes.",
  nodes: {
    brief: {
      type: "brief", phase: "brief", title: "Intake request #2358",
      fields: [
        ["Tool", "VoiceKey: voice biometric authentication for phone banking"],
        ["Requested by", "Hana, Head of Contact Center"],
        ["Business case", "Cuts 40 seconds from each call; 1.2 million calls a year"],
        ["Vendor claim", "“Your voice is your password.”"],
        ["What a pass allows", "Full phone banking, including transfers to new payees"],
        ["Data", "Voiceprints stored by the vendor"]
      ],
      prompt: "Before the interview, flag anything you want to dig into. Pick up to three.", pick: 3,
      items: [
        { id: "password", text: "“Your voice is your password”", good: true, why: "If voice is the only factor, a cloned voice is a stolen password." },
        { id: "payees", text: "A pass allows transfers to new payees", good: true, why: "That’s the high-value action a fraudster wants. Does it need anything else?" },
        { id: "prints", text: "Voiceprints stored by the vendor", herring: true, why: "Biometric data is a serious privacy question. Route it to Privacy and Legal." },
        { id: "seconds", text: "Cuts 40 seconds from each call", why: "The business case." }
      ],
      next: "opening"
    },
    opening: {
      type: "talk", phase: "opening", dim: "risk",
      lines: [{ who: "hana", say: "Customers forget their answers and get angry before we’ve even started.", mood: "open" }],
      prompt: "How do you open?",
      hints: { objective: "Is voice the only factor, and what can a caller do once they pass?", scenario: "Voice-cloning tools need a few seconds of audio from a video or voicemail." },
      choices: [
        { kind: "strong", text: "“Once someone passes voice, what can they do, and is voice the only thing we check?”", rapport: 5, set: ["objective"],
          fact: "Voice is the only factor. A pass unlocks full phone banking, including transfers to new payees.",
          reply: [{ who: "hana", say: "Voice replaces the questions entirely. After that, they can do anything an agent can do for them, transfers included.", mood: "open" }] },
        { kind: "adequate", text: "“How many calls fail the questions today?”", rapport: 3,
          reply: [{ who: "hana", say: "About one in six.", mood: "open" }],
          coach: "Good context. Ask what a pass unlocks." },
        { kind: "weak", text: "“Which languages does it support?”",
          reply: [{ who: "victor", say: "Forty, and it’s language-independent anyway.", mood: "open" }],
          coach: "A feature question." },
        { kind: "counter", text: "“Haven’t you heard of voice cloning?”", rapport: -15,
          reply: [{ who: "victor", say: "Of course. We’re not amateurs.", mood: "defensive" }],
          coach: "A loaded question gets a defensive answer. Ask what it was tested against." }
      ],
      next: "demo"
    },
    demo: {
      type: "talk", phase: "walkthrough", dim: "evidence",
      lines: [
        { who: "victor", say: "The customer says a passphrase. We compare it to their voiceprint in two seconds.", mood: "neutral" },
        { who: "victor", say: "We detect recordings, so playing back a voicemail won’t work.", mood: "open",
          note: { id: "replay", kind: "clue", label: "Detects recordings. What about a voice generated live by AI?" } },
        { who: "hana", say: "Once they’re through, the agent can set up a new payee straight away.", mood: "neutral",
          note: { id: "payee", kind: "clue", label: "New payees allowed straight after a voice pass" } },
        { who: "victor", say: "Voiceprints are stored encrypted on our side.", mood: "neutral",
          note: { id: "prints", kind: "herring", label: "Voiceprints held by vendor (route to Privacy and Legal)" } }
      ],
      prompt: "What do you ask?",
      hints: { evidence: "Recording detection and synthetic-voice detection are different tests. Which was done?", better: "Does voice have to carry the high-value actions alone?" },
      choices: [
        { kind: "strong", text: "“Was it tested against AI-generated voices, not just recordings? And does a new payee need anything beyond voice?”", set: ["clue"],
          fact: "Tested against replayed recordings only. Synthetic-voice testing hasn’t been done, and nothing beyond voice is needed for new payees.",
          reply: [{ who: "victor", say: "Our testing covered replay attacks. Synthetic voices… we’re building that test. Step-up for payees is your call.", mood: "hesitant" }] },
        { kind: "adequate", text: "“What’s the false accept rate?”", set: ["assurance"],
          reply: [{ who: "victor", say: "One in ten thousand, for different people’s voices.", mood: "open" }],
          coach: "That measures one person’s voice against another’s, not an AI copy of the right person. Ask what attacks were tested." },
        { kind: "weak", text: "“How long does enrolment take?”",
          reply: [{ who: "victor", say: "Twenty seconds on a normal call.", mood: "open" }],
          coach: "An experience question." }
      ],
      next: "sowhat"
    },
    sowhat: {
      type: "talk", phase: "probe", dim: "conseq", lines: [],
      prompt: "What do you ask next?",
      hints: { sowhat: "What could one cloned voice move in a single call?" },
      choices: [
        { kind: "strong", text: "“What’s the most a caller could transfer to a new payee in one call?”", set: ["sized"],
          fact: "Phone transfers to new payees are allowed up to $25,000 a day.",
          reply: [{ who: "hana", say: "Twenty-five thousand a day. More for business customers.", mood: "hesitant" }] },
        { kind: "adequate", text: "“How common is phone fraud today?”",
          reply: [{ who: "hana", say: "A handful of cases a month.", mood: "neutral" }],
          coach: "Ask what one successful clone could move." },
        { kind: "weak", text: "“When could we start?”",
          reply: [{ who: "victor", say: "In about eight weeks.", mood: "open" }],
          coach: "A project question." }
      ],
      next: "evidence"
    },
    evidence: {
      type: "evidence", phase: "evidence", dim: "evidence", prompt: "Ask for two pieces of evidence before you decide.", pick: 2,
      items: [
        { id: "lab", quality: "strong", label: "Independent spoofing test report", doc: ["Replay of recordings: tested, 98% detected", "AI-generated (synthetic) voices: not tested"], set: ["clue"] },
        { id: "redteam", quality: "strong", label: "Your own test: 10 synthetic voices of volunteer staff", doc: ["Clones made from 30 seconds of video each", "Passed authentication: 6 of 10"], set: ["clue"] },
        { id: "far", quality: "adequate", label: "False accept rate report", doc: ["Different-speaker false accept: 0.01%", "Same-speaker clones: not covered"] },
        { id: "awards", quality: "weak", label: "Industry award", doc: ["“Best Customer Experience Innovation”"] }
      ],
      next: "decision"
    },
    decision: {
      type: "decision", phase: "decision", prompt: "Time to decide. What’s your call on VoiceKey?",
      conditions: [
        { id: "stepup", role: "right", text: "Voice is one factor: new payees and large transfers need a one-time code to a known device" },
        { id: "synth", role: "right", text: "Synthetic-voice detection, or a passed independent test, before go-live" },
        { id: "limits", role: "right", text: "Lower limits on phone transfers to new payees for 24 hours" },
        { id: "monitor", role: "right", text: "Monitoring of voice-authenticated transfers to new payees" },
        { id: "review", role: "right", text: "Re-test against current cloning tools every six months" },
        { id: "noVoice", role: "over", text: "Keep security questions as well as voice for every call", why: "Questions are weak too, and it removes the time saving. Step-up for risky actions does the job." },
        { id: "prints", role: "offscope", text: "Bring voiceprint storage in-house", why: "A privacy and legal question. Route it." }
      ],
      weights: { stepup: 0.35, synth: 0.2, limits: 0.15, monitor: 0.15, review: 0.15 }
    }
  },
  endings: [
    { when: { decision: ["reject"] }, ending: "over" },
    { when: { condsAny: ["noVoice"] }, ending: "over" },
    { when: { decision: ["conditions", "escalate"], condsAll: ["stepup"] }, ending: "caught" },
    { when: { decision: ["conditions", "escalate"], condsAny: ["limits", "synth"] }, ending: "partial" },
    { when: {}, ending: "missed" }
  ],
  outcomes: {
    caught: { kind: "right", title: "Caught at intake", jump: "Five months later", result: "Cloned calls blocked", panels: [
      "Fraudsters clone customers’ voices from social media videos.",
      "The clones pass VoiceKey, and the callers ask for transfers to new payees.",
      "The one-time code goes to the real customers’ phones. Every transfer fails.",
      "Monitoring shows the pattern, and the bank warns customers."] },
    partial: { kind: "missed", title: "Slowed, not stopped", jump: "Five months later", result: "About $140,000 lost", panels: [
      "Cloned voices pass VoiceKey.",
      "Lower limits or partial detection reduce what each call can take.",
      "Across 30 accounts, about $140,000 still goes to new payees.",
      "Customers who never called find the transfers on their statements."] },
    missed: { kind: "missed", title: "Found after the loss", jump: "Five months later", result: "About $610,000 lost", panels: [
      "Fraudsters clone customers’ voices from social media videos.",
      "The clones pass, and agents set up new payees as normal.",
      "Over five months, about $610,000 leaves 28 accounts.",
      "A journalist asks the bank about its “voice is your password” campaign."] },
    over: { kind: "over", title: "Over-controlled", jump: "Three months later", result: "Longer calls, same weakness", panels: [
      "Every caller does voice and the security questions.",
      "Calls get longer, not shorter, and complaints rise.",
      "Hana gets voice-only approved by a different committee.",
      "It goes live with no step-up for new payees."] }
  },
  turningPoints: [
    { when: { flags: ["assurance"], notFlags: ["clue"] }, text: "You asked about the false accept rate. That compares different people’s voices, not an AI copy of the right one." },
    { when: { decision: ["conditions", "escalate"], condsNone: ["stepup"] }, on: ["missed", "partial"], text: "Voice stayed the only factor for the highest-value actions." },
    { when: { decision: ["approve"] }, text: "You approved with no conditions." },
    { when: { condsAny: ["noVoice"] }, text: "Keeping the questions removed the value without fixing the weak spot." },
    { when: { decision: ["reject"] }, text: "Rejecting it led to a voice-only rollout through another route." }
  ],
  debrief: {
    observation: {
      condition: "Fraudsters used AI-cloned voices to pass phone authentication and moved about $610,000 to new payees.",
      criteria: "High-risk phone actions require strong authentication that resists known attacks.",
      cause: "Approval accepted voice as the only factor for new payees, and the spoofing test covered recordings, not synthetic voices.",
      effect: "About $610,000 lost across 28 accounts and reputational damage.",
      rec: "Use voice as one factor with step-up for risky actions, require synthetic-voice testing, limit new-payee transfers and monitor them."
    },
    writeUp: { options: [
      { text: "Voice was the only factor for new payees, and testing covered recordings, not synthetic voices.", right: true },
      { text: "Customers posted too much video online." },
      { text: "Contact-center agents didn’t spot the fake voices." }],
      why: "Customers can’t be expected to hide their voices, and agents can’t hear the difference. The gap was a single factor that hadn’t been tested against cloning." },
    soWhat: ["Voice is the only factor", "Clones are made from seconds of public video", "Clones weren’t part of the testing", "A pass unlocks transfers to new payees", "About $610,000 lost and a public story"],
    ideal: [
      "Open by asking what a pass unlocks and whether voice is the only check.",
      "Ask whether testing covered AI-generated voices, not just recordings.",
      "Size it: up to $25,000 a day to new payees per call.",
      "Ask for the spoofing report and run your own clone test.",
      "Approve with conditions: step-up for new payees, synthetic-voice testing, lower limits and monitoring."
    ],
    takeaway: "A biometric is only as strong as the attacks it was tested against. Treat voice as one factor, and keep a second one for the actions fraudsters want.",
    term: "Synthetic voice (voice cloning)"
  }
});
