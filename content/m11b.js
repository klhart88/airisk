/* M11B content. Generated from tools/src/m11b.py by tools/gen_unit.py; edit the source, not this file. */
window.UNIT_CONTENT["m11b"] = {
 "focus": "What the vendor must disclose and commit to before approval: its impact assessment, its terms, and the model supply chain behind \"proprietary\" AI.",
 "objectives": [
  "Review a vendor's impact assessment and identify what it leaves out.",
  "Evaluate vendor and licensing terms, including model-provider disclosure and change notification.",
  "Assess proprietary-model claims and decide what disclosure is needed when a model is undisclosed."
 ],
 "verified": "Anthropic API data terms checked 4 Dec 2026 against the Anthropic Privacy Center; EU AI Act Articles 25 and 53 and GPAI dates checked against the AI Act Service Desk and the European Commission's GPAI page.",
 "primer": [
  {
   "h": "Reviewing the vendor's impact assessment",
   "body": "\n<p><b>The situation.</b> The vendor sends a polished twelve-page \"Responsible AI Impact Assessment\" for DocAssist. It covers fairness testing, a model card and an accuracy figure of 96%. The business owner reads it as proof that the review is done.</p>\n<p>The AIGP Body of Knowledge (IV.B) asks you to <i>perform or review</i> an impact assessment on the selected system. Reviewing a vendor's assessment means checking it against <b>your</b> use, not admiring it. Ask four questions of any vendor assessment:</p>\n<ol>\n<li><b>Whose use case?</b> Was it written for the vendor's general product, or for a use like yours? A 96% accuracy figure on typed English forms says little about scanned, handwritten hardship letters.</li>\n<li><b>Whose people?</b> Who are the affected people in your deployment (customers in hardship, people with health conditions), and were they considered?</li>\n<li><b>Which system?</b> Does it cover the whole system, including the third-party foundation model, the grounding on your documents and any connectors? Or only the vendor's own layer?</li>\n<li><b>Which version, and when?</b> Is it dated, and does it describe the model in production today?</li>\n</ol>\n<p><b>What vendor assessments usually leave out:</b> the identity of the underlying model provider; what happens to your data at that provider; performance on your document types; foreseeable misuse in your setting (for example, staff accepting recommendations without reading the letter); and how changes will be communicated.</p>\n<p>NIST AI RMF 1.0, MAP 4.1, expects the risks of an AI system's components, including third-party software and data, to be mapped and documented. A vendor assessment is evidence toward that mapping. It does not replace your own impact assessment in Artifact 1, which M8 started.</p>\n<p class=\"callout\">A vendor's impact assessment answers the vendor's questions. Your review finds the gaps between it and your use case, and records them as open items.</p>"
  },
  {
   "h": "Vendor and licensing terms that matter for AI",
   "body": "\n<p><b>The situation.</b> Procurement says DocAssist's contract is \"standard SaaS.\" It covers uptime, price and a security schedule. It says nothing about models.</p>\n<p>The Body of Knowledge asks you to identify and evaluate key terms and risks in vendor and licensing agreements (IV.B), and to manage third-party risk through policies, assessments and contracts (I.C). For an AI-enabled application, these are the terms to look for:</p>\n<ul>\n<li><b>Model-provider disclosure.</b> The vendor names the foundation models and providers it uses, and keeps the list current.</li>\n<li><b>Change notification.</b> Advance written notice before any change of model provider, model family or material version, with the right to object or exit. Without it, C5 (silent change) is a contract gap, not just a monitoring gap.</li>\n<li><b>Data use and training.</b> Inputs and outputs are not used to train or fine-tune any model without written consent; \"service improvement\" language is defined narrowly.</li>\n<li><b>Retention and location.</b> How long inputs and outputs are kept, where, and by whom, including at the model provider.</li>\n<li><b>AI sub-processors.</b> A list of every AI service provider in the processing chain, with notice of additions.</li>\n<li><b>Flow-down of provider terms.</b> The foundation provider's usage restrictions and data terms that the vendor has accepted, and that bind your use.</li>\n<li><b>Audit, incident and exit.</b> Rights to evidence, notice of AI incidents, and return or deletion of data and any tuned models on exit.</li>\n<li><b>IP and liability.</b> Who answers if outputs infringe someone's rights; liability caps that may not cover AI-specific harms.</li>\n</ul>\n<p>NIST AI RMF 1.0, GOVERN 6.1, expects policies and procedures that address AI risks from third-party entities, including infringement of a third party's intellectual property or other rights. ISO/IEC 42001, Annex A.10 (third-party and customer relationships), expects responsibilities with suppliers to be allocated and supplier practices to align with the organization's approach to responsible AI.</p>\n<p class=\"callout\">If a protection isn't in the contract, it's a promise. Model disclosure, change notice and no-training terms belong in writing.</p>"
  },
  {
   "h": "\"Proprietary\" AI and the undisclosed model",
   "body": "\n<p><b>The situation.</b> The vendor's questionnaire reply says DocAssist runs on \"our proprietary DocAssist Intelligence Engine.\" A client's published case study describes the same product as \"built on a leading third-party foundation model.\"</p>\n<p>Both can be true. \"Proprietary\" covers a range:</p>\n<ul>\n<li>a model the vendor designed and trained from scratch (rare for large language models);</li>\n<li>a third-party foundation model the vendor has fine-tuned;</li>\n<li>a third-party model wrapped in the vendor's prompts, retrieval and workflow; or</li>\n<li>a mix: the vendor's own classifier plus a third-party LLM for summaries.</li>\n</ul>\n<p>The vendor's workflow may well be proprietary. The model supply chain underneath is a separate risk dimension (C4), and stopping at the application vendor misses it. <b>Signs of an undisclosed model:</b> case studies or job ads naming a provider; a model provider on the sub-processor list or in the privacy notice; terms that flow down a provider's usage policy; and evasive answers to \"which foundation model?\"</p>\n<p><b>What disclosure is needed?</b> With sensitive data, Appendix A questions 1 to 7 are mandatory: provider, third-party models, hosting, routing, data transmission, training use and change notification. A vendor may share the name under a non-disclosure agreement; that's acceptable. What isn't acceptable is no name at all. Until the provider is named, the arrangement is Appendix B scenario C: withhold approval.</p>\n<p><b>The vendor can usually answer.</b> Under the EU AI Act, Article 53(1)(b), providers of general-purpose AI models must make information and documentation available to providers who integrate those models into their AI systems. A vendor building on such a model has received documentation it can draw on.</p>\n<p class=\"callout\">\"Proprietary\" describes ownership of the product, not the absence of a third party. Ask which foundation model, by name.</p>"
  },
  {
   "h": "When the company deploys its own proprietary model",
   "body": "\n<p><b>The situation.</b> Frustrated with the vendor, an IT lead suggests: \"Let's build our own DocAssist. Take an open-weight model, fine-tune it on our letters, run it ourselves. Then there's no vendor to question.\"</p>\n<p>The Body of Knowledge (IV.B) asks you to identify the risks and opportunities unique to companies deploying their <i>own</i> proprietary models, including greater obligations and liability. Building removes the vendor question and adds others:</p>\n<ul>\n<li><b>Opportunities.</b> Full knowledge of the model and its data; control over versions and changes; data stays in the company's environment; no vendor terms to negotiate.</li>\n<li><b>Obligations.</b> The company now does what it used to ask a vendor to do: document training data and its provenance (M9), test before release and monitor after (M10), secure the model and its pipeline, and handle incidents. There is no one else to send the questionnaire to.</li>\n<li><b>Liability.</b> If the model harms a customer, there is no vendor contract to share responsibility. The company is the developer as well as the deployer.</li>\n<li><b>Licensing.</b> Open-weight models come with licences that may restrict use, require attribution, or impose an acceptable-use policy. Those terms are now the company's obligations.</li>\n</ul>\n<p><b>Role change in law.</b> Under the EU AI Act, Article 25(1), a deployer that puts its own name or trademark on a high-risk system, makes a substantial modification to it, or changes its intended purpose so it becomes high-risk is treated as its provider, with the provider's obligations. A company that builds and brands its own high-risk system is its provider from the start.</p>\n<p class=\"callout\">Building your own model trades vendor risk for developer duties. The assessment doesn't get lighter; it moves inside.</p>"
  },
  {
   "h": "From questionnaire to inventory",
   "body": "\n<p><b>The situation.</b> The questionnaire reply sits in a procurement folder. Six months later, someone asks: \"Which of our applications send customer data to an outside model provider?\" Nobody can answer without opening every file.</p>\n<p>The Appendix A questionnaire collects the facts; the AI Dependency and Model Inventory (Artifact 6) makes them visible across the company. That is C9: governance can't monitor what it can't see. NIST AI RMF 1.0, GOVERN 1.6, expects mechanisms to inventory AI systems, resourced according to organizational risk priorities.</p>\n<p><b>How a questionnaire answer becomes an inventory entry:</b></p>\n<ul>\n<li>Q1, Q2 and Q8 → foundation model provider, model and version, model transparency.</li>\n<li>Q3 and Q4 → deployment option and routing (recorded in Artifact 1; summarized in the inventory).</li>\n<li>Q5 and Q9 → sensitive data sent to provider.</li>\n<li>Q6 → customer data used for training or fine-tuning.</li>\n<li>Q7 → change notification commitment.</li>\n<li>Q10 → data grounding; Q13 → the providers behind the provider; Q14 → integrations / MCP.</li>\n<li>Your judgment → approved-provider status (Appendix B) and last verified date.</li>\n</ul>\n<p><b>Grading answers.</b> A good answer is specific, current and checkable: a named model and version, a retention period in days, a contract clause number. A weak answer is a category (\"leading LLMs\"), a reassurance (\"data is processed securely\") or discretion (\"we notify of material changes at our discretion\"). Record weak answers as they were given, mark them, and carry the gap into the inventory as \"to confirm\" rather than writing in what you hope is true.</p>\n<p class=\"callout\">Record what the vendor said, not what you assume. \"To confirm\" in the inventory is honest; a guessed answer is a hidden risk.</p>"
  },
  {
   "h": "The app as its own worked example",
   "body": "\n<p><b>The situation.</b> The AI Risk app you are using has one AI-assisted feature, the Quick Response Advisor. If the app asks you to assess every vendor's AI, it should pass the same assessment itself.</p>\n<p>Plan Section 10 requires it: because the Advisor sends content to an external model, the app must record a named provider and model, no training on inputs, a stated retention period, and no confidential company data entered. Recording it is good practice for any small internal tool, too:</p>\n<ul>\n<li><b>Layer 1.</b> A personal learning web app; the Advisor (short spoken or typed questions, short answers) is its only AI feature in V1. Owner: the learner.</li>\n<li><b>Layer 2.</b> Provider: Anthropic. The browser calls Anthropic's Claude Messages API directly. The model is chosen in Settings from a short list of named Claude models; no routing to other providers. Hosting: the provider's cloud API, reached with the learner's own API key.</li>\n<li><b>Layer 3.</b> Only the question typed or transcribed, plus fixed instructions, is sent. Anthropic's privacy center states that commercial API inputs and outputs are deleted from its back end within 30 days by default, with exceptions such as usage-policy enforcement or legal requirements, and that commercial API data is not used for training by default. Learning records are stored in Supabase under row-level security, so each signed-in user reads and writes only their own rows.</li>\n<li><b>Layer 4.</b> No MCP servers, agents or connectors. The API key is stored only in that browser and can be removed. A person reads every answer; nothing acts automatically.</li>\n</ul>\n<p><b>The control that matters most is a usage rule:</b> only general, non-confidential questions go to the Advisor, with no employer, customer or vendor details. The technical controls make that rule workable; they don't replace it.</p>\n<p class=\"callout\">A small tool with one AI feature still has four layers. Writing them down is how you show it passes its own test.</p>"
  }
 ],
 "scene": {
  "title": "Still proprietary",
  "product": "DocAssist",
  "idle": "DocAssist · vendor disclosure review",
  "intro": "The DocAssist vendor has returned the Appendix A questionnaire. Mei from third-party risk has also found something the vendor didn't mention. Raj, the vendor's solutions engineer, joins the call.",
  "cast": [
   {
    "id": "mei",
    "name": "Mei",
    "role": "Third-party risk analyst",
    "tone": "c1"
   },
   {
    "id": "raj",
    "name": "Raj",
    "role": "Vendor solutions engineer",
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
    "who": "raj",
    "say": "We've answered everything. Our engine is proprietary, so some details are commercially sensitive.",
    "action": {
     "aid": "reply",
     "label": "Open the questionnaire reply",
     "note": true,
     "a": "Q1 Model provider: \"DocAssist runs on our proprietary DocAssist Intelligence Engine.\" Q2 Third-party models: \"No third-party models are used for our core IP.\" Q5 Data transmission: \"Data is processed securely in our cloud.\" Q6 Training: \"We may use de-identified data to improve the service.\" Q7 Change notification: \"We notify customers of material changes at our discretion.\""
    },
    "note": [
     "qa:docassist:q1",
     "qa:docassist:q2",
     "qa:docassist:q5",
     "qa:docassist:q6",
     "qa:docassist:q7"
    ]
   },
   {
    "cap": "The reply skips Q3 and Q4, with nothing on hosting or the fallback model found in M11a, and leaves questions 8 to 14 blank.",
    "note": [
     "qa:docassist:q3",
     "qa:docassist:q4",
     "qa:docassist:q8",
     "qa:docassist:q9",
     "qa:docassist:q10",
     "qa:docassist:q11",
     "qa:docassist:q12",
     "qa:docassist:q13",
     "qa:docassist:q14"
    ]
   },
   {
    "who": "mei",
    "say": "Then explain this. It's a case study one of your clients published last spring.",
    "action": {
     "aid": "case",
     "label": "Show the client case study",
     "note": true,
     "a": "Client case study (public): \"DocAssist is built on a leading third-party foundation model, fine-tuned by the vendor for insurance documents. Implementation took six weeks.\" No provider is named."
    },
    "note": [
     "qa:docassist:q2",
     "rows:a6"
    ]
   },
   {
    "cap": "The reply says \"no third-party models for our core IP.\" The case study says the product is built on one. Both could be true, and the questionnaire was worded to allow both.",
    "note": [
     "qa:docassist:q2"
    ]
   },
   {
    "who": "raj",
    "say": "The engine is ours. What sits underneath is part of our IP, and every vendor in this space works the same way."
   },
   {
    "who": "mei",
    "say": "Customer letters with health details go through this. I'm not comfortable with \"underneath.\""
   },
   {
    "who": "you",
    "think": "\"Core IP\" is doing a lot of work in that answer. With health data involved, questions 1 to 7 are mandatory, and three of the answers are reassurances, not facts."
   },
   {
    "pause": true,
    "prompt": "What would you ask here?",
    "options": [
     {
      "lv": 1,
      "q": "Is the DocAssist engine really proprietary?",
      "note": "Tests the vendor's claim on its own terms.",
      "outcome": "Your L1 question let the vendor restate its claim. \"Proprietary\" went into the file as the answer, the foundation model stayed undisclosed, and the weak answers on data, training and change notice were never challenged.",
      "branch": [
       {
        "who": "raj",
        "say": "Absolutely. We built the engine, we own it, and we've invested years in it."
       },
       {
        "who": "mei",
        "say": "That doesn't tell us whose model is inside it."
       },
       {
        "cap": "The inventory entry reads \"Model ownership: proprietary. Provider: n/a.\" Four months later, a renewal notice arrives.",
        "note": [
         "qa:docassist:q7",
         "qa:docassist:q8"
        ],
        "action": {
         "aid": "l1later",
         "label": "Show the renewal notice",
         "note": true,
         "a": "Renewal notice: \"DocAssist Intelligence Engine 3.0 now uses an upgraded foundation model for faster summaries.\" No provider named. No prior notice given. Contract has no change-notification clause."
        }
       },
       {
        "who": "mei",
        "say": "So there was a foundation model all along, and it's just been swapped without telling us."
       }
      ]
     },
     {
      "lv": 2,
      "q": "Does DocAssist use any third-party foundation model, and if so, which one?",
      "note": "Goes past the proprietary label to the supply chain.",
      "outcome": "Your L2 question got past the label: the vendor admitted a fine-tuned third-party model, and DocAssist was correctly held at scenario C until it is named. But the reassurances on data, training and change notice weren't challenged, and none of it went into the contract.",
      "branch": [
       {
        "who": "raj",
        "say": "Fine. Yes, we fine-tune a third-party foundation model. I can't name it in writing.",
        "note": [
         "qa:docassist:q1",
         "qa:docassist:q2"
        ]
       },
       {
        "who": "you",
        "say": "Then the provider is undisclosed, and this stays scenario C until it's named.",
        "note": [
         "rows:a6"
        ]
       },
       {
        "cap": "The vendor names the provider a week later under NDA. Approval follows. The contract is signed unchanged.",
        "action": {
         "aid": "l2later",
         "label": "Show the contract review note",
         "note": true,
         "a": "Contract review: no change-notification clause; \"service improvement\" use of de-identified data permitted; no AI sub-processor list; retention at the foundation provider not addressed."
        },
        "note": [
         "qa:docassist:q6",
         "qa:docassist:q7",
         "qa:docassist:q9",
         "qa:docassist:q13"
        ]
       },
       {
        "who": "mei",
        "say": "We know the name today. Nothing stops them changing it tomorrow, or training on our letters."
       }
      ]
     },
     {
      "lv": 3,
      "q": "Under NDA if needed: which foundation model and version, what our data reaches and how long it's kept there, whether it's used for training, and will you commit in the contract to notify us before any model or provider change?",
      "note": "Covers disclosure, data, training and a contractual change commitment.",
      "outcome": "Your L3 question turned three reassurances into facts and a contract term. The provider and version were disclosed under NDA, the data terms were confirmed, \"service improvement\" was narrowed to no training without consent, and change notification became a clause. DocAssist moved from scenario C to B, pending a provider assessment.",
      "branch": [
       {
        "who": "raj",
        "say": "Under NDA, yes. It's a fine-tuned version of a named foundation model, through the provider's enterprise API. The provider keeps inputs 30 days; we don't train on customer data, but our terms allow it.",
        "note": [
         "qa:docassist:q1",
         "qa:docassist:q2",
         "qa:docassist:q3",
         "qa:docassist:q8",
         "qa:docassist:q9",
         "qa:docassist:q6"
        ]
       },
       {
        "who": "you",
        "say": "Then we need the terms to match what you just said: no training without written consent, an AI sub-processor list, and 60 days' notice before any model or provider change.",
        "note": [
         "qa:docassist:q6",
         "qa:docassist:q13",
         "qa:docassist:q7"
        ]
       },
       {
        "who": "mei",
        "say": "I'll draft the clauses. And the inventory entry gets the provider, the version and today's date as last verified.",
        "note": [
         "rows:a6"
        ]
       },
       {
        "cap": "The questionnaire now holds answers you can check, the contract holds the commitments, and DocAssist's inventory entry says scenario B instead of \"proprietary.\"",
        "note": [
         "rows:a6"
        ]
       }
      ]
     }
    ]
   },
   {
    "end": true,
    "takeaway": "\"Proprietary\" describes who owns the product, not whether a third-party model sits inside it. Ask for the foundation model by name, test each reassurance against a fact, and put disclosure, training use and change notice in the contract.",
    "terms": [
     "Undisclosed model supply chain",
     "Change-notification clause",
     "Appendix A questionnaire",
     "AI Dependency & Model Inventory"
    ],
    "sec": 2
   }
  ]
 },
 "keyQs": [
  {
   "lv": 1,
   "who": "vendor",
   "when": "The vendor calls its AI \"proprietary\"",
   "q": "Is any part of it built on a third-party foundation model? Which one?"
  },
  {
   "lv": 1,
   "who": "vendor",
   "when": "The vendor sends its own impact assessment",
   "q": "Which version of the product, which use case and which model does this assessment cover, and when was it done?"
  },
  {
   "lv": 1,
   "who": "owner",
   "when": "The business owner says the contract is \"standard SaaS\"",
   "q": "Does the contract say anything about which models are used, training on our data, or notice of model changes?"
  },
  {
   "lv": 2,
   "who": "vendor",
   "when": "An answer says data is \"processed securely\"",
   "q": "Which data goes to which provider, where, and how many days is it kept there?"
  },
  {
   "lv": 2,
   "who": "vendor",
   "when": "The terms mention \"service improvement\"",
   "q": "Does that include training or fine-tuning any model on our inputs or outputs? Can we exclude it in writing?"
  },
  {
   "lv": 2,
   "who": "owner",
   "when": "The vendor's assessment reports high accuracy",
   "q": "Was it tested on documents like ours (scanned, handwritten, hardship letters), and on people like our customers?"
  },
  {
   "lv": 3,
   "who": "vendor",
   "when": "The vendor won't name its model in writing",
   "q": "Can you disclose the provider and version under NDA, and commit to notifying us before any change?"
  },
  {
   "lv": 3,
   "who": "owner",
   "when": "IT proposes building an in-house model instead",
   "q": "Are we ready to take on the developer's duties ourselves: data provenance, testing, monitoring, incidents and licence terms?"
  },
  {
   "lv": 3,
   "who": "leadership",
   "when": "Leadership asks why \"proprietary\" isn't enough",
   "q": "Proprietary tells us who owns the product, not whose model processes our customers' data. We need the name before we can assess it."
  }
 ],
 "quiz": [
  {
   "id": "m11b-1a",
   "lv": 1,
   "bok": "IV.B",
   "q": "What does a change-notification clause in an AI vendor contract require?",
   "opts": [
    "Notice to the vendor before the company changes the number of users or the departments using the tool",
    "Notice to customers whenever the company starts using a new AI-enabled application in a process",
    "Notice from the vendor after any outage, so the company can claim service credits for the downtime",
    "Advance written notice before the vendor changes its model provider, model family or material version"
   ],
   "a": 3,
   "term": "Change-notification clause",
   "def": "A contract term requiring advance written notice before the vendor changes model provider, model family or material version, with a right to object or exit.",
   "sec": 1,
   "why": "The clause turns a silent model change into a reviewed one. Outage notice and service credits are ordinary SaaS terms, not AI terms.",
   "c": [
    "C2"
   ]
  },
  {
   "id": "m11b-1b",
   "lv": 1,
   "bok": "IV.B",
   "q": "Which contract term would stop a vendor from quietly swapping the AI model inside its product?",
   "opts": [
    "A promise to keep the product working at least 99.9% of the time throughout each month",
    "A promise to tell you in writing before it changes the model or the AI company behind it",
    "A promise to fix any reported bug in the product within five working days of the report",
    "A promise to keep the subscription price fixed for the whole length of the contract"
   ],
   "a": 1,
   "term": "Change-notification clause",
   "def": "A contract term requiring advance written notice before the vendor changes model provider, model family or material version, with a right to object or exit.",
   "sec": 1,
   "why": "Only advance notice of model changes addresses a silent swap. Uptime, bug fixes and price are useful but unrelated.",
   "twin": "m11b-1a"
  },
  {
   "id": "m11b-1c",
   "lv": 1,
   "bok": "IV.B",
   "q": "In AI vendor reviews, what is an undisclosed model supply chain?",
   "opts": [
    "A vendor storing customer data in a country it hasn't told customers about",
    "A vendor relying on a third-party foundation model without saying which one",
    "A vendor reselling another company's application under its own brand",
    "A vendor buying cloud servers from a provider it hasn't listed in its contract"
   ],
   "a": 1,
   "term": "Undisclosed model supply chain",
   "def": "A vendor relying on a third-party foundation model without disclosing which one.",
   "sec": 2,
   "why": "The model supply chain is the providers behind the application. Undisclosed storage locations and resold apps are other problems.",
   "c": [
    "C4"
   ]
  },
  {
   "id": "m11b-1d",
   "lv": 1,
   "bok": "I.C",
   "q": "In the Appendix A questionnaire, which questions are mandatory when sensitive data is processed?",
   "opts": [
    "Questions 8 to 14",
    "Questions 1, 5 and 9",
    "Questions 1 to 7",
    "Only question 1"
   ],
   "a": 2,
   "term": "Appendix A questionnaire",
   "def": "The 14-question vendor AI technology disclosure questionnaire; questions 1-7 are mandatory when sensitive data is processed.",
   "sec": 4,
   "why": "Questions 1-7 cover provider, third-party models, hosting, routing, data transmission, training use and change notification: the minimum to assess sensitive-data risk.",
   "c": [
    "C4"
   ]
  },
  {
   "id": "m11b-1e",
   "lv": 1,
   "bok": "I.C",
   "q": "What is an AI sub-processor?",
   "opts": [
    "A junior analyst at the vendor who reviews AI outputs before they are sent back to customers",
    "A smaller AI model that the vendor uses to check the answers of its main model before release",
    "An AI service provider that processes data as part of the vendor's service, such as a foundation model provider",
    "A department inside the company that receives AI outputs and acts on them in its own process"
   ],
   "a": 2,
   "term": "AI sub-processor",
   "def": "Any AI service provider that processes data as part of a vendor's service, such as a foundation model provider.",
   "sec": 1,
   "why": "Sub-processors are separate companies in the processing chain. A foundation model provider behind a vendor app is the classic example.",
   "c": [
    "C4"
   ]
  },
  {
   "id": "m11b-1f",
   "lv": 1,
   "bok": "I.C",
   "q": "What is an AI Dependency and Model Inventory (Artifact 6)?",
   "opts": [
    "A list of the AI training courses each employee has completed, kept by human resources",
    "A list of the hardware the company's data centers would need to host AI models itself",
    "A register showing which AI technologies the company has indirectly authorized through its applications",
    "A record of every prompt staff have sent to approved AI tools, kept for audit"
   ],
   "a": 2,
   "term": "AI Dependency & Model Inventory",
   "def": "An enterprise register of applications, their AI providers, models, data flows and integrations, showing what AI the company has indirectly authorized.",
   "sec": 4,
   "why": "The inventory answers C9: which providers and models sit behind the company's applications. Without it, governance can't see its own AI.",
   "c": [
    "C9"
   ]
  },
  {
   "id": "m11b-1g",
   "lv": 1,
   "bok": "I.C",
   "q": "Your company wants one place that shows every outside AI company its apps send data to. What is that called in this program?",
   "opts": [
    "An AI dependency and model inventory",
    "A vendor price comparison sheet",
    "An employee AI training log",
    "A help-desk ticket queue"
   ],
   "a": 0,
   "term": "AI Dependency & Model Inventory",
   "def": "An enterprise register of applications, their AI providers, models, data flows and integrations, showing what AI the company has indirectly authorized.",
   "sec": 4,
   "why": "That's Artifact 6: it lists the providers and models behind each application so the company can see what it has indirectly approved.",
   "c": [
    "C9"
   ],
   "twin": "m11b-1f"
  },
  {
   "id": "m11b-1h",
   "lv": 1,
   "bok": "IV.B",
   "q": "Under the EU AI Act, Article 53(1)(b), what must providers of general-purpose AI models make available to companies that build them into their own AI systems?",
   "opts": [
    "A full copy of the model's training data, so integrators can retrain the model on their own servers",
    "A guarantee that the model will never produce inaccurate output when used in a high-risk system",
    "A list of every end customer who uses an AI system built on the model, kept up to date each quarter",
    "Information and documentation about the model, so integrators can understand it and meet their own duties"
   ],
   "a": 3,
   "term": "GPAI downstream documentation",
   "def": "Under EU AI Act Article 53(1)(b), general-purpose AI model providers must make information and documentation available to providers who integrate the model.",
   "sec": 2,
   "why": "Integrators receive model documentation, which is one reason a vendor building on a foundation model can answer \"which model?\" Training data copies and accuracy guarantees aren't required.",
   "c": [
    "C4"
   ],
   "ds": {
    "review": "2026-12-04",
    "src": "EU AI Act Article 53(1)(b); European Commission GPAI obligations page (obligations apply from 2 August 2025), checked 4 Dec 2026"
   }
  },
  {
   "id": "m11b-2a",
   "lv": 2,
   "bok": "IV.B",
   "q": "A vendor's impact assessment reports 96% accuracy and fairness testing. Why isn't it enough on its own?",
   "opts": [
    "It answers the vendor's questions: it may not cover your use case, your affected people or the third-party model",
    "Vendor impact assessments are never accepted as evidence, so the figures must be disregarded entirely",
    "Accuracy above 95% is a warning sign of overfitting, so the vendor's model is likely to fail in use",
    "Impact assessments only matter for systems built in-house, so a vendor's has no bearing on approval"
   ],
   "a": 0,
   "term": "Reviewing a vendor impact assessment",
   "def": "Checking a vendor's assessment against your own use case, affected people, whole system and current version, and recording the gaps.",
   "sec": 0,
   "why": "A vendor assessment is useful evidence, but it was written for the vendor's product in general. Your review finds where it doesn't match your use."
  },
  {
   "id": "m11b-2b",
   "lv": 2,
   "bok": "IV.B",
   "q": "A vendor shows you a report saying its AI is 96% accurate. Why ask more questions?",
   "opts": [
    "A high score always means the vendor tested on too few documents to trust",
    "The test may have used documents and people unlike yours, so the number may not hold for you",
    "Accuracy numbers only apply to AI that the company has built for itself",
    "A report from the vendor is a sales document, so it should be thrown out"
   ],
   "a": 1,
   "term": "Reviewing a vendor impact assessment",
   "def": "Checking a vendor's assessment against your own use case, affected people, whole system and current version, and recording the gaps.",
   "sec": 0,
   "why": "A score is only as good as what it was tested on. Ask whether the test looked like your documents and your customers.",
   "twin": "m11b-2a"
  },
  {
   "id": "m11b-2c",
   "lv": 2,
   "bok": "IV.B",
   "q": "Why can a product be honestly called \"proprietary\" and still rely on a third-party foundation model?",
   "opts": [
    "Proprietary means the product is licensed rather than sold, which says nothing about how it is built",
    "The vendor may own its workflow, prompts and fine-tuning while the underlying model comes from another provider",
    "The word is a regulated term that permits up to half of the model to come from other providers",
    "Proprietary refers only to the user interface, since models themselves can't legally be owned"
   ],
   "a": 1,
   "term": "\"Proprietary\" claims",
   "def": "Vendor statements that AI is proprietary, which may still rest on a third-party foundation model.",
   "sec": 2,
   "why": "Ownership of the product and the origin of the model are separate facts. The supply chain question has to be asked directly.",
   "c": [
    "C4"
   ]
  },
  {
   "id": "m11b-2d",
   "lv": 2,
   "bok": "IV.B",
   "q": "Why does model-provider disclosure belong in the contract rather than only in the questionnaire reply?",
   "opts": [
    "A reply describes today; a contract term keeps the disclosure current and gives a remedy if it changes",
    "Questionnaire replies are confidential, so they can't be shown to the company's own approvers",
    "Contracts are reviewed by regulators, while questionnaire replies are never seen outside the company",
    "Questionnaires are only valid for open-weight models, so proprietary models need a contract term"
   ],
   "a": 0,
   "term": "Model-provider disclosure",
   "def": "The vendor naming the foundation models and providers behind its application, kept current by contract.",
   "sec": 1,
   "why": "A one-time answer goes stale. A contractual duty to disclose and to notify of changes is what keeps the inventory true.",
   "c": [
    "C2",
    "C4"
   ]
  },
  {
   "id": "m11b-2e",
   "lv": 2,
   "bok": "IV.B",
   "q": "Vendor terms permit use of inputs for \"service improvement.\" Why does this matter for an AI application?",
   "opts": [
    "It obliges the vendor to improve service levels each year, which raises the price at each renewal",
    "It means your data must be stored inside the vendor's own country for the length of the contract",
    "It allows your company to request new features, which the vendor must build within the year",
    "It may allow the vendor or its provider to train or fine-tune models on your data unless it is narrowed"
   ],
   "a": 3,
   "term": "Training-use terms",
   "def": "Contract terms that permit or prohibit using customer inputs and outputs to train or fine-tune models.",
   "sec": 1,
   "why": "\"Service improvement\" can cover training. Narrowing it to no training without written consent is a standard AI contract ask.",
   "c": [
    "C2"
   ]
  },
  {
   "id": "m11b-2f",
   "lv": 2,
   "bok": "IV.B",
   "q": "What extra burden does a company take on when it deploys its own proprietary model instead of buying a vendor's?",
   "opts": [
    "It must register the model with the provider of the open-weight base model before using it in production",
    "It loses the right to fine-tune the model later, because self-built models can't be modified after release",
    "It becomes exempt from vendor-risk policies, so third-party risk processes no longer apply to the system",
    "It carries the developer's duties: data provenance, testing, monitoring, incidents, licence terms and liability"
   ],
   "a": 3,
   "term": "Deploying your own proprietary model",
   "def": "Building and running an in-house model, which gives control but brings the developer's obligations and liability.",
   "sec": 3,
   "why": "BoK IV.B flags greater obligations and liability. With no vendor, every duty you'd ask a vendor about is yours."
  },
  {
   "id": "m11b-2g",
   "lv": 2,
   "bok": "I.C",
   "q": "Why does a questionnaire answer like \"we notify customers of material changes at our discretion\" count as a weak answer?",
   "opts": [
    "It commits the vendor to notify too often, which floods the company with unnecessary reviews",
    "It leaves the vendor to decide what is material and whether to notify, so nothing is committed",
    "It applies only to price changes, which are outside the scope of an AI risk questionnaire",
    "It is too specific, so it can't cover changes the vendor hasn't planned yet"
   ],
   "a": 1,
   "term": "Grading vendor answers",
   "def": "Strong answers are specific, current and checkable; weak answers are categories, reassurances or discretion.",
   "sec": 4,
   "why": "Discretion isn't a commitment. Record the answer as given, mark it weak, and carry \"to confirm\" into the inventory.",
   "c": [
    "C2"
   ]
  },
  {
   "id": "m11b-2h",
   "lv": 2,
   "bok": "IV.B",
   "q": "A vendor's terms say it may use what you send \"to improve the service.\" Why ask about that line?",
   "opts": [
    "It means the vendor must make the product better every year at no extra cost to you",
    "It means your documents have to be stored in the vendor's home country by law",
    "It lets your staff ask for new features, which the vendor then has to build",
    "It might let the vendor train its AI on your company's documents unless you rule that out"
   ],
   "a": 3,
   "term": "Training-use terms",
   "def": "Contract terms that permit or prohibit using customer inputs and outputs to train or fine-tune models.",
   "sec": 1,
   "why": "\"Improving the service\" can include training AI on your data. Ask for no training without your written consent.",
   "c": [
    "C2"
   ],
   "twin": "m11b-2e"
  },
  {
   "id": "m11b-3a",
   "lv": 3,
   "bok": "IV.B",
   "q": "DocAssist processes customer letters with health details. The vendor answers Q1 with \"our proprietary engine\" and declines to name any foundation model, even under NDA. What do you recommend?",
   "opts": [
    "Approve with a condition that the vendor names the provider within twelve months",
    "Accept the answer, since the vendor's engine is proprietary and covered by its contract",
    "Withhold approval under scenario C until the provider is disclosed, at least under NDA",
    "Move to scenario B and run a provider assessment based on the vendor's own description"
   ],
   "a": 2,
   "term": "Undisclosed model supply chain",
   "def": "A vendor relying on a third-party foundation model without disclosing which one.",
   "sec": 2,
   "why": "With sensitive data, Q1-Q7 are mandatory. A provider that can't be named even under NDA can't be assessed, so approval waits.",
   "c": [
    "C4"
   ]
  },
  {
   "id": "m11b-3b",
   "lv": 3,
   "bok": "IV.B",
   "q": "A vendor tool handles customers' medical letters. The vendor won't say which outside AI it uses, even privately. What should happen?",
   "opts": [
    "Approve it now and ask the vendor again at next year's renewal meeting",
    "Approve it, as long as the business owner promises to watch it closely",
    "Hold the approval until the vendor names the AI it uses, even if only in confidence",
    "Ask a different team to approve it, since this review has reached a dead end"
   ],
   "a": 2,
   "term": "Undisclosed model supply chain",
   "def": "A vendor relying on a third-party foundation model without disclosing which one.",
   "sec": 2,
   "why": "If nobody knows who receives the medical letters, nobody can judge the risk. Disclosure in confidence is enough; none at all is not.",
   "c": [
    "C4"
   ],
   "twin": "m11b-3a"
  },
  {
   "id": "m11b-3c",
   "lv": 3,
   "bok": "IV.B",
   "q": "The vendor discloses its foundation provider under NDA and says it doesn't train on customer data, but the contract still allows \"service improvement\" use and has no change-notice clause. What is the best next step?",
   "opts": [
    "Amend the contract: no training without written consent, an AI sub-processor list and advance notice of model changes",
    "Approve now, because the vendor has stated in the meeting that it doesn't train on customer data",
    "Ask the vendor to send a letter repeating its statement, and file it with the questionnaire reply",
    "Reject the vendor, since a contract that allows service improvement can never be made acceptable"
   ],
   "a": 0,
   "term": "Training-use terms",
   "def": "Contract terms that permit or prohibit using customer inputs and outputs to train or fine-tune models.",
   "sec": 1,
   "why": "The vendor's statement and its contract disagree. Bring the contract in line with the statement, and add change notice so the disclosure stays true.",
   "c": [
    "C2",
    "C4"
   ]
  },
  {
   "id": "m11b-3d",
   "lv": 3,
   "bok": "IV.B",
   "q": "Reviewing the vendor's impact assessment, you find it was done 18 months ago on typed forms, before the vendor switched to a new foundation model. What do you record?",
   "opts": [
    "A gap: it predates the current model and wasn't tested on your document types, so request current evidence",
    "Nothing: an impact assessment remains valid for the life of the product once it has been completed",
    "A pass, because the vendor's accuracy on typed forms will carry over to handwritten letters",
    "A rejection of the vendor, because any assessment older than a year disqualifies the product"
   ],
   "a": 0,
   "term": "Reviewing a vendor impact assessment",
   "def": "Checking a vendor's assessment against your own use case, affected people, whole system and current version, and recording the gaps.",
   "sec": 0,
   "why": "The assessment describes a different model and different documents. Record the gap and ask for current, relevant evidence."
  },
  {
   "id": "m11b-3e",
   "lv": 3,
   "bok": "I.C",
   "q": "Leadership asks which applications send customer data to outside model providers. Answers sit in separate procurement folders. What should you propose?",
   "opts": [
    "Ask each business owner to email a list of their applications' AI features by the end of the week",
    "Send a new questionnaire to every vendor and keep each reply in its own procurement folder",
    "Wait for the next annual audit, which will produce a list of the applications that use AI",
    "Record each application's providers, models and data sent in an AI dependency inventory, kept current"
   ],
   "a": 3,
   "term": "AI Dependency & Model Inventory",
   "def": "An enterprise register of applications, their AI providers, models, data flows and integrations, showing what AI the company has indirectly authorized.",
   "sec": 4,
   "why": "C9 is a visibility gap. An inventory built from questionnaire answers and kept current is how the question gets answered in minutes.",
   "c": [
    "C9"
   ]
  },
  {
   "id": "m11b-3f",
   "lv": 3,
   "bok": "IV.B",
   "q": "An IT lead proposes replacing DocAssist with an in-house model: an open-weight model fine-tuned on company letters. What should your assessment cover first?",
   "opts": [
    "Whether the in-house model will be cheaper per request than the vendor's subscription in the first year",
    "Whether the company can meet developer duties: licence terms, data provenance, testing, monitoring and incidents",
    "Whether the open-weight model is popular enough that other companies will share their fine-tuning tips",
    "Whether the vendor will agree to a refund for the remaining months of its current contract"
   ],
   "a": 1,
   "term": "Deploying your own proprietary model",
   "def": "Building and running an in-house model, which gives control but brings the developer's obligations and liability.",
   "sec": 3,
   "why": "Building moves the duties inside. The licence and the developer obligations decide whether the company is ready."
  },
  {
   "id": "m11b-3g",
   "lv": 3,
   "bok": "IV.B",
   "q": "A vendor tells you in a meeting it never trains its AI on your data, but its contract still allows it. What do you do?",
   "opts": [
    "Trust the meeting, since the vendor said it clearly in front of several witnesses",
    "Write the promise in your meeting notes and file them with the vendor's answers",
    "Drop the vendor, because a contract like that can never be fixed by negotiation",
    "Get the contract changed so it says what the vendor told you, and add notice of AI changes"
   ],
   "a": 3,
   "term": "Training-use terms",
   "def": "Contract terms that permit or prohibit using customer inputs and outputs to train or fine-tune models.",
   "sec": 1,
   "why": "A spoken promise doesn't bind anyone. The contract should match what the vendor says, and stay true through change notice.",
   "c": [
    "C2",
    "C4"
   ],
   "twin": "m11b-3c"
  },
  {
   "id": "m11b-3h",
   "lv": 3,
   "bok": "I.C",
   "q": "You record the AI Risk app's own Advisor feature in Artifacts 1 and 6. Which control matters most, because no technical setting can enforce it?",
   "opts": [
    "The API key is stored only in that browser, so it never reaches the app's database",
    "Only general, non-confidential questions go to the Advisor, with no employer, customer or vendor details",
    "Learning records sit under row-level security, so each user sees only their own rows",
    "The model is picked from a short list in Settings, so no routing to other providers happens"
   ],
   "a": 1,
   "term": "Usage rule as a control",
   "def": "A rule about what users may send to an AI feature; technical controls support it but can't enforce it alone.",
   "sec": 5,
   "why": "The other three are real technical controls. But what a person chooses to type can only be governed by the usage rule.",
   "c": [
    "C2"
   ],
   "ds": {
    "review": "2026-12-04",
    "src": "Anthropic Privacy Center: commercial API data deleted within 30 days by default; no training on commercial API data by default (checked 4 Dec 2026)"
   }
  }
 ],
 "buildTitle": "Appendix A questionnaire, Artifact 6 entries, and the app as its own example",
 "build": [
  {
   "art": "qa",
   "subject": "docassist",
   "title": "Appendix A: DocAssist vendor's answers and your assessment",
   "intro": "Record the DocAssist vendor's answer to each question, then your assessment: strong (specific, current, checkable), weak (category, reassurance or discretion) or missing. Questions 1 to 7 are mandatory, because DocAssist processes health information.",
   "fields": [
    "q1",
    "q2",
    "q3",
    "q4",
    "q5",
    "q6",
    "q7",
    "q8",
    "q9",
    "q10",
    "q11",
    "q12",
    "q13",
    "q14"
   ],
   "guide": {
    "q1": "Mandatory with sensitive data. Names the foundation models and LLMs in use today. A good answer names provider and model; \"our proprietary engine\" is not an answer.",
    "q2": "Mandatory. Catches third-party models hidden behind a proprietary label. A good answer says yes or no for each major provider and covers every feature, not just \"core IP.\"",
    "q3": "Mandatory. Hosted by the vendor or reached through an external API. This decides how many parties see the data and whose terms apply (M11a deployment option).",
    "q4": "Mandatory. Dynamic routing or fallback can send data to providers nobody assessed. A good answer lists every model a request can reach and when.",
    "q5": "Mandatory. Which company data goes to which provider. A good answer names the data types (full letter text, retrieved documents) and the recipients, not \"processed securely.\"",
    "q6": "Mandatory. Whether inputs or outputs train or fine-tune any model. A good answer is \"no, unless you consent in writing,\" matched by the contract.",
    "q7": "Mandatory. Notice before model or provider changes. A good answer gives a notice period and a right to object; \"at our discretion\" is a gap.",
    "q8": "The exact model family and version. Lets you tie the assessment to a specific model and notice when it changes.",
    "q9": "Retention period and location, at the vendor and at the provider. A good answer gives days and regions.",
    "q10": "Internal and external sources the model can draw on (grounding). Defines what company content travels with each request.",
    "q11": "Identity, permissions and protection of sensitive data. A good answer names the controls, not \"industry-standard security.\"",
    "q12": "Whether the company can audit, monitor and switch off AI features. Without it, the company can't act on what it finds.",
    "q13": "Other AI service providers in the chain. A good answer is a list, with a commitment to notify of additions.",
    "q14": "MCP servers, APIs and agents, and what each can access or execute. Access and action risk sits here (layer 4)."
   },
   "prompt": {
    "q1": "Record the vendor's answer on which foundation models power DocAssist. Is it a named model, or a label? Rate it.",
    "q2": "Record the answer on third-party models. Does \"core IP\" leave room for a third-party model elsewhere? What does the client case study suggest?",
    "q3": "Record where DocAssist's model is hosted and how it is reached. Does it match M11a's architecture note?",
    "q4": "Record the answer on routing. Did the vendor mention the fallback provider you found in M11a?",
    "q5": "Record what company data the vendor says is transmitted, and to whom. Does it mention health information and retrieved documents?",
    "q6": "Record the answer on training use. Does \"de-identified data to improve the service\" amount to training? What will you ask for?",
    "q7": "Record the answer on change notification. Is it a commitment or discretion? What clause will you propose?",
    "q8": "Record the model family and version, if given. If not, what do you record and ask?",
    "q9": "Record retention at the vendor and at the model provider. Is a period in days given for both?",
    "q10": "Record the sources DocAssist can access. Does this match the library retrieval seen in M1?",
    "q11": "Record the security answer. Which named controls protect identity, permissions and health data?",
    "q12": "Record whether the company can audit, monitor and restrict DocAssist's AI features. Can it switch them off?",
    "q13": "Record any AI sub-processors listed. Is the foundation provider on the list?",
    "q14": "Record the integrations, connectors and MCP servers DocAssist uses, and what each can read, write or execute."
   },
   "example": {
    "q1": "Vendor: \"DocAssist runs on our proprietary DocAssist Intelligence Engine.\" Assessment: weak; no provider or model named. Follow-up: name the foundation model, under NDA if needed. Scenario C until answered.",
    "q7": "Vendor: \"We notify customers of material changes at our discretion.\" Assessment: weak; no commitment. Proposed clause: 60 days' written notice before any change of model provider, family or material version, with a right to object or exit."
   }
  },
  {
   "art": "a6",
   "rows": true,
   "scope": "all",
   "add": true,
   "minRows": 2,
   "title": "Artifact 6: DocAssist's full entry, plus the AI Risk app",
   "intro": "M9 created the inventory and filled DocAssist's lineage and training-data fields. Complete DocAssist's remaining fields from the questionnaire, then add a row for the AI Risk app itself.",
   "cols": [
    "application",
    "app_type",
    "capability",
    "classification",
    "provider",
    "model_version",
    "provider_status",
    "grounding",
    "sensitive_sent",
    "integrations",
    "business_area",
    "transparency",
    "change_notice",
    "last_verified"
   ],
   "guide": {
    "application": "The application's name as the business knows it. Rebrands are noted here so the entry can still be found.",
    "app_type": "AI application, AI-enabled application, or conventional application with embedded AI. Tells governance how the AI arrived.",
    "capability": "The primary AI capability, such as document analysis or summarization. This is what intake should have triggered on.",
    "classification": "The kinds of AI involved: generative AI, machine learning, NLP. Shapes which risks and tests apply.",
    "provider": "The foundation model provider, named. \"Undisclosed\" is a valid entry and a finding.",
    "model_version": "The model family and version in use, or \"unknown.\" Lets the company spot a change.",
    "provider_status": "The Appendix B scenario (A, B or C) and its handling. The single most useful line for an approver.",
    "grounding": "What the AI retrieves from: document libraries, knowledge bases, external sources.",
    "sensitive_sent": "Whether sensitive data (health, financial, customer) is sent to the provider. Drives privacy review.",
    "integrations": "Connectors, APIs and MCP servers, with their access. Shows what the AI can reach and do.",
    "business_area": "Where the application is used. Shows leadership where a provider problem would be felt.",
    "transparency": "How much the vendor discloses: full, partial or limited. Limited transparency is itself a risk.",
    "change_notice": "The vendor's contractual commitment to notify before model or provider changes, or \"none.\"",
    "last_verified": "The date the entry was last confirmed against vendor evidence. An old date is a prompt to re-attest."
   },
   "prompt": {
    "application": "Enter DocAssist, and \"AI Risk app\" for the new row.",
    "app_type": "Is DocAssist an AI application or an AI-enabled application? And the AI Risk app?",
    "capability": "What is each application's primary AI capability?",
    "classification": "Which kinds of AI does each use?",
    "provider": "Who is DocAssist's foundation provider after the M11b scene (named under NDA, or undisclosed)? Who is the AI Risk app's provider?",
    "model_version": "Which model and version does each call? Is either pinned or user-selected?",
    "provider_status": "Which Appendix B scenario applies to each, and why?",
    "grounding": "What does DocAssist retrieve from? Does the AI Risk app's Advisor use any grounding?",
    "sensitive_sent": "Does either send sensitive data to its provider? What rule or control prevents it for the AI Risk app?",
    "integrations": "What connectors or MCP servers does each use?",
    "business_area": "Where is each used?",
    "transparency": "How transparent is each about its model supply chain?",
    "change_notice": "What change-notification commitment exists for each? For the AI Risk app, who controls the model choice?",
    "last_verified": "On what date, and against what evidence, did you verify each entry?"
   },
   "example": "AI Risk app · AI-enabled personal learning app · quick-response Q&A (Advisor) · generative AI · Anthropic · named Claude model chosen in Settings · scenario B (provider named, terms reviewed; condition: general, non-confidential questions only) · none · none by rule (general questions only) · none · personal professional development · full · learner controls model choice · today's date, against the provider's published terms"
  },
  {
   "art": "a1",
   "subject": "airisk",
   "title": "Artifact 1: the AI Risk app as its own worked example",
   "intro": "Complete an intake for the app you are using. Its facts are real and non-confidential, and together they are the app's own evidence that it passes the program's four-layer test.",
   "fields": [
    "purpose_owner",
    "ai_capabilities",
    "providers",
    "model_version",
    "hosting",
    "transmitted",
    "retention",
    "training_use",
    "integrations_mcp",
    "oversight"
   ],
   "guide": {
    "purpose_owner": "What the app is for and who answers for it. For a personal tool, the owner is the learner.",
    "ai_capabilities": "Every AI capability, including any not obvious from the interface. Here: is the Advisor the only one?",
    "providers": "The model provider each AI capability calls, named.",
    "model_version": "The model family and version, and who chooses it. Shows whether changes are controlled.",
    "hosting": "Whether the model runs locally or is reached through an external API, and from where the call is made.",
    "transmitted": "Exactly what leaves the app for the provider with each request.",
    "retention": "How long the provider keeps inputs and outputs, and where the app stores its own records. Cite the source of each.",
    "training_use": "Whether inputs or outputs are used to train models, and on what evidence.",
    "integrations_mcp": "Connectors, MCP servers or agents. For a small tool, \"none\" is a strong answer if it's true.",
    "oversight": "Where a person reviews the AI's output before it is used."
   },
   "prompt": {
    "purpose_owner": "What is the AI Risk app for, and who owns it?",
    "ai_capabilities": "Which AI features does the app have in V1? Name the only one.",
    "providers": "Which provider does the Advisor call?",
    "model_version": "Which Claude models can the Advisor use, and who picks the model?",
    "hosting": "How is the model reached: from the browser or a server, and with whose API key? Where is that key stored?",
    "transmitted": "What goes to the provider with each Advisor question? What must never go?",
    "retention": "How long does the provider keep API inputs and outputs by default? Where are the app's learning records stored, and how are they protected?",
    "training_use": "Are Advisor questions used to train models by default? Cite the source you checked.",
    "integrations_mcp": "Does the app use any MCP servers, connectors or agents?",
    "oversight": "Who reads each Advisor answer, and does anything happen automatically?"
   },
   "example": {
    "hosting": "Reached from the learner's browser directly through Anthropic's Claude API, using the learner's own API key. The key is stored only in that browser and can be removed in Settings. The app itself is static files hosted on a subdomain of the learner's own website; no app server sees the key.",
    "retention": "Provider: commercial API inputs and outputs deleted within 30 days by default, with stated exceptions (Anthropic Privacy Center, checked 4 Dec 2026). App: learning records in Supabase under row-level security, so each signed-in user can read and write only their own rows."
   }
  }
 ],
 "criteria": [
  "Every questionnaire answer is recorded as the vendor gave it, with a strong, weak or missing rating; questions 1 to 7 all have a rating and a follow-up where weak.",
  "DocAssist's inventory row names the provider (or records it as undisclosed) and gives an Appendix B scenario with a reason.",
  "Weak or missing vendor answers appear in the inventory as \"to confirm,\" not as assumed facts.",
  "A change-notification commitment is recorded for each row, or recorded as \"none.\"",
  "The AI Risk app has both an Artifact 6 row and an Artifact 1 intake naming the provider, model choice, data sent, retention source, training use and the general-questions-only rule."
 ],
 "explainPrompt": "Explain to a business owner why \"our AI is proprietary\" doesn't answer the question of whose model processes customer data.",
 "terms": [
  {
   "t": "Undisclosed model supply chain",
   "d": "A vendor relying on a third-party foundation model without disclosing which one."
  },
  {
   "t": "Change-notification clause",
   "d": "Advance written notice before the vendor changes model provider, family or material version, with a right to object."
  },
  {
   "t": "Appendix A questionnaire",
   "d": "The 14-question vendor AI disclosure questionnaire; 1-7 mandatory with sensitive data."
  },
  {
   "t": "AI sub-processor",
   "d": "An AI service provider that processes data as part of a vendor's service."
  },
  {
   "t": "AI Dependency & Model Inventory",
   "d": "The register of providers, models and data flows behind the company's applications."
  },
  {
   "t": "Training-use terms",
   "d": "Contract terms permitting or prohibiting training on customer inputs and outputs."
  },
  {
   "t": "Reviewing a vendor impact assessment",
   "d": "Checking it against your use case, affected people, whole system and current version."
  },
  {
   "t": "Deploying your own proprietary model",
   "d": "Building an in-house model: control, plus the developer's obligations and liability."
  }
 ],
 "refs": [
  {
   "t": "NIST AI Risk Management Framework",
   "u": "https://www.nist.gov/itl/ai-risk-management-framework",
   "note": "GOVERN 6 (third-party risk) and GOVERN 1.6 (inventory)"
  },
  {
   "t": "IAPP AIGP Body of Knowledge and study guide",
   "u": "https://iapp.org/certify/free-study-guides",
   "note": "Domain IV.B and I.C"
  },
  {
   "t": "MCP Security Best Practices",
   "u": "https://modelcontextprotocol.io/docs/latest/tutorials/security/security_best_practices",
   "note": "for questionnaire item 14: scope minimization and token passthrough"
  }
 ]
};
