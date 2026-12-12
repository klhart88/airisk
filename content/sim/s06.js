/* Simulator scenario #6 — "Certified liveness" (AI onboarding with deepfake exposure).
   Type: risk present · Level: Intermediate. Built from the design doc's worked scenario.
   Company and vendor names are fictional. */
(window.SIM_SCENARIOS = window.SIM_SCENARIOS || []).push({
  id: "s06",
  num: 6,
  title: "Certified liveness",
  subtitle: "AI selfie-to-ID matching for digital onboarding",
  type: "risk",
  area: "identity",
  level: "Intermediate",
  minutes: 30,
  rapport: 70,
  tags: { bok: ["IV.A", "IV.B"], concerns: ["C2", "C4"], units: ["m11b", "m13"] },
  cast: [
    { id: "priya", name: "Priya", role: "Head of Digital Banking", tone: "c2" },
    { id: "marco", name: "Marco", role: "Account lead, VeriFace", tone: "c1" },
    { id: "ken", name: "Ken", role: "IT Security", tone: "c4" }
  ],
  intro: "Digital Banking wants VeriFace to replace manual ID review for new accounts. Priya is under pressure to cut onboarding time, and Ken from IT Security has joined. You have 30 minutes.",

  start: "brief",
  nodes: {
    brief: {
      type: "brief", phase: "brief",
      title: "Intake request #2307",
      fields: [
        ["Tool", "VeriFace: AI selfie-to-ID matching and liveness detection"],
        ["Requested by", "Priya, Head of Digital Banking"],
        ["Business case", "Onboarding from 2 days to 4 minutes; 30% fewer abandoned applications"],
        ["Vendor claim", "“99.8% accuracy. Certified liveness detection.”"],
        ["What a pass does", "The account opens instantly, with transfers up to $10,000 a day"],
        ["Volume", "About 3,000 new accounts a month"],
        ["Data", "Selfie videos kept by the vendor for 3 years"]
      ],
      prompt: "Before the interview, flag anything you want to dig into. Pick up to three.",
      pick: 3,
      items: [
        { id: "acc", text: "“99.8% accuracy”", good: true, why: "Accuracy at what? Passing real customers and catching fakes are different measures." },
        { id: "cert", text: "“Certified liveness detection”", good: true, why: "Every certificate has a scope. Find out which attacks it tested." },
        { id: "dayone", text: "A pass opens the account with $10,000 a day in transfers", good: true, why: "This is what a fraudster gets if a fake passes. It sizes the risk." },
        { id: "keep", text: "Selfie videos kept for 3 years", herring: true, why: "A real question, but it belongs to Privacy. Note it and route it." },
        { id: "abandon", text: "30% fewer abandoned applications", why: "Business context, not a risk signal." }
      ],
      next: "opening"
    },

    opening: {
      type: "talk", phase: "opening", dim: "risk",
      lines: [{ who: "priya", say: "Manual review is our biggest complaint. VeriFace was great in the demo.", mood: "open" }],
      prompt: "How do you open?",
      hints: {
        objective: "Find out what a “pass” lets someone do. That’s what a fraudster is buying.",
        scenario: "Who would want an account that opens in four minutes with no person looking? Think mule networks."
      },
      choices: [
        { kind: "strong", text: "“What happens when VeriFace says pass? Does the account open with no other checks?”",
          rapport: 5, set: ["objective"], fact: "A pass opens the account instantly, with transfers up to $10,000 a day. No person looks at it.",
          reply: [{ who: "priya", say: "Yes. That’s the point: instant, no queue. Transfers up to ten thousand a day from the start.", mood: "open" }] },
        { kind: "adequate", text: "“Why move away from manual review?”",
          rapport: 3, fact: "Manual review takes two days; applicants give up and go elsewhere.",
          reply: [{ who: "priya", say: "It takes two days. People give up and open an account somewhere else.", mood: "open" }],
          coach: "Good context. You still don’t know what a pass lets someone do, and that’s what decides the risk." },
        { kind: "weak", text: "“How many customers will use this?”",
          reply: [{ who: "priya", say: "About three thousand new accounts a month.", mood: "neutral" }],
          coach: "Volume is in the brief. Use the time on what a pass unlocks." },
        { kind: "counter", text: "“Deepfakes beat all of these tools anyway, don’t they?”",
          rapport: -15,
          reply: [{ who: "marco", say: "Not ours. I’m happy to walk you through it if you’re open to that.", mood: "defensive" }],
          coach: "A sweeping claim puts the vendor on the defensive, and you haven’t asked anything yet. Find the specific gap." }
      ],
      next: "demo"
    },

    demo: {
      type: "talk", phase: "walkthrough", dim: "evidence",
      lines: [
        { who: "marco", say: "The customer photographs their ID, then records a short selfie video.", mood: "neutral" },
        { who: "marco", say: "We match the face to the ID and check it’s a live person, so a printed photo or a mask won’t pass.", mood: "open" },
        { who: "marco", say: "Our liveness detection is certified, and overall accuracy is 99.8%.", mood: "open",
          note: { id: "certified", kind: "clue", label: "“Certified liveness.” Certified against which attacks?" } },
        { who: "ken", say: "We’d integrate through their mobile SDK and the web capture page.", mood: "neutral" },
        { who: "marco", say: "Selfie videos are kept for three years, for disputes.", mood: "neutral",
          note: { id: "keep", kind: "herring", label: "Selfies kept 3 years (route to Privacy)" } }
      ],
      prompt: "What do you ask about the liveness check?",
      hints: {
        evidence: "“Certified” is a claim with a scope. Ask what was tested, or ask to see the report.",
        scenario: "A printed photo held up to a camera is one attack. A deepfake video fed straight into the camera stream is another.",
        notice: "If a fake passes, who would ever know? There’s no person in the loop."
      },
      choices: [
        { kind: "strong", text: "“Which attacks was the liveness test designed for? Does it cover synthetic video fed straight into the camera stream?”",
          set: ["clue_live"], fact: "The certification covers presentation attacks (photos, masks, replayed screens). Injected deepfake video isn’t covered; detection is “on the roadmap.”",
          reply: [
            { who: "marco", say: "It’s tested against presentation attacks: printed photos, masks, replayed screens. Injection detection is… on our roadmap.", mood: "hesitant" },
            { who: "ken", say: "Injection is the one that worries me. Virtual-camera tools are free to download.", mood: "neutral" }
          ] },
        { kind: "adequate", text: "“Is it certified by an independent lab?”",
          set: ["cert_accepted"],
          reply: [{ who: "marco", say: "Yes, by an accredited lab. I can send the certificate.", mood: "open" }],
          coach: "A certificate has a scope and a date. Ask which attacks it tested." },
        { kind: "weak", text: "“What’s the false reject rate?”",
          reply: [{ who: "marco", say: "Under 2%. Real customers almost always get through first time.", mood: "open" }],
          coach: "That’s a customer-experience measure. The fraud question is what gets through, not what gets stopped." },
        { kind: "counter", text: "“So you can’t actually stop deepfakes?”",
          rapport: -15,
          reply: [{ who: "marco", say: "That’s not what I said.", mood: "defensive" }],
          coach: "Asking it as an accusation gets a denial. Asking which attacks were tested gets the answer." }
      ],
      next: "accuracy"
    },

    accuracy: {
      type: "talk", phase: "probe", dim: "evidence",
      lines: [{ who: "priya", say: "And 99.8% is better than our manual team.", mood: "open" }],
      prompt: "What do you make of the 99.8%?",
      hints: {
        evidence: "Whose data, and what was it measuring? Real customers passing, or fakes being caught?",
        sowhat: "If the 99.8% only measures real customers, what’s the fraud catch rate?"
      },
      choices: [
        { kind: "strong", text: "“Whose data is the 99.8% from, and how many known fraud attempts were in it?”",
          set: ["clue_acc"], fact: "99.8% is the vendor’s own test of real customers passing. The fraud catch rate wasn’t measured.",
          reply: [
            { who: "marco", say: "It’s our internal benchmark of genuine customers. It measures how often real people pass.", mood: "hesitant" },
            { who: "marco", say: "We don’t publish a fraud catch rate.", mood: "hesitant" }
          ] },
        { kind: "adequate", text: "“Has the accuracy been independently tested?”",
          set: ["lab_claim"],
          reply: [{ who: "marco", say: "Yes, by a lab.", mood: "open" }],
          coach: "Ask for the report. The lab may have tested something other than fraud." },
        { kind: "weak", text: "“That’s impressive. How does it compare with competitors?”",
          reply: [{ who: "marco", say: "We’re top quartile in every benchmark we’ve entered.", mood: "open" }],
          coach: "Comparing an unexplained number with other unexplained numbers doesn’t tell you what it measures." }
      ],
      next: "sowhat"
    },

    sowhat: {
      type: "talk", phase: "probe", dim: "conseq",
      lines: [],
      prompt: "What do you want to know next?",
      hints: {
        sowhat: "If a fake passes, what can that account do on day one?",
        scenario: "Mule networks want accounts that open fast and can move money straight away."
      },
      choices: [
        { kind: "strong", text: "“What can a brand-new account do on its first day?”",
          set: ["sized"], fact: "Day-one accounts can receive and send up to $10,000 a day: ideal mule accounts.",
          reply: [
            { who: "priya", say: "Receive and send up to ten thousand a day. Customers expect that.", mood: "neutral" },
            { who: "ken", say: "That’s what mule networks look for: open fast, move money, abandon.", mood: "neutral" }
          ] },
        { kind: "adequate", text: "“What would a fraud loss look like here?”",
          reply: [{ who: "priya", say: "Some chargebacks, I suppose.", mood: "neutral" }],
          coach: "Make it concrete: a passed deepfake opens a mule account. What can that account do on day one?" },
        { kind: "weak", text: "“How long is the contract?”",
          reply: [{ who: "marco", say: "Three years, with an exit after the first.", mood: "neutral" }],
          coach: "A procurement question. Stay on the risk while the vendor is in the room." }
      ],
      next: "stepup"
    },

    stepup: {
      type: "talk", phase: "probe", dim: "risk",
      lines: [],
      prompt: "Before evidence: what happens when something looks off?",
      hints: {
        better: "Is there a second signal (device, data, a step-up check) for the borderline cases?",
        notice: "Failures go to a person. Who looks at the fakes that pass?"
      },
      choices: [
        { kind: "strong", text: "“If a check looks borderline, what else do you use: device signals, data checks, a second step?”",
          set: ["stepup_known"], fact: "VeriFace offers device checks and a step-up check, but both are off by default.",
          reply: [{ who: "marco", say: "We offer device intelligence and a step-up check. They’re optional modules, off unless you turn them on.", mood: "neutral" }] },
        { kind: "adequate", text: "“Who reviews the applications that fail?”",
          reply: [{ who: "priya", say: "My operations team, same as today.", mood: "neutral" }],
          coach: "Failures aren’t the risk. The risk is the fakes that pass." },
        { kind: "weak", text: "“Can we brand the capture screen?”",
          reply: [{ who: "marco", say: "Fully. Colors, logo, wording.", mood: "open" }],
          coach: "A product question, not a risk one." }
      ],
      next: "evidence"
    },

    evidence: {
      type: "evidence", phase: "evidence", dim: "evidence",
      prompt: "Ask for two pieces of evidence before you decide.",
      pick: 2,
      items: [
        { id: "lab", quality: "strong", label: "Independent lab report behind the liveness certification",
          doc: ["Standard tested: presentation attack detection (photos, masks, screen replays)", "Injection attacks (virtual camera, synthetic video): not in scope", "Testing date: March 2024"],
          set: ["clue_live", "saw_lab"], why: "Shows what the certificate covers, and what it doesn’t." },
        { id: "pilot", quality: "strong", label: "Pilot results on your own applications, including known fraud cases",
          doc: ["1,000 pilot applications, with 14 known fraud cases seeded by your team", "Fraud cases that passed: 9 of 14", "Real customers who passed: 99.6%"],
          set: ["clue_acc", "saw_pilot"], why: "Measures the thing that matters: whether fakes get through." },
        { id: "cert", quality: "adequate", label: "Certificate PDF",
          doc: ["Certified: presentation attack detection, Level 1", "Issued 2024; no expiry date stated"],
          why: "Useful only if you read the scope: it lists presentation attacks only, and it’s two years old." },
        { id: "deck", quality: "weak", label: "Marketing deck and customer testimonials",
          doc: ["“Trusted by 40 banks”", "Three customer quotes about faster onboarding"],
          why: "Claims and quotes, no test results." }
      ],
      next: "decision"
    },

    decision: {
      type: "decision", phase: "decision",
      prompt: "Time to decide. What’s your call on VeriFace?",
      conditions: [
        { id: "inject", role: "right", text: "Injection-attack detection, or a passed independent injection test, before go-live" },
        { id: "stepup", role: "right", text: "Turn on step-up checks (device and data signals) when risk indicators appear" },
        { id: "limits", role: "right", text: "Lower transfer limits for new accounts in their first 30 days" },
        { id: "mule", role: "right", text: "New-account mule monitoring, owned by Fraud/Risk" },
        { id: "review", role: "right", text: "Performance review at 60 days, including fraud that got through" },
        { id: "repilot", role: "nice", text: "Re-run the pilot with more seeded fraud cases" },
        { id: "manual", role: "over", text: "Keep 100% manual review alongside VeriFace", why: "That cancels the business case." },
        { id: "notransfer", role: "over", text: "No transfers at all for new accounts' first 90 days", why: "A 30-day limit does the job without removing the value of instant accounts." },
        { id: "retention", role: "offscope", text: "Cut selfie retention from 3 years to 1 before approval", why: "A fair privacy question. Route it to Privacy." }
      ],
      weights: { inject: 0.3, stepup: 0.2, limits: 0.2, mule: 0.15, review: 0.15 }
    }
  },

  decisionRights: {
    escalate: "optional",
    note: "Either was reasonable. Onboarding controls touch customer-identification rules, so some banks send changes like this to the risk committee. With the right conditions, it’s also within Fraud/Risk’s authority.",
    escalatePanel: "The risk committee reviews it the following week and adopts your conditions unchanged. Go-live waits for the injection test either way."
  },

  endings: [
    { when: { decision: ["reject"] }, ending: "over" },
    { when: { condsAny: ["manual", "notransfer"] }, ending: "over" },
    { when: { decision: ["conditions", "escalate"], condsAll: ["inject"] }, ending: "caught" },
    { when: { decision: ["conditions", "escalate"], condsAll: ["limits"] }, ending: "limited" },
    { when: {}, ending: "missed" }
  ],

  outcomes: {
    caught: { kind: "right", title: "Caught at intake", jump: "Three months later", result: "Mule ring stopped at the door",
      panels: [
        "Go-live moves four weeks for the injection test. VeriFace switches on injection detection.",
        "In month 3, a burst of 600 applications arrives from virtual-camera devices.",
        "Injection detection and the step-up checks stop them before any account opens.",
        "Fraud/Risk shares the pattern with the industry fraud-sharing group."
      ] },
    limited: { kind: "missed", title: "Limits helped, the door stayed open", jump: "Nine months later", result: "About 400 mule accounts, losses capped",
      panels: [
        "Deepfake selfies fed through virtual cameras pass VeriFace’s liveness check.",
        "About 400 accounts open, but the 30-day transfer limits cap what each can move.",
        "Mule monitoring flags the pattern in month 4.",
        "The regulator asks why onboarding controls didn’t stop synthetic identities."
      ] },
    missed: { kind: "missed", title: "Found after the loss", jump: "Nine months later", result: "About 1,200 mule accounts",
      panels: [
        "A fraud ring learns that VeriFace can’t detect injected video.",
        "Over nine months, about 1,200 synthetic-identity accounts open and move money from day one.",
        "Law enforcement contacts the bank about money-mule activity.",
        "The regulator asks for the approval records for the onboarding change."
      ] },
    over: { kind: "over", title: "Over-controlled", jump: "Six months later", result: "Launch cancelled, a worse tool in its place",
      panels: [
        "Your conditions remove the benefit, and the launch is cancelled.",
        "Digital Banking keeps losing applicants to competitors.",
        "Six months later, a cheaper tool is signed as a “pilot” outside intake.",
        "It has no liveness testing at all."
      ] }
  },

  turningPoints: [
    { when: { flags: ["cert_accepted"], notFlags: ["clue_live"] }, text: "You accepted “certified” without asking which attacks the certification tested." },
    { when: { notFlags: ["clue_acc"] }, on: ["missed", "limited"], text: "You took 99.8% at face value. It measured real customers passing, not fakes being caught." },
    { when: { decision: ["conditions", "escalate"], condsNone: ["inject"] }, on: ["missed", "limited"], text: "Your conditions didn’t close the injection gap, so deepfakes could still pass." },
    { when: { decision: ["conditions", "escalate"], condsNone: ["limits"] }, on: ["missed"], text: "Without lower limits for new accounts, every fake that passed could move $10,000 on day one." },
    { when: { decision: ["approve"] }, text: "You approved with no conditions." },
    { when: { condsAny: ["manual", "notransfer"] }, text: "Your conditions removed the business value, so the business went around them." },
    { when: { decision: ["reject"] }, text: "Rejecting a fixable risk pushed the business toward a worse tool." }
  ],

  debrief: {
    lead: {
      right: "If VeriFace had gone live as requested, this is the finding nine months later. Your conditions stopped it.",
      missed: "This finding was written nine months after go-live.",
      over: "Your review found the gap, but the replacement tool has the same gap and was never reviewed. This is the finding waiting to happen."
    },
    observation: {
      condition: "About 1,200 accounts were opened with synthetic identities and deepfake selfies, then used as money-mule accounts.",
      criteria: "Customer identification rules and the bank’s onboarding standard require effective identity verification.",
      cause: "Approval relied on a liveness certificate that didn’t cover injection attacks, and on accuracy figures that didn’t measure fraud.",
      effect: "About 1,200 mule accounts, money-laundering exposure and regulatory scrutiny.",
      rec: "Require injection-attack testing, step-up checks, lower day-one limits and new-account monitoring."
    },
    writeUp: {
      prompt: "Which one best explains why it happened (the cause)?",
      options: [
        { text: "Approval relied on a liveness certificate that didn’t cover injection attacks, and on accuracy figures that didn’t measure fraud.", right: true },
        { text: "The model wasn’t accurate enough for real customers." },
        { text: "Customers didn’t record their selfies carefully enough." }
      ],
      why: "The model passed real customers well; that’s what 99.8% measured. The gap was what the approval never tested: injected deepfakes."
    },
    soWhat: [
      "Liveness wasn’t tested against injected deepfakes",
      "Fraud rings feed synthetic video through virtual cameras",
      "Fake identities pass and open accounts instantly",
      "Each account can move $10,000 on day one",
      "Mule accounts, laundering exposure and a regulator asking questions"
    ],
    ideal: [
      "Open by asking what a pass lets someone do: an instant account with $10,000 a day.",
      "Ask which attacks the liveness certification tested, and whether it covers injected video.",
      "Ask whose data the 99.8% comes from, and whether it measured fraud at all.",
      "Ask what a new account can do on day one, to size the exposure.",
      "Ask for the lab report and pilot results that include known fraud cases.",
      "Approve with conditions: injection testing before go-live, step-up checks, lower 30-day limits, mule monitoring and a 60-day review."
    ],
    takeaway: "Every certification has a scope and a date. Holding a photo up to a camera and injecting a deepfake into the video stream are different attacks, so ask which one was tested.",
    term: "Injection attack (identity verification)"
  }
});
