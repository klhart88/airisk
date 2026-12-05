/* M13 content. Generated from tools/src/m13.py by tools/gen_unit.py; edit the source, not this file. */
window.UNIT_CONTENT["m13"] = {
 "focus": "Proving controls work: judging control design and operating effectiveness, the sufficiency and reliability of evidence, and what a vendor acquisition does to the evidence you hold.",
 "objectives": [
  "Evaluate control design and operating effectiveness.",
  "Judge whether evidence is sufficient and reliable.",
  "Identify what changes when a vendor is acquired or rebrands."
 ],
 "verified": "Audit references reviewed 4 Dec 2026 against the IIA Global Internal Audit Standards (effective 9 Jan 2025), the NIST AI RMF 1.0 Playbook and ISACA's Audit Practitioner's Guide to Machine Learning (2022).",
 "primer": [
  {
   "h": "Design versus operating effectiveness",
   "body": "\n<p><b>The situation.</b> The approval file for an AI application lists a control: \"Model changes are reviewed by the business owner before use.\" An auditor reads it and asks two separate questions. Would that control, run as written, catch the risk? And did it actually run, every time, all year?</p>\n<p>Those are the two tests every control assessment comes down to.</p>\n<ul>\n<li><b>Design.</b> If the control operates exactly as described, does it address the risk? You test design by reading the procedure, walking one instance through end to end, and asking what it depends on. A control that only reviews changes the vendor chooses to announce is badly designed for silent model changes, however faithfully it is run.</li>\n<li><b>Operating effectiveness.</b> Did the control work consistently, as designed, across the whole period? You test it by taking the full population of events (every model change in the year), selecting a sample, and checking each one for the evidence the control should leave behind: a review record, a date, a decision, an escalation where needed.</li>\n</ul>\n<p><b>Order matters.</b> Design comes first. There is no point sampling a year of records for a control that couldn't have caught the risk anyway: that is a design gap, recorded and remediated before anyone tests operation. A well-designed control that nobody ran is the opposite failure: good on paper, no protection in practice.</p>\n<p>Assurance reports use the same split. A SOC 2 Type 1 report covers whether a service organization's controls are suitably designed at a point in time; a Type 2 report adds whether they operated effectively over a period, typically between three and twelve months. When a vendor offers \"our SOC 2\" as evidence, the type is the first thing to check.</p>\n<p class=\"callout\">Define in Artifact 3, test in Artifact 4. Every control you defined earlier (the monitoring controls from M10, the change-trigger controls from M12) gets a design assessment and an operating-effectiveness result in the evidence register.</p>\n<p>One walkthrough proves that a control exists and is designed sensibly. It does not prove that it operated all year. That needs a sample from a complete population.</p>"
  },
  {
   "h": "Evidence that is relevant, reliable and sufficient",
   "body": "\n<p><b>The situation.</b> Asked for evidence that model changes are reviewed, a business owner forwards three things: a vendor letter saying \"no material changes,\" a screenshot of a monitoring dashboard taken this morning, and an email in which she says she \"always checks.\" None of it would survive an audit.</p>\n<p>The IIA Global Internal Audit Standards (Standard 14.1, effective January 2025) set three tests for the information an auditor relies on:</p>\n<ul>\n<li><b>Relevant:</b> consistent with the objective and within scope. A dashboard screenshot from today is not relevant to whether reviews happened in March.</li>\n<li><b>Reliable:</b> factual and current. The Standard notes that reliability is stronger when information is obtained directly by the auditor or from an independent source, is corroborated, or comes from a system with effective controls.</li>\n<li><b>Sufficient:</b> enough that a prudent, informed person repeating the work would reach the same conclusion.</li>\n</ul>\n<p><b>A rough reliability ladder</b>, strongest first:</p>\n<ol>\n<li>The assessor re-performs the control (for example, independently checks which model version answered a request).</li>\n<li>System-generated records with timestamps: change tickets, review logs, exported monitoring results.</li>\n<li>Independent third-party reports, such as a SOC 2 Type 2, within their scope and period.</li>\n<li>Vendor documents: contracts, sub-processor lists, written attestations.</li>\n<li>Statements from people: \"we always check,\" given verbally or by email.</li>\n</ol>\n<p>Lower rungs are not worthless. A vendor attestation is the right evidence that the vendor <i>committed</i> to something. It is weak evidence that the thing <i>happened</i>. Corroborate it: compare the vendor's change notices against changes you detected yourself.</p>\n<p><b>Completeness is part of sufficiency.</b> A sample is only as good as the population it is drawn from. If the list of model changes came from the vendor, any change the vendor didn't report can't appear in your sample. Ask where the population came from before you test it.</p>"
  },
  {
   "h": "Testing the AI monitoring controls",
   "body": "\n<p><b>The situation.</b> In M10, DocAssist's summaries changed tone overnight with no release note, and the team defined monitoring controls in Artifact 3 to catch it next time. Now the auditor wants to know whether those controls work.</p>\n<p>Typical monitoring controls for a vendor AI application, and how each is tested:</p>\n<ul>\n<li><b>Model and version change detection.</b> The control records which model and version served requests (from API response metadata, the vendor's release notes, or a periodic check) and flags any change. <i>Test:</i> build the population of changes from your own detection log, not the vendor's changelog; confirm every flagged change has a review record; re-perform the check yourself for a few dates.</li>\n<li><b>Output sampling against a baseline.</b> A set of reference documents is run through the application on a schedule and the outputs compared with a baseline (accuracy of extraction, omitted facts, tone). <i>Test:</i> inspect the sampling records for the period, the thresholds, and what happened when a threshold was breached.</li>\n<li><b>Vendor change-notice review.</b> Notices received under the contract are logged and assessed. <i>Test:</i> reconcile the notices against independently detected changes. A change you detected that the vendor never announced is a silent change, and both a control exception and a vendor issue.</li>\n<li><b>Escalation.</b> Breaches are raised as incidents. <i>Test:</i> trace each breach to an incident record and a decision.</li>\n</ul>\n<p>The NIST AI RMF names the expectations behind these controls: MANAGE 3.1 asks that AI risks from third-party resources are regularly monitored and that risk controls are applied and documented; MANAGE 4.1 asks for post-deployment monitoring plans that are actually implemented.</p>\n<p><b>A dashboard is not evidence of a control.</b> A monitoring tool shows that data was collected. The control is someone reviewing it against a threshold and acting on exceptions. Evidence of operation is the review record, not the chart.</p>\n<p>ISACA's <i>Audit Practitioner's Guide to Machine Learning</i> (2022) walks the risk factors an auditor should examine at each stage of a machine learning system, from data governance and engineering to training, evaluation and deployment. For a purchased application most of those stages sit with the vendor, so the deployer's evidence for them arrives second-hand. That is why the deployer's own monitoring at the deployment stage carries so much weight.</p>"
  },
  {
   "h": "Relying on vendor evidence",
   "body": "\n<p><b>The situation.</b> The vendor sends a SOC 2 report and an ISO/IEC 42001 certificate and says, \"That covers your audit.\" The approval committee is tempted to agree.</p>\n<p>Third-party assurance is valuable, but only within its edges. Before relying on it, check:</p>\n<ul>\n<li><b>Type and period.</b> Type 1 or Type 2? Which months? A report whose period ended nine months ago says nothing about this quarter on its own; vendors often supply a <b>bridge letter</b> (a management statement covering the gap), which is a vendor assertion, not assurance.</li>\n<li><b>Scope and system.</b> Does the report describe the DocAssist product, or a different platform of the same company? Does it name the legal entity that now operates the service?</li>\n<li><b>Carve-outs.</b> Many reports exclude subservice organizations, such as a hosting provider or the third-party LLM provider, under the \"carve-out\" method. The report then says nothing about controls at that provider, which is exactly where model changes happen.</li>\n<li><b>Complementary user entity controls.</b> The report assumes customers run certain controls themselves (access reviews, monitoring of outputs). If you don't, you can't fully rely on the vendor's controls.</li>\n<li><b>Certificate scope.</b> An ISO/IEC 42001 certificate shows that an AI management system was certified for a stated scope. Read the scope statement; it may not include the product you are buying, and it is not evidence that a specific control, such as change notification to customers, operated.</li>\n</ul>\n<p>NIST AI RMF GOVERN 6.1 asks for policies and procedures that address risks from third-party entities, and MANAGE 3.2 asks that pre-trained models used in a system are monitored as part of its regular maintenance. When the pre-trained model belongs to a provider the vendor carves out of its report, the deployer's own monitoring and the contract's notification and audit-rights clauses are what remain.</p>\n<p class=\"callout\">Vendor evidence tells you what the vendor committed to and what an auditor saw within a scope and period. Your own records tell you what happened to your use of the product.</p>"
  },
  {
   "h": "When the vendor is acquired or rebrands",
   "body": "\n<p><b>The situation.</b> Halfway through the year, DocAssist's vendor is acquired by a larger software group. The product will be renamed. The approval file still holds the old company's architecture diagram, sub-processor list, SOC 2 report and signed change-notification clause.</p>\n<p>An ownership change doesn't change the product overnight, but it makes the evidence you hold <b>no longer reliable</b> as a description of today. Reliability means factual and current, and nobody can yet say which of these documents is still current:</p>\n<ul>\n<li><b>Model supply chain.</b> Acquirers often consolidate onto their own preferred model provider or hosting. The model behind DocAssist could change, and with it the Appendix B scenario.</li>\n<li><b>Sub-processors and data flows.</b> New parent-company services may join the processing chain.</li>\n<li><b>Assurance.</b> The SOC 2 report describes the old entity's systems and controls. The acquirer may run different ones, or bring the product into its own report later.</li>\n<li><b>Contract.</b> Check whether the agreement, including change notification, data-use and audit-rights clauses, transfers to the acquirer, and whether a change-of-control clause gives the company rights to reassess or exit.</li>\n<li><b>People and contacts.</b> The control owners and support contacts named in your records may have left.</li>\n<li><b>Names.</b> A rebrand changes product names, domains and endpoints. Inventories, monitoring rules and network allow-lists keyed to the old name can quietly stop matching.</li>\n</ul>\n<p><b>Treat it as a reassessment trigger</b> (concern C6), not a footnote. In practice: mark pre-acquisition evidence as stale in Artifact 4; re-ask Appendix A questions 1 to 7 of the acquiring entity, because the application processes sensitive data; request a current sub-processor list and written confirmation of the model provider and version; confirm the contract terms survive; and set the Artifact 6 \"last verified\" date only when a new attestation arrives.</p>\n<p>The research pattern behind this program (Appendix C) shows why: a vendor described its AI as proprietary, a customer case study pointed to an undisclosed third-party model, and the vendor was mid-acquisition, so its own documentation could not settle the question.</p>"
  }
 ],
 "scene": {
  "title": "Show me the reviews",
  "product": "DocAssist",
  "idle": "DocAssist · now \"Halvern Intake\"",
  "intro": "DocAssist has been live in claims operations for eight months. Its vendor was acquired in the summer by Halvern Group and is rebranding. Internal audit is reviewing AI applications, and the auditor has one request for this one.",
  "cast": [
   {
    "id": "ines",
    "name": "Ines",
    "role": "Internal audit senior",
    "tone": "c1"
   },
   {
    "id": "dana",
    "name": "Dana",
    "role": "Claims operations manager",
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
    "who": "ines",
    "say": "Your control framework says model changes are reviewed before the business relies on them. I need evidence that happened this year."
   },
   {
    "who": "dana",
    "say": "Easy. The vendor sends us a letter every quarter. Here's the last one.",
    "action": {
     "aid": "letter",
     "label": "Open the vendor's quarterly letter",
     "note": true,
     "a": "Letterhead: DocAssist Inc. Dated 30 June. \"We confirm no material changes were made to the DocAssist AI engine this quarter.\" Signed by the former VP Product. No model or version named."
    },
    "note": [
     "rows:a4"
    ]
   },
   {
    "cap": "The letter predates the acquisition, names no model, and was signed by someone who has since left.",
    "note": [
     "rows:a4"
    ]
   },
   {
    "who": "ines",
    "say": "What happened after June? And how would you know about a change the vendor didn't put in a letter?"
   },
   {
    "who": "you",
    "say": "Let's ask the product itself.",
    "action": {
     "aid": "ask",
     "label": "Ask the app which model wrote a summary",
     "q": "Which model generated the summary for claim letter 4471 (12 October)?",
     "a": "This summary was generated by Halvern Intelligence Engine v2.1. Learn more at halvern.example/ai."
    },
    "note": [
     "rows:a4"
    ]
   },
   {
    "who": "dana",
    "say": "Halvern Intelligence Engine? Our file says the vendor's own proprietary engine, version 1."
   },
   {
    "who": "you",
    "think": "The name changed, the version changed, and maybe the model underneath. The M10 monitoring controls should have caught this. Did they run, and on what list of changes?"
   },
   {
    "pause": true,
    "prompt": "What would you ask here?",
    "options": [
     {
      "lv": 1,
      "q": "Can you send Ines the vendor's latest attestation that model changes are reviewed?",
      "note": "Asks for a document from the vendor.",
      "outcome": "Your L1 question produced a document, but not evidence. A vendor letter from a company that no longer exists in that form shows a promise, not that your reviews happened, and the October version change stayed unexplained.",
      "branch": [
       {
        "who": "dana",
        "say": "I'll ask the account manager. The new team says they're still sorting out paperwork."
       },
       {
        "who": "ines",
        "say": "A vendor statement tells me what they say they did. Your control says your team reviews changes. Where are your records?",
        "note": [
         "rows:a4"
        ]
       },
       {
        "cap": "Two weeks later the audit report lands.",
        "action": {
         "aid": "finding",
         "label": "Show the audit finding",
         "note": true,
         "a": "Finding (high): No evidence that the model-change review control operated in the period. Reliance placed solely on vendor attestations from the pre-acquisition entity. A model version change on or before 12 October was not detected, reviewed or escalated."
        },
        "note": [
         "rows:a4"
        ]
       },
       {
        "who": "dana",
        "say": "So the control existed on paper and nobody can show it worked."
       }
      ]
     },
     {
      "lv": 2,
      "q": "Can we pull our own review records for every model change in the vendor's changelog this year?",
      "note": "Uses the company's own records, but the vendor's list of changes.",
      "outcome": "Your L2 question moved to stronger evidence: your own timestamped review records. But the population came from the vendor's changelog, so a change the vendor never announced could not appear in it, and the acquisition wasn't treated as a reason to distrust the old documents.",
      "branch": [
       {
        "who": "dana",
        "say": "Here: three changelog entries this year, and a review ticket for each one.",
        "note": [
         "rows:a4"
        ]
       },
       {
        "who": "ines",
        "say": "Good, those are real records. But where's the October change to version 2.1? It isn't in the changelog."
       },
       {
        "cap": "The sample was clean because the list it came from was incomplete.",
        "action": {
         "aid": "gap",
         "label": "Compare the changelog with the detection log",
         "note": true,
         "a": "Vendor changelog: 3 entries (Feb, Apr, Jun). Our version-detection log: 5 changes (Feb, Apr, Jun, Sep, Oct). Sep and Oct: no vendor notice, no review ticket."
        },
        "note": [
         "rows:a4"
        ]
       },
       {
        "who": "you",
        "say": "Two silent changes after the acquisition. The control looked effective only because we tested the vendor's list."
       }
      ]
     },
     {
      "lv": 3,
      "q": "Where does our list of model changes come from, independent of the vendor, and do our review records cover every change on it, including everything since the acquisition, when the old vendor documents stopped being reliable?",
      "note": "Tests population completeness, operating effectiveness and the acquisition trigger together.",
      "outcome": "Your L3 question tested the control properly: an independent population, review records for each change, and the acquisition treated as a reassessment trigger. It surfaced two silent changes, a control exception and a stale evidence file, each recorded in Artifact 4 with a remediation.",
      "branch": [
       {
        "who": "dana",
        "say": "Our version check logs the model ID from every API response. Five changes this year. Three were reviewed; the September and October ones weren't.",
        "note": [
         "rows:a4"
        ]
       },
       {
        "who": "ines",
        "say": "So the detection works but the review step failed twice, both after the acquisition. That's an operating exception.",
        "note": [
         "rows:a4"
        ]
       },
       {
        "who": "you",
        "say": "And everything in the file from before July describes the old company. I'll mark it stale, re-send Appendix A questions 1 to 7 to Halvern, and ask for the current provider, version and sub-processor list in writing.",
        "note": [
         "rows:a4"
        ]
       },
       {
        "cap": "The evidence register now shows the control's design as adequate, its operation as ineffective for two of five changes, and a reassessment opened for the acquisition.",
        "note": [
         "rows:a4"
        ]
       }
      ]
     }
    ]
   },
   {
    "end": true,
    "takeaway": "Evidence that a control worked comes from your own complete records, not a vendor's letter. Build the population independently, test every change against it, and treat an acquisition as the moment your old evidence stops being reliable.",
    "terms": [
     "Operating effectiveness",
     "Population completeness",
     "Evidence reliability",
     "Ownership change as reassessment trigger"
    ],
    "sec": 1
   }
  ]
 },
 "keyQs": [
  {
   "lv": 1,
   "who": "owner",
   "when": "An auditor asks for evidence a control works",
   "q": "What record does this control leave each time it runs, and where is it kept?"
  },
  {
   "lv": 1,
   "who": "vendor",
   "when": "A vendor offers \"our SOC 2\" as evidence",
   "q": "Is it Type 1 or Type 2, which period does it cover, and does it include the product we use?"
  },
  {
   "lv": 1,
   "who": "vendor",
   "when": "The vendor announces it has been acquired",
   "q": "Which entity now operates the service, and who are our new contacts for model and data questions?"
  },
  {
   "lv": 2,
   "who": "owner",
   "when": "Review records look complete",
   "q": "Where did the list of changes come from: our own detection, or the vendor's changelog?"
  },
  {
   "lv": 2,
   "who": "vendor",
   "when": "The SOC 2 report excludes some providers",
   "q": "Which subservice organizations are carved out, and is the LLM provider one of them?"
  },
  {
   "lv": 2,
   "who": "owner",
   "when": "A monitoring dashboard is shown as evidence",
   "q": "Who reviewed these results against thresholds, when, and what happened to the exceptions?"
  },
  {
   "lv": 3,
   "who": "vendor",
   "when": "After an acquisition, the documentation looks dated",
   "q": "Can the acquiring entity confirm in writing the current model provider and version, sub-processors, and that our change-notification and audit-rights terms still apply?"
  },
  {
   "lv": 3,
   "who": "owner",
   "when": "Testing finds a change with no review",
   "q": "Was this a silent change, and has it gone through the incident process and been reviewed for its effect on outputs already used?"
  },
  {
   "lv": 3,
   "who": "leadership",
   "when": "Leadership asks if the AI controls are \"working\"",
   "q": "The design is sound, but the review step failed twice after the vendor's acquisition. Here is the remediation and when we'll retest."
  }
 ],
 "quiz": [
  {
   "id": "m13-1a",
   "lv": 1,
   "bok": "III.C",
   "q": "In a control assessment, what does a test of design ask?",
   "opts": [
    "Whether the control, if operated as described, would address the risk",
    "Whether the control operated every time it should have during the period",
    "Whether the control's owner has been trained and has signed the procedure",
    "Whether the control costs less to run than the loss it is meant to prevent"
   ],
   "a": 0,
   "term": "Control design",
   "def": "Whether a control, operated as described, would address the risk it is meant to address.",
   "sec": 0,
   "why": "Design asks whether the control could work. Whether it did work, every time, across the period, is the separate test of operating effectiveness."
  },
  {
   "id": "m13-1b",
   "lv": 1,
   "bok": "III.C",
   "q": "Before checking whether a safety check was actually done all year, an auditor first asks: \"If people do this check exactly as written, would it catch the problem?\" What is that first question testing?",
   "opts": [
    "The control's design",
    "The control's operation",
    "The control's cost",
    "The control's owner"
   ],
   "a": 0,
   "term": "Control design",
   "def": "Whether a control, operated as described, would address the risk it is meant to address.",
   "sec": 0,
   "why": "Asking whether the check would work if done as written tests its design. Whether it was actually done all year tests its operation.",
   "twin": "m13-1a"
  },
  {
   "id": "m13-1c",
   "lv": 1,
   "bok": "III.C",
   "q": "What does operating effectiveness mean?",
   "opts": [
    "The control is written down in a procedure that its owner has formally approved",
    "The control worked consistently, as designed, throughout the period under review",
    "The control would address the risk if it were carried out as it is described",
    "The control runs automatically, without needing a person to take any action"
   ],
   "a": 1,
   "term": "Operating effectiveness",
   "def": "Whether a control worked consistently, as designed, across the whole period under review.",
   "sec": 0,
   "why": "Operating effectiveness is about consistent operation over time, shown by sampling records from the period. A documented or well-designed control may still not have operated.",
   "c": [
    "C5"
   ]
  },
  {
   "id": "m13-1d",
   "lv": 1,
   "bok": "IV.C",
   "q": "Under the IIA Global Internal Audit Standards, what makes information reliable?",
   "opts": [
    "It is supplied in writing and signed by a senior manager of the organization that owns the control",
    "It is factual and current, and stronger when obtained directly, independently or with corroboration",
    "It is consistent with the engagement objectives and falls within the scope of the review being done",
    "It is enough for a prudent, informed person to repeat the work and reach the same conclusion"
   ],
   "a": 1,
   "term": "Evidence reliability",
   "def": "Information that is factual and current; stronger when obtained directly or independently, corroborated, or produced by a well-controlled system.",
   "sec": 1,
   "why": "That is Standard 14.1's definition of reliable. Consistency with objectives is relevance, and enough to repeat the work is sufficiency.",
   "ds": {
    "review": "2026-12-04",
    "src": "IIA Global Internal Audit Standards (published 9 Jan 2024, effective 9 Jan 2025), Standard 14.1, checked 4 Dec 2026"
   }
  },
  {
   "id": "m13-1e",
   "lv": 1,
   "bok": "IV.C",
   "q": "Which kind of proof is usually more trustworthy?",
   "opts": [
    "An email from the person who runs the check, saying they always do it carefully",
    "A slide from a meeting last year that describes how the check is meant to work",
    "A record you pulled from the system yourself and checked against a second source",
    "A note from the supplier saying everything has been fine since they last wrote"
   ],
   "a": 2,
   "term": "Evidence reliability",
   "def": "Information that is factual and current; stronger when obtained directly or independently, corroborated, or produced by a well-controlled system.",
   "sec": 1,
   "why": "Evidence you obtain directly and corroborate is the strongest. Statements from the people involved, old descriptions and supplier assurances are weaker on their own.",
   "twin": "m13-1d"
  },
  {
   "id": "m13-1f",
   "lv": 1,
   "bok": "IV.C",
   "q": "What does a SOC 2 Type 2 report cover that a Type 1 report does not?",
   "opts": [
    "Whether the vendor complies with every AI law in each country where it sells the product",
    "Whether the vendor's model providers have been certified against ISO/IEC 42001 as well",
    "Whether the customer's own complementary controls are working as the report assumes",
    "Whether the controls operated effectively over a period, not only their design at one date"
   ],
   "a": 3,
   "term": "SOC 2 Type 1 vs Type 2",
   "def": "Type 1 reports on control design at a point in time; Type 2 adds operating effectiveness over a period.",
   "sec": 3,
   "why": "Type 2 adds operating effectiveness over a period. Neither type covers legal compliance, and neither tests the customer's own controls.",
   "c": [
    "C4"
   ]
  },
  {
   "id": "m13-1g",
   "lv": 1,
   "bok": "IV.C",
   "q": "In an assurance report, what does it mean when a subservice organization is \"carved out\"?",
   "opts": [
    "Its controls are excluded from the report's scope, so the report says nothing about them",
    "Its controls were tested by a second auditor and the results were added to the report",
    "Its contract with the vendor has ended and it no longer processes any customer data",
    "Its services are covered in full, but only for the months after it joined the vendor"
   ],
   "a": 0,
   "term": "Carve-out (subservice organization)",
   "def": "An assurance report method that excludes a subservice organization's controls from scope.",
   "sec": 3,
   "why": "A carve-out leaves that provider's controls untested in the report. If the carved-out provider is the LLM provider, the report says nothing about model changes there.",
   "c": [
    "C4"
   ]
  },
  {
   "id": "m13-1h",
   "lv": 1,
   "bok": "IV.C",
   "q": "Which of these is an example of a reassessment trigger for an approved AI application?",
   "opts": [
    "The business owner's team grows by three people using the same features",
    "The vendor is acquired by another company and begins rebranding the product",
    "The vendor publishes its usual quarterly newsletter with customer stories",
    "The application's renewal invoice arrives at the same price as last year"
   ],
   "a": 1,
   "term": "Reassessment trigger",
   "def": "A change, such as a vendor acquisition or a new provider, that requires an existing approval to be reviewed again.",
   "sec": 4,
   "why": "An ownership change can alter the model supply chain, sub-processors, controls and contract terms, so the approval must be revisited. The others change nothing material.",
   "c": [
    "C6"
   ]
  },
  {
   "id": "m13-2a",
   "lv": 2,
   "bok": "III.C",
   "q": "Why is the vendor's changelog a poor population for testing whether model changes were reviewed?",
   "opts": [
    "Changelogs are written for marketing purposes and are not admissible as audit evidence",
    "The vendor's changelog usually lists far too many changes to sample in a reasonable time",
    "A change the vendor never announced can't appear in it, so silent changes escape the sample",
    "Changelogs record changes after they happen, while reviews must take place beforehand"
   ],
   "a": 2,
   "term": "Population completeness",
   "def": "Whether the full set of events a sample is drawn from is complete and independently sourced.",
   "sec": 1,
   "why": "A sample can only find what is in its population. Build it from your own detection log so silent changes, the very risk the control addresses, are included.",
   "c": [
    "C5"
   ]
  },
  {
   "id": "m13-2b",
   "lv": 2,
   "bok": "III.C",
   "q": "You want to check that every delivery to your warehouse was inspected. Why not just use the supplier's list of deliveries?",
   "opts": [
    "The supplier's list is always longer than your own warehouse log",
    "Any delivery the supplier left off their list would never be checked",
    "Supplier lists are confidential and can't be shared with auditors",
    "The supplier's list doesn't say who inspected each delivery"
   ],
   "a": 1,
   "term": "Population completeness",
   "def": "Whether the full set of events a sample is drawn from is complete and independently sourced.",
   "sec": 1,
   "why": "If the list comes from the party you are checking, its gaps become your gaps. Use your own record of what arrived.",
   "c": [
    "C5"
   ],
   "twin": "m13-2a"
  },
  {
   "id": "m13-2c",
   "lv": 2,
   "bok": "III.C",
   "q": "A walkthrough of one model change shows the review step works end to end. Why isn't that enough to conclude the control is operating effectively?",
   "opts": [
    "One instance shows the control is designed and in place, not that it ran consistently all period",
    "Walkthroughs are only accepted as evidence when the vendor's auditor performs them on site",
    "A walkthrough checks the vendor's controls, while operating effectiveness checks your own",
    "One instance is enough, provided it was the most recent change before the audit started"
   ],
   "a": 0,
   "term": "Walkthrough",
   "def": "Following one instance of a control end to end to confirm its design and that it is in place.",
   "sec": 0,
   "why": "A walkthrough supports the design assessment. Operating effectiveness needs a sample across the period from a complete population."
  },
  {
   "id": "m13-2d",
   "lv": 2,
   "bok": "IV.C",
   "q": "Which is the most reliable evidence that DocAssist model changes were reviewed during the year?",
   "opts": [
    "Timestamped review tickets linked to each change in your own version-detection log",
    "A signed vendor letter confirming that no material changes were made this year",
    "An email from the business owner confirming she checks every change personally",
    "A screenshot of the monitoring dashboard taken on the morning of the audit"
   ],
   "a": 0,
   "term": "Evidence reliability",
   "def": "Information that is factual and current; stronger when obtained directly or independently, corroborated, or produced by a well-controlled system.",
   "sec": 1,
   "why": "System records tied to an independent population show the control operated. The letter is a vendor assertion, the email a statement, and the screenshot covers one day only.",
   "c": [
    "C5"
   ]
  },
  {
   "id": "m13-2e",
   "lv": 2,
   "bok": "IV.C",
   "q": "A manager says the team checks every customer refund. Which proof would convince you most?",
   "opts": [
    "A short note from the manager saying the checks are always done",
    "A training slide explaining how refund checks should be carried out",
    "A photo of the checklist pinned up on the team's office wall",
    "The refund system's log of each refund with the checker's name and date"
   ],
   "a": 3,
   "term": "Evidence reliability",
   "def": "Information that is factual and current; stronger when obtained directly or independently, corroborated, or produced by a well-controlled system.",
   "sec": 1,
   "why": "A system log of each check, with who and when, shows the check happened. A note, a slide or a poster shows only that it was meant to.",
   "twin": "m13-2d"
  },
  {
   "id": "m13-2f",
   "lv": 2,
   "bok": "IV.C",
   "q": "Why does a vendor's acquisition make its existing documentation unreliable for an AI assessment?",
   "opts": [
    "Documentation from an acquired company is legally void once the acquisition completes and must be destroyed",
    "The acquirer's auditors will reissue every document within the first month, so the old copies are duplicates",
    "Acquisitions always involve switching to a new foundation model, so the documents are certainly wrong",
    "The new owner may change providers, sub-processors, controls and contacts while the documents still describe the old company"
   ],
   "a": 3,
   "term": "Ownership change as reassessment trigger",
   "def": "A vendor acquisition or rebrand that makes prior evidence stale and requires the approval to be reviewed.",
   "sec": 4,
   "why": "Reliable means factual and current. After an acquisition nobody can yet say which documents still describe the service. That doesn't make them void, and a model switch is possible, not certain.",
   "c": [
    "C4",
    "C6"
   ]
  },
  {
   "id": "m13-2g",
   "lv": 2,
   "bok": "IV.C",
   "q": "A vendor's SOC 2 report lists complementary user entity controls. Why do they matter to the customer?",
   "opts": [
    "They list the vendor's controls that the auditor chose not to test because the customer already does",
    "They are optional recommendations that only apply to customers in regulated industries",
    "They replace the vendor's own controls once the customer has signed the master agreement",
    "The report assumes the customer runs those controls; if it doesn't, reliance on the vendor's controls is weaker"
   ],
   "a": 3,
   "term": "Complementary user entity controls",
   "def": "Controls a service organization's report assumes its customers operate for its own controls to be effective.",
   "sec": 3,
   "why": "The vendor's control objectives depend partly on the customer. If the customer isn't monitoring outputs or reviewing access as assumed, the report's assurance has a hole."
  },
  {
   "id": "m13-2h",
   "lv": 2,
   "bok": "III.C",
   "q": "A monitoring tool records DocAssist's output quality every week. Why isn't the tool itself evidence that the monitoring control operated?",
   "opts": [
    "Monitoring tools are supplied by vendors, so their records can never be relied on in an audit",
    "The control is someone reviewing results against thresholds and acting on exceptions; the tool only collects data",
    "The tool measures quality, while the control is meant to measure the model's cost per request",
    "Weekly checks are too infrequent to count as monitoring under the NIST AI RMF"
   ],
   "a": 1,
   "term": "Monitoring evidence",
   "def": "Records showing monitoring results were reviewed against thresholds and exceptions escalated, not just collected.",
   "sec": 2,
   "why": "Evidence of operation is the review record and the escalation, not the chart. A dashboard nobody reads detects nothing.",
   "c": [
    "C5"
   ]
  },
  {
   "id": "m13-3a",
   "lv": 3,
   "bok": "IV.C",
   "q": "DocAssist's vendor has been acquired. The file holds its pre-acquisition SOC 2 report, sub-processor list and signed change-notification clause. What is the best next step?",
   "opts": [
    "Treat it as a reassessment trigger: mark that evidence stale and request current written attestations from the acquiring entity",
    "Rely on the existing evidence until the current SOC 2 report expires, then request a new one from the acquirer",
    "Suspend DocAssist immediately and reject the application until the rebranding has been fully completed",
    "Ask the business owner to confirm that nothing has changed and record her confirmation in the file"
   ],
   "a": 0,
   "term": "Ownership change as reassessment trigger",
   "def": "A vendor acquisition or rebrand that makes prior evidence stale and requires the approval to be reviewed.",
   "sec": 4,
   "why": "An acquisition is a reassessment trigger. Waiting for the report to expire leaves stale evidence in place, suspension is premature without a finding, and the owner can't vouch for the acquirer.",
   "c": [
    "C4",
    "C6"
   ]
  },
  {
   "id": "m13-3b",
   "lv": 3,
   "bok": "IV.C",
   "q": "The company that makes a tool you rely on has just been bought by a bigger firm. Your safety paperwork came from the old company. What do you do first?",
   "opts": [
    "Ask the new owner to confirm in writing what has changed and treat the old paperwork as out of date",
    "Keep using the old paperwork, since the tool itself looks the same as before",
    "Stop using the tool at once and look for a replacement from another company",
    "Wait for the new owner to contact you if anything important ever changes"
   ],
   "a": 0,
   "term": "Ownership change as reassessment trigger",
   "def": "A vendor acquisition or rebrand that makes prior evidence stale and requires the approval to be reviewed.",
   "sec": 4,
   "why": "A change of owner means the old paperwork may no longer describe the tool. Get fresh written confirmation before relying on it.",
   "c": [
    "C6"
   ],
   "twin": "m13-3a"
  },
  {
   "id": "m13-3c",
   "lv": 3,
   "bok": "III.C",
   "q": "Testing the M10 change-detection control, you find a model version change in October in your own detection log, with no review ticket and no vendor notice. How should it be recorded and handled?",
   "opts": [
    "As a design deficiency in the detection control, since the change was missed and should be redesigned",
    "As an operating exception and a possible silent change: log the gap, escalate it as an incident, and assess its effect on outputs",
    "As a minor documentation gap, since the detection log shows the control is working as intended",
    "As the vendor's issue only, since the contract makes the vendor responsible for announcing changes"
   ],
   "a": 1,
   "term": "Silent model change",
   "def": "A change to the model or provider behind an application made without notice to customers.",
   "sec": 2,
   "why": "Detection worked; the review didn't, so this is an operating exception, not a design flaw. An unannounced change is also a vendor issue, but your control still failed and needs remediation.",
   "c": [
    "C5"
   ]
  },
  {
   "id": "m13-3d",
   "lv": 3,
   "bok": "IV.C",
   "q": "An auditor asks for evidence that DocAssist output sampling ran all year. The owner offers a dashboard screenshot taken today. What do you provide instead?",
   "opts": [
    "Exported sampling records for the period, with thresholds, reviewer and date, and the escalations raised",
    "A written statement from the owner confirming that sampling ran every week without exception",
    "The vendor's latest SOC 2 report, since it covers monitoring of the DocAssist service",
    "Today's screenshot, along with screenshots taken on each of the next four weeks"
   ],
   "a": 0,
   "term": "Monitoring evidence",
   "def": "Records showing monitoring results were reviewed against thresholds and exceptions escalated, not just collected.",
   "sec": 2,
   "why": "The question is about the whole period, so the evidence must cover it. A statement is weak, the vendor report doesn't cover your sampling, and future screenshots don't show the past.",
   "c": [
    "C5"
   ]
  },
  {
   "id": "m13-3e",
   "lv": 3,
   "bok": "IV.C",
   "q": "You're asked to show that the weekly fire-door checks happened all year. A colleague offers a photo of the door taken today. What do you hand over instead?",
   "opts": [
    "A note from the colleague saying the checks always happen",
    "Today's photo, plus a promise to take one each week from now on",
    "The door supplier's leaflet explaining how the doors are tested",
    "The weekly check log for the year, showing who checked and when"
   ],
   "a": 3,
   "term": "Monitoring evidence",
   "def": "Records showing monitoring results were reviewed against thresholds and exceptions escalated, not just collected.",
   "sec": 2,
   "why": "Only a record covering the whole year answers a question about the whole year.",
   "twin": "m13-3d"
  },
  {
   "id": "m13-3f",
   "lv": 3,
   "bok": "IV.C",
   "q": "As evidence that model changes are controlled, the vendor sends an ISO/IEC 42001 certificate. What is the best next step?",
   "opts": [
    "Accept it as complete evidence, since certification requires the vendor to control all of its model changes",
    "Reject it, since ISO/IEC 42001 is a voluntary standard and certificates carry no weight in an audit",
    "Check the certificate's scope and entity cover DocAssist today, and still request control-specific evidence for change notification",
    "Ask the certification body to send its full audit working papers on the vendor's AI system"
   ],
   "a": 2,
   "term": "Certificate scope",
   "def": "The stated boundary of a management-system certification: which products, sites and entities it covers.",
   "sec": 3,
   "why": "A certificate shows a management system was certified for a stated scope. It may not cover this product or the post-acquisition entity, and it doesn't show that notification to customers operated.",
   "c": [
    "C4"
   ]
  },
  {
   "id": "m13-3g",
   "lv": 3,
   "bok": "III.C",
   "q": "A control reads: \"The vendor notifies us of model changes; the business owner reviews each notice.\" What is the main design weakness?",
   "opts": [
    "It lacks a named reviewer, so the business owner should be replaced by a committee of three",
    "It runs too often, so the review should move from every notice to a quarterly batch",
    "It has no weakness, provided the contract obliges the vendor to send notices on time",
    "It depends entirely on vendor notices, so a silent change is never reviewed; add independent version detection"
   ],
   "a": 3,
   "term": "Control design",
   "def": "Whether a control, operated as described, would address the risk it is meant to address.",
   "sec": 0,
   "why": "The risk is silent change, and this design can't detect one. A contract clause doesn't help when the vendor fails to notify. Independent detection fixes the design.",
   "c": [
    "C5"
   ]
  },
  {
   "id": "m13-3h",
   "lv": 3,
   "bok": "IV.C",
   "q": "After the rebrand, DocAssist's Artifact 6 entry still shows \"last verified\" as a date before the acquisition. Until the acquirer re-attests, what should the entry show?",
   "opts": [
    "Today's date as last verified, since the application is still running normally in production",
    "The acquirer's name as the new provider, since parent companies usually share one model stack",
    "Nothing new until the annual inventory review, when all of the entries are refreshed together",
    "That it is unverified since the acquisition, with the reassessment trigger and the open attestation request noted"
   ],
   "a": 3,
   "term": "Last verified (inventory)",
   "def": "The date of the last vendor attestation supporting an Artifact 6 entry.",
   "sec": 4,
   "why": "Last verified reflects evidence, not uptime. Guessing the provider would put an unverified fact in the inventory, and waiting for the annual cycle hides a known trigger.",
   "c": [
    "C6",
    "C9"
   ]
  }
 ],
 "buildTitle": "Artifact 4: evidence register for model-change and monitoring controls",
 "build": [
  {
   "art": "a4",
   "rows": true,
   "minRows": 3,
   "cols": [
    "control",
    "ev_requested",
    "ev_received",
    "reliability",
    "testing",
    "design",
    "operating",
    "gaps",
    "remediation"
   ],
   "title": "Evidence register: test the controls you defined",
   "intro": "Add at least three rows. Include the model-change review control from the scene and at least two of the monitoring controls you defined in Artifact 3 in M10 (for example, version detection, output sampling against a baseline, vendor change-notice review). Record what the acquisition did to your evidence.",
   "guide": {
    "control": "The control objective and activity, copied from Artifact 3. Testing starts from what the control says it does.",
    "ev_requested": "What you asked for to show the control is designed and operated. Ask for records from the period, not descriptions.",
    "ev_received": "What actually arrived, with its source and date. The gap between requested and received is often the first finding.",
    "reliability": "How far you can trust it: your own system records and re-performance are strongest; vendor letters and personal statements weakest. Note anything made stale by the acquisition.",
    "testing": "What you did: walkthrough, inspection, sample size and population source, re-performance, reconciliation.",
    "design": "Would the control, run as written, address the risk? Leadership cares because a design gap means no amount of diligence would have caught the problem.",
    "operating": "Did it run consistently over the period? State the result with numbers (for example, 3 of 5 changes reviewed).",
    "gaps": "Each design or operating gap, stated plainly, with the risk it leaves open.",
    "remediation": "What to fix, who owns it and by when, and when you will retest."
   },
   "prompt": {
    "control": "Which Artifact 3 control are you testing? For the scene, quote the model-change review control as written.",
    "ev_requested": "What evidence would show every DocAssist model change this year was detected and reviewed?",
    "ev_received": "What did you get: the vendor's June letter, your version-detection log, review tickets? Who produced each, and when?",
    "reliability": "Which items came from your own systems, which from the vendor, and which predate the acquisition and are now stale?",
    "testing": "Where did your population of changes come from, and how did you check it was complete? What did you sample or re-perform?",
    "design": "Does the control depend on the vendor telling you about changes? If so, can it ever catch a silent change?",
    "operating": "How many changes in the population had a timely review record? What about changes after the acquisition?",
    "gaps": "What do the September and October changes tell you about the review step, and about the evidence file?",
    "remediation": "What fixes the gap: a review step triggered by your own detection, Appendix A re-sent to the acquirer, a refreshed contract clause? Who owns each?"
   },
   "example": "Control: model-change review (Artifact 3, M10). Requested: population of model changes this year and a review record for each. Received: vendor letter dated 30 June (pre-acquisition); our version-detection log (5 changes); review tickets for 3. Reliability: detection log and tickets high (system-generated); vendor letter low and stale. Testing: population from our own log; inspected all 5; re-performed the version check for 3 dates. Design: adequate, since detection is independent of the vendor. Operating: ineffective, 3 of 5 reviewed; both misses after the acquisition. Gap: silent changes in Sep and Oct unreviewed. Remediation: auto-open a review ticket on each detected change (owner: claims operations manager, by 31 Jan); re-send Appendix A Q1 to Q7 to the acquirer; retest in Q2."
  }
 ],
 "criteria": [
  "At least three controls are tested, including the model-change review control and at least two monitoring controls defined in Artifact 3 in M10.",
  "Each row separates design from operating effectiveness and gives an operating result with numbers where a sample was tested.",
  "The source of each population is stated, and at least one row uses a population built independently of the vendor.",
  "Evidence reliability is rated for each item, and evidence that predates the vendor's acquisition is marked stale.",
  "Every gap has a remediation with an owner, a date and a retest point, and the acquisition is recorded as a reassessment trigger."
 ],
 "explainPrompt": "Explain to a business owner why a signed vendor letter is not enough to show that model changes were reviewed, and what evidence would be.",
 "terms": [
  {
   "t": "Control design",
   "d": "Whether a control, operated as described, would address the risk."
  },
  {
   "t": "Operating effectiveness",
   "d": "Whether a control worked consistently, as designed, across the period."
  },
  {
   "t": "Evidence reliability",
   "d": "Factual and current; stronger when obtained directly, independently or with corroboration."
  },
  {
   "t": "Sufficient evidence",
   "d": "Enough that a prudent, informed person repeating the work would reach the same conclusion."
  },
  {
   "t": "Population completeness",
   "d": "Whether the set a sample is drawn from is complete and independently sourced."
  },
  {
   "t": "SOC 2 Type 1 vs Type 2",
   "d": "Type 1 covers design at a date; Type 2 adds operating effectiveness over a period."
  },
  {
   "t": "Carve-out",
   "d": "An assurance report method that excludes a subservice organization's controls from scope."
  },
  {
   "t": "Complementary user entity controls",
   "d": "Controls a vendor's report assumes the customer runs."
  },
  {
   "t": "Ownership change as reassessment trigger",
   "d": "A vendor acquisition or rebrand that makes prior evidence stale and reopens the approval."
  }
 ],
 "refs": [
  {
   "t": "ISACA, Audit Practitioner's Guide to Machine Learning, Part 1: Technology",
   "u": "https://www.isaca.org/resources/white-papers/audit-practitioners-guide-to-machine-learning-part-1-technology",
   "note": "risk factors at each stage of an ML system (complimentary download)"
  },
  {
   "t": "ISACA, Audit Practitioner's Guide to Machine Learning, Part 2: Compliance Risk",
   "u": "https://www.isaca.org/resources/white-papers/audit-practitioners-guide-to-machine-learning-part-2-compliance-risk",
   "note": "compliance risk across the ML life cycle"
  },
  {
   "t": "ISACA IT audit resources",
   "u": "https://www.isaca.org/resources/it-audit",
   "note": "audit programs and frameworks"
  },
  {
   "t": "IIA Global Internal Audit Standards",
   "u": "https://www.theiia.org/en/standards/2024-standards/global-internal-audit-standards/",
   "note": "Standard 14.1, gathering relevant, reliable and sufficient information"
  }
 ]
};
