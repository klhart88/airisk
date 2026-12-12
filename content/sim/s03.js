/* Simulator scenario #3 — "Payday" (payroll chatbot that lets employees change direct deposit).
   Type: risk present · Level: Foundation. Company and vendor names are fictional. */
(window.SIM_SCENARIOS = window.SIM_SCENARIOS || []).push({
  id: "s03", num: 3, title: "Payday", subtitle: "Payroll chatbot that lets employees update their direct deposit",
  type: "risk", area: "payments", level: "Foundation",
  tags: { bok: ["IV.A"], concerns: ["C2", "C7"], units: ["m11a"] },
  cast: [
    { id: "rosa", name: "Rosa", role: "Payroll Manager", tone: "c2" },
    { id: "jin", name: "Jin", role: "Implementation lead, HelpDesk AI", tone: "c1" }
  ],
  intro: "Payroll wants an AI chatbot to answer employee questions and handle simple changes, including bank details for direct deposit. Rosa’s team gets 600 tickets a month. You have 30 minutes.",
  nodes: {
    brief: {
      type: "brief", phase: "brief", title: "Intake request #2344",
      fields: [
        ["Tool", "HelpDesk AI for payroll: chatbot for employee questions and changes"],
        ["Requested by", "Rosa, Payroll Manager"],
        ["Business case", "Handles about 600 tickets a month; payroll team gets two days a week back"],
        ["Vendor claim", "“Employees update their own details in seconds, 24/7.”"],
        ["Systems touched", "HR system (read); payroll bank details (write)"],
        ["Payroll", "4,200 employees, paid every two weeks"],
        ["Data", "Chat transcripts kept for 2 years"]
      ],
      prompt: "Before the interview, flag anything you want to dig into. Pick up to three.", pick: 3,
      items: [
        { id: "bank", text: "Write access to payroll bank details", good: true, why: "Changing where pay goes is exactly what account-takeover fraud targets." },
        { id: "247", text: "“Update their own details in seconds, 24/7”", good: true, why: "Seconds and 24/7 means no person sees the change. How does it know who it’s talking to?" },
        { id: "chats", text: "Chat transcripts kept for 2 years", herring: true, why: "A records and privacy question. Note it and route it." },
        { id: "tickets", text: "600 tickets a month", why: "Business context." }
      ],
      next: "opening"
    },
    opening: {
      type: "talk", phase: "opening", dim: "risk",
      lines: [{ who: "rosa", say: "Half our tickets are people asking for a payslip or changing their bank. A bot should handle that.", mood: "open" }],
      prompt: "How do you open?",
      hints: { objective: "Which changes can the bot make on its own, and how does it know it’s really the employee?", scenario: "If someone took over an employee’s login, what could they change?" },
      choices: [
        { kind: "strong", text: "“Which changes can the bot make on its own, and how does it confirm it’s really the employee?”", rapport: 5, set: ["objective"],
          fact: "The bot can change direct-deposit bank details itself. It identifies people by employee ID and date of birth.",
          reply: [{ who: "jin", say: "It can update address, tax forms and bank details. It confirms identity with employee ID and date of birth.", mood: "open" }] },
        { kind: "adequate", text: "“What are the most common requests?”", rapport: 3,
          reply: [{ who: "rosa", say: "Payslips, tax forms and bank changes, in that order.", mood: "open" }],
          coach: "She mentioned bank changes. Ask whether the bot makes them on its own, and how it knows who it’s talking to." },
        { kind: "weak", text: "“Does it work in Teams?”",
          reply: [{ who: "jin", say: "Teams, web and mobile.", mood: "open" }],
          coach: "A channel question, not a risk one." },
        { kind: "counter", text: "“Letting a bot change bank details sounds reckless.”", rapport: -15,
          reply: [{ who: "rosa", say: "So is my team being two weeks behind.", mood: "defensive" }],
          coach: "Rosa has a real problem. Find the gap with a question, not a verdict." }
      ],
      next: "demo"
    },
    demo: {
      type: "talk", phase: "walkthrough", dim: "evidence",
      lines: [
        { who: "jin", say: "An employee types, “I’ve changed banks.”", mood: "neutral" },
        { who: "jin", say: "The bot asks for their employee ID and date of birth, then the new account details.", mood: "open",
          note: { id: "idcheck", kind: "clue", label: "Identity check: employee ID and date of birth. Who else knows those?" } },
        { who: "jin", say: "The change takes effect on the next payroll run. The employee gets a confirmation in the chat.", mood: "open",
          note: { id: "confirm", kind: "clue", label: "Confirmation goes to the chat, not to the employee’s known contact" } },
        { who: "rosa", say: "Transcripts are kept two years, in case of disputes.", mood: "neutral",
          note: { id: "chats", kind: "herring", label: "Transcripts kept 2 years (route to Privacy)" } }
      ],
      prompt: "What do you ask about the bank change?",
      hints: { scenario: "Employee IDs are on badges and emails; birthdays are on social media. What does that check really prove?", notice: "If someone else changed your bank details, how would you find out? When your pay didn’t arrive?" },
      choices: [
        { kind: "strong", text: "“Employee ID and date of birth are easy to find. What stops someone else changing my bank details, and how would I find out?”", set: ["clue"],
          fact: "Nothing beyond ID and date of birth. The only confirmation appears in the same chat, so the real employee isn’t told.",
          reply: [
            { who: "jin", say: "We could add a text code… it isn’t on by default. The confirmation only shows in the chat.", mood: "hesitant" },
            { who: "rosa", say: "So the real employee wouldn’t know until payday.", mood: "hesitant" }
          ] },
        { kind: "adequate", text: "“Is the chat itself secure?”", set: ["assurance"],
          reply: [{ who: "jin", say: "Encrypted end to end, and it runs behind your single sign-on on the intranet.", mood: "open" }],
          coach: "Encryption protects the conversation, not who’s having it. Ask how the bot knows it’s really the employee." },
        { kind: "weak", text: "“Can it answer tax questions too?”",
          reply: [{ who: "jin", say: "From your published guidance, yes.", mood: "open" }],
          coach: "A feature question. The risk is the bank change." }
      ],
      next: "sowhat"
    },
    sowhat: {
      type: "talk", phase: "probe", dim: "conseq", lines: [],
      prompt: "What do you ask next?",
      hints: { sowhat: "How much could go to a stolen account before the real employee notices?" },
      choices: [
        { kind: "strong", text: "“If someone changed a hundred employees’ bank details the day before payroll, what would go out?”", set: ["sized"],
          fact: "Average net pay is about $2,600 every two weeks, so 100 diverted accounts would send about $260,000 in one run.",
          reply: [{ who: "rosa", say: "Average net pay is about twenty-six hundred. A hundred accounts would be a quarter of a million in one run, and we’d owe people their pay again.", mood: "hesitant" }] },
        { kind: "adequate", text: "“Has anyone tried this at other clients?”",
          reply: [{ who: "jin", say: "A couple of clients had a few incidents. Nothing big.", mood: "neutral" }],
          coach: "“A few incidents” is a signal. Size what one bad payroll run could cost." },
        { kind: "weak", text: "“What does the license cost?”",
          reply: [{ who: "jin", say: "Per employee, per month.", mood: "neutral" }],
          coach: "Procurement will ask that. Your question is what’s at stake." }
      ],
      next: "evidence"
    },
    evidence: {
      type: "evidence", phase: "evidence", dim: "evidence", prompt: "Ask for two pieces of evidence before you decide.", pick: 2,
      items: [
        { id: "flow", quality: "strong", label: "Bank-change workflow settings", doc: ["Identity check: employee ID + date of birth", "One-time code to a known phone: available, off", "Notice to the employee’s existing email: off", "Hold before first pay to a new account: none"], set: ["clue"] },
        { id: "pilot", quality: "strong", label: "Bank changes made through the bot in the pilot", doc: ["212 bank changes in 6 weeks", "9 made outside working hours from new devices", "3 later reported as “not me” by employees"], set: ["clue"] },
        { id: "pen", quality: "adequate", label: "Penetration test summary", doc: ["Chat channel and API tested", "Identity verification strength: not in scope"] },
        { id: "nps", quality: "weak", label: "Employee satisfaction scores from other clients", doc: ["Satisfaction: 4.6 out of 5"] }
      ],
      next: "decision"
    },
    decision: {
      type: "decision", phase: "decision", prompt: "Time to decide. What’s your call on the payroll chatbot?",
      conditions: [
        { id: "mfa", role: "right", text: "Bank changes need a one-time code sent to a phone or app already on file" },
        { id: "notify", role: "right", text: "Every bank change triggers a notice to the employee’s existing email and phone" },
        { id: "hold", role: "right", text: "A change made within 5 days of payroll takes effect the following run" },
        { id: "validate", role: "right", text: "Test the bank-change flow, including a takeover attempt, before go-live" },
        { id: "report", role: "right", text: "Report of bank changes from new devices to Fraud/Risk before each payroll" },
        { id: "nobank", role: "over", text: "Remove bank changes from the bot entirely", why: "With a code, a notice and a hold, the bot can do it safely, and it’s a large share of the time saving." },
        { id: "chats", role: "offscope", text: "Shorten transcript retention before approval", why: "A records and privacy question. Route it." }
      ],
      weights: { mfa: 0.3, notify: 0.2, hold: 0.2, validate: 0.2, report: 0.1 }
    }
  },
  endings: [
    { when: { decision: ["reject"] }, ending: "over" },
    { when: { condsAny: ["nobank"] }, ending: "over" },
    { when: { decision: ["conditions", "escalate"], condsAll: ["mfa", "validate"] }, ending: "caught" },
    { when: { decision: ["conditions", "escalate"], condsAll: ["notify", "hold"] }, ending: "limited" },
    { when: {}, ending: "missed" }
  ],
  outcomes: {
    caught: { kind: "right", title: "Caught at intake", jump: "Three months later", result: "About $180,000 in pay protected", panels: [
      "Phishing emails harvest logins from 70 employees.",
      "Attackers try to change their bank details through the bot the night before payroll.",
      "The one-time code goes to the real employees’ phones. Not one change goes through.",
      "Fraud/Risk warns staff about the phishing campaign the same morning."] },
    limited: { kind: "missed", title: "Notices helped, the door stayed open", jump: "Three months later", result: "About $60,000 diverted", panels: [
      "Attackers change 70 employees’ bank details through the bot.",
      "Notices go out, and the 5-day hold stops most changes before payroll.",
      "Changes made earlier in the cycle still pay out: about $60,000 is diverted.",
      "The company pays those employees again and absorbs the loss."] },
    missed: { kind: "missed", title: "Found after the loss", jump: "Three months later", result: "About $180,000 diverted", panels: [
      "Phishing emails harvest logins from 70 employees.",
      "Using ID numbers and birthdays found online, attackers change their bank details through the bot.",
      "Payroll sends about $180,000 to the attackers’ accounts.",
      "Employees report missing pay on Monday. The company pays them all again."] },
    over: { kind: "over", title: "Over-controlled", jump: "Two months later", result: "Most of the benefit lost", panels: [
      "Without bank changes, the bot handles a fraction of the tickets.",
      "Employees still email payroll for bank changes, and the backlog stays.",
      "Rosa’s team starts accepting bank changes by email to keep up.",
      "Email bank changes have no identity check at all."] }
  },
  turningPoints: [
    { when: { flags: ["assurance"], notFlags: ["clue"] }, text: "You asked whether the chat was secure. The question was whether the bot knew who it was talking to." },
    { when: { decision: ["conditions", "escalate"], condsNone: ["mfa"] }, on: ["missed", "limited"], text: "Without a one-time code to a known phone, anyone with an ID number and a birthday could change where pay went." },
    { when: { decision: ["conditions", "escalate"], condsAll: ["mfa"], condsNone: ["validate"] }, on: ["missed"], text: "You set the right control but didn’t require proof it was switched on before go-live." },
    { when: { decision: ["approve"] }, text: "You approved with no conditions." },
    { when: { condsAny: ["nobank"] }, text: "Removing bank changes pushed them back into email, with no checks at all." },
    { when: { decision: ["reject"] }, text: "Rejecting the bot left bank changes in an even weaker process." }
  ],
  debrief: {
    observation: {
      condition: "Attackers used a payroll chatbot to change 70 employees’ bank details, and about $180,000 in pay was diverted.",
      criteria: "Changes to where pay is sent require strong identity verification and notice to the employee.",
      cause: "Approval accepted employee ID and date of birth as identity proof, and the bot confirmed changes only inside the chat, so the real employees weren’t told.",
      effect: "About $180,000 diverted, employees paid twice, and a hit to staff trust.",
      rec: "Require a one-time code to a known device for bank changes, notify employees through existing contacts, hold late changes, and test a takeover attempt before go-live."
    },
    writeUp: { options: [
      { text: "Approval accepted ID number and date of birth as identity proof, and changes were confirmed only in the chat.", right: true },
      { text: "Employees fell for phishing emails." },
      { text: "The chatbot misunderstood the requests." }],
      why: "Phishing is how attackers got in, and it will always happen. The control gap was a weak identity check and no notice to the real employee." },
    soWhat: ["Weak identity check on bank changes", "ID numbers and birthdays are easy to find", "Attackers redirect pay the night before payroll", "Employees find out on payday", "About $180,000 lost and staff paid twice"],
    ideal: [
      "Open by asking which changes the bot makes on its own, and how it knows it’s really the employee.",
      "When you hear “ID and date of birth,” ask what stops someone else, and how the employee would find out.",
      "Size it: one bad payroll run could divert hundreds of thousands.",
      "Ask for the bank-change settings and the pilot’s bank-change history.",
      "Approve with conditions: a one-time code to a known device, notices, a hold on late changes, and a takeover test before go-live."
    ],
    takeaway: "If a tool can change where money goes, the identity check has to be stronger than what an attacker can look up. Notice to the real person turns silent fraud into a phone call.",
    term: "Account takeover (self-service changes)"
  }
});
