/* M07 content. Generated from tools/src/m07.py by tools/gen_unit.py; edit the source, not this file. */
window.UNIT_CONTENT["m07"] = {
 "focus": "The OECD AI Principles, the NIST AI RMF and Playbook, NIST AI 600-1, and the core ISO/IEC AI standards, and how to crosswalk a concern to the framework that addresses it.",
 "verified": "Framework status reviewed 4 Dec 2026: NIST AI RMF 1.0 (NIST AI 100-1, January 2023) is current and NIST states it is being revised under the White House AI Action Plan; NIST AI 600-1 (July 2024); ISO/IEC 22989:2022, 42001:2023, 42005:2025; OECD AI Principles (2019, updated 2024). GOVERN 6, MAP 4 and MANAGE 3 wording checked against the NIST AI Resource Center.",
 "objectives": [
  "Explain the four NIST AI RMF functions and where GOVERN 6 covers third-party risk.",
  "Place ISO/IEC 22989, 42001 and 42005 and the OECD principles in relation to the RMF.",
  "Crosswalk a company concern to the framework that addresses it."
 ],
 "primer": [
  {
   "h": "Four sources, four jobs",
   "body": "\n<p><b>The situation.</b> A control owner asks, \"Which framework are we using: NIST, ISO or OECD?\" The question assumes they compete. They don't; each does a different job, and a good control framework cites more than one.</p>\n<ul>\n<li><b>OECD AI Principles</b> (adopted 2019, updated 2024): the <i>values</i>. Five principles for trustworthy AI: inclusive growth, sustainable development and well-being; respect for the rule of law, human rights and democratic values, including fairness and privacy; transparency and explainability; robustness, security and safety; and accountability. Plus five recommendations to governments. Adopted by OECD members and others, they underpin many national policies, and the AI Act's definition of an AI system follows the OECD's.</li>\n<li><b>NIST AI Risk Management Framework 1.0</b> (NIST AI 100-1, January 2023): the <i>risk practice</i>. A voluntary framework organised into four functions (GOVERN, MAP, MEASURE, MANAGE), with a companion Playbook of suggested actions and profiles such as NIST AI 600-1 for generative AI.</li>\n<li><b>ISO/IEC 22989:2022</b>: the <i>vocabulary</i>. Shared definitions of AI concepts and stakeholder roles.</li>\n<li><b>ISO/IEC 42001:2023</b>: the <i>management system</i>. Requirements for an AI management system that an organisation can be certified against.</li>\n<li><b>ISO/IEC 42005:2025</b>: the <i>impact assessment</i>. Guidance on assessing an AI system's impacts on people and society.</li>\n</ul>\n<p><b>Status check.</b> AI RMF 1.0 is still NIST's current framework. NIST states that it is being revised as part of the White House AI Action Plan, so the wording of individual subcategories may change. Cite the version you used and the date you checked it.</p>\n<p class=\"callout\">A simple way to remember it: OECD says what good looks like, NIST says how to manage the risk, ISO 42001 says how to run it as a system you can certify, and laws say what you must do.</p>\n<p>None of the frameworks is law. They matter legally because laws and regulators point to them (the AI Act relies on harmonised standards; Colorado's original AI Act offered the RMF and ISO 42001 as a defence), and because they are how an assessor shows that a control is reasonable.</p>"
  },
  {
   "h": "NIST AI RMF: four functions, seven characteristics",
   "body": "\n<p><b>The situation.</b> A colleague calls the RMF \"a checklist we run once before launch.\" That misreads it in two ways: it isn't a checklist, and it isn't a one-off.</p>\n<p><b>The four functions</b> (AI RMF 1.0, Part 2):</p>\n<ol>\n<li><b>GOVERN</b>: culture, policies, accountability, roles, workforce, and third-party risk. It is cross-cutting: it informs and runs through the other three.</li>\n<li><b>MAP</b>: establish context. Intended purpose, users, the people affected, the system's components (including third-party ones), and the risks and benefits of each.</li>\n<li><b>MEASURE</b>: assess, analyse and track the mapped risks with quantitative and qualitative methods: testing, evaluation, verification and validation (TEVV), and tracking over time.</li>\n<li><b>MANAGE</b>: prioritise and act on risks: treat, transfer, avoid or accept them, respond to incidents, monitor deployed systems and third-party resources, and decommission when needed.</li>\n</ol>\n<p>Each function has categories (GOVERN 1 to 6, MAP 1 to 5, MEASURE 1 to 4, MANAGE 1 to 4) and subcategories such as GOVERN 6.1. The functions are iterative, not a sequence: a model change discovered in MANAGE sends you back to MAP.</p>\n<p><b>Seven characteristics of trustworthy AI</b> (Part 1): valid and reliable (the base for the others); safe; secure and resilient; accountable and transparent; explainable and interpretable; privacy-enhanced; and fair, with harmful bias managed. Trade-offs between them are expected and must be decided, not ignored.</p>\n<p><b>The Playbook</b> gives suggested actions, references and documentation ideas for each subcategory. It is explicitly voluntary: pick what fits your context. <b>Profiles</b> tailor the framework to a use case or technology; NIST AI 600-1 is the profile for generative AI.</p>\n<p><b>For application approval</b>, MAP is where the four-layer intake lives (context and components), MEASURE is where testing evidence comes in, MANAGE is where conditions, monitoring and reassessment sit, and GOVERN is the policy saying application approval must include its AI.</p>"
  },
  {
   "h": "GOVERN 6 and the third-party chain",
   "body": "\n<p><b>The situation.</b> A vendor passes third-party security review with a clean SOC 2 report. It also calls its AI \"proprietary,\" while a client's case study says it is built on a third-party foundation model. The security review never asked.</p>\n<p>The RMF treats third parties as their own risk source. The key subcategories, as worded in AI RMF 1.0:</p>\n<ul>\n<li><b>GOVERN 6</b>: policies and procedures are in place to address AI risks and benefits arising from third-party software and data and other supply chain issues.</li>\n<li><b>GOVERN 6.1</b>: policies and procedures address AI risks associated with third-party entities, including risks of infringing a third party's intellectual property or other rights.</li>\n<li><b>GOVERN 6.2</b>: contingency processes are in place to handle failures or incidents in third-party data or AI systems deemed to be high-risk.</li>\n<li><b>MAP 4 / 4.1</b>: risks and benefits are mapped for all components of the AI system, including third-party software and data, along with their legal risks.</li>\n<li><b>MANAGE 3 / 3.1 / 3.2</b>: third-party risks are managed and regularly monitored; pre-trained models used in development are monitored as part of regular monitoring and maintenance.</li>\n</ul>\n<p><b>What this means for a \"proprietary\" claim.</b> Under MAP 4 you can't map a component you can't name. A vendor's own prompts and workflows can be proprietary while the model underneath belongs to someone else. The RMF questions are: which third-party models and data are inside; on what IP and data terms; what happens if that provider fails or changes (GOVERN 6.2); and how the pre-trained model will be monitored over time (MANAGE 3.2).</p>\n<p><b>Why a SOC 2 isn't enough.</b> A SOC 2 report covers the vendor's controls over its own systems. It doesn't identify the foundation model, the provider's data terms or change notification. Those are the gaps generic in companies whose approval process was built for applications rather than AI (concerns C2 and C4 in this program).</p>\n<p class=\"callout\">Until the provider is named, record it as \"undisclosed\" in layer 2 and treat it as a GOVERN 6 gap, not as a confirmed in-house model.</p>"
  },
  {
   "h": "NIST AI 600-1: the Generative AI Profile",
   "body": "\n<p><b>The situation.</b> The team asks for \"a list of risks specific to tools like DocAssist\" to make sure the assessment hasn't missed anything generative AI brings.</p>\n<p>NIST AI 600-1, the <b>Generative AI Profile</b> (July 2024), is a companion to the RMF. It names twelve risks that generative AI creates or makes worse, and maps more than two hundred suggested actions to RMF subcategories:</p>\n<ul>\n<li>CBRN information or capabilities</li>\n<li><b>confabulation</b> (confidently stated false content, often called hallucination)</li>\n<li>dangerous, violent or hateful content</li>\n<li><b>data privacy</b></li>\n<li>environmental impacts</li>\n<li><b>harmful bias and homogenisation</b></li>\n<li><b>human-AI configuration</b> (over-reliance, automation bias)</li>\n<li>information integrity</li>\n<li><b>information security</b> (including prompt injection)</li>\n<li><b>intellectual property</b></li>\n<li>obscene, degrading or abusive content</li>\n<li><b>value chain and component integration</b></li>\n</ul>\n<p>The bold ones are those most relevant to DocAssist. <b>Value chain and component integration</b> speaks directly to the undisclosed-model problem: third-party components, including foundation models, may be improperly obtained or vetted, and lack of transparency about them makes it hard for downstream organisations to manage risk. <b>Human-AI configuration</b> covers reviewers who accept 96% of recommendations (M5).</p>\n<p><b>How to use it.</b> Treat the twelve risks as a completeness check on Artifact 2, then use the profile's suggested actions, which are filed under RMF subcategories such as GOVERN 6.1 or MANAGE 3.2, to find controls for Artifact 3. For example, the value-chain actions point to GOVERN 6 and MANAGE 3: inventory third-party components, review their terms, and monitor them after deployment.</p>\n<p>The profile's actions are, like the Playbook's, suggestions to select from, not requirements. NIST still lists AI 600-1 on its AI RMF page; check it again when the revised RMF is published.</p>"
  },
  {
   "h": "ISO/IEC 22989, 42001 and 42005",
   "body": "\n<p><b>The situation.</b> A board member asks, \"Can we get certified for AI, like we are for information security?\" The answer points to one standard, and to two others that support it.</p>\n<p><b>ISO/IEC 22989:2022, concepts and terminology.</b> Shared definitions (AI system, machine learning, trustworthiness, explainability) and AI stakeholder roles: AI provider, AI producer, AI customer, AI partner and AI subject. Its value for an assessor is precision: when a vendor and a buyer argue about who is the \"provider,\" 22989 gives them common words. It is the vocabulary that 42001 and 42005 build on.</p>\n<p><b>ISO/IEC 42001:2023, AI management systems.</b> The first certifiable AI management system standard. It follows the same structure as ISO/IEC 27001 (clauses 4 to 10: context, leadership, planning, support, operation, performance evaluation, improvement) and runs on plan-do-check-act. It requires an AI policy, roles, AI risk assessment and treatment, and AI system impact assessment. Annex A lists reference controls in areas such as policies, internal organisation, resources, impact assessment, the AI system life cycle, data, information for interested parties, use of AI systems, and <b>third-party and customer relationships</b> (A.10), the ISO counterpart to GOVERN 6.</p>\n<p><b>ISO/IEC 42005:2025, AI system impact assessment.</b> Guidance on how to assess an AI system's potential impacts on individuals, groups and society across its life cycle: when to do it, what to document, and how to link it to the management system. It supports the impact assessment 42001 requires and fits beside a GDPR DPIA or an AI Act fundamental rights impact assessment. M8 uses it for Artifact 1's impact section.</p>\n<p><b>How they relate to the RMF.</b> The RMF is a voluntary framework for managing risk; 42001 is a certifiable system for running AI governance. Many organisations use RMF practices inside a 42001 management system, and NIST publishes crosswalks between them. ISO/IEC 23894:2023 adds AI-specific guidance to ISO 31000 risk management.</p>\n<p class=\"callout\">Certification shows an organisation runs an AI management system. It doesn't prove any particular product is safe, so a vendor's 42001 certificate is evidence for GOVERN, not a substitute for assessing DocAssist.</p>"
  },
  {
   "h": "Crosswalking a concern to a framework",
   "body": "\n<p><b>The situation.</b> Leadership asks, \"Is our worry about undisclosed models just our worry, or does a recognised framework back it up?\" A crosswalk answers that in one row.</p>\n<p>A crosswalk maps a risk or concern to the framework provisions that address it, so each control in Artifact 3 has a recognised reference, and gaps show up where no control maps.</p>\n<div class=\"tablewrap\"><table class=\"wide\">\n<tr><th>Concern (generic)</th><th>NIST AI RMF / AI 600-1</th><th>ISO/IEC 42001</th><th>OECD / law</th></tr>\n<tr><td>Vendor calls its AI proprietary but relies on an undisclosed foundation model</td><td>GOVERN 6.1; MAP 4.1; AI 600-1 value chain and component integration</td><td>A.10 third-party relationships</td><td>OECD transparency, accountability; AI Act Art. 53 information to downstream providers</td></tr>\n<tr><td>Approving an application doesn't approve its AI</td><td>GOVERN 1 (policies); GOVERN 6</td><td>A.2 policies; A.6 life cycle</td><td>OECD accountability</td></tr>\n<tr><td>Vendor changes model without notice</td><td>MANAGE 3.1, 3.2; GOVERN 6.2</td><td>A.10; clause 8 operation</td><td>AI Act Art. 26 monitoring (if high-risk)</td></tr>\n<tr><td>Recommendations differ by postcode</td><td>MEASURE 2.11 (fairness and bias); AI 600-1 harmful bias</td><td>A.5 impact assessment; A.7 data</td><td>OECD fairness; nondiscrimination law (M5)</td></tr>\n</table></div>\n<p><b>How to build a row.</b> Start from the risk, not the framework. Name the control that treats it, then cite the most specific reference (a subcategory or Annex A control, not just \"NIST\"). Add how it will be monitored, because a reference without monitoring is a policy on paper.</p>\n<p><b>Common mistakes:</b> citing a whole framework instead of a provision; mapping one control to ten references to look thorough; and treating a mapping as evidence. The crosswalk shows the control is <i>expected</i>; Artifact 4 (M13) shows it <i>works</i>.</p>"
  }
 ],
 "scene": {
  "title": "Proprietary, according to whom?",
  "product": "DocAssist",
  "idle": "DocAssist · third-party review, AI section",
  "intro": "DocAssist's vendor has passed the company's standard third-party security review. Before sign-off, Tom from third-party risk asks you to close the AI section with the vendor.",
  "cast": [
   {
    "id": "tom",
    "name": "Tom",
    "role": "Third-party risk manager",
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
    "who": "tom",
    "say": "The security side is clean: SOC 2 Type II, pen test, encryption at rest. I'd like to close this today."
   },
   {
    "who": "raj",
    "say": "And the AI is proprietary. We built the DocAssist engine ourselves; it's our core IP."
   },
   {
    "cap": "You found a client case study while preparing for the call.",
    "action": {
     "aid": "case",
     "label": "Show the case study excerpt",
     "note": true,
     "a": "Client case study (a regional insurer, published last year): \"DocAssist's engine is built on a leading third-party generative AI model, which the vendor tailors with its own claims workflows and prompts.\""
    }
   },
   {
    "who": "tom",
    "say": "That's not what's in our file."
   },
   {
    "who": "raj",
    "say": "That's marketing language. The workflows and prompts are ours. That's what makes it DocAssist."
   },
   {
    "cap": "Tom opens the third-party file.",
    "action": {
     "aid": "file",
     "label": "Open the third-party file",
     "note": true,
     "a": "Third-party file, DocAssist. SOC 2 Type II (vendor infrastructure): received. Pen test: received. Sub-processors listed: cloud hosting provider. AI model provider: not listed. Model change notification: not in contract. Contingency if model provider unavailable: not asked."
    },
    "note": [
     "rows:a3"
    ]
   },
   {
    "who": "you",
    "think": "The SOC 2 covers the vendor's servers, not the model running on them. GOVERN 6 and MAP 4 are about third-party models and data, and the file is silent on both."
   },
   {
    "pause": true,
    "prompt": "What would you ask here?",
    "options": [
     {
      "lv": 1,
      "q": "Is DocAssist's AI proprietary?",
      "note": "Asks the vendor to confirm its own label.",
      "outcome": "Your L1 question let the vendor confirm its own label. The file recorded an in-house model, so the third-party provider, its terms and any change to it stayed invisible to every later review.",
      "branch": [
       {
        "who": "raj",
        "say": "Yes. DocAssist is our proprietary platform."
       },
       {
        "who": "tom",
        "say": "Good. I'll record it as an in-house model and close the AI section."
       },
       {
        "cap": "Six months later, a vendor email arrives.",
        "action": {
         "aid": "upgrade",
         "label": "Show the vendor email",
         "note": true,
         "a": "Vendor notice: \"We've upgraded DocAssist to a new foundation model for better accuracy.\" Since the change, summaries are longer and one recommendation category has been renamed. Third-party file: model provider not recorded; no basis to reassess."
        },
        "note": [
         "rows:a3"
        ]
       },
       {
        "who": "tom",
        "say": "We approved a model we never identified, and now it's been swapped."
       }
      ]
     },
     {
      "lv": 2,
      "q": "Which foundation model does DocAssist use, and who provides it?",
      "note": "Names the third-party component (MAP 4).",
      "outcome": "Your L2 question named the third-party model, which satisfies MAP 4's first step. But the IP and data terms, the contingency if the provider fails or changes, and monitoring of the pre-trained model (GOVERN 6.1, 6.2 and MANAGE 3.2) were left unasked.",
      "branch": [
       {
        "who": "raj",
        "say": "Under NDA: we call a third-party LLM provider's model through its API. Our prompts and workflows sit on top."
       },
       {
        "who": "tom",
        "say": "Fine, I'll add the provider as a sub-processor."
       },
       {
        "cap": "You run the file against the RMF's third-party subcategories.",
        "action": {
         "aid": "gov6",
         "label": "Show the GOVERN 6 check",
         "note": true,
         "a": "Recorded: model provider and model (MAP 4). Not recorded: provider's IP and data terms passed through to us (GOVERN 6.1). Contingency if the provider fails or is replaced (GOVERN 6.2). Monitoring of the pre-trained model and notice of changes (MANAGE 3.2)."
        },
        "note": [
         "rows:a3"
        ]
       },
       {
        "who": "tom",
        "say": "So we know who it is today, but not what happens when it changes."
       }
      ]
     },
     {
      "lv": 3,
      "q": "Using GOVERN 6 and MAP 4: which third-party models and data are inside DocAssist and on what IP and data terms, what is your contingency if that provider fails or changes, and how will you notify us and monitor the pre-trained model?",
      "note": "Covers the component, its terms, contingency and monitoring.",
      "outcome": "Your L3 question used the RMF's third-party subcategories to turn \"proprietary\" into a mapped component: the provider and model, the terms that come with it, the missing contingency and the missing change notice. Each went into the Artifact 3 crosswalk with its reference and a condition for approval.",
      "branch": [
       {
        "who": "raj",
        "say": "We use a third-party LLM through its API. The provider doesn't train on our traffic and keeps inputs 30 days. Our prompts and workflows are proprietary."
       },
       {
        "who": "raj",
        "say": "If the provider goes down, we'd switch to a backup model, but we haven't tested that. And no, we don't currently notify customers of model changes."
       },
       {
        "who": "you",
        "say": "Then we'll record the provider in layer 2 and add three approval conditions: written model and provider disclosure, contractual notice before model changes, and a tested fallback. I'll map them to GOVERN 6.1, 6.2, MAP 4.1 and MANAGE 3.2, and to ISO 42001 A.10.",
        "note": [
         "rows:a3"
        ]
       },
       {
        "who": "tom",
        "say": "That gives our third-party questionnaire an AI section it never had."
       },
       {
        "cap": "The AI section stays open with three conditions. The \"proprietary\" label is recorded as accurate for the workflows and prompts, not for the model."
       }
      ]
     }
    ]
   },
   {
    "end": true,
    "takeaway": "\"Proprietary\" can be true of a vendor's workflows and false of its model. GOVERN 6 and MAP 4 tell you what to ask: name the third-party components, their terms, the contingency if they fail or change, and how they'll be monitored.",
    "terms": [
     "GOVERN 6",
     "MAP 4",
     "Value chain and component integration",
     "Framework crosswalk"
    ],
    "sec": 2
   }
  ]
 },
 "keyQs": [
  {
   "lv": 1,
   "who": "vendor",
   "when": "A vendor calls its AI \"proprietary\"",
   "q": "Which parts are yours, and which models or data come from third parties?"
  },
  {
   "lv": 1,
   "who": "owner",
   "when": "A control owner asks which framework to use",
   "q": "What job do we need done: values (OECD), risk practice (NIST), a certifiable system (ISO 42001) or impact assessment (ISO 42005)?"
  },
  {
   "lv": 1,
   "who": "vendor",
   "when": "A vendor shows an ISO/IEC 42001 certificate",
   "q": "What is the certificate's scope, and does it cover the product and the third-party models we would use?"
  },
  {
   "lv": 2,
   "who": "vendor",
   "when": "The third-party file has a SOC 2 but no model provider",
   "q": "Which foundation model and provider sit under the application, and on what IP and data terms?"
  },
  {
   "lv": 2,
   "who": "owner",
   "when": "A team wants a generative-AI risk checklist",
   "q": "Have we checked our risk list against the twelve NIST AI 600-1 risks, especially confabulation, human-AI configuration and value chain?"
  },
  {
   "lv": 2,
   "who": "leadership",
   "when": "Leadership asks if NIST or ISO is \"the standard\"",
   "q": "They do different jobs; we use RMF practices for the risk work and can align with 42001 if certification is needed."
  },
  {
   "lv": 3,
   "who": "vendor",
   "when": "The vendor names its model provider",
   "q": "What is your contingency if that provider fails or is replaced, and how will you notify us and monitor the model over time?"
  },
  {
   "lv": 3,
   "who": "owner",
   "when": "Artifact 3 has controls without references",
   "q": "Which specific subcategory or Annex A control does each one meet, and how will we monitor it?"
  },
  {
   "lv": 3,
   "who": "leadership",
   "when": "Leadership asks if the undisclosed-model concern is recognised",
   "q": "Yes: NIST GOVERN 6 and MAP 4, AI 600-1's value-chain risk and ISO 42001 A.10 all expect third-party AI components to be identified and managed."
  }
 ],
 "quiz": [
  {
   "id": "m07-1a",
   "lv": 1,
   "bok": "II.D",
   "q": "What are the four functions of the NIST AI Risk Management Framework 1.0?",
   "opts": [
    "Identify, Protect, Detect, Respond",
    "Plan, Do, Check, Act",
    "Assess, Approve, Monitor, Retire",
    "Govern, Map, Measure, Manage"
   ],
   "a": 3,
   "term": "AI RMF functions",
   "def": "GOVERN, MAP, MEASURE and MANAGE; GOVERN is cross-cutting.",
   "sec": 1,
   "why": "Govern, Map, Measure and Manage are the RMF functions. Identify-Protect-Detect-Respond comes from the NIST Cybersecurity Framework; Plan-Do-Check-Act from ISO management systems."
  },
  {
   "id": "m07-1b",
   "lv": 1,
   "bok": "II.D",
   "q": "NIST's AI risk framework groups its work into four headings. Which list is right?",
   "opts": [
    "Build, Test, Ship, Watch",
    "Govern, Map, Measure, Manage",
    "Design, Develop, Deploy, Decommission",
    "Detect, Contain, Recover, Report"
   ],
   "a": 1,
   "term": "AI RMF functions",
   "def": "GOVERN, MAP, MEASURE and MANAGE; GOVERN is cross-cutting.",
   "sec": 1,
   "why": "The four functions are Govern, Map, Measure and Manage. The others describe life-cycle stages or incident steps.",
   "twin": "m07-1a"
  },
  {
   "id": "m07-1c",
   "lv": 1,
   "bok": "II.D",
   "q": "Which NIST AI RMF function is described as cross-cutting, informing and running through the other three?",
   "opts": [
    "GOVERN",
    "MAP",
    "MEASURE",
    "MANAGE"
   ],
   "a": 0,
   "term": "GOVERN function",
   "def": "The cross-cutting RMF function covering policies, accountability, culture and third-party risk.",
   "sec": 1,
   "why": "GOVERN sets the policies, roles and culture the other functions depend on, which is why it includes third-party risk (GOVERN 6)."
  },
  {
   "id": "m07-1d",
   "lv": 1,
   "bok": "II.D",
   "q": "What is ISO/IEC 42001:2023?",
   "opts": [
    "A glossary of AI concepts and stakeholder roles used across standards",
    "Guidance on assessing an AI system's impacts on individuals and society",
    "A certifiable standard for an organisation's AI management system",
    "A US government framework of voluntary AI risk management practices"
   ],
   "a": 2,
   "term": "ISO/IEC 42001",
   "def": "The certifiable AI management system standard, with Annex A reference controls.",
   "sec": 4,
   "why": "42001 is the management system standard you can be certified against. 22989 is the vocabulary, 42005 the impact assessment guidance, and the NIST AI RMF the US framework."
  },
  {
   "id": "m07-1e",
   "lv": 1,
   "bok": "II.D",
   "q": "What does ISO/IEC 22989:2022 provide?",
   "opts": [
    "Shared AI concepts, terminology and stakeholder roles",
    "Requirements for a certifiable AI management system",
    "A profile of risks unique to generative AI systems",
    "Principles for governments on trustworthy AI policy"
   ],
   "a": 0,
   "term": "ISO/IEC 22989",
   "def": "The ISO/IEC standard for AI concepts and terminology, including stakeholder roles such as AI provider and AI customer.",
   "sec": 4,
   "why": "22989 is the vocabulary other AI standards build on. Certification is 42001; the generative AI profile is NIST AI 600-1; the government principles are the OECD's."
  },
  {
   "id": "m07-1f",
   "lv": 1,
   "bok": "II.D",
   "q": "A company wants an outside auditor to certify that it runs AI governance properly, the way it is certified for information security. Which standard fits?",
   "opts": [
    "ISO/IEC 22989",
    "NIST AI 600-1",
    "The OECD AI Principles",
    "ISO/IEC 42001"
   ],
   "a": 3,
   "term": "ISO/IEC 42001",
   "def": "The certifiable AI management system standard, with Annex A reference controls.",
   "sec": 4,
   "why": "42001 is the certifiable one. The others are a glossary, a NIST profile and a set of principles; none is certified against.",
   "twin": "m07-1d"
  },
  {
   "id": "m07-1g",
   "lv": 1,
   "bok": "II.D",
   "q": "In NIST AI 600-1, the Generative AI Profile, what does \"confabulation\" mean?",
   "opts": [
    "Confidently presenting false or made-up content as if it were true",
    "Combining outputs from several models into a single answer for the user",
    "Replacing personal details in a prompt before it is sent to a model",
    "Gradual change in a model's behaviour after it has been deployed"
   ],
   "a": 0,
   "term": "Confabulation",
   "def": "A NIST AI 600-1 risk: generative AI confidently producing false or erroneous content, often called hallucination.",
   "sec": 3,
   "why": "Confabulation is NIST's term for hallucination. It's one of twelve risks in the profile, alongside value chain and component integration."
  },
  {
   "id": "m07-1h",
   "lv": 1,
   "bok": "II.D",
   "q": "Which of these is one of the OECD AI Principles?",
   "opts": [
    "Transparency and explainability",
    "Maximum automation of decisions",
    "Open-sourcing of all model weights",
    "National ownership of training data"
   ],
   "a": 0,
   "term": "OECD AI Principles",
   "def": "Five values-based principles for trustworthy AI, adopted 2019 and updated 2024, with five recommendations to governments.",
   "sec": 0,
   "why": "Transparency and explainability is one of the five principles, with inclusive growth, human rights and democratic values, robustness and safety, and accountability."
  },
  {
   "id": "m07-2a",
   "lv": 2,
   "bok": "II.D",
   "q": "How does the NIST AI RMF differ from ISO/IEC 42001?",
   "opts": [
    "The RMF is a voluntary risk framework; 42001 sets requirements for a management system that can be certified",
    "The RMF is mandatory for US companies; 42001 is a voluntary framework without any certification route",
    "The RMF covers only generative AI; 42001 covers only traditional machine learning systems",
    "The RMF replaces 42001 for US firms, so an organisation would use only one of the two"
   ],
   "a": 0,
   "term": "RMF vs ISO/IEC 42001",
   "def": "The RMF is a voluntary risk framework; 42001 is a certifiable management system standard. They are often used together.",
   "sec": 4,
   "why": "They complement each other: RMF practices can run inside a 42001 management system, and NIST publishes crosswalks between them.",
   "ds": {
    "review": "2026-12-04",
    "src": "NIST AI RMF page (nist.gov/itl/ai-risk-management-framework): 'The AI RMF 1.0 is being revised as part of the White House AI Action Plan'"
   }
  },
  {
   "id": "m07-2b",
   "lv": 2,
   "bok": "II.D",
   "q": "What's the main difference between NIST's AI framework and ISO 42001?",
   "opts": [
    "NIST's is the law in the US; ISO 42001 is only used in Europe",
    "NIST's is for big companies; ISO 42001 is only for small ones",
    "They are the same document published under two different names",
    "NIST's is voluntary guidance; ISO 42001 is a system you can be certified on"
   ],
   "a": 3,
   "term": "RMF vs ISO/IEC 42001",
   "def": "The RMF is a voluntary risk framework; 42001 is a certifiable management system standard. They are often used together.",
   "sec": 4,
   "why": "One is guidance you adopt, the other a certifiable system. Neither is law, and both are used internationally.",
   "twin": "m07-2a"
  },
  {
   "id": "m07-2c",
   "lv": 2,
   "bok": "II.D",
   "q": "A vendor's clean SOC 2 Type II report is offered as evidence for NIST GOVERN 6. Why is it not enough?",
   "opts": [
    "SOC 2 reports are not accepted as evidence for any NIST framework, so it cannot be used at all",
    "A SOC 2 report covers only the vendor's finances, so it says nothing about any technical controls",
    "GOVERN 6 applies only to AI the company builds itself, so a vendor's report is not relevant",
    "It covers the vendor's controls over its own systems, not the third-party models and data inside the product"
   ],
   "a": 3,
   "term": "GOVERN 6",
   "def": "RMF category: policies and procedures address AI risks and benefits from third-party software, data and other supply chain issues.",
   "sec": 2,
   "why": "SOC 2 is useful evidence about the vendor's environment. GOVERN 6 asks about the third-party AI components and their terms, which it doesn't address.",
   "c": [
    "C2",
    "C4"
   ]
  },
  {
   "id": "m07-2d",
   "lv": 2,
   "bok": "II.D",
   "q": "What is the difference between the MAP and MEASURE functions?",
   "opts": [
    "MAP draws data-flow diagrams for the system; MEASURE estimates the cost of running the system each year",
    "MAP establishes context and identifies risks; MEASURE assesses and tracks them with test methods and metrics",
    "MAP applies only before deployment; MEASURE applies only after an incident has been reported",
    "MAP is carried out by the vendor; MEASURE is carried out by the customer that uses the system"
   ],
   "a": 1,
   "term": "MAP vs MEASURE",
   "def": "MAP establishes context, components and risks; MEASURE analyses, assesses and tracks them using TEVV methods.",
   "sec": 1,
   "why": "You can only measure what you've mapped. Both run throughout the life cycle, and both apply to vendors and customers."
  },
  {
   "id": "m07-2e",
   "lv": 2,
   "bok": "II.D",
   "q": "How should the NIST AI RMF Playbook be used?",
   "opts": [
    "As a mandatory checklist where every action must be completed before launch",
    "As a scoring tool that produces a single trustworthiness rating for a system",
    "As the certification criteria that an external auditor tests against",
    "As suggested actions for each subcategory, chosen to fit the organisation's context"
   ],
   "a": 3,
   "term": "AI RMF Playbook",
   "def": "NIST's companion resource of voluntary suggested actions, references and documentation for each RMF subcategory.",
   "sec": 1,
   "why": "NIST is explicit that the Playbook is voluntary and selective. It isn't a checklist, a score or a certification scheme."
  },
  {
   "id": "m07-2f",
   "lv": 2,
   "bok": "II.D",
   "q": "A vendor passed a security audit of its own servers. Why doesn't that answer NIST's questions about third-party AI?",
   "opts": [
    "Security audits are never useful in any AI review and should be ignored",
    "NIST forbids companies from relying on vendors' audit reports",
    "The audit would have to be redone by NIST itself to count",
    "The audit looked at the vendor's servers, not the outside AI model it uses or that model's terms"
   ],
   "a": 3,
   "term": "GOVERN 6",
   "def": "RMF category: policies and procedures address AI risks and benefits from third-party software, data and other supply chain issues.",
   "sec": 2,
   "why": "The audit is real evidence, about the wrong thing for this question. GOVERN 6 is about the third-party model and its terms.",
   "c": [
    "C4"
   ],
   "twin": "m07-2c"
  },
  {
   "id": "m07-2g",
   "lv": 2,
   "bok": "II.D",
   "q": "ISO/IEC 42001 requires an AI system impact assessment. Where does ISO/IEC 42005 fit?",
   "opts": [
    "It replaces the 42001 requirement, so certified organisations no longer need one",
    "It certifies individual AI products as safe once they pass the impact assessment",
    "It gives guidance on how to carry out and document that impact assessment",
    "It defines the AI terms used in 42001, such as AI provider and AI customer"
   ],
   "a": 2,
   "term": "ISO/IEC 42005",
   "def": "Guidance on assessing an AI system's impacts on individuals, groups and society, supporting the impact assessment 42001 requires.",
   "sec": 4,
   "why": "42001 says an impact assessment is required; 42005 explains how to do one. Product certification isn't what either does; terminology is 22989."
  },
  {
   "id": "m07-2h",
   "lv": 2,
   "bok": "II.D",
   "q": "Why is NIST AI 600-1's \"value chain and component integration\" risk relevant when a vendor calls its AI proprietary?",
   "opts": [
    "Third-party components may be poorly vetted, and limited transparency about them makes downstream risk hard to manage",
    "It shows the vendor must publish its source code, because proprietary software is outside the profile",
    "It applies only to hardware supply chains, so it is relevant only if the vendor builds its own chips",
    "It means proprietary models are presumed high-risk, so the vendor must stop using the label"
   ],
   "a": 0,
   "term": "Value chain and component integration",
   "def": "A NIST AI 600-1 risk: third-party components may be improperly obtained or vetted, and opacity about them hinders downstream risk management.",
   "sec": 3,
   "why": "The risk is opacity about third-party components, exactly what an undisclosed foundation model creates. It doesn't ban proprietary code.",
   "c": [
    "C4"
   ]
  },
  {
   "id": "m07-3a",
   "lv": 3,
   "bok": "II.D",
   "q": "DocAssist's vendor calls its AI proprietary, but a client case study says it's built on a third-party foundation model. Using the NIST AI RMF, what is the best next step?",
   "opts": [
    "Ask the vendor to identify third-party models and their terms (MAP 4, GOVERN 6.1) and record the provider as undisclosed until it does",
    "Accept the vendor's statement, because GOVERN 6 lets organisations rely on vendor attestations about their own products",
    "Reject DocAssist, because the RMF prohibits using any vendor product that is built on a third-party foundation model",
    "Ask the client that published the case study to provide the vendor's contract terms and its model documentation"
   ],
   "a": 0,
   "term": "Undisclosed model supply chain",
   "def": "A vendor relying on a third-party foundation model without disclosing which one.",
   "sec": 2,
   "why": "The RMF expects third-party components to be mapped and governed. Until the vendor names the model, record it as undisclosed rather than approving or rejecting on a guess.",
   "c": [
    "C4"
   ]
  },
  {
   "id": "m07-3b",
   "lv": 3,
   "bok": "II.D",
   "q": "A vendor says its AI is all its own work, but a customer's story says it runs on another company's model. What should you do?",
   "opts": [
    "Believe the vendor, since they know their own product best",
    "Call the customer and ask them for the vendor's contracts",
    "Cancel the review, since vendors who use outside models can't be approved",
    "Ask the vendor to name any outside model and its terms, and note it as unknown until they do"
   ],
   "a": 3,
   "term": "Undisclosed model supply chain",
   "def": "A vendor relying on a third-party foundation model without disclosing which one.",
   "sec": 2,
   "why": "Get the vendor to disclose, and record the gap until it does. Neither trusting nor rejecting on a guess is sound.",
   "c": [
    "C4"
   ],
   "twin": "m07-3a"
  },
  {
   "id": "m07-3c",
   "lv": 3,
   "bok": "II.D",
   "q": "The vendor confirms DocAssist calls one third-party LLM, has an untested fallback, and doesn't notify customers of model changes. Which RMF subcategories should the resulting conditions cite?",
   "opts": [
    "MEASURE 2.11 for fairness and GOVERN 4.1 for a culture of critical thinking",
    "GOVERN 6.2 for the contingency and MANAGE 3.2 for monitoring the pre-trained model",
    "MAP 1.1 for intended purpose and MANAGE 4.3 for communicating incidents",
    "GOVERN 2.1 for roles and MEASURE 1.1 for selecting appropriate metrics"
   ],
   "a": 1,
   "term": "GOVERN 6.2 and MANAGE 3.2",
   "def": "GOVERN 6.2: contingency for failures in high-risk third-party AI; MANAGE 3.2: monitor pre-trained models in regular maintenance.",
   "sec": 2,
   "why": "The gaps are a failure contingency and monitoring of the upstream model. The other subcategories are real but address different risks.",
   "c": [
    "C4"
   ]
  },
  {
   "id": "m07-3d",
   "lv": 3,
   "bok": "II.D",
   "q": "You are building the Artifact 3 crosswalk row for \"approving an application doesn't approve its AI.\" Which reference set fits best?",
   "opts": [
    "NIST MEASURE 2.11 fairness, ISO/IEC 22989 terminology, and OECD inclusive growth",
    "NIST GOVERN 1 policies and GOVERN 6, ISO/IEC 42001 A.2 policies, and OECD accountability",
    "NIST AI 600-1 CBRN information, ISO/IEC 42005 impact guidance, and OECD robustness",
    "NIST MANAGE 4.3 incident communication, ISO/IEC 27001 Annex A, and OECD transparency"
   ],
   "a": 1,
   "term": "Framework crosswalk",
   "def": "Mapping a risk or concern to the specific framework provisions that address it, so each control has a recognised reference.",
   "sec": 5,
   "why": "The concern is a policy gap about third-party AI, so it maps to governance policies and third-party provisions, not to fairness metrics or incident steps.",
   "c": [
    "C2"
   ]
  },
  {
   "id": "m07-3e",
   "lv": 3,
   "bok": "II.D",
   "q": "Leadership asks: \"Should we adopt the NIST AI RMF or get ISO/IEC 42001 certified?\" What is the best answer?",
   "opts": [
    "Choose 42001, because the RMF is a US-only framework that has no relevance to an international company",
    "They complement each other: use RMF practices for risk work, and pursue 42001 if outside certification is needed",
    "Choose the RMF, because 42001 is mandatory only for providers of high-risk systems under the EU AI Act",
    "Neither is worth adopting, because the EU AI Act has replaced both of them for any company in scope"
   ],
   "a": 1,
   "term": "RMF vs ISO/IEC 42001",
   "def": "The RMF is a voluntary risk framework; 42001 is a certifiable management system standard. They are often used together.",
   "sec": 4,
   "why": "They do different jobs and crosswalk to each other. Neither is legally mandatory, and the AI Act relies on standards rather than replacing them."
  },
  {
   "id": "m07-3f",
   "lv": 3,
   "bok": "II.D",
   "q": "Your boss asks whether to follow NIST's AI framework or get ISO 42001 certification. What's the best advice?",
   "opts": [
    "Use both: NIST for the risk work, ISO if you need an outside certificate",
    "Only ISO, because NIST is just for government agencies",
    "Only NIST, because ISO certification is illegal in the US",
    "Neither, because the frameworks are out of date"
   ],
   "a": 0,
   "term": "RMF vs ISO/IEC 42001",
   "def": "The RMF is a voluntary risk framework; 42001 is a certifiable management system standard. They are often used together.",
   "sec": 4,
   "why": "They fit together. The choice of certification depends on whether customers or regulators expect one.",
   "twin": "m07-3e"
  },
  {
   "id": "m07-3g",
   "lv": 3,
   "bok": "II.D",
   "q": "The team wants to check that DocAssist's risk list hasn't missed any risk that generative AI specifically brings. Which source is the best completeness check?",
   "opts": [
    "NIST AI 600-1, the Generative AI Profile, and its twelve risks",
    "ISO/IEC 22989, for its definitions of AI concepts and roles",
    "The OECD AI Principles' five recommendations to governments",
    "ISO/IEC 42001 clause 9, on internal audit and management review"
   ],
   "a": 0,
   "term": "NIST AI 600-1",
   "def": "NIST's Generative AI Profile (July 2024): twelve risks that generative AI creates or exacerbates, with suggested actions mapped to the RMF.",
   "sec": 3,
   "why": "AI 600-1 is built for this: twelve generative AI risks with suggested actions. The others define terms, advise governments or govern internal audit."
  },
  {
   "id": "m07-3h",
   "lv": 3,
   "bok": "II.D",
   "q": "NIST has said AI RMF 1.0 is being revised. A colleague suggests pausing the crosswalk until the new version is out. What is the best response?",
   "opts": [
    "Pause the crosswalk, because references to a framework under revision can't be relied on by any reviewer",
    "Replace all NIST references with ISO/IEC 42001, because ISO standards are never revised once published",
    "Cite the expected revision now, so the crosswalk is already up to date when NIST eventually publishes it",
    "Continue with RMF 1.0, record the version and check date on each reference, and recheck when the revision is published"
   ],
   "a": 3,
   "term": "Version control for framework references",
   "def": "Recording which version of a framework a reference uses and when it was checked, so it can be rechecked after revisions.",
   "sec": 0,
   "why": "RMF 1.0 is still current. Version-stamped references keep the work usable and easy to update; ISO standards are revised too.",
   "ds": {
    "review": "2026-12-04",
    "src": "NIST AI RMF page (nist.gov/itl/ai-risk-management-framework): 'The AI RMF 1.0 is being revised as part of the White House AI Action Plan'"
   }
  }
 ],
 "buildTitle": "Artifact 3: framework crosswalk",
 "build": [
  {
   "art": "a3",
   "rows": true,
   "cols": [
    "risk",
    "control",
    "reference",
    "monitoring"
   ],
   "minRows": 4,
   "title": "Framework crosswalk for DocAssist",
   "intro": "Add at least four rows that map a DocAssist risk to a control, a specific framework reference and its monitoring. Include the undisclosed-model concern from the scene and at least one risk from M5 or M6. Owners and control types are completed in M14a.",
   "guide": {
    "risk": "The risk or concern the control treats, ideally a row from Artifact 2. Starting from the risk, not the framework, keeps the crosswalk honest.",
    "control": "What the company will do, testable: who does what, when. Leadership needs to see an action, not an aspiration.",
    "reference": "The most specific provision: an RMF subcategory (GOVERN 6.1), an AI 600-1 risk, an ISO/IEC 42001 Annex A area (A.10), an OECD principle or a legal article. It shows the control is recognised practice, not a local preference.",
    "monitoring": "How the control will be checked over time and what triggers escalation. A reference without monitoring is a policy on paper; this is what M10 and M13 later test."
   },
   "prompt": {
    "risk": "Which DocAssist risk does this row address? Use the scene's undisclosed model for at least one row.",
    "control": "What exactly will be done about it, by whom, and before or after approval?",
    "reference": "Which RMF subcategory, AI 600-1 risk, ISO/IEC 42001 control area, OECD principle or law backs this control? Cite the most specific one, with version.",
    "monitoring": "How will you know the control is still working in six months, and what would trigger escalation or reassessment?"
   },
   "example": "Undisclosed foundation model behind DocAssist's \"proprietary\" engine · Written disclosure of model and provider before approval; contractual notice 30 days before any model change; tested fallback · NIST AI RMF 1.0 GOVERN 6.1, 6.2, MAP 4.1, MANAGE 3.2; NIST AI 600-1 value chain and component integration; ISO/IEC 42001 A.10 · Quarterly vendor re-attestation of model and version; any unannounced change in output behaviour escalates to reassessment."
  }
 ],
 "criteria": [
  "At least four rows, including the undisclosed-model concern and at least one legal or regulatory risk from M5 or M6.",
  "Each reference cites a specific provision (subcategory, Annex A area, named risk or article), not just a framework name.",
  "At least one row cites GOVERN 6 or MANAGE 3 for third-party risk.",
  "At least two different sources are cited across the rows (for example NIST and ISO/IEC 42001).",
  "Each row has monitoring with a frequency or a trigger for escalation."
 ],
 "briefPrompt": "In three or four sentences, tell leadership what Part B found about DocAssist: the legal exposures (discrimination risk, privacy, EU AI Act classification and the date that applies), the framework gaps such as the undisclosed model, and what you recommend before approval.",
 "explainPrompt": "Explain to Tom why a clean SOC 2 report doesn't close the AI section of a third-party review, using GOVERN 6 and MAP 4.",
 "terms": [
  {
   "t": "AI RMF functions",
   "d": "GOVERN, MAP, MEASURE, MANAGE; GOVERN is cross-cutting."
  },
  {
   "t": "GOVERN 6",
   "d": "Policies and procedures for AI risks from third-party software, data and supply chain."
  },
  {
   "t": "MAP 4",
   "d": "Risks and benefits mapped for all components, including third-party software and data."
  },
  {
   "t": "MANAGE 3.2",
   "d": "Pre-trained models used in development are monitored in regular maintenance."
  },
  {
   "t": "AI RMF Playbook",
   "d": "Voluntary suggested actions for each RMF subcategory."
  },
  {
   "t": "NIST AI 600-1",
   "d": "The Generative AI Profile: twelve generative AI risks with suggested actions."
  },
  {
   "t": "ISO/IEC 22989",
   "d": "AI concepts and terminology, including stakeholder roles."
  },
  {
   "t": "ISO/IEC 42001",
   "d": "Certifiable AI management system standard with Annex A controls."
  },
  {
   "t": "ISO/IEC 42005",
   "d": "Guidance on AI system impact assessment."
  },
  {
   "t": "Framework crosswalk",
   "d": "Mapping a risk to the specific provisions that address it."
  }
 ],
 "refs": [
  {
   "t": "NIST AI Risk Management Framework",
   "u": "https://www.nist.gov/itl/ai-risk-management-framework",
   "note": "AI RMF 1.0 Part 2 (Core), revision status, and NIST AI 600-1 Generative AI Profile"
  },
  {
   "t": "NIST AI RMF Playbook",
   "u": "https://airc.nist.gov/AI_RMF_Knowledge_Base/Playbook",
   "note": "GOVERN 6, MAP 4 and MANAGE 3 suggested actions"
  },
  {
   "t": "ISO/IEC 42001 overview",
   "u": "https://www.iso.org/standard/42001",
   "note": "overview free; full standard paid"
  },
  {
   "t": "OECD AI Principles",
   "u": "https://oecd.ai/en/ai-principles",
   "note": "the five principles and five recommendations"
  }
 ]
};
