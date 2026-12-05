/* M12 content. Generated from tools/src/m12.py by tools/gen_unit.py; edit the source, not this file. */
window.UNIT_CONTENT["m12"] = {
 "focus": "Keeping a deployed AI system within policy as things change: the triggers for reassessment, secondary uses, the ability to switch it off, and what the company says about it.",
 "objectives": [
  "Define the changes that trigger reassessment.",
  "Anticipate secondary uses and downstream harms, and plan controls to deactivate or localize a system.",
  "Plan external communication about AI use."
 ],
 "verified": "EU AI Act Articles 25, 26 and 50 reviewed 4 Dec 2026 against the AI Act Service Desk and the European Commission's Article 50 FAQ; NIST AI RMF 1.0 subcategories and MCP Security Best Practices checked the same day.",
 "primer": [
  {
   "h": "Change triggers: when an approved app becomes a new risk",
   "body": "\n<p><b>The situation.</b> DocAssist was approved, with conditions, a month ago. Since then the vendor has shipped two releases. Nobody has submitted a new application request, because nobody is asking for a new application.</p>\n<p>That is the gap in C6: approval processes are built around <i>new applications</i>, but risk also changes when an existing application changes. An approval describes a specific system at a specific time. When the system changes materially, the approval no longer describes it.</p>\n<p>This program uses four change triggers, recorded in Artifact 1's change-trigger section:</p>\n<ol>\n<li><b>New AI feature.</b> AI search, a drafting assistant or an agent added to an approved application. <i>Layers affected: 1 and often 3.</i></li>\n<li><b>New MCP server or integration.</b> A connector to a document repository, a CRM or email. <i>Layer 4: what the AI can reach and do.</i></li>\n<li><b>Provider or model change.</b> A switch of model provider, model family or material version, including a new fallback provider. <i>Layer 2, and often 3 (different retention and terms).</i></li>\n<li><b>Ownership change.</b> The vendor is acquired, merges or rebrands, or the business owner inside the company changes. <i>Contracts, roadmaps and accountability can all shift.</i></li>\n</ol>\n<p>Two further changes deserve the same treatment when they happen: a new <b>use</b> (the tool is applied to a new process or new people) and a new <b>data type</b> (health or financial data where there was none).</p>\n<p>A trigger doesn't mean a full reassessment every time. It means a proportionate review of the layers the change touches, and an update to Artifacts 1 and 6. NIST AI RMF 1.0, MANAGE 4.1, expects post-deployment monitoring plans that include change management, and ISO/IEC 42001 treats changes to AI systems as something the management system must plan and control.</p>\n<p class=\"callout\">Approval covers a system as it was assessed. A change trigger says when that stops being true, and which layers to look at again.</p>"
  },
  {
   "h": "Detecting change: you won't always be told",
   "body": "\n<p><b>The situation.</b> DocAssist's summaries start running longer and using different phrasing. There was no release note. The vendor later confirms it \"upgraded the underlying model.\"</p>\n<p>A change trigger only works if someone notices the change. C5, silent model change, is exactly the case where nobody is told. Three controls work together, and none is enough alone:</p>\n<ul>\n<li><b>Contractual notice (preventive).</b> The change-notification clause from M11b: advance written notice of any model, provider or material version change, with a right to object. It makes the vendor responsible for telling you.</li>\n<li><b>Monitoring (detective).</b> Watching for signs of change the vendor didn't announce: new entries on the sub-processor list, release notes, changed terms, output drift (length, tone, error rate), response metadata naming a different model. M10 defined these monitoring controls.</li>\n<li><b>Periodic re-attestation (detective).</b> At a set interval, the vendor re-confirms its Appendix A answers in writing, and the inventory's \"last verified\" date is updated. A stale date is itself a signal.</li>\n</ul>\n<p>NIST AI RMF 1.0, MANAGE 3.1, expects AI risks and benefits from third-party resources to be regularly monitored, with risk controls applied and documented. MANAGE 3.2 adds that pre-trained models used in a system are monitored as part of regular monitoring and maintenance. ISO/IEC 42001, Annex A.10, addresses responsibilities with suppliers, which is where the notice obligation lives.</p>\n<p><b>Who acts on a detected change?</b> Each trigger needs an owner and a route: the person who spots it logs it, the AI risk function decides the scope of review, and the business owner pauses use of the changed feature if the review requires it.</p>\n<p class=\"callout\">Notice tells you about announced changes; monitoring and re-attestation catch the rest. A trigger without a detection method is a policy nobody can apply.</p>"
  },
  {
   "h": "MCP and integrations: the change that widens reach",
   "body": "\n<p><b>The situation.</b> The DocAssist vendor announces \"DocAssist Connect,\" an MCP connection to the company's document repository. It will let DocAssist search, read and file documents. It ships enabled by default next month.</p>\n<p>Of the four triggers, a new integration often changes the most with the least visibility. The model and the provider stay the same, so it looks like a feature update. But layer 4 changes completely: an assistant that could only answer questions can now read across the repository and, if allowed, write to it (C7).</p>\n<p>When an MCP connection or integration is added, review:</p>\n<ul>\n<li><b>Reach.</b> Which systems, folders and records can it access? Is that limited to what the use case needs?</li>\n<li><b>Actions.</b> Read only, or also create, modify, move, delete or send? Writes and sends are where a model error or a prompt injection becomes a real-world action.</li>\n<li><b>Identity.</b> Whose credentials does it use: each user's own permissions, or a shared service account with broad access? Can actions be traced to a person?</li>\n<li><b>Default and consent.</b> Is it on by default, and who approved the access on the company's behalf?</li>\n<li><b>Off switch.</b> Can the connection be disabled without breaking the core application?</li>\n</ul>\n<p>The MCP project's Security Best Practices make two points that translate directly into review questions. <b>Scope minimization:</b> start with a minimal set of low-risk read scopes and elevate only when a privileged operation is needed, avoiding wildcard or \"full-access\" scopes. <b>Token passthrough</b> is explicitly forbidden: an MCP server must not accept tokens that weren't issued for it, because passing tokens through breaks audit trails and can bypass security controls.</p>\n<p class=\"callout\">A new connector can turn an assistant that answers into an assistant that acts. Treat it as a change trigger, with least privilege and an off switch as conditions.</p>"
  },
  {
   "h": "Secondary uses and downstream harms",
   "body": "\n<p><b>The situation.</b> DocAssist was approved to summarize customer letters for claims handlers. Three months later, a team lead starts using DocAssist summaries to score handlers' productivity, and underwriting asks whether they can use its recommendations to price renewals.</p>\n<p>The AIGP Body of Knowledge (IV.C) asks you to forecast and reduce secondary or unintended uses and downstream harms. A secondary use is any use beyond the one that was assessed. It rarely looks like misuse; it usually looks like a good idea.</p>\n<p><b>Why secondary uses matter:</b></p>\n<ul>\n<li>The assessment, testing and oversight were designed for the original use. A summarizer tested for completeness was never tested as an input to pricing.</li>\n<li>New people are affected (employees being scored; customers being priced) who were not in the impact assessment.</li>\n<li>Outputs flow downstream into systems and decisions the AI was never designed for, where errors compound.</li>\n<li><b>Legal role can change.</b> Under the EU AI Act, Article 25(1)(c), a deployer that changes the intended purpose of an AI system so that it becomes high-risk is treated as the provider of that high-risk system, with the provider's obligations.</li>\n</ul>\n<p><b>Controls that keep use within scope:</b> a written intended-use statement in Artifact 1, with out-of-scope uses named; access limited to the teams in scope; output labels that say what the output is for (\"summary for claims handling; not for pricing or performance decisions\"); periodic usage review to spot new users and purposes; and treating a new use as a change trigger, so it comes back through assessment instead of around it.</p>\n<p class=\"callout\">Secondary use usually arrives as a helpful idea. Name the out-of-scope uses in advance, so a new use is recognized as a change, not discovered as an incident.</p>"
  },
  {
   "h": "Deactivate or localize: planning the off switch",
   "body": "\n<p><b>The situation.</b> A monitoring alert shows DocAssist recommending hardship plans to customers who never asked for one. The claims team asks: \"Can we switch the recommendations off today, and keep the summaries?\" Nobody knows.</p>\n<p>The Body of Knowledge (IV.C) asks for policies and controls to <b>deactivate</b> or <b>localize</b> a system when needed, for example for regulatory requirements or performance issues. The time to design the off switch is before deployment.</p>\n<ul>\n<li><b>Deactivate</b>: stop the AI, fully or in part. Feature-level switches (turn off recommendations, keep summaries), disconnecting an MCP server, revoking a connector's credentials, or suspending the whole tool.</li>\n<li><b>Localize</b>: restrict the AI to a place, group or function. Turn it off in one jurisdiction where a law requires it, limit it to one team, or confine it to a lower-risk task while an issue is fixed.</li>\n</ul>\n<p><b>What a workable plan contains:</b> who can decide to deactivate, and at what threshold; what technical switch exists (and whether the vendor's contract guarantees it); the manual fallback process so work continues; how affected decisions made during the problem are reviewed; and, on permanent exit, the return or deletion of data and any tuned models.</p>\n<p>NIST AI RMF 1.0, MANAGE 2.4, expects mechanisms, with assigned responsibilities, to supersede, disengage or deactivate AI systems that demonstrate performance or outcomes inconsistent with intended use. GOVERN 1.7 expects processes for decommissioning and phasing out AI systems safely. For high-risk systems under the EU AI Act, Article 26(5) requires a deployer that has reason to believe use could present a risk to inform the provider or distributor and the market surveillance authority and to suspend use; Article 26(6) requires deployers to keep the logs under their control for at least six months, unless other law provides otherwise.</p>\n<p class=\"callout\">If you can't switch it off by feature, by place and by connection, you can't act on what monitoring finds. Plan the off switch at approval.</p>"
  },
  {
   "h": "External communication about AI use",
   "body": "\n<p><b>The situation.</b> A customer writes in: \"Was my hardship letter read by AI?\" The front-line team doesn't know what to say. A week later, a journalist asks the same question.</p>\n<p>The Body of Knowledge (IV.C) asks you to establish external communication plans. Communication is a control: it shapes trust, meets legal duties, and decides how an incident lands. A plan covers four things:</p>\n<ol>\n<li><b>Audiences.</b> Customers and other affected people; regulators; business partners and the vendor; the public and media.</li>\n<li><b>Standing disclosures.</b> What the company says routinely: that AI assists in reviewing documents, that a person makes the decision, how to ask for human review. Statements must be accurate. Overstating human review or understating AI use creates consumer-protection exposure (M5).</li>\n<li><b>Legal triggers.</b> Under the EU AI Act, Article 50 applies from 2 August 2026. Providers must design systems that interact directly with people so those people are told they are interacting with AI, unless it is obvious. Deployers must disclose deepfakes, and label AI-generated text published to inform the public on matters of public interest unless it has had human review or editorial control. Privacy laws add transparency duties when personal data is processed (M4).</li>\n<li><b>Incident communication.</b> Who is told what, by whom, and how fast, if the AI causes harm. NIST AI RMF 1.0, MANAGE 4.3, expects incidents and errors to be communicated to relevant AI actors, including affected communities, with processes for tracking, responding and recovering followed and documented.</li>\n</ol>\n<p><b>Keep the story consistent.</b> What the company tells customers, what the vendor's marketing says, and what the contract allows must agree. If the vendor announces a feature, the company's disclosures may need to change too, which makes external communication part of the change-trigger review.</p>\n<p class=\"callout\">Decide what you will say about AI before anyone asks. A prepared, accurate answer is a control; an improvised one is a risk.</p>"
  }
 ],
 "scene": {
  "title": "One more connection",
  "product": "DocAssist",
  "idle": "DocAssist · release notes",
  "intro": "DocAssist went live a month ago, approved with conditions. This morning the vendor's newsletter announced a new feature. Dana is excited; Raj from the vendor has joined to explain it.",
  "cast": [
   {
    "id": "dana",
    "name": "Dana",
    "role": "Claims operations manager",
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
    "who": "dana",
    "say": "Have you seen this? DocAssist will file the letters for us now. My team will love it."
   },
   {
    "who": "raj",
    "say": "It's called DocAssist Connect. Here's the announcement.",
    "action": {
     "aid": "notice",
     "label": "Open the release announcement",
     "note": true,
     "a": "DocAssist Connect (new): an MCP connection that lets DocAssist search, read, rename and file documents in your document repository. Enabled for all tenants from the next release. Uses a single admin-approved service account with repository-wide read and write access. Disable via support ticket."
    },
    "note": [
     "rows:a3"
    ]
   },
   {
    "cap": "A connector to the company's repository, with read and write access everywhere, on by default, through one shared account, and switched off only by raising a ticket with the vendor.",
    "note": [
     "rows:a3"
    ]
   },
   {
    "who": "raj",
    "say": "It's the same app and the same model. It's just a feature update, so your existing approval covers it."
   },
   {
    "who": "dana",
    "say": "Let me try it on the demo tenant.",
    "action": {
     "aid": "try",
     "label": "Ask DocAssist to file a letter",
     "q": "File this hardship letter with the customer's other correspondence.",
     "a": "Done. I searched the repository, found 3 folders matching the customer's name (including one in HR › Employee Relations), moved the letter to the most recent match, and renamed it \"Hardship_request_final.\""
    },
    "note": [
     "rows:a3"
    ]
   },
   {
    "who": "dana",
    "say": "HR? Why could it even see HR folders?"
   },
   {
    "who": "you",
    "think": "Same app, same model, but it can now reach and change the whole repository. Is this still the system we approved?"
   },
   {
    "pause": true,
    "prompt": "What would you ask here?",
    "options": [
     {
      "lv": 1,
      "q": "Is DocAssist Connect covered by our existing approval?",
      "note": "Asks whether the approval still applies.",
      "outcome": "Your L1 question asked whether the approval applied, and accepted the vendor's \"yes.\" The connector went live repository-wide with write access, no change trigger was logged, and nobody could switch it off quickly when it misfiled.",
      "branch": [
       {
        "who": "raj",
        "say": "Yes. Same product, same model, same contract."
       },
       {
        "who": "dana",
        "say": "Great. Let's leave it on."
       },
       {
        "cap": "Connect goes live with the next release. Two weeks later, an incident ticket is opened.",
        "action": {
         "aid": "l1later",
         "label": "Show the incident ticket",
         "note": true,
         "a": "Incident: DocAssist moved 37 customer letters into an HR folder and renamed several. Disabling Connect required a vendor support ticket; it took 3 days. No reassessment or Artifact 1 change-trigger entry exists for the connector."
        },
        "note": [
         "rows:a3"
        ]
       },
       {
        "who": "dana",
        "say": "Three days to switch it off? And we never reviewed it at all?"
       }
      ]
     },
     {
      "lv": 2,
      "q": "What exactly will Connect be able to read and change, and with whose credentials?",
      "note": "Reviews the connector's reach, actions and identity.",
      "outcome": "Your L2 question reviewed the access and got it narrowed. But it wasn't logged as a change trigger, so the inventory and controls weren't updated, and nobody secured an off switch the company could use itself.",
      "branch": [
       {
        "who": "raj",
        "say": "Read and write across the repository, through one service account. We can narrow it to a folder if you ask."
       },
       {
        "who": "you",
        "say": "Then narrow it: read-only on the claims correspondence folder, and filing only into that folder.",
        "note": [
         "rows:a3"
        ]
       },
       {
        "cap": "The scope is narrowed. Six weeks later, a monitoring alert fires.",
        "action": {
         "aid": "l2later",
         "label": "Show the monitoring alert",
         "note": true,
         "a": "Alert: DocAssist Connect renamed 120 files in claims correspondence overnight after a vendor update. Disabling requires a vendor support ticket. Artifact 6 still lists \"Integrations: library read connector only.\""
        },
        "note": [
         "rows:a3"
        ]
       },
       {
        "who": "dana",
        "say": "We narrowed it, but we still can't turn it off ourselves, and our records don't even show it exists."
       }
      ]
     },
     {
      "lv": 3,
      "q": "This is a change trigger. Can Connect stay off for us until we reassess it, and can you show what it can read, write and execute, whose credentials it uses, and how we can disconnect it ourselves without breaking DocAssist?",
      "note": "Logs the trigger, keeps it off by default, and covers reach, actions, identity and the off switch.",
      "outcome": "Your L3 question treated Connect as a change trigger. It stayed off pending review, the reassessment narrowed it to read-only on one folder with per-user permissions, the company got its own off switch, and Artifacts 1, 3 and 6 were updated.",
      "branch": [
       {
        "who": "raj",
        "say": "We can hold it off for your tenant. It uses one service account today, but it supports per-user permissions, and there's an admin toggle we can enable for you."
       },
       {
        "who": "you",
        "say": "Then the conditions are: off by default, read-only on the claims correspondence folder, filing only with a handler's confirmation, per-user permissions, and the admin toggle in our hands.",
        "note": [
         "rows:a3"
        ]
       },
       {
        "who": "dana",
        "say": "Fine by me, as long as my team gets it eventually. Who signs off?"
       },
       {
        "cap": "The change trigger is logged in Artifact 1, the connector is in the inventory with its real access, and Artifact 3 gains a control: new integrations stay off until reassessed, with a company-held off switch.",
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
    "takeaway": "A new connector is a change trigger even when the app and model are unchanged. Keep it off until reassessed, limit what it can reach and do, and make sure the company, not the vendor, holds the off switch.",
    "terms": [
     "Change trigger",
     "Scope minimization",
     "Deactivate or localize",
     "Secondary use"
    ],
    "sec": 2
   }
  ]
 },
 "keyQs": [
  {
   "lv": 1,
   "who": "vendor",
   "when": "The vendor announces a new feature",
   "q": "Does this add an AI capability, a new integration, or a change to the model or provider?"
  },
  {
   "lv": 1,
   "who": "owner",
   "when": "A team wants to use an approved tool for something new",
   "q": "Is this inside the use we assessed, or a new use that needs review?"
  },
  {
   "lv": 1,
   "who": "vendor",
   "when": "A connector ships \"enabled by default\"",
   "q": "Can you keep it off for us until we've reviewed it?"
  },
  {
   "lv": 2,
   "who": "vendor",
   "when": "A new MCP connection is announced",
   "q": "What can it read, write or execute, and whose credentials does it use?"
  },
  {
   "lv": 2,
   "who": "vendor",
   "when": "Outputs change with no release note",
   "q": "Has the model, version or provider changed? When, and why weren't we notified?"
  },
  {
   "lv": 2,
   "who": "owner",
   "when": "Planning for a problem",
   "q": "If this AI misbehaves, who decides to switch it off, how fast, and what's the manual fallback?"
  },
  {
   "lv": 3,
   "who": "vendor",
   "when": "Agreeing conditions on a new integration",
   "q": "Can we have least-privilege scopes, per-user permissions and an admin off switch we control, before it goes live?"
  },
  {
   "lv": 3,
   "who": "owner",
   "when": "Another team wants DocAssist's outputs for pricing",
   "q": "That's a secondary use with new affected people. It comes back through assessment before anyone relies on it."
  },
  {
   "lv": 3,
   "who": "leadership",
   "when": "Leadership asks why an approved tool needs review again",
   "q": "The approval covered the system as assessed. This change widens what it can reach and do, so the approval no longer describes it."
  }
 ],
 "quiz": [
  {
   "id": "m12-1a",
   "lv": 1,
   "bok": "IV.C",
   "q": "Which of these is one of the four change triggers used in this program?",
   "opts": [
    "The vendor raises the subscription price at renewal",
    "The vendor moves its head office to another city",
    "The vendor changes the colour scheme of its interface",
    "The vendor adds an MCP connection to a company system"
   ],
   "a": 3,
   "term": "Change trigger",
   "def": "A change to an approved application (new AI feature, new MCP/integration, provider or model change, ownership change) that calls for a proportionate reassessment.",
   "sec": 0,
   "why": "A new integration changes what the AI can reach and do. Price, office location and interface colours don't change the AI risk profile.",
   "c": [
    "C6",
    "C7"
   ]
  },
  {
   "id": "m12-1b",
   "lv": 1,
   "bok": "IV.C",
   "q": "An approved tool gets an update. Which update means you should look at it again?",
   "opts": [
    "Its login page has a new logo and a fresh welcome message",
    "Its monthly invoice now arrives on the first of the month",
    "It can now open and move files in your company's shared drive",
    "Its help pages have been translated into three more languages"
   ],
   "a": 2,
   "term": "Change trigger",
   "def": "A change to an approved application (new AI feature, new MCP/integration, provider or model change, ownership change) that calls for a proportionate reassessment.",
   "sec": 0,
   "why": "New access to company files is a new integration: it changes what the tool can reach and do.",
   "c": [
    "C6",
    "C7"
   ],
   "twin": "m12-1a"
  },
  {
   "id": "m12-1c",
   "lv": 1,
   "bok": "IV.C",
   "q": "In the AIGP Body of Knowledge, what does it mean to localize an AI system?",
   "opts": [
    "Restrict it to a place, group or function, such as switching it off in one jurisdiction",
    "Translate its interface and outputs into the language of each country where it is used",
    "Move the model onto the company's own servers so data never leaves its network",
    "Retrain the model on local data so its answers suit each region's customers"
   ],
   "a": 0,
   "term": "Deactivate or localize",
   "def": "Deactivate: stop the AI fully or in part. Localize: restrict it to a place, group or function, for example for regulatory or performance reasons.",
   "sec": 4,
   "why": "Localizing limits where or for whom the AI runs, often for a regulatory requirement. Translation and on-premises hosting are different things."
  },
  {
   "id": "m12-1d",
   "lv": 1,
   "bok": "IV.C",
   "q": "What is a secondary use of an AI system?",
   "opts": [
    "The fallback process staff use when the AI is offline",
    "Any use beyond the one that was assessed and approved",
    "A second AI system that checks the first one's outputs",
    "Use of the AI by a backup team during busy periods"
   ],
   "a": 1,
   "term": "Secondary use",
   "def": "Any use of an AI system beyond the one that was assessed and approved, which may affect new people and decisions.",
   "sec": 3,
   "why": "A secondary use falls outside the assessment, testing and oversight designed for the original purpose."
  },
  {
   "id": "m12-1e",
   "lv": 1,
   "bok": "IV.C",
   "q": "What is periodic re-attestation of an AI vendor?",
   "opts": [
    "The vendor's staff retake their security awareness training each year and send the certificates",
    "The vendor re-confirms its disclosure answers in writing at set intervals, and the inventory date is updated",
    "The company re-signs the vendor contract every year so the terms stay current and enforceable",
    "The vendor's auditors re-issue their financial statements so the company can check solvency"
   ],
   "a": 1,
   "term": "Periodic re-attestation",
   "def": "The vendor re-confirms its AI disclosure answers in writing at set intervals; a detective control for silent change.",
   "sec": 1,
   "why": "Re-attestation catches changes notice didn't, and keeps the inventory's \"last verified\" date honest.",
   "c": [
    "C5"
   ]
  },
  {
   "id": "m12-1f",
   "lv": 1,
   "bok": "IV.C",
   "q": "Under the MCP Security Best Practices, what does scope minimization mean?",
   "opts": [
    "Start with a minimal set of low-risk scopes and elevate only when a privileged operation is needed",
    "Limit the number of MCP servers a company may connect to at most one for each application",
    "Keep the text of each MCP tool description short so models don't misread its purpose",
    "Restrict MCP use to a small group of pilot users before rolling it out to everyone"
   ],
   "a": 0,
   "term": "Scope minimization",
   "def": "Granting an MCP connection only minimal, low-risk scopes at first, and elevating only when a privileged operation needs it.",
   "sec": 2,
   "why": "Broad or wildcard scopes enlarge the damage a stolen token or a model error can do. Minimal scopes with step-up keep it small.",
   "c": [
    "C7"
   ]
  },
  {
   "id": "m12-1g",
   "lv": 1,
   "bok": "IV.C",
   "q": "An approved tool has a new add-on that wants permission to read and change everything in your shared drive. What's the safer setup?",
   "opts": [
    "Give it everything now, so it never has to ask for permission again later",
    "Give it everything, but ask a manager to look at what it did once a year",
    "Give it nothing and stop using the whole tool until the vendor removes it",
    "Give it only what it needs, like reading one folder, and ask again for more when needed"
   ],
   "a": 3,
   "term": "Scope minimization",
   "def": "Granting an MCP connection only minimal, low-risk scopes at first, and elevating only when a privileged operation needs it.",
   "sec": 2,
   "why": "Least access first, more only when a real task needs it. That limits what can go wrong.",
   "c": [
    "C7"
   ],
   "twin": "m12-1f"
  },
  {
   "id": "m12-1h",
   "lv": 1,
   "bok": "IV.C",
   "q": "When does Article 50 of the EU AI Act, on transparency for certain AI systems, apply from?",
   "opts": [
    "2 February 2025",
    "2 August 2025",
    "2 August 2026",
    "2 December 2027"
   ],
   "a": 2,
   "term": "Article 50 transparency",
   "def": "EU AI Act duties to tell people they are interacting with AI and to disclose certain AI-generated content; applies from 2 August 2026.",
   "sec": 5,
   "why": "Article 50 applies from 2 August 2026. February 2025 was the prohibitions, August 2025 the general-purpose AI obligations, and December 2027 the Omnibus date for Annex III high-risk systems.",
   "ds": {
    "review": "2026-12-04",
    "src": "European Commission FAQ, Transparency obligations under Article 50 AI Act (applies from 2 August 2026), checked 4 Dec 2026"
   }
  },
  {
   "id": "m12-2a",
   "lv": 2,
   "bok": "IV.C",
   "q": "Why should a new MCP connection be treated as a change trigger even when the app and model are unchanged?",
   "opts": [
    "MCP servers always replace the model with a different one, so layer 2 changes too",
    "Any new feature voids the vendor contract, so the whole application must be bought again",
    "MCP connections are prohibited in regulated industries, so they always need legal sign-off",
    "It changes layer 4: what the AI can reach and do, which the original approval never assessed"
   ],
   "a": 3,
   "term": "Change trigger",
   "def": "A change to an approved application (new AI feature, new MCP/integration, provider or model change, ownership change) that calls for a proportionate reassessment.",
   "sec": 2,
   "why": "The model can be identical while reach and actions change completely. That is exactly what the approval didn't cover.",
   "c": [
    "C6",
    "C7"
   ]
  },
  {
   "id": "m12-2b",
   "lv": 2,
   "bok": "IV.C",
   "q": "Why do contractual notice, monitoring and periodic re-attestation work better together than any one alone?",
   "opts": [
    "Each one is required by a different law, so all three are needed for full legal compliance",
    "Monitoring is too costly to run often, so notice and re-attestation fill the gaps in between",
    "Re-attestation replaces monitoring once a vendor has passed its first review, so both are needed only once",
    "Notice covers announced changes, while monitoring and re-attestation catch the changes nobody announced"
   ],
   "a": 3,
   "term": "Detecting silent change",
   "def": "Combining contractual notice (preventive) with monitoring and periodic re-attestation (detective) to catch model and provider changes.",
   "sec": 1,
   "why": "A silent change by definition isn't announced. Detective controls are how you catch what notice misses.",
   "c": [
    "C5"
   ]
  },
  {
   "id": "m12-2c",
   "lv": 2,
   "bok": "IV.C",
   "q": "A vendor didn't tell you it changed the AI inside its product. Why isn't a contract promise to notify you enough on its own?",
   "opts": [
    "Contract promises about notice can't be enforced in any country, so they're worthless",
    "Vendors are banned from changing AI models, so the promise adds nothing at all",
    "A promise to notify is only valid for the first year of the contract",
    "A promise only helps if it's kept, so you also need ways to spot changes yourself"
   ],
   "a": 3,
   "term": "Detecting silent change",
   "def": "Combining contractual notice (preventive) with monitoring and periodic re-attestation (detective) to catch model and provider changes.",
   "sec": 1,
   "why": "The contract gives you a remedy, but you still have to notice. Monitoring and re-checking with the vendor do that.",
   "c": [
    "C5"
   ],
   "twin": "m12-2b"
  },
  {
   "id": "m12-2d",
   "lv": 2,
   "bok": "IV.C",
   "q": "Why does a secondary use, such as using DocAssist summaries to score staff productivity, call for new review?",
   "opts": [
    "The original assessment, testing and oversight didn't cover the new purpose or the new people affected",
    "Secondary uses are always unlawful, so the review exists to document the breach for regulators",
    "The vendor's licence forbids any use beyond claims handling, so legal must renegotiate first",
    "Summaries can't be stored after use, so any secondary use breaches retention rules"
   ],
   "a": 0,
   "term": "Secondary use",
   "def": "Any use of an AI system beyond the one that was assessed and approved, which may affect new people and decisions.",
   "sec": 3,
   "why": "Employees being scored weren't in the impact assessment, and a summarizer wasn't tested as a performance measure."
  },
  {
   "id": "m12-2g",
   "lv": 2,
   "bok": "IV.C",
   "q": "Why is a written external communication plan treated as a control rather than a public-relations task?",
   "opts": [
    "It is required before any AI system can be purchased, so procurement can't proceed without it",
    "It meets disclosure duties, keeps statements accurate and decides how an incident is handled",
    "It replaces the need for an impact assessment when the AI is customer-facing",
    "It transfers responsibility for AI errors from the company to the vendor's communications team"
   ],
   "a": 1,
   "term": "External communication plan",
   "def": "A plan covering audiences, standing disclosures, legal transparency triggers and incident communication for an AI system.",
   "sec": 5,
   "why": "Inaccurate statements about AI use create legal exposure, and unplanned incident messages make harm worse. The plan manages both."
  },
  {
   "id": "m12-2e",
   "lv": 2,
   "bok": "IV.C",
   "q": "Under EU AI Act Article 25(1)(c), why can a secondary use change a deployer's legal role?",
   "opts": [
    "Changing an AI system's intended purpose so it becomes high-risk makes the deployer its provider",
    "Any new use of an AI system makes the deployer liable for the model's training data",
    "A secondary use ends the deployer's licence, so it must register as a new developer",
    "Using AI for a second purpose doubles the deployer's fines under the Act"
   ],
   "a": 0,
   "term": "Deployer becoming a provider",
   "def": "Under EU AI Act Article 25(1), a deployer that rebrands, substantially modifies, or changes the intended purpose of a system so it becomes high-risk takes on provider obligations.",
   "sec": 3,
   "why": "Repurposing a general tool for a high-risk use, such as decisions about employees, can make the deployer the provider of that high-risk system.",
   "ds": {
    "review": "2026-12-04",
    "src": "EU AI Act (Regulation (EU) 2024/1689) Article 25(1)(c), AI Act Service Desk text, checked 4 Dec 2026"
   }
  },
  {
   "id": "m12-2h",
   "lv": 2,
   "bok": "IV.C",
   "q": "Why does the MCP Security Best Practices document forbid token passthrough?",
   "opts": [
    "Forwarding tokens slows the connection so much that the AI assistant times out on most requests",
    "Tokens can only be used once, so forwarding them makes the second system's request fail",
    "Accepting and forwarding tokens not issued to the server breaks audit trails and can bypass security controls",
    "Token passthrough sends the model's weights to the downstream system along with the request"
   ],
   "a": 2,
   "term": "Token passthrough",
   "def": "An MCP anti-pattern in which a server accepts tokens not issued to it and passes them to downstream APIs; explicitly forbidden.",
   "sec": 2,
   "why": "The downstream system can't tell who really acted, and controls tied to the token's audience are skipped.",
   "c": [
    "C7"
   ]
  },
  {
   "id": "m12-2f",
   "lv": 2,
   "bok": "IV.C",
   "q": "A tool was approved to summarize customer letters. A manager starts using the summaries to judge how hard each employee works. Why does that need a fresh look?",
   "opts": [
    "Using a tool for two jobs always breaks its licence, so the vendor must be told first",
    "Summaries have to be deleted straight after use, so keeping them for reviews breaks the rules",
    "Nobody checked whether the tool is fair or accurate for judging employees, who are now affected",
    "Managers aren't allowed to use any software when they review their staff's work"
   ],
   "a": 2,
   "term": "Secondary use",
   "def": "Any use of an AI system beyond the one that was assessed and approved, which may affect new people and decisions.",
   "sec": 3,
   "why": "The approval covered summarizing letters. Judging employees is a new purpose with new people affected, so it needs its own review.",
   "twin": "m12-2d"
  },
  {
   "id": "m12-3a",
   "lv": 3,
   "bok": "IV.C",
   "q": "The DocAssist vendor announces an MCP connection to the company's document repository, with repository-wide read and write access, enabled by default next month. What is the best first step?",
   "opts": [
    "Accept it, because the application and model are unchanged and the existing approval covers it",
    "Ask the business owner to monitor what it does for a month, then decide whether to keep it",
    "Log it as a change trigger and ask the vendor to keep it off for the company until it is reassessed",
    "Terminate the contract, because MCP connections to repositories can't be made safe"
   ],
   "a": 2,
   "term": "Change trigger",
   "def": "A change to an approved application (new AI feature, new MCP/integration, provider or model change, ownership change) that calls for a proportionate reassessment.",
   "sec": 2,
   "why": "Keeping it off until reviewed stops the risk arriving before the assessment. Termination is out of proportion; acceptance skips the review.",
   "c": [
    "C6",
    "C7"
   ]
  },
  {
   "id": "m12-3b",
   "lv": 3,
   "bok": "IV.C",
   "q": "A tool you approved will soon be able to move and rename files across your company drive, switched on automatically. What do you do first?",
   "opts": [
    "Let it switch on, since the tool itself was already approved last month",
    "Ask the team to keep an eye on it and report anything odd after a month",
    "Cancel the tool, because nothing that touches files could ever be safe",
    "Ask for it to stay switched off for you until you've checked what it can reach"
   ],
   "a": 3,
   "term": "Change trigger",
   "def": "A change to an approved application (new AI feature, new MCP/integration, provider or model change, ownership change) that calls for a proportionate reassessment.",
   "sec": 2,
   "why": "The new access is a change. Keeping it off until reviewed is the proportionate first move.",
   "c": [
    "C6",
    "C7"
   ],
   "twin": "m12-3a"
  },
  {
   "id": "m12-3c",
   "lv": 3,
   "bok": "IV.C",
   "q": "Reviewing DocAssist Connect, you find it uses one shared service account with read and write access to the whole repository. Which condition best addresses this?",
   "opts": [
    "Per-user permissions, read-only on the claims folder, with filing only after a handler confirms",
    "A quarterly report from the vendor listing every file the service account has accessed",
    "A warning banner telling handlers that DocAssist can see the whole repository",
    "A requirement that the vendor's staff never log in to the service account directly"
   ],
   "a": 0,
   "term": "Least privilege for connectors",
   "def": "Granting an AI connector only the access its use case needs, with actions traceable to a person.",
   "sec": 2,
   "why": "Per-user permissions make actions traceable and bounded; narrow scope and a confirmation step limit what an error can change.",
   "c": [
    "C7"
   ]
  },
  {
   "id": "m12-3d",
   "lv": 3,
   "bok": "IV.C",
   "q": "Monitoring shows DocAssist recommending hardship plans to customers who never asked. The summaries look fine. The vendor contract has no feature-level switch. What should the deactivation plan have provided, and what do you do now?",
   "opts": [
    "A feature-level switch with a named decision-maker; now, suspend recommendations and use the manual process",
    "A full shutdown option only; now, switch off DocAssist entirely until the vendor fixes the problem",
    "A vendor support ticket route; now, raise a ticket and keep using the recommendations meanwhile",
    "Nothing more; now, ask handlers to ignore the recommendations they think look wrong"
   ],
   "a": 0,
   "term": "Deactivate or localize",
   "def": "Deactivate: stop the AI fully or in part. Localize: restrict it to a place, group or function, for example for regulatory or performance reasons.",
   "sec": 4,
   "why": "Partial deactivation keeps the working feature and stops the harmful one. A named decision-maker and manual fallback make it fast.",
   "c": [
    "C5"
   ]
  },
  {
   "id": "m12-3e",
   "lv": 3,
   "bok": "IV.C",
   "q": "Underwriting asks to use DocAssist's recommendations to help price renewals. DocAssist was approved only for claims-handling summaries. What is the best response?",
   "opts": [
    "Allow it, because underwriting is in the same company and DocAssist is already approved",
    "Treat it as a secondary use: assess the new purpose and affected customers before anyone relies on it",
    "Allow it on a trial basis, as long as underwriters say they are reviewing every recommendation",
    "Refuse it permanently, because AI must never be used in any pricing decision"
   ],
   "a": 1,
   "term": "Secondary use",
   "def": "Any use of an AI system beyond the one that was assessed and approved, which may affect new people and decisions.",
   "sec": 3,
   "why": "A new purpose with new affected people goes back through assessment. Permanent refusal prejudges what the assessment would find."
  },
  {
   "id": "m12-3f",
   "lv": 3,
   "bok": "IV.C",
   "q": "An AI tool starts suggesting the wrong action to customers, but its summaries are still fine. What should you be able to do straight away?",
   "opts": [
    "Turn off the whole tool, summaries included, until the vendor fixes everything",
    "Raise a ticket with the vendor and keep using the suggestions while you wait",
    "Switch off just the suggestions and have staff handle that step by hand for now",
    "Tell staff to ignore any suggestion they personally think looks a bit odd"
   ],
   "a": 2,
   "term": "Deactivate or localize",
   "def": "Deactivate: stop the AI fully or in part. Localize: restrict it to a place, group or function, for example for regulatory or performance reasons.",
   "sec": 4,
   "why": "Switching off only the faulty part keeps the useful part running, and a manual step keeps the work going. Plan that switch before you need it.",
   "c": [
    "C5"
   ],
   "twin": "m12-3d"
  },
  {
   "id": "m12-3g",
   "lv": 3,
   "bok": "IV.C",
   "q": "A customer asks whether AI read their hardship letter. Front-line staff have no guidance. What should the communication plan provide?",
   "opts": [
    "A standard reply that the company doesn't comment on its internal tools or vendors",
    "A reply that a person reads every letter, since that is how the process is meant to work",
    "An accurate standing answer: AI assists the review, a person decides, and how to request human review",
    "A referral of every such question to the vendor, since DocAssist is the vendor's product"
   ],
   "a": 2,
   "term": "External communication plan",
   "def": "A plan covering audiences, standing disclosures, legal transparency triggers and incident communication for an AI system.",
   "sec": 5,
   "why": "Accuracy is the test. Overstating human review is a misleading statement; deflecting erodes trust and may breach transparency duties."
  },
  {
   "id": "m12-3h",
   "lv": 3,
   "bok": "IV.C",
   "q": "A high-risk AI system used in the EU is producing outputs that the deployer has reason to believe could present a risk. Under EU AI Act Article 26(5), what must the deployer do?",
   "opts": [
    "Keep using the system while the provider investigates, and record the issue in its logs",
    "Retrain the system on its own data to correct the outputs before telling anyone",
    "Notify affected individuals within 72 hours and continue use under closer supervision",
    "Inform the provider or distributor and the market surveillance authority, and suspend use"
   ],
   "a": 3,
   "term": "Deployer duty to suspend",
   "def": "Under EU AI Act Article 26(5), a deployer that has reason to believe use of a high-risk system could present a risk must inform the provider or distributor and the authority, and suspend use.",
   "sec": 4,
   "why": "Article 26(5) pairs notification with suspension. Retraining would be a modification, and 72-hour notice comes from privacy law, not this article.",
   "ds": {
    "review": "2026-12-04",
    "src": "EU AI Act Article 26(5) and (6), AI Act Service Desk text, checked 4 Dec 2026"
   }
  }
 ],
 "buildTitle": "Artifact 3: change-trigger controls",
 "build": [
  {
   "art": "a3",
   "rows": true,
   "minRows": 3,
   "title": "Change-trigger controls for DocAssist and future applications",
   "intro": "Add at least three controls that keep an approval valid as things change. Cover the four change triggers (new AI feature, new MCP/integration, provider or model change, ownership change), plus deactivation if you can. M13 will test these controls in Artifact 4.",
   "cols": [
    "principle",
    "risk",
    "control",
    "owner",
    "ctype",
    "monitoring"
   ],
   "guide": {
    "principle": "The governance principle the control serves, such as \"approval covers the system as assessed\" or \"least privilege.\" It links the control to the M3 principles.",
    "risk": "The risk the control addresses, in one line. Name the change trigger and the layer it affects.",
    "control": "What must happen, stated so it can be tested: who does what, when, and what evidence it leaves.",
    "owner": "The role accountable for the control operating. A control without an owner doesn't operate.",
    "ctype": "Preventive (stops the risk arriving), detective (finds it when it does) or corrective (fixes or contains it). A good set has all three.",
    "monitoring": "How the control's operation is watched, and when it escalates and to whom. This is what M13 will test."
   },
   "prompt": {
    "principle": "Which principle does each DocAssist change-trigger control serve?",
    "risk": "What happened in the M12 scene that this control would have prevented or caught? Which trigger and layer?",
    "control": "What exactly must happen when DocAssist adds a feature, a connector, a model change or an owner change? Who reviews it before it goes live?",
    "owner": "Who owns each control: the AI risk function, the business owner, IT, or third-party risk?",
    "ctype": "Is each control preventive, detective or corrective? Do you have at least one of each?",
    "monitoring": "How will you know each control is working, and what escalates to whom, by when?"
   },
   "example": "Approval covers the system as assessed · New MCP connection widens layer 4 reach and actions without review · New integrations stay disabled for the company until a layer 4 reassessment approves scope, identity and an admin off switch; the change is logged in Artifact 1 and Artifact 6 · AI risk function · Preventive · Monthly check of vendor release notes and admin settings against the inventory; any integration found enabled without review escalates to the business owner and AI risk lead within 2 working days"
  }
 ],
 "criteria": [
  "At least three controls, together covering new AI features, new integrations or MCP connections, provider or model changes, and ownership changes.",
  "Each control is stated so it can be tested: who acts, when, and what evidence it leaves.",
  "The set includes at least one preventive and one detective control, and a corrective control for deactivation.",
  "Every control has a named owner role and a monitoring and escalation expectation with a timeframe.",
  "At least one control gives the company, not the vendor, the means to switch off a feature or connection."
 ],
 "briefPrompt": "Write three or four sentences for leadership on what Part D found about DocAssist: its deployment arrangement and Appendix B scenario, what the vendor has and hasn't disclosed or committed to, and the change-trigger controls that keep the approval valid.",
 "explainPrompt": "Explain to a business owner why an approved tool needs another review when the vendor adds a connector, even though the app and the model are the same.",
 "terms": [
  {
   "t": "Change trigger",
   "d": "A change (new AI feature, new MCP/integration, provider or model change, ownership change) that calls for proportionate reassessment."
  },
  {
   "t": "Periodic re-attestation",
   "d": "The vendor re-confirms its AI disclosure answers in writing at set intervals."
  },
  {
   "t": "Scope minimization",
   "d": "Minimal, low-risk scopes first; elevate only when a privileged operation needs it."
  },
  {
   "t": "Token passthrough",
   "d": "An MCP server forwarding tokens not issued to it; explicitly forbidden."
  },
  {
   "t": "Secondary use",
   "d": "Any use beyond the one that was assessed and approved."
  },
  {
   "t": "Deactivate or localize",
   "d": "Stop the AI fully or in part; or restrict it to a place, group or function."
  },
  {
   "t": "External communication plan",
   "d": "Audiences, standing disclosures, legal transparency triggers and incident communication for an AI system."
  },
  {
   "t": "Article 50 transparency",
   "d": "EU AI Act duties to tell people they are interacting with AI and disclose certain AI content; applies from 2 August 2026."
  }
 ],
 "refs": [
  {
   "t": "IAPP AIGP Body of Knowledge and study guide",
   "u": "https://iapp.org/certify/free-study-guides",
   "note": "Domain IV.C: governing deployment and use"
  },
  {
   "t": "MCP Security Best Practices",
   "u": "https://modelcontextprotocol.io/docs/latest/tutorials/security/security_best_practices",
   "note": "token passthrough and scope minimization"
  },
  {
   "t": "EU AI Act: transparency obligations under Article 50 (European Commission FAQ)",
   "u": "https://digital-strategy.ec.europa.eu/en/faqs/transparency-obligations-under-article-50-ai-act",
   "note": "who must disclose what, and from when"
  },
  {
   "t": "NIST AI Risk Management Framework",
   "u": "https://www.nist.gov/itl/ai-risk-management-framework",
   "note": "MANAGE 2.4, 3.1 and 4.1; GOVERN 1.7"
  }
 ]
};
