/* Simulator scenario #9 — "The new hire" (remote hiring platform with AI video interviews).
   Type: risk present · Level: Advanced. Company and vendor names are fictional. */
(window.SIM_SCENARIOS = window.SIM_SCENARIOS || []).push({
  id: "s09", num: 9, title: "The new hire", subtitle: "Remote hiring platform with AI-run video interviews",
  type: "risk", area: "identity", level: "Advanced",
  tags: { bok: ["IV.A", "III.B"], concerns: ["C2", "C7"], units: ["m11a", "m13"] },
  cast: [
    { id: "kara", name: "Kara", role: "Head of Talent Acquisition", tone: "c2" },
    { id: "eli", name: "Eli", role: "Customer lead, HireStream", tone: "c1" },
    { id: "ken", name: "Ken", role: "IT Security", tone: "c4" }
  ],
  intro: "Talent Acquisition wants HireStream to run first-round video interviews with an AI interviewer and score candidates for remote engineering roles. Kara needs to hire 60 people this year. You have 30 minutes.",
  nodes: {
    brief: {
      type: "brief", phase: "brief", title: "Intake request #2366",
      fields: [
        ["Tool", "HireStream: AI-run video interviews and candidate scoring"],
        ["Requested by", "Kara, Head of Talent Acquisition"],
        ["Business case", "Time to hire from 9 weeks to 4 for remote engineering roles"],
        ["Vendor claim", "“Hire the best remote talent anywhere, without a single in-person step.”"],
        ["After hire", "Laptop shipped to the address the candidate gives; system access on day one"],
        ["Data", "Interview videos scored for fairness by the vendor"]
      ],
      prompt: "Before the interview, flag anything you want to dig into. Pick up to three.", pick: 3,
      items: [
        { id: "noperson", text: "“Without a single in-person step”", good: true, why: "If nobody ever meets the person, who confirms they’re who they say they are?" },
        { id: "laptop", text: "Laptop shipped to any address; access on day one", good: true, why: "A fake hire gets a company device and access to your systems." },
        { id: "fair", text: "Interview videos scored for fairness", herring: true, why: "Bias in hiring is a serious question for HR and Legal. Route it; it isn’t the fraud gap here." },
        { id: "time", text: "9 weeks to 4", why: "The business case." }
      ],
      next: "opening"
    },
    opening: {
      type: "talk", phase: "opening", dim: "risk",
      lines: [{ who: "kara", say: "We lose good engineers to faster companies. We need to move.", mood: "open" }],
      prompt: "How do you open?",
      hints: { scenario: "There are known schemes where people use stolen identities and deepfaked interviews to get remote IT jobs, then use the access.", objective: "At what point does anyone confirm the candidate’s real identity?" },
      choices: [
        { kind: "strong", text: "“At what point in this process does anyone confirm the candidate is who they say they are?”", rapport: 5, set: ["objective"],
          fact: "Identity is only checked by a background screen on the name and ID number the candidate provides. Nobody matches the person to the ID.",
          reply: [{ who: "kara", say: "The background check runs on the name and social security number they give us. Nobody meets them in person.", mood: "neutral" }] },
        { kind: "adequate", text: "“How many roles are you hiring for?”", rapport: 3,
          reply: [{ who: "kara", say: "Sixty this year, all remote.", mood: "open" }],
          coach: "Ask who confirms identity in a process with no in-person step." },
        { kind: "weak", text: "“Does the AI interviewer ask technical questions?”",
          reply: [{ who: "eli", say: "Yes, tailored to the role.", mood: "open" }],
          coach: "A product question." },
        { kind: "counter", text: "“Remote hiring is a security nightmare.”", rapport: -15,
          reply: [{ who: "kara", say: "It’s also how the whole industry hires now.", mood: "defensive" }],
          coach: "Kara is right. Ask about the specific gap." }
      ],
      next: "demo"
    },
    demo: {
      type: "talk", phase: "walkthrough", dim: "evidence",
      lines: [
        { who: "eli", say: "The candidate joins a video interview with our AI interviewer and answers six questions.", mood: "neutral" },
        { who: "eli", say: "We score the answers and the coding test. The top candidates go to a final call with the hiring manager.", mood: "open" },
        { who: "ken", say: "Do you check the video for deepfakes or face-swap filters?", mood: "neutral",
          note: { id: "deepfake", kind: "clue", label: "No check for face-swap or deepfake video in interviews" } },
        { who: "eli", say: "Not today. We focus on the answers.", mood: "hesitant" },
        { who: "kara", say: "Then IT ships a laptop to wherever they ask.", mood: "neutral",
          note: { id: "ship", kind: "clue", label: "Laptops shipped to any address the candidate gives" } },
        { who: "eli", say: "Every video is also scored for fairness across groups.", mood: "neutral",
          note: { id: "fair", kind: "herring", label: "Fairness scoring (route to HR and Legal)" } }
      ],
      prompt: "What do you ask?",
      hints: { sod: "Nobody ever compares the face in the interview with an ID document. Should someone?", notice: "If the person working was not the person interviewed, who would notice?" },
      choices: [
        { kind: "strong", text: "“Could the person in the interview, the person on the ID and the person who logs in on day one all be different people?”", set: ["clue"],
          fact: "Yes. Nothing links the interview face to an ID document, and nothing checks the person using the laptop.",
          reply: [
            { who: "ken", say: "Honestly, yes. And the laptop goes wherever they ask.", mood: "hesitant" },
            { who: "kara", say: "I hadn’t thought about it that way.", mood: "hesitant" }
          ] },
        { kind: "adequate", text: "“We run background checks, so we’re covered?”", set: ["assurance"],
          reply: [{ who: "kara", say: "Yes, every hire.", mood: "open" }],
          coach: "A background check on a stolen identity comes back clean. It checks the identity, not the person using it." },
        { kind: "weak", text: "“How long are videos kept?”",
          reply: [{ who: "eli", say: "Twelve months.", mood: "neutral" }],
          coach: "A retention question." }
      ],
      next: "sowhat"
    },
    sowhat: {
      type: "talk", phase: "probe", dim: "conseq", lines: [],
      prompt: "What do you ask next?",
      hints: { sowhat: "What does a new engineer get access to in their first week?" },
      choices: [
        { kind: "strong", text: "“What can a new engineer reach in their first week?”", set: ["sized"],
          fact: "New engineers get source code, production read access and customer test data in week one.",
          reply: [{ who: "ken", say: "Source code, read access to production and customer test data. Week one.", mood: "hesitant" }] },
        { kind: "adequate", text: "“Has this happened to other companies?”",
          reply: [{ who: "ken", say: "There have been public cases of fake remote IT workers, yes.", mood: "neutral" }],
          coach: "It has. Now size what they’d get here." },
        { kind: "weak", text: "“What does it cost per hire?”",
          reply: [{ who: "eli", say: "About a tenth of an agency fee.", mood: "open" }],
          coach: "Off the risk." }
      ],
      next: "evidence"
    },
    evidence: {
      type: "evidence", phase: "evidence", dim: "evidence", prompt: "Ask for two pieces of evidence before you decide.", pick: 2,
      items: [
        { id: "flow", quality: "strong", label: "End-to-end hiring flow, with where identity is checked", doc: ["Background check: on name and ID number given", "Face matched to ID document: never", "Laptop shipped to: candidate’s chosen address"], set: ["clue"] },
        { id: "liveness", quality: "strong", label: "Vendor answer on deepfake and face-swap detection in interviews", doc: ["Face-swap and deepfake detection: not available", "Camera-source checks: not available"], set: ["clue"] },
        { id: "bg", quality: "adequate", label: "Background-check provider’s scope", doc: ["Checks records for the identity given", "Doesn’t confirm the applicant is that person"] },
        { id: "case", quality: "weak", label: "Case study on time to hire", doc: ["“Hired 200 engineers in a quarter”"] }
      ],
      next: "decision"
    },
    decision: {
      type: "decision", phase: "decision", prompt: "Time to decide. What’s your call on HireStream?",
      conditions: [
        { id: "idproof", role: "right", text: "Identity proofing at offer: a live ID check matched to the face from the interviews" },
        { id: "address", role: "right", text: "Laptops ship only to a verified address matching the identity" },
        { id: "device", role: "right", text: "Device and access monitoring for new hires’ first 90 days (location, remote-control tools)" },
        { id: "live", role: "right", text: "Final interview on live video with a person, camera checks on" },
        { id: "access", role: "right", text: "New hires get least-privilege access, increased after 30 days" },
        { id: "inperson", role: "over", text: "Every hire must attend an in-person interview", why: "That defeats remote hiring. Live ID proofing and device checks address the risk." },
        { id: "fair", role: "offscope", text: "Commission a fairness audit before approval", why: "An important HR and Legal question. Route it." }
      ],
      weights: { idproof: 0.3, address: 0.2, device: 0.2, live: 0.15, access: 0.15 }
    }
  },
  decisionRights: {
    escalate: "optional",
    note: "Either was reasonable. Insider access by an imposter is a security and fraud risk that some companies route to the risk committee; with the right conditions, it’s also within your authority.",
    escalatePanel: "The risk committee reviews it the following week and adopts your conditions. Hiring starts two weeks later."
  },
  endings: [
    { when: { decision: ["reject"] }, ending: "over" },
    { when: { condsAny: ["inperson"] }, ending: "over" },
    { when: { decision: ["conditions", "escalate"], condsAll: ["idproof", "address"] }, ending: "caught" },
    { when: { decision: ["conditions", "escalate"], condsAny: ["idproof", "device", "address"] }, ending: "partial" },
    { when: {}, ending: "missed" }
  ],
  outcomes: {
    caught: { kind: "right", title: "Caught at intake", jump: "Six months later", result: "Imposter hires stopped at offer", panels: [
      "Three strong candidates pass the AI interviews.",
      "At offer, the live ID check doesn’t match the faces from their interviews.",
      "Their requested laptop address doesn’t match the identities either.",
      "The offers are withdrawn and reported."] },
    partial: { kind: "missed", title: "Caught late", jump: "Four months later", result: "Two imposters inside for weeks", panels: [
      "Two imposters are hired using stolen identities.",
      "Device monitoring eventually spots remote-control tools and logins from abroad.",
      "They’ve had source-code access for six weeks.",
      "IT Security starts an incident review."] },
    missed: { kind: "missed", title: "Found after the loss", jump: "Seven months later", result: "Four imposters, code and data taken", panels: [
      "Four hires turn out to be people using stolen identities.",
      "Laptops went to addresses that forwarded them abroad.",
      "Over months they copy source code and customer test data.",
      "Law enforcement contacts the company."] },
    over: { kind: "over", title: "Over-controlled", jump: "Three months later", result: "Remote hiring stalls", panels: [
      "In-person interviews rule out most remote candidates.",
      "Hiring falls far behind plan.",
      "Hiring managers start using contractors through an agency nobody reviewed.",
      "The agency doesn’t check identities either."] }
  },
  turningPoints: [
    { when: { flags: ["assurance"], notFlags: ["clue"] }, text: "You accepted background checks as identity checks. They check the identity given, not the person using it." },
    { when: { decision: ["conditions", "escalate"], condsNone: ["idproof"] }, on: ["missed", "partial"], text: "Nothing matched the person interviewed to a real ID." },
    { when: { decision: ["conditions", "escalate"], condsNone: ["address"] }, on: ["partial"], text: "Laptops still went to any address the candidate chose." },
    { when: { decision: ["approve"] }, text: "You approved with no conditions." },
    { when: { condsAny: ["inperson"] }, text: "Requiring in-person interviews pushed hiring to an unreviewed agency." },
    { when: { decision: ["reject"] }, text: "Rejecting the platform pushed hiring to an unreviewed agency." }
  ],
  debrief: {
    observation: {
      condition: "Four people using stolen identities were hired through an AI-run remote interview process and copied source code and customer data.",
      criteria: "Hiring must confirm that new employees are who they say they are before giving them company devices and access.",
      cause: "Approval relied on background checks of the identity provided. Nothing matched the person to an ID, the video wasn’t checked for deepfakes, and laptops went to any address.",
      effect: "Theft of source code and customer data, a law-enforcement inquiry and a security incident.",
      rec: "Add live ID proofing at offer, verified shipping addresses, device monitoring for new hires and least-privilege access."
    },
    writeUp: { options: [
      { text: "Approval relied on background checks of the identity given; nothing matched the person to a real ID, and laptops went anywhere.", right: true },
      { text: "The AI interviewer scored the imposters too highly." },
      { text: "Hiring managers didn’t ask enough questions." }],
      why: "The imposters were often genuinely skilled, so the scores were right. The gap was that no step proved who the person was." },
    soWhat: ["No step matches the person to an ID", "Deepfake video passes AI interviews", "Background checks clear the stolen identity", "Laptops ship wherever the imposter asks", "Insiders with code and data access"],
    ideal: [
      "Open by asking where anyone confirms the candidate is who they say they are.",
      "Ask whether the interviewed person, the ID and the day-one user could all be different.",
      "Size it: new engineers get code and data access in week one.",
      "Ask for the hiring flow and the vendor’s answer on deepfake detection.",
      "Approve with conditions: live ID proofing at offer, verified addresses, device monitoring and least-privilege access."
    ],
    takeaway: "Remote processes need an identity anchor somewhere. A background check proves an identity exists, not that the person in front of you owns it.",
    term: "Identity proofing (remote hiring)"
  }
});
