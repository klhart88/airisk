/* M03 content. Generated from tools/src/m03.py by tools/gen_unit.py; edit the source, not this file. */
window.UNIT_CONTENT["m03"] = {
 "focus": "Who decides, who is accountable, and which policies apply.",
 "objectives": [
  "Tell developers, providers, deployers and users apart, and the duties of each.",
  "Describe a cross-functional governance model and the roles in it.",
  "Explain how existing policies must be evaluated and updated for AI, including why application approval is not AI approval."
 ],
 "primer": [
  {
   "h": "Developers, providers, deployers and users",
   "body": "\n<p><b>The situation.</b> Something goes wrong with a vendor's AI tool. The vendor says the model came from another company. The model provider says it only supplies the model. The business team says it just uses the tool. Each is partly right, and the customer still needs someone to answer.</p>\n<p>The AIGP Body of Knowledge (Domain I.B) asks you to tell four roles apart. The labels vary between frameworks, so learn the idea behind each:</p>\n<ul>\n<li><b>Developer</b>: builds or trains the AI model or system. Duties: sound design, data governance for training, testing, documentation of capabilities and limits.</li>\n<li><b>Provider</b>: places the AI system or model on the market or makes it available, under its own name. Under the EU AI Act (Article 3) the provider is whoever develops a system, or has it developed, and puts it on the market under its name. Duties: conformity and documentation, instructions for use, disclosure to the people who deploy it.</li>\n<li><b>Deployer</b>: an organization that uses an AI system under its authority in its own operations (EU AI Act, Article 3). Duties: use the system as instructed, assign human oversight, monitor it, inform affected people where required, and assess the impact of its own use.</li>\n<li><b>User</b>: the person operating the tool day to day, such as a claims handler. Duties: follow the acceptable-use policy, review outputs, escalate problems.</li>\n</ul>\n<p><b>One case, several roles.</b> In DocAssist, the third-party LLM provider developed and provides the foundation model; the DocAssist vendor built the application on it and provides that system; the company is the deployer; claims staff are users; customers are <i>affected persons</i>, who hold no role but carry the harm.</p>\n<p>Roles can also shift. A deployer that substantially modifies a system, fine-tunes a model or puts its own name on it can take on provider duties. A company that builds its own tool on a model API is a developer of that tool.</p>\n<p class=\"callout\">Buying AI doesn't transfer accountability for how you use it. The deployer owns its use case, its data and its decisions.</p>"
  },
  {
   "h": "A cross-functional governance model",
   "body": "\n<p><b>The situation.</b> Privacy reviews data, security reviews access, procurement reviews the contract, and the business owner wants a date. Each review passes. Nobody was asked whether the AI in the tool is acceptable for the decisions it will feed.</p>\n<p>AI risk crosses functions, so governance has to bring them together. A typical model has three parts:</p>\n<ol>\n<li><b>An accountable executive and a governance body.</b> A senior sponsor and an AI governance committee (or council) that sets policy, decides risk appetite, approves high-risk uses and resolves conflicts. NIST AI RMF 1.0, GOVERN 2.3, expects executive leadership to take responsibility for decisions about risks from AI.</li>\n<li><b>Cross-functional members.</b> Legal, privacy, information security, compliance, risk management, procurement and third-party risk, data and technology, and the business. Internal audit attends as an observer to keep its independence.</li>\n<li><b>Business ownership.</b> Each AI use has a named business owner who is accountable for the outcome and for running the controls day to day.</li>\n</ol>\n<p><b>Three lines.</b> The IIA's Three Lines Model (2020) helps place each role. The <i>first line</i> (business owners and operations) owns and manages the risk. The <i>second line</i> (risk, compliance, privacy, AI governance) sets the framework, advises and challenges. The <i>third line</i> (internal audit) gives independent assurance to the board.</p>\n<p><b>Central, federated or hybrid.</b> A central team gives consistency but can become a bottleneck. A federated model puts AI leads in each business unit, which scales but drifts. Most companies use a hybrid: central policy and high-risk approvals, with local reviewers for low-risk uses.</p>\n<p><b>Make decisions explicit.</b> A RACI (responsible, accountable, consulted, informed) for each decision, such as approving a new model provider or accepting residual risk, prevents the \"everyone reviewed it, nobody decided\" gap. NIST GOVERN 2.1 asks for roles, responsibilities and lines of communication to be documented and clear. ISO/IEC 42001 (clause 5) asks top management to set an AI policy and assign roles and authorities.</p>"
  },
  {
   "h": "Policies across the life cycle",
   "body": "\n<p><b>The situation.</b> The company has policies for procurement, privacy, security, records and change management. None of them mention AI. A vendor tool with a new AI feature passes all of them, because none of them asked the right question.</p>\n<p>AIGP Domain I.C covers how policies govern AI across its life cycle, from idea and procurement to use, change and retirement. Two kinds of work are needed.</p>\n<p><b>1. New AI-specific policies.</b></p>\n<ul>\n<li>An <b>AI policy</b> stating principles, scope, risk appetite and who approves what (ISO/IEC 42001 clause 5.2 requires one).</li>\n<li>An <b>acceptable-use policy</b> for staff: approved tools, prohibited data, required review of outputs.</li>\n<li>An <b>AI risk assessment standard</b>: when an assessment is required and what it covers (the four layers).</li>\n</ul>\n<p><b>2. Updates to existing policies.</b> Most AI risk arrives through processes that already exist, so evaluate each one:</p>\n<ul>\n<li><b>Procurement and third-party risk</b>: require model-provider disclosure and AI terms (training use, retention, change notification). NIST GOVERN 6.1 asks for policies that address risks from third-party software, data and models.</li>\n<li><b>Privacy</b>: personal data sent to models, retention and training use (M4).</li>\n<li><b>Security</b>: prompt injection, connector permissions, AI-specific testing.</li>\n<li><b>Change management</b>: a new AI feature, provider change or new connector is a change that triggers review (M12).</li>\n<li><b>Records and data retention</b>: prompts, outputs and logs are records.</li>\n<li><b>Model risk management</b>, where it exists: does it cover vendor generative AI, or only in-house models?</li>\n</ul>\n<p class=\"callout\">Evaluating a policy for AI means asking: if an AI feature arrived through this process tomorrow, would the policy notice it, and would it require the right review?</p>\n<p>Policies need owners and review dates. An AI policy nobody maintains is out of date within a year.</p>"
  },
  {
   "h": "Approving an application is not approving its AI",
   "body": "\n<p><b>The situation.</b> DocAssist passed the application review: security questionnaire, privacy screening, contract. Months later someone asks, \"Who approved the model it uses?\" Everyone points at the application approval. Nobody had approved the AI.</p>\n<p>Application approval answers <i>can we use this product?</i> AI governance needs three more decisions, and each needs an owner:</p>\n<ol>\n<li><b>The model provider.</b> Is the provider behind the application acceptable, on what terms? A vendor app can bring in a provider the company has never evaluated.</li>\n<li><b>The data flows.</b> What company data goes to that provider, is it kept, and can it be used for training?</li>\n<li><b>The access.</b> What can the AI reach and do through connectors and APIs?</li>\n</ol>\n<p><b>The approved AI ecosystem.</b> Many companies standardize on one AI platform with a short list of approved model providers, each reviewed for data handling, retention and controls. A vendor app that embeds a different provider sits outside that governance, with different terms, even if the application itself looks routine. A different provider isn't automatically a problem; an unevaluated one is.</p>\n<p><b>What changes in the operating model.</b></p>\n<ul>\n<li>The intake asks which providers and models the application uses, not just whether it \"uses AI.\"</li>\n<li>A named role (for example, the AI governance lead) owns the decision on any provider outside the approved list, with a documented exception path.</li>\n<li>The application file records the provider, model and data flows, so the approval says what AI it covers.</li>\n<li>Approval is not permanent: a provider change, new AI feature or new connector reopens it.</li>\n</ul>\n<p class=\"callout\">The application tells us what the business is using; the model tells us what provides the intelligence; the connector tells us what that intelligence can reach and do. Each needs an approval with an owner.</p>"
  },
  {
   "h": "From principles to owned controls",
   "body": "\n<p><b>The situation.</b> The governance committee has adopted principles: accountable, transparent, fair, privacy-protecting. A month later, an auditor asks how anyone would know if DocAssist breached one. Nobody can point to a control.</p>\n<p>Artifact 3 (AI Governance &amp; Control Framework) turns each principle into something that operates. A row has five parts at this stage:</p>\n<ul>\n<li><b>Principle</b>: the commitment, for example accountability or transparency.</li>\n<li><b>Risk addressed</b>: the specific risk the control reduces, often a row from Artifact 2.</li>\n<li><b>Control</b>: what is done, by whom, how often. \"Model provider disclosed and recorded at intake\" is a control; \"be transparent\" is not.</li>\n<li><b>Owner</b>: a named role who runs the control and answers if it fails. Owners sit in the first line for operating controls and the second line for oversight controls.</li>\n<li><b>Type</b>: <i>preventive</i> (stops it happening: provider approval before go-live), <i>detective</i> (finds it: monthly sampling of reviewer decisions), or <i>corrective</i> (fixes it: a remediation process for affected customers).</li>\n</ul>\n<p><b>A balanced set.</b> Preventive controls alone fail silently when something changes; detective controls alone find harm after customers feel it. A good framework pairs them: approve the provider before use (preventive), and monitor for vendor model changes (detective).</p>\n<p><b>Example row.</b> Accountability · An AI provider the company never evaluated enters through a vendor app · Intake requires the vendor to name each model provider; providers outside the approved list need a documented exception approved by the AI governance lead · AI governance lead · Preventive.</p>\n<p>Later units add the reference (M6, M7), monitoring controls (M10) and change-trigger controls (M12) to the same framework.</p>"
  }
 ],
 "scene": {
  "title": "Who approved the AI?",
  "product": "DocAssist",
  "idle": "DocAssist · approved application record",
  "intro": "DocAssist passed the company's application review last quarter. Now the AI governance committee is building its first inventory and asks a simple question about it. You're in the meeting with the application approval coordinator and the business owner.",
  "cast": [
   {
    "id": "grace",
    "name": "Grace",
    "role": "Application approval coordinator",
    "tone": "c1"
   },
   {
    "id": "dana",
    "name": "Dana",
    "role": "Claims operations manager (business owner)",
    "tone": "c2"
   },
   {
    "id": "you",
    "name": "You",
    "role": "AI risk assessor",
    "tone": "c3"
   }
  ],
  "beats": [
   {
    "intro": true
   },
   {
    "who": "grace",
    "say": "DocAssist went through the full process. Security, privacy screening, contract. It's approved."
   },
   {
    "who": "dana",
    "say": "And it's working well. My team relies on it every day."
   },
   {
    "cap": "The committee's question is on the screen: \"Which AI model does DocAssist use, and who approved it?\"",
    "note": [
     "rows:a3"
    ],
    "action": {
     "aid": "record",
     "label": "Open the approval record",
     "note": true,
     "a": "Application approval record, DocAssist. Security questionnaire: passed. Privacy screening: \"customer documents processed; vendor is processor.\" Contract: signed. AI section: not present. Model provider: not recorded. Approvers: IT security, privacy analyst, procurement."
    }
   },
   {
    "who": "grace",
    "say": "Our form doesn't have an AI section. The privacy analyst saw customer documents and approved it on the vendor's processor terms."
   },
   {
    "who": "dana",
    "say": "The vendor said it uses a leading LLM. I assumed someone checked which one."
   },
   {
    "cap": "The company has standardized on one AI platform with a short list of approved model providers.",
    "action": {
     "aid": "vendor",
     "label": "Ask DocAssist's vendor portal which model it uses",
     "q": "Which model provider powers DocAssist summaries?",
     "a": "DocAssist uses a third-party LLM provider through its API. Provider details are available to customers on request under NDA."
    }
   },
   {
    "who": "you",
    "think": "Three teams signed the approval. None of them decided on the model provider. Is it even one of ours?"
   },
   {
    "pause": true,
    "prompt": "What would you ask here?",
    "options": [
     {
      "lv": 1,
      "q": "Can we get the vendor to tell us which model it uses?",
      "note": "Asks for the missing fact.",
      "outcome": "Your L1 question got the provider named, but left the real gap open: nobody owns decisions about AI providers, and the approval process still can't catch the next one.",
      "branch": [
       {
        "who": "grace",
        "say": "I'll email them. We should have it by Friday."
       },
       {
        "cap": "Friday: the vendor names a provider that isn't on the company's approved list. Nobody in the room knows whose decision that is.",
        "note": [
         "rows:a3"
        ],
        "action": {
         "aid": "reply",
         "label": "Show the vendor's reply",
         "note": true,
         "a": "Vendor reply: \"DocAssist uses a third-party LLM provider's current general model via API. Inputs retained 30 days for abuse monitoring.\" The provider is not on the company's approved provider list."
        }
       },
       {
        "who": "dana",
        "say": "So who decides whether that's okay? Security? Privacy? Me?"
       },
       {
        "who": "grace",
        "say": "Our process doesn't say. And three other vendor apps went through the same form this year."
       }
      ]
     },
     {
      "lv": 2,
      "q": "Is DocAssist's model provider on our approved list, and if not, who should have reviewed it?",
      "note": "Connects the provider to the approved ecosystem and asks about ownership.",
      "outcome": "Your L2 question tied the provider to the approved ecosystem and surfaced the ownership gap for this case. But it fixed DocAssist only: the approval form and policy still have no AI section, so the next vendor app will pass the same way.",
      "branch": [
       {
        "who": "grace",
        "say": "It isn't on the list. Under our AI policy, the AI governance lead should review new providers.",
        "note": [
         "rows:a3"
        ]
       },
       {
        "who": "dana",
        "say": "Then let's get that review done for DocAssist now."
       },
       {
        "cap": "A provider review for DocAssist is opened and assigned. The application approval form is unchanged."
       },
       {
        "who": "grace",
        "say": "I've got four more vendor apps in the queue this month. Do I send them all to the AI lead, or none?"
       }
      ]
     },
     {
      "lv": 3,
      "q": "Who owns the decision on DocAssist's provider, data flows and access, and how do we change the approval process so the next app with AI gets those decisions made before it's approved?",
      "note": "Covers ownership of all three AI decisions and the policy fix.",
      "outcome": "Your L3 question covered the DocAssist case and the process gap behind it: named owners for the provider, data and access decisions, and an AI section in the approval form that routes them. Each became a row in Artifact 3.",
      "branch": [
       {
        "who": "grace",
        "say": "Right now nobody owns them. The form just asks security, privacy and procurement questions."
       },
       {
        "who": "you",
        "say": "Then the AI governance lead owns provider decisions, with an exception path for anything off the approved list. Privacy owns what data goes to the provider. The business owner owns the use and the human review. And the form gets an AI section that asks which providers and models are used.",
        "note": [
         "rows:a3"
        ]
       },
       {
        "who": "dana",
        "say": "And I'm accountable for how my team uses it. That's fair."
       },
       {
        "cap": "Artifact 3 gains rows for provider disclosure at intake, provider exceptions, data-flow approval and business ownership, each with an owner and a control type. DocAssist's provider review is opened under the new process.",
        "note": [
         "rows:a3"
        ]
       }
      ]
     }
    ]
   },
   {
    "end": true,
    "takeaway": "An application approval can pass every check and still approve no one's decision about its AI. Name owners for the provider, the data flows and the access, and change the process so those decisions happen before approval.",
    "terms": [
     "Application approval vs. AI approval",
     "Deployer",
     "Approved AI ecosystem",
     "Control owner"
    ],
    "sec": 3
   }
  ]
 },
 "keyQs": [
  {
   "lv": 1,
   "who": "owner",
   "when": "A business owner calls the vendor responsible for the AI",
   "q": "We're the deployer: who on our side owns this use, and the review of its outputs?"
  },
  {
   "lv": 1,
   "who": "vendor",
   "when": "A vendor says it uses \"a leading LLM\"",
   "q": "Which provider and model, and will you name them in writing before approval?"
  },
  {
   "lv": 1,
   "who": "leadership",
   "when": "Leadership asks who governs AI",
   "q": "Which committee approves high-risk AI uses, and which executive is accountable?"
  },
  {
   "lv": 2,
   "who": "owner",
   "when": "An application passed security, privacy and procurement",
   "q": "Which of those reviews decided on the model provider, the data sent to it and its access?"
  },
  {
   "lv": 2,
   "who": "vendor",
   "when": "The vendor's provider isn't on the approved list",
   "q": "What data does that provider receive and keep, and on what terms, so we can review an exception?"
  },
  {
   "lv": 2,
   "who": "leadership",
   "when": "Leadership asks why existing policies aren't enough",
   "q": "They were written before AI features arrived in ordinary tools; none of them asks which model a vendor uses."
  },
  {
   "lv": 3,
   "who": "leadership",
   "when": "Leadership wants to know whose decision a new provider is",
   "q": "The AI governance lead decides, through a documented exception path; the business owner stays accountable for the use."
  },
  {
   "lv": 3,
   "who": "owner",
   "when": "A team wants to fine-tune a vendor's model on company data",
   "q": "Doing that may make us a provider, with more duties. Who will own the testing and documentation?"
  },
  {
   "lv": 3,
   "who": "leadership",
   "when": "Leadership asks what to change after an AI gap is found",
   "q": "Add an AI section to the approval form, name owners for provider, data and access decisions, and review the vendor apps already approved."
  }
 ],
 "quiz": [
  {
   "id": "m03-1a",
   "lv": 1,
   "bok": "I.B",
   "q": "Under the EU AI Act's definitions, what is a deployer?",
   "opts": [
    "The organization that develops an AI system and sells it under its own name",
    "An organization using an AI system under its authority in its own operations",
    "A distributor that resells an AI system made by another company",
    "A person who is affected by a decision an AI system helped make"
   ],
   "a": 1,
   "term": "Deployer",
   "def": "An organization that uses an AI system under its authority in its own operations.",
   "sec": 0,
   "why": "A deployer uses the system in its operations. The organization that develops it and puts it on the market under its name is the provider."
  },
  {
   "id": "m03-1b",
   "lv": 1,
   "bok": "I.B",
   "q": "A company buys a vendor's AI tool and has its staff use it to handle customer letters. What role does the company play?",
   "opts": [
    "The provider: it paid for the AI tool",
    "The deployer: it uses the AI tool in its own work",
    "The developer: it set the tool up for its staff",
    "The affected person: its customers' letters are used"
   ],
   "a": 1,
   "term": "Deployer",
   "def": "An organization that uses an AI system under its authority in its own operations.",
   "sec": 0,
   "why": "Using a tool in your own operations makes you the deployer. Paying for it doesn't make you its provider.",
   "twin": "m03-1a"
  },
  {
   "id": "m03-1c",
   "lv": 1,
   "bok": "I.B",
   "q": "Under the EU AI Act's definitions, who is the provider of an AI system?",
   "opts": [
    "Whoever develops it, or has it developed, and places it on the market under its own name",
    "Whoever uses it most often inside an organization, such as the main business team",
    "Whoever hosts the servers the AI system runs on, whether or not they built it",
    "Whoever pays the subscription for the AI system on behalf of its end users"
   ],
   "a": 0,
   "term": "Provider",
   "def": "The party that develops an AI system or model, or has it developed, and makes it available under its own name.",
   "sec": 0,
   "why": "Provider status follows development and putting it on the market under your name, not hosting or paying for it."
  },
  {
   "id": "m03-1d",
   "lv": 1,
   "bok": "I.B",
   "q": "In the IIA Three Lines Model, which line gives independent assurance to the board?",
   "opts": [
    "The first line: business owners",
    "The second line: risk and compliance",
    "The third line: internal audit",
    "The governance committee as a whole"
   ],
   "a": 2,
   "term": "Three Lines Model",
   "def": "First line owns and manages risk; second line sets frameworks and challenges; third line (internal audit) gives independent assurance.",
   "sec": 1,
   "why": "Internal audit is the third line, independent of management. Risk and compliance (the second line) set frameworks and challenge, but they're part of management."
  },
  {
   "id": "m03-1e",
   "lv": 1,
   "bok": "I.B",
   "q": "What does the \"A\" in a RACI chart stand for, and why does it matter for AI decisions?",
   "opts": [
    "Approved: the record that the decision was signed off by a committee",
    "Accountable: the one person who owns the decision and answers for it",
    "Assessed: the review the decision went through before being made",
    "Advised: the specialists who gave input on the decision beforehand"
   ],
   "a": 1,
   "term": "RACI",
   "def": "Responsible, accountable, consulted, informed: a chart assigning each role's part in a decision.",
   "sec": 1,
   "why": "Accountable means one owner. Without it, several teams review an AI tool and nobody actually decides; specialists who give input are \"consulted.\""
  },
  {
   "id": "m03-1f",
   "lv": 1,
   "bok": "I.C",
   "q": "Which ISO standard specifies requirements for an AI management system, including an AI policy and assigned roles?",
   "opts": [
    "ISO/IEC 27001",
    "ISO 9001",
    "ISO/IEC 42001",
    "ISO 31000"
   ],
   "a": 2,
   "term": "ISO/IEC 42001",
   "def": "The international standard specifying requirements for an AI management system (AIMS).",
   "sec": 2,
   "why": "ISO/IEC 42001 is the AI management system standard. ISO/IEC 27001 is its information security counterpart, and ISO 31000 gives general risk management guidelines.",
   "c": [
    "C2"
   ]
  },
  {
   "id": "m03-1g",
   "lv": 1,
   "bok": "I.C",
   "q": "A control that stops an AI tool going live until its model provider is approved is which type of control?",
   "opts": [
    "Detective",
    "Preventive",
    "Corrective",
    "Compensating"
   ],
   "a": 1,
   "term": "Preventive control",
   "def": "A control that stops a risk event from happening, such as approval before go-live.",
   "sec": 4,
   "why": "It acts before the risk can occur, so it's preventive. A detective control would find a problem afterwards, such as monitoring for model changes.",
   "c": [
    "C2"
   ]
  },
  {
   "id": "m03-1h",
   "lv": 1,
   "bok": "I.C",
   "q": "A monthly check samples reviewers' decisions on AI recommendations to find ones that were wrong. What type of control is it?",
   "opts": [
    "Preventive: it stops problems before they happen",
    "Corrective: it repairs the harm a problem caused",
    "Directive: it tells staff how the tool should be used",
    "Detective: it finds problems after they happen"
   ],
   "a": 3,
   "term": "Detective control",
   "def": "A control that finds a risk event after it occurs, such as sampling or monitoring.",
   "sec": 4,
   "why": "Sampling after decisions are made finds problems, so it's detective. Fixing the harm for affected customers would be corrective.",
   "twin": "m03-1g"
  },
  {
   "id": "m03-2a",
   "lv": 2,
   "bok": "I.B",
   "q": "A company fine-tunes a vendor's model on its own data and offers the result to other business units under its own name. Why might its role change?",
   "opts": [
    "Substantially modifying a model and offering it under its own name can add provider duties to its deployer duties",
    "Fine-tuning moves all accountability back to the original model's developer, so the company's duties shrink",
    "Internal tools are exempt from role definitions, so the company remains a user whatever it does to the model",
    "A company only becomes a provider if it charges money for the model, so sharing it internally changes nothing at all"
   ],
   "a": 0,
   "term": "Role shift (deployer to provider)",
   "def": "A deployer that substantially modifies an AI system or offers it under its own name can take on provider duties.",
   "sec": 0,
   "why": "Roles follow what an organization does. Modifying a model and putting your name on it moves you toward provider duties such as testing and documentation."
  },
  {
   "id": "m03-2b",
   "lv": 2,
   "bok": "I.B",
   "q": "The DocAssist vendor says, \"the model is the LLM provider's responsibility, not ours.\" Why is that only partly true?",
   "opts": [
    "The LLM provider has no duties at all once a vendor licenses its model, so the vendor carries every obligation alone",
    "The vendor is right: when an application uses a third-party model, the model provider owns every risk in the chain",
    "Neither of them has duties, because the company deploying the tool takes on all of the developer and provider responsibilities",
    "The LLM provider answers for its model, but the vendor provides the application built on it and owes duties for that"
   ],
   "a": 3,
   "term": "Provider",
   "def": "The party that develops an AI system or model, or has it developed, and makes it available under its own name.",
   "sec": 0,
   "why": "Each party owes duties for what it provides: the foundation model for one, the application for the other. The deployer still owns its own use.",
   "c": [
    "C2"
   ]
  },
  {
   "id": "m03-2c",
   "lv": 2,
   "bok": "I.B",
   "q": "Why does internal audit usually sit on an AI governance committee as an observer rather than a voting member?",
   "opts": [
    "Voting on decisions it later audits would weaken its independence as the third line",
    "Internal audit lacks the technical knowledge needed to vote on decisions about AI systems",
    "Audit standards forbid internal audit from attending any management meetings at all",
    "Its role is limited to financial controls, so AI decisions fall outside its audit scope"
   ],
   "a": 0,
   "term": "Three Lines Model",
   "def": "First line owns and manages risk; second line sets frameworks and challenges; third line (internal audit) gives independent assurance.",
   "sec": 1,
   "why": "Observing keeps audit informed without owning management decisions it may later assess. It does attend, so it isn't barred from management meetings."
  },
  {
   "id": "m03-2d",
   "lv": 2,
   "bok": "I.B",
   "q": "What is the main weakness of a fully federated AI governance model, with AI leads in each business unit and no central function?",
   "opts": [
    "Every decision has to wait for one central team, so reviews become a bottleneck for the business",
    "Business units lose all accountability, because the AI leads report directly to the board",
    "Practices drift apart, so similar AI uses get different reviews and the company has no single view",
    "It can't include legal or privacy input, since those functions only exist at the center"
   ],
   "a": 2,
   "term": "Federated governance",
   "def": "AI governance carried out by leads in each business unit, which scales but can drift without central standards.",
   "sec": 1,
   "why": "Federation scales but drifts. The bottleneck is the weakness of a fully central model, which is why most companies use a hybrid."
  },
  {
   "id": "m03-2e",
   "lv": 2,
   "bok": "I.C",
   "q": "Why isn't a new AI policy on its own enough to govern vendor AI?",
   "opts": [
    "AI policies are advisory only, so they can't require any review unless the board adopts them separately",
    "Vendor AI is governed only by the vendor's own policies, so the company's AI policy doesn't apply to it",
    "Most vendor AI arrives through procurement, privacy, security and change processes, which must be updated to catch it",
    "A new AI policy replaces all of the existing policies, so updating those older policies as well would only duplicate it"
   ],
   "a": 2,
   "term": "Policy evaluation for AI",
   "def": "Checking whether each existing policy would notice an AI feature arriving through its process and require the right review.",
   "sec": 2,
   "why": "AI enters through existing doors. If procurement and change management don't ask about AI, a standalone AI policy never gets triggered.",
   "c": [
    "C2"
   ]
  },
  {
   "id": "m03-2f",
   "lv": 2,
   "bok": "I.C",
   "q": "Your company has an AI policy, but most AI arrives in tools bought through the normal buying process. Why also update the buying rules?",
   "opts": [
    "Because the buying process is where the AI comes in, so that's where it needs to be caught",
    "Because the AI policy only ever covers the tools that the company builds for itself in-house",
    "Because buying rules always override any other company policy",
    "Because vendors only read the buying rules, not the AI policy"
   ],
   "a": 0,
   "term": "Policy evaluation for AI",
   "def": "Checking whether each existing policy would notice an AI feature arriving through its process and require the right review.",
   "sec": 2,
   "why": "Policies work at the point where the risk enters. For vendor AI that's procurement.",
   "twin": "m03-2e"
  },
  {
   "id": "m03-2g",
   "lv": 2,
   "bok": "I.C",
   "q": "A vendor app embeds a model provider that isn't on the company's approved list. Why is this a governance issue even if the provider is reputable?",
   "opts": [
    "Reputable providers are only allowed through the company's own AI platform, never inside a vendor application",
    "Any provider outside the approved list is prohibited by law, so the vendor app must be rejected",
    "Unlisted providers are always less secure than approved ones, so the data is certain to be exposed",
    "The approved list reflects reviewed data handling, retention and controls; this provider hasn't been reviewed"
   ],
   "a": 3,
   "term": "Approved AI ecosystem",
   "def": "The company's chosen AI platform and the short list of model providers reviewed and approved for use.",
   "sec": 3,
   "why": "A different provider isn't automatically a problem; an unevaluated one is. The fix is a provider review or a documented exception, not an automatic rejection.",
   "c": [
    "C3"
   ]
  },
  {
   "id": "m03-2h",
   "lv": 2,
   "bok": "I.C",
   "q": "Your company only allows a few AI companies it has checked. A vendor's tool uses a well-known AI company that isn't on that list. Why does that still matter?",
   "opts": [
    "Well-known AI companies are never allowed inside tools bought from vendors",
    "Using an AI company that's off the list is against the law in most places",
    "Nobody has checked how that AI company handles your data, even if it has a good name",
    "AI companies that aren't on the list always leak the data sent to them"
   ],
   "a": 2,
   "term": "Approved AI ecosystem",
   "def": "The company's chosen AI platform and the short list of model providers reviewed and approved for use.",
   "sec": 3,
   "why": "The list means \"we checked these.\" A good reputation isn't the same as a review of your data terms.",
   "c": [
    "C3"
   ],
   "twin": "m03-2g"
  },
  {
   "id": "m03-3a",
   "lv": 3,
   "bok": "I.C",
   "q": "DocAssist passed security, privacy screening and procurement. The approval record has no AI section and no model provider recorded. The governance committee asks who approved its AI. What is the best next step?",
   "opts": [
    "Confirm that the application approval covers the AI, since three teams reviewed the tool and all of them signed it off",
    "Suspend DocAssist immediately, and reject every other vendor application that went through the same approval form this year",
    "Ask the vendor to sign a statement that its AI is safe, and attach that statement to the existing approval record",
    "Get the provider and data flows from the vendor, assign owners for those decisions, and add AI to the approval process"
   ],
   "a": 3,
   "term": "Application approval vs. AI approval",
   "def": "Approving an application does not approve the model provider, data flows or access it brings in.",
   "sec": 3,
   "why": "The gap is both the missing facts and the missing decision owners. Fixing the process stops the next app passing the same way; suspending everything is disproportionate.",
   "c": [
    "C2"
   ]
  },
  {
   "id": "m03-3b",
   "lv": 3,
   "bok": "I.C",
   "q": "A tool was approved by IT, privacy and purchasing, but nobody ever checked which AI company it sends data to. What should happen now?",
   "opts": [
    "Nothing: three teams approved it, so the AI part must have been covered",
    "Switch the tool off and refuse every tool approved the same way",
    "Find out which AI company it uses, decide who owns that call, and add the question to the form",
    "Ask the vendor for a signed letter saying its AI is safe, and file it with the approval record"
   ],
   "a": 2,
   "term": "Application approval vs. AI approval",
   "def": "Approving an application does not approve the model provider, data flows or access it brings in.",
   "sec": 3,
   "why": "Fill in the missing fact, give the decision an owner, and fix the form so it's asked next time.",
   "c": [
    "C2"
   ],
   "twin": "m03-3a"
  },
  {
   "id": "m03-3c",
   "lv": 3,
   "bok": "I.B",
   "q": "Security, privacy and procurement each reviewed a vendor AI tool, and each assumed another team had decided whether its model provider was acceptable. What would best prevent this next time?",
   "opts": [
    "A RACI that names one accountable owner for provider decisions, with the others consulted",
    "Asking each team to repeat the other teams' reviews so that no question can be missed",
    "Moving all AI reviews to internal audit, which can check every decision independently",
    "Requiring the business owner to approve the provider, since they requested the tool"
   ],
   "a": 0,
   "term": "RACI",
   "def": "Responsible, accountable, consulted, informed: a chart assigning each role's part in a decision.",
   "sec": 1,
   "why": "The failure was no single accountable owner. Duplicating reviews adds work without ownership, and audit owning decisions would compromise its independence."
  },
  {
   "id": "m03-3d",
   "lv": 3,
   "bok": "I.C",
   "q": "A business unit wants to use a vendor app whose model provider is outside the company's approved AI platform. The vendor has named the provider and shared its data terms. What is the best handling?",
   "opts": [
    "Reject it automatically, since only the approved platform's providers may ever be used",
    "Route it to a provider review or documented exception, decided by the owner named in policy",
    "Approve it, since the vendor has been transparent and named its provider in writing",
    "Let the business unit decide, since it will be accountable for using the tool"
   ],
   "a": 1,
   "term": "Provider exception",
   "def": "A documented, owned decision to allow a model provider outside the approved list, after review.",
   "sec": 3,
   "why": "A named provider with shared terms can be assessed. The right path is review and an owned exception decision, not automatic rejection or automatic approval.",
   "c": [
    "C3"
   ]
  },
  {
   "id": "m03-3e",
   "lv": 3,
   "bok": "I.C",
   "q": "A team wants a tool that uses an AI company your firm hasn't approved. The vendor has said which AI company it is and shared how it handles data. What should happen?",
   "opts": [
    "Say no straight away, because the AI company isn't on the list",
    "Send it for review, and let the person the policy names make the call",
    "Say yes straight away, because the vendor was open about it",
    "Let the team decide for itself, since it's the team's tool"
   ],
   "a": 1,
   "term": "Provider exception",
   "def": "A documented, owned decision to allow a model provider outside the approved list, after review.",
   "sec": 3,
   "why": "Being open makes a review possible; it doesn't replace the review. The decision belongs to the owner the policy names.",
   "c": [
    "C3"
   ],
   "twin": "m03-3d"
  },
  {
   "id": "m03-3f",
   "lv": 3,
   "bok": "I.C",
   "q": "You are drafting Artifact 3 for DocAssist. A colleague's row reads: \"Principle: transparency. Control: be transparent about AI.\" What is the best improvement?",
   "opts": [
    "Add more principles to the same row, such as fairness and accountability, so it covers more of the framework",
    "Replace the control with a reference to the OECD transparency principle, which makes the row authoritative",
    "Make it testable and owned: the vendor names each model provider at intake, recorded by the AI governance lead",
    "Leave the control as written, and add a note to the row that all staff share responsibility for transparency about AI"
   ],
   "a": 2,
   "term": "Control owner",
   "def": "The named role who runs a control and answers if it fails.",
   "sec": 4,
   "why": "\"Be transparent\" can't be tested. A control says what is done and who owns it. \"All staff are responsible\" means nobody is.",
   "c": [
    "C2"
   ]
  },
  {
   "id": "m03-3g",
   "lv": 3,
   "bok": "I.C",
   "q": "Your company's procurement policy predates AI. A vendor tool with a new AI summary feature is about to be renewed. What is the most useful policy change to propose?",
   "opts": [
    "Require every renewal to be approved by the board, so that AI features get senior attention",
    "Ban AI features in vendor tools until the company has finished writing a full AI strategy",
    "Move all vendor renewals to the security team, which already reviews AI-related threats and vendor risk in depth",
    "Add AI questions to procurement and renewal: model provider, data sent, training use, retention and change notice"
   ],
   "a": 3,
   "term": "Policy evaluation for AI",
   "def": "Checking whether each existing policy would notice an AI feature arriving through its process and require the right review.",
   "sec": 2,
   "why": "The renewal is the point where the AI feature enters. Targeted AI questions catch it there; a board approval or a ban is out of proportion.",
   "c": [
    "C2"
   ]
  },
  {
   "id": "m03-3h",
   "lv": 3,
   "bok": "I.B",
   "q": "Leadership asks you who should be accountable for how claims staff use DocAssist's recommendations. What is the best answer?",
   "opts": [
    "The claims business owner, as first line, with AI governance setting standards and audit giving assurance",
    "The DocAssist vendor, since its tool produces the recommendations that the staff act on",
    "The AI governance committee, since it approved the use of AI and sets the rules that every business unit follows",
    "Internal audit, since it is independent and can review every recommendation"
   ],
   "a": 0,
   "term": "Business owner accountability",
   "def": "The first-line owner of an AI use is accountable for its outcomes and for running its controls.",
   "sec": 1,
   "why": "The first line owns the risk of its own use. The second line sets the framework, audit assures it, and the vendor owns its product, not the company's decisions."
  }
 ],
 "buildTitle": "Artifact 3: principles and owners",
 "build": [
  {
   "art": "a3",
   "rows": true,
   "cols": [
    "principle",
    "risk",
    "control",
    "owner",
    "ctype"
   ],
   "minRows": 4,
   "title": "Principles, controls and owners for DocAssist",
   "intro": "Start the AI Governance & Control Framework. Add at least four rows that turn a governance principle into an owned control for DocAssist. References come in M6 and M7, monitoring in M10, change triggers in M12.",
   "guide": {
    "principle": "The governance commitment the control serves, such as accountability, transparency, fairness, privacy or human oversight. Leadership adopts principles; this column shows each one is backed by something real.",
    "risk": "The specific risk the control reduces, ideally a row from Artifact 2. A control with no risk attached is hard to justify.",
    "control": "What is done, by whom and how often, worded so someone could test it. \"Be transparent\" isn't a control; \"vendor names each model provider at intake\" is.",
    "owner": "The role that runs the control and answers if it fails. One named role, not a committee or \"everyone.\"",
    "ctype": "Preventive (stops it), detective (finds it) or corrective (fixes it). A balanced set has more than one type."
   },
   "prompt": {
    "principle": "Which principle does this DocAssist control serve? Does every principle you adopted have at least one row?",
    "risk": "Which DocAssist risk from Artifact 2, or from the M3 scene, does this row address?",
    "control": "What exactly would happen, and when, so that this risk is reduced for DocAssist?",
    "owner": "In the M3 scene, nobody owned the provider decision. Which role owns this control now?",
    "ctype": "Does this control stop the problem, find it, or fix it? If all your rows are preventive, what would detect a change after approval?"
   },
   "example": "Accountability · An AI provider nobody evaluated enters through DocAssist · Intake requires the vendor to name each model provider; any provider off the approved list needs a documented exception approved by the AI governance lead · AI governance lead · Preventive."
  }
 ],
 "criteria": [
  "At least four rows are recorded, covering at least three different principles.",
  "Each control is worded as a testable activity, not a restated principle.",
  "Each row names one owner role, not a committee or \"all staff.\"",
  "There is a control for model-provider disclosure at intake and one for providers outside the approved list.",
  "At least one control is detective, not preventive."
 ],
 "briefPrompt": "In three or four sentences for leadership, say what Part A found about DocAssist: the AI exposures behind it, the main harms to customers and the company, and who now owns the decisions its application approval never made.",
 "explainPrompt": "Explain to a colleague why an application that passed security, privacy and procurement review may still have unapproved AI in it.",
 "terms": [
  {
   "t": "Developer",
   "d": "Builds or trains an AI model or system."
  },
  {
   "t": "Provider",
   "d": "Develops an AI system or model, or has it developed, and makes it available under its own name."
  },
  {
   "t": "Deployer",
   "d": "Uses an AI system under its authority in its own operations."
  },
  {
   "t": "Three Lines Model",
   "d": "First line owns risk, second line sets frameworks and challenges, third line (audit) assures."
  },
  {
   "t": "RACI",
   "d": "Responsible, accountable, consulted, informed: who does what in a decision."
  },
  {
   "t": "Approved AI ecosystem",
   "d": "The company's chosen AI platform and its short list of reviewed model providers."
  },
  {
   "t": "Application approval vs. AI approval",
   "d": "Approving a product doesn't approve its model provider, data flows or access."
  },
  {
   "t": "Preventive / detective / corrective",
   "d": "Controls that stop, find, or fix a risk event."
  },
  {
   "t": "ISO/IEC 42001",
   "d": "The standard for an AI management system, including AI policy and roles."
  }
 ],
 "refs": [
  {
   "t": "IAPP AIGP Body of Knowledge and study guide",
   "u": "https://iapp.org/certify/free-study-guides",
   "note": "Domain I: roles, organizational expectations, policies"
  },
  {
   "t": "ISO/IEC 42001 overview",
   "u": "https://www.iso.org/standard/42001",
   "note": "AI management system: leadership, AI policy, roles"
  },
  {
   "t": "NIST AI Risk Management Framework",
   "u": "https://www.nist.gov/itl/ai-risk-management-framework",
   "note": "GOVERN 2 (accountability) and GOVERN 6 (third parties)"
  }
 ]
};
