/* M14B content. Generated from tools/src/m14b.py by tools/gen_unit.py; edit the source, not this file. */
window.UNIT_CONTENT["m14b"] = {
 "focus": "Presenting the assessment to decision-makers: a report that leads with the decision, names what matters in plain words, and is ready for the questions that follow.",
 "objectives": [
  "Turn the five leadership briefs into Artifact 5.",
  "Write a one-page executive summary that states the decision, the material exposures, the recommendation and the residual risk in plain language.",
  "Anticipate leadership's follow-up questions and prepare answers."
 ],
 "verified": "MANAGE 2.4 reference reviewed 4 Dec 2026 against the NIST AI RMF 1.0 Playbook; AI RMF 1.0 is under revision.",
 "primer": [
  {
   "h": "Lead with the decision",
   "body": "\n<p><b>The situation.</b> A Risk director has ten minutes between meetings and one question: \"So, do we approve it?\" You have months of work behind the answer. The director needs about four sentences of it.</p>\n<p>There are three common ways to answer, and only one of them works:</p>\n<ul>\n<li><b>Recite the findings.</b> \"We found an undisclosed model, a provider outside our platform, a new connector and an acquisition.\" Every word is true, and the director still has no answer. You have handed over the synthesis, which was your job.</li>\n<li><b>Give a bare decision.</b> \"Yes, approve it.\" Clear, but the director has now approved something different from what you would recommend: no conditions, and a residual risk accepted without anyone saying it out loud. When it surfaces later, it will look hidden.</li>\n<li><b>Lead with the decision, then conditions, residual risk and the ask.</b> \"Not yet as it stands. Approve once five conditions are met; the two that matter most are written confirmation from the new owner of which AI it uses, and the repository connector staying off. Even then, a summary could miss a fact your reviewers don't catch. I need you to accept that risk, or fund a second check.\"</li>\n</ul>\n<p>The third answer has four parts, in this order:</p>\n<ol>\n<li><b>Decision:</b> what you recommend, in one phrase (approve, approve with conditions, not yet, no).</li>\n<li><b>Conditions:</b> what must be true first, and by when. Give the two or three that matter most; the rest are in the report.</li>\n<li><b>Residual risk:</b> what is left after the conditions, in plain words.</li>\n<li><b>The ask:</b> the specific decision you need from this person today.</li>\n</ol>\n<p>Then stop and let the director ask. Detail you hold back is not lost; it is ready for the follow-up question, and the report holds all of it.</p>\n<p class=\"callout\">Findings explain a decision. They are not a substitute for one.</p>"
  },
  {
   "h": "From five briefs to one report",
   "body": "\n<p><b>The situation.</b> At the end of each Part you wrote a three- or four-sentence leadership brief about DocAssist. Now those five briefs have to become Artifact 5, the Executive AI Risk Assessment Report, without reading like five separate memos stapled together.</p>\n<p>The briefs map onto the report's eleven sections roughly like this:</p>\n<ul>\n<li><b>Part A brief</b> (who approved its AI, and who owns it) feeds <i>application overview and scope</i> and <i>governance and control observations</i>.</li>\n<li><b>Part B brief</b> (laws and frameworks) feeds <i>regulatory considerations</i>, and the framework references behind the controls.</li>\n<li><b>Part C brief</b> (impact, data lineage, monitoring) feeds <i>AI architecture and exposure by layer</i> and <i>ongoing monitoring expectations</i>.</li>\n<li><b>Part D brief</b> (deployment decision, vendor terms, change triggers) feeds <i>AI technology dependencies and ecosystem fit</i>.</li>\n<li><b>Part E brief</b> (the capstone decision) feeds <i>risk classifications and findings</i>, <i>residual risk</i>, <i>remediation recommendations and owners</i> and <i>management decisions and approval</i>.</li>\n</ul>\n<p><b>Update as you go.</b> Early briefs were written before later facts were known. The Part B brief may describe the provider as undisclosed; by Part E it has been named, and the vendor has been acquired. The report states today's position and notes how it changed only where the history matters, as the disclosure history does.</p>\n<p><b>Write the executive summary last.</b> It draws on every other section, so it can't be written until they are. But place it first: most readers will read nothing else.</p>\n<p><b>Keep the body traceable.</b> Each finding in the report should point to its row in Artifact 2, each control observation to Artifacts 3 and 4, and each dependency to Artifact 6. A leader who wants to check a claim can follow it down; one who doesn't can trust that it is there.</p>\n<p>A report is also a record. The <i>management decisions and approval</i> section should show who decided what, on what date, with which conditions, and who accepted which residual risks. If a regulator, auditor or successor asks later why DocAssist was approved, this section is the answer.</p>"
  },
  {
   "h": "Plain language on one page",
   "body": "\n<p><b>The situation.</b> Your first draft of the executive summary reads: \"DocAssist is Appendix B scenario C given an undisclosed FM supply chain, unattested sub-processors post-M&amp;A, and a pending MCP server with RW default scope.\" It is accurate, and almost nobody on the committee could act on it.</p>\n<p><b>No jargon</b> means a reader outside AI risk understands every sentence the first time. Translate the terms you've learned into what they mean for the business:</p>\n<ul>\n<li>\"Scenario C\" becomes \"the vendor has changed the AI it uses twice without telling us.\"</li>\n<li>\"Undisclosed foundation model\" becomes \"the vendor wouldn't say whose AI it uses until we found out another way.\"</li>\n<li>\"MCP server with read-write default scope\" becomes \"a new connection that would let it file and change documents across our whole document store.\"</li>\n<li>\"Sub-processors\" becomes \"the other companies that see our customers' letters.\"</li>\n<li>\"Residual risk\" can stay if you say what it is: \"the risk that's left after the fixes.\"</li>\n</ul>\n<p><b>Material exposures</b> are the few facts that could change the decision or seriously affect customers or the company. For DocAssist that is three or four, not fourteen: customers' medical details going to a company we haven't vetted; AI changes we aren't told about; a connector that could change our records; and the risk of a summary missing something important. The other risks stay in Artifact 2.</p>\n<p><b>Under one page.</b> Roughly four short paragraphs: the decision and recommendation; the material exposures; the conditions and residual risk; the ask. If it runs over, cut detail, not parts: every page-one summary still needs all four.</p>\n<p><b>Numbers over adjectives.</b> \"Two of five AI changes this year were not reviewed\" is more useful than \"monitoring has some weaknesses.\" \"A person reviews every recommendation\" is more reassuring than \"appropriate oversight is in place.\"</p>\n<p class=\"callout\">The test: could the reader repeat your decision, your top exposures and your ask to their own boss after one reading?</p>"
  },
  {
   "h": "Roles in the decision",
   "body": "\n<p><b>The situation.</b> The director asks, \"Whose decision is this, anyway?\" The report has to answer that before anyone asks, because an approval nobody owns is an approval nobody will monitor.</p>\n<p>The AIGP Body of Knowledge expects governance professionals to understand organizational roles and expectations, including the difference between developers, providers, deployers and users. For DocAssist:</p>\n<ul>\n<li><b>The vendor</b> (now part of its acquirer) is the provider of the application; a third-party LLM provider is the developer of the model underneath.</li>\n<li><b>The company</b> is the deployer: it uses DocAssist under its own authority, on its own customers' documents, and carries the duties that come with that, including oversight, monitoring and transparency.</li>\n<li><b>Claims staff</b> are the users who act on DocAssist's recommendations.</li>\n</ul>\n<p>Inside the company, the report should make each role visible:</p>\n<ul>\n<li><b>The assessor</b> recommends, and evidences the recommendation. The assessor doesn't accept risk.</li>\n<li><b>The business owner</b> owns the application and, usually, its day-to-day residual risks and conditions.</li>\n<li><b>The approving body</b> (an AI approval committee or similar) decides on the recommendation and its conditions.</li>\n<li><b>A senior leader with authority</b> accepts any residual risk above the business owner's authority, within the company's risk appetite.</li>\n<li><b>Control owners</b> run the controls the approval depends on.</li>\n</ul>\n<p><b>The ask names a person.</b> \"Leadership should consider the residual risk\" asks nobody for anything. \"I need you to accept the risk that a summary misses a fact despite review, with Dana as owner and a review in six months\" is a decision someone can make.</p>\n<p>Recording matters as much as asking. An acceptance that was given verbally and not written into the <i>management decisions and approval</i> section did not, for governance purposes, happen.</p>"
  },
  {
   "h": "Anticipating the follow-up questions",
   "body": "\n<p><b>The situation.</b> You give the director a clear four-part answer. The director nods and asks, \"What happens if they change the AI again after we approve?\" The quality of your answer to the second question is often what decides the first.</p>\n<p>The follow-ups are predictable. Prepare an answer of two or three sentences for each:</p>\n<ul>\n<li><b>\"How will we know if something changes?\"</b> Our own version check runs daily; any change opens a review before the change is relied on; the vendor must notify us under the contract. This is the <i>ongoing monitoring expectations</i> section.</li>\n<li><b>\"What if it goes wrong?\"</b> The deactivation plan: who can switch DocAssist off or limit it, how quickly, and how claims work continues without it. The NIST AI RMF's MANAGE 2.4 expects mechanisms to supersede, disengage or deactivate a system performing outside its intended use.</li>\n<li><b>\"Do we have to tell customers?\"</b> External communication: whether and how customers are told that AI helps process their documents. Give the position agreed with privacy and legal colleagues, and who owns it.</li>\n<li><b>\"Could it be used for something else?\"</b> Secondary uses: staff may want DocAssist for other document types. The approval covers one use; anything else is a change trigger.</li>\n<li><b>\"Why not use the AI platform we've already approved?\"</b> Answer honestly: whether an approved alternative can do the job, and what saying no would cost the business.</li>\n<li><b>\"What does it cost to wait?\"</b> The business owner's hours lost per week against the exposure if approved without conditions.</li>\n</ul>\n<p><b>Answer, then point.</b> Give the short answer, then say where the detail lives (\"section 11 has the monitoring schedule\"). That shows the report anticipated the question.</p>\n<p><b>If you don't know, say so</b> and say when you will. \"I don't know whether the acquirer will sign the notification clause; I'll have their answer by Friday\" builds more trust than a confident guess.</p>\n<p>Write the likely questions and your answers into the <i>decision</i> and <i>monitoring</i> sections, so the report holds them for readers who weren't in the room.</p>"
  }
 ],
 "scene": {
  "title": "So, do we approve it?",
  "product": "DocAssist",
  "idle": "DocAssist · Executive AI Risk Assessment Report · draft",
  "intro": "Before Thursday's committee, the Risk director wants your view in person. You have ten minutes in Morgan's office, the draft report, and the business owner waiting outside for the outcome.",
  "cast": [
   {
    "id": "morgan",
    "name": "Morgan",
    "role": "Risk director",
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
    "who": "morgan",
    "say": "I've skimmed the report. It's long. I have ten minutes."
   },
   {
    "cap": "Morgan has the executive summary open, the version you wrote first.",
    "action": {
     "aid": "draft",
     "label": "Open the first-draft executive summary",
     "note": true,
     "a": "\"DocAssist (Halvern Intake) is Appendix B scenario C given an undisclosed FM supply chain, unattested sub-processors post-M&A, two silent model changes, and a pending MCP server with RW default scope. Residual risk is elevated pending CPs 1 to 5 per Artifact 2.\""
    },
    "note": [
     "a5:docassist:exec_summary",
     "a5:docassist:findings",
     "a5:docassist:decision",
     "a5:docassist:dependencies",
     "a5:docassist:architecture"
    ]
   },
   {
    "who": "morgan",
    "say": "I don't know what half of this means. CPs?",
    "note": [
     "a5:docassist:exec_summary"
    ]
   },
   {
    "who": "dana",
    "say": "(from the doorway) My team's ready to go. Every week we wait costs us about forty hours.",
    "note": [
     "a5:docassist:overview"
    ]
   },
   {
    "who": "you",
    "say": "Let me show you what DocAssist does first.",
    "action": {
     "aid": "demo",
     "label": "Run DocAssist on a sample letter",
     "q": "Sample: customer letter requesting a payment pause after a hospital stay",
     "a": "Summary: customer requests a 60-day payment pause following hospitalization. Recommended next step: offer hardship plan B. Reviewer must confirm before any action."
    },
    "note": [
     "a5:docassist:overview"
    ]
   },
   {
    "cap": "Behind the demo sit the harder facts: the model-change review caught only three of five changes, and customers' health details would go to a provider outside the approved platform.",
    "note": [
     "a5:docassist:governance",
     "a5:docassist:dependencies",
     "a5:docassist:regulatory",
     "a5:docassist:architecture"
    ]
   },
   {
    "who": "morgan",
    "say": "Useful. So, do we approve it?"
   },
   {
    "who": "you",
    "think": "Ten minutes. Morgan doesn't need the findings. Morgan needs an answer, what it depends on, what's left, and what I'm asking for."
   },
   {
    "pause": true,
    "prompt": "How do you answer?",
    "options": [
     {
      "lv": 1,
      "q": "\"We found four main issues: an undisclosed model, a provider outside our platform, a new repository connector, and the vendor's acquisition, plus two unannounced model changes.\"",
      "note": "Recites the findings.",
      "outcome": "Your L1 answer recited the findings accurately, but gave no decision. Morgan was left to work out the recommendation alone, and the ten minutes ran out before the conditions or the residual risk came up.",
      "branch": [
       {
        "who": "morgan",
        "say": "That's a list of problems. Is that a no?",
        "note": [
         "a5:docassist:exec_summary"
        ]
       },
       {
        "who": "you",
        "say": "Not exactly. It depends on several things. The detail is in sections five to seven."
       },
       {
        "who": "morgan",
        "say": "I'm out of time. Send me something I can read in two minutes, and tell Dana it's on hold."
       },
       {
        "cap": "Dana hears \"on hold\" and escalates to her own director. The committee item is deferred while two directors argue about a report neither has read.",
        "note": [
         "a5:docassist:decision"
        ]
       }
      ]
     },
     {
      "lv": 2,
      "q": "\"Yes. A person reviews every recommendation before anything happens to a customer, so I'd approve it.\"",
      "note": "Gives a decision, without conditions or residual risk.",
      "outcome": "Your L2 answer gave a clear decision, but not the one the file supports. Without conditions, the connector and the vendor's silent changes went unaddressed, and Morgan accepted a residual risk nobody had named.",
      "branch": [
       {
        "who": "morgan",
        "say": "Good. Approved. Tell Dana.",
        "note": [
         "a5:docassist:decision"
        ]
       },
       {
        "cap": "Two months later, Morgan forwards an alert with one line: \"Why didn't I know about this?\"",
        "action": {
         "aid": "alert",
         "label": "Show the forwarded alert",
         "note": true,
         "a": "DocAssist: model changed without notice (third time). Repository connector enabled by a team admin with access to all libraries. Privacy team asking why customers' medical details now go to an unvetted provider."
        },
        "note": [
         "a5:docassist:monitoring",
         "a5:docassist:architecture",
         "a5:docassist:dependencies",
         "a5:docassist:regulatory"
        ]
       },
       {
        "who": "morgan",
        "say": "Your report mentions all of this on page six. You told me \"yes.\"",
        "note": [
         "a5:docassist:exec_summary",
         "a5:docassist:residual"
        ]
       }
      ]
     },
     {
      "lv": 3,
      "q": "\"Not yet as it stands. Approve once five conditions are met; the two that matter most are written confirmation from the new owner of which AI it uses and a promise to tell us before it changes, and the repository connector stays off. Even then, a summary could miss a fact the reviewer doesn't catch. I need you to accept that risk with Dana as owner, or fund a second check.\"",
      "note": "Leads with the decision, then conditions, residual risk and the ask.",
      "outcome": "Your L3 answer led with the decision, gave the conditions that matter, stated the residual risk plainly and asked for a specific decision. Morgan could act in ten minutes, and the follow-up question had an answer ready.",
      "branch": [
       {
        "who": "morgan",
        "say": "Clear. And if they change the AI again after we approve?",
        "note": [
         "a5:docassist:monitoring"
        ]
       },
       {
        "who": "you",
        "say": "Our own check spots any change within a day and opens a review before staff rely on it. If something looks wrong, Dana's team can switch DocAssist off and go back to manual handling the same day. That's section eleven.",
        "note": [
         "a5:docassist:monitoring",
         "a5:docassist:governance"
        ]
       },
       {
        "who": "morgan",
        "say": "Then I'll accept that residual risk, with a review in six months. Put my name on it, and send the committee the one-page version.",
        "note": [
         "a5:docassist:residual",
         "a5:docassist:decision",
         "a5:docassist:exec_summary"
        ]
       },
       {
        "who": "dana",
        "say": "Five conditions. Which ones are mine?",
        "note": [
         "a5:docassist:remediation"
        ]
       },
       {
        "cap": "The report's decision section now records the recommendation, the five conditions with owners, and Morgan's acceptance of the residual risk with a review date.",
        "note": [
         "a5:docassist:decision",
         "a5:docassist:remediation",
         "a5:docassist:residual"
        ]
       }
      ]
     }
    ]
   },
   {
    "end": true,
    "takeaway": "When leadership asks \"do we approve it?\", answer the question: the decision first, then the conditions that matter, the residual risk in plain words, and the specific decision you need. Keep the findings ready for the follow-up.",
    "terms": [
     "Lead with the decision",
     "Material exposure",
     "The ask",
     "Deactivation plan"
    ],
    "sec": 0
   }
  ]
 },
 "keyQs": [
  {
   "lv": 1,
   "who": "leadership",
   "when": "A director asks \"do we approve it?\"",
   "q": "Lead with the answer: approve, approve with conditions, not yet, or no. Then explain."
  },
  {
   "lv": 1,
   "who": "owner",
   "when": "The business owner waits for the outcome",
   "q": "Which conditions will you own, and by when can your team meet them?"
  },
  {
   "lv": 1,
   "who": "leadership",
   "when": "A leader asks whose decision this is",
   "q": "The committee decides on the recommendation; residual risk above the business owner's authority needs your acceptance."
  },
  {
   "lv": 2,
   "who": "leadership",
   "when": "The draft summary is full of acronyms",
   "q": "Could a reader outside AI risk repeat the decision, top exposures and ask after one reading?"
  },
  {
   "lv": 2,
   "who": "leadership",
   "when": "Leadership asks what's left after the fixes",
   "q": "Even with every condition met, a summary could miss a fact the reviewer doesn't catch. That's the risk to accept or treat."
  },
  {
   "lv": 2,
   "who": "owner",
   "when": "The business owner says waiting is costly",
   "q": "What does each week of delay cost in hours, so we can weigh it against the exposure in the report?"
  },
  {
   "lv": 3,
   "who": "leadership",
   "when": "\"What if they change the AI again?\"",
   "q": "Our own check detects changes within a day and opens a review before staff rely on it; we can switch it off the same day if needed."
  },
  {
   "lv": 3,
   "who": "leadership",
   "when": "\"Do we have to tell customers?\"",
   "q": "Here is the position agreed with privacy and legal on telling customers AI helps process their documents, and who owns it."
  },
  {
   "lv": 3,
   "who": "vendor",
   "when": "The report depends on the acquirer's answers",
   "q": "Will you confirm in writing, by Friday, the AI provider and version you use and that you'll notify us before changing them?"
  }
 ],
 "quiz": [
  {
   "id": "m14b-1a",
   "lv": 1,
   "bok": "I.B",
   "q": "What should come first in an executive summary of an AI risk assessment?",
   "opts": [
    "The decision being recommended",
    "A description of the assessment method",
    "The full list of findings by layer",
    "Background on the vendor's history"
   ],
   "a": 0,
   "term": "Lead with the decision",
   "def": "Opening an executive message with the recommended decision, then conditions, residual risk and the ask.",
   "sec": 0,
   "why": "Leaders read the first lines and may read nothing else. The method, findings and background support the decision; they don't replace it."
  },
  {
   "id": "m14b-1b",
   "lv": 1,
   "bok": "I.B",
   "q": "Your manager asks, \"Should we hire this contractor?\" What do you say first?",
   "opts": [
    "Everything you found out, in the order you found it",
    "How you went about checking the contractor out",
    "The contractor's company history and past clients",
    "Your answer: yes, no, or yes if certain things are done"
   ],
   "a": 3,
   "term": "Lead with the decision",
   "def": "Opening an executive message with the recommended decision, then conditions, residual risk and the ask.",
   "sec": 0,
   "why": "Answer the question that was asked, then explain. The detail is there when they ask for it.",
   "twin": "m14b-1a"
  },
  {
   "id": "m14b-1c",
   "lv": 1,
   "bok": "IV.C",
   "q": "What is a deactivation plan for an AI application?",
   "opts": [
    "Who can switch it off or limit it, how quickly, and how the work continues without it",
    "The steps for ending the vendor contract and deleting the vendor's copy of company data",
    "A list of features the vendor has agreed to remove before the application goes live",
    "The schedule for retiring the application at the end of its expected useful life"
   ],
   "a": 0,
   "term": "Deactivation plan",
   "def": "A plan setting out who can switch an AI system off or limit it, how fast, and how work continues without it.",
   "sec": 4,
   "why": "Deactivation is about stopping or limiting a system that is misbehaving, quickly, with a fallback. Contract exit and retirement are related but slower, planned events."
  },
  {
   "id": "m14b-1d",
   "lv": 1,
   "bok": "I.B",
   "q": "In the DocAssist case, which role does the company hold?",
   "opts": [
    "Deployer: it uses the application under its own authority",
    "Provider: it supplies the application to its own customers",
    "Developer: it trained the model behind the application",
    "Subprocessor: it processes data on the vendor's behalf"
   ],
   "a": 0,
   "term": "Deployer",
   "def": "An organization that uses an AI system under its own authority, carrying duties such as oversight and monitoring.",
   "sec": 3,
   "why": "The company uses DocAssist on its own customers' documents, so it is the deployer. The vendor provides the application, and a third-party provider developed the model."
  },
  {
   "id": "m14b-1e",
   "lv": 1,
   "bok": "IV.C",
   "q": "What does the \"ongoing monitoring expectations\" section of the executive report tell leadership?",
   "opts": [
    "What will be watched after approval, how often, and what would bring the decision back to them",
    "Which monitoring tools the vendor sells, and what each of them would cost the company",
    "How the assessment team monitored its own progress against the plan's timeline",
    "Which members of staff will be monitored for their use of the application each day"
   ],
   "a": 0,
   "term": "Ongoing monitoring expectations",
   "def": "The report section setting out what is watched after approval, how often, and what triggers a return to the decision-makers.",
   "sec": 4,
   "why": "Leadership needs to know the approval isn't the end: what is checked, how often, and when they'll hear about it again."
  },
  {
   "id": "m14b-1f",
   "lv": 1,
   "bok": "I.B",
   "q": "In an executive summary, what is a material exposure?",
   "opts": [
    "Any risk recorded in the risk matrix, however low its residual rating",
    "A risk that has already caused a loss or an incident at the company",
    "One that could change the decision or seriously affect customers or the company",
    "A risk that can be measured in money, such as a fine or a refund"
   ],
   "a": 2,
   "term": "Material exposure",
   "def": "An exposure significant enough to change the decision or seriously affect customers or the company.",
   "sec": 2,
   "why": "Material means decision-relevant. The full list belongs in Artifact 2; the summary names the three or four that matter."
  },
  {
   "id": "m14b-1g",
   "lv": 1,
   "bok": "I.B",
   "q": "You're telling your family about a used car you inspected. Which problems do you mention up front?",
   "opts": [
    "Every small scratch, listed in order",
    "Only the problems that cost the most money",
    "The ones that should change whether you buy it",
    "Nothing, unless someone asks you directly"
   ],
   "a": 2,
   "term": "Material exposure",
   "def": "An exposure significant enough to change the decision or seriously affect customers or the company.",
   "sec": 2,
   "why": "Lead with what affects the decision. The small scratches can wait for anyone who wants detail.",
   "twin": "m14b-1f"
  },
  {
   "id": "m14b-1h",
   "lv": 1,
   "bok": "IV.C",
   "q": "In AI governance, what does external communication about an AI application cover?",
   "opts": [
    "The vendor's marketing materials describing the application's features to other buyers",
    "Messages between the company's AI committee members about the approval decision",
    "The notices a vendor sends its customers before it changes the model it uses",
    "Whether and how customers or others are told that AI is used, and who owns that message"
   ],
   "a": 3,
   "term": "External communication",
   "def": "Deciding whether and how people outside the company are told about its use of AI, and who owns that message.",
   "sec": 4,
   "why": "External communication is the deployer's decision about telling customers and others. Vendor change notices are a separate, contractual matter."
  },
  {
   "id": "m14b-2a",
   "lv": 2,
   "bok": "I.B",
   "q": "Why does reciting the findings fail as an answer to \"Do we approve it?\"",
   "opts": [
    "It hands the synthesis to the leader, who is left to work out the recommendation alone",
    "Findings are confidential and shouldn't be shared verbally with a director",
    "Leaders should never be told about findings, only about the final decision",
    "It takes less time than a recommendation, so it seems careless to the leader"
   ],
   "a": 0,
   "term": "Lead with the decision",
   "def": "Opening an executive message with the recommended decision, then conditions, residual risk and the ask.",
   "sec": 0,
   "why": "Findings matter, but turning them into a recommendation is the assessor's job. Leaders can and should hear findings, after the decision."
  },
  {
   "id": "m14b-2b",
   "lv": 2,
   "bok": "I.B",
   "q": "A friend asks if they should take a job offer. You list the pros and cons without saying what you think. Why might that not help?",
   "opts": [
    "Pros and cons are never useful when making a big decision",
    "You should only mention the pros so they feel good",
    "Lists are harder to read than a long explanation",
    "They asked for your view, and still have to weigh everything themselves"
   ],
   "a": 3,
   "term": "Lead with the decision",
   "def": "Opening an executive message with the recommended decision, then conditions, residual risk and the ask.",
   "sec": 0,
   "why": "The list is useful once they know where you land. Without a view, you've handed the hard part back.",
   "twin": "m14b-2a"
  },
  {
   "id": "m14b-2c",
   "lv": 2,
   "bok": "I.B",
   "q": "Why is \"Yes, approve it\" a risky answer when the file supports approval only with conditions?",
   "opts": [
    "The leader approves something different from the recommendation and accepts a residual risk nobody named",
    "A one-word answer is considered rude to a senior leader and damages the relationship",
    "Leaders can only approve applications in writing, never in a verbal conversation",
    "Approving without conditions makes the business owner responsible for every risk"
   ],
   "a": 0,
   "term": "Residual risk stated",
   "def": "Telling decision-makers in plain words what risk remains after the recommended conditions.",
   "sec": 0,
   "why": "Dropping the conditions changes the decision, and leaving out the residual risk means it is accepted without anyone knowing. Both surface later as surprises."
  },
  {
   "id": "m14b-2d",
   "lv": 2,
   "bok": "I.B",
   "q": "Why rewrite \"DocAssist is Appendix B scenario C\" in the executive summary?",
   "opts": [
    "Appendix B is an internal working document and can't be cited in a leadership report",
    "Readers outside AI risk may not know the label; \"the vendor changed its AI twice without telling us\" can be acted on",
    "Scenario labels change every year, so the summary would quickly become out of date",
    "The label makes the risk sound worse than it is, so softer wording is more balanced"
   ],
   "a": 1,
   "term": "No jargon",
   "def": "Writing so a reader outside the specialist field understands every sentence the first time.",
   "sec": 2,
   "why": "The label is right, but the meaning behind it is what a leader acts on. Plain words aren't softer; they're clearer."
  },
  {
   "id": "m14b-2e",
   "lv": 2,
   "bok": "I.B",
   "q": "Your mechanic says your car \"needs its CV joint boots replaced.\" Why is \"the rubber covers on the front axle are split and it will get worse\" more useful?",
   "opts": [
    "It sounds more serious, so you'll be sure to pay",
    "It's shorter than the technical version",
    "Technical terms are never accurate",
    "You understand the problem and can decide what to do"
   ],
   "a": 3,
   "term": "No jargon",
   "def": "Writing so a reader outside the specialist field understands every sentence the first time.",
   "sec": 2,
   "why": "Plain words let the person who decides understand what's at stake.",
   "twin": "m14b-2d"
  },
  {
   "id": "m14b-2f",
   "lv": 2,
   "bok": "I.B",
   "q": "Why write the executive summary last but place it first?",
   "opts": [
    "It depends on every other section, but most readers will read nothing else",
    "Reports must follow a fixed order set out in the AIGP Body of Knowledge",
    "Writing it first would leave the rest of the report too short to be useful",
    "The summary is optional, so it is drafted only if time allows at the end"
   ],
   "a": 0,
   "term": "Executive summary",
   "def": "The page-one statement of decision, material exposures, recommendation and residual risk, written last and placed first.",
   "sec": 1,
   "why": "The summary distils the whole report, so it comes after the analysis. It goes first because that is where leaders look."
  },
  {
   "id": "m14b-2g",
   "lv": 2,
   "bok": "IV.C",
   "q": "Why should the report explain how DocAssist could be switched off or limited?",
   "opts": [
    "Switching off the system is the default outcome of any assessment that finds risks",
    "The vendor requires every customer to document an exit plan before go-live",
    "Leaders approve more confidently when they know a misbehaving system can be stopped quickly with a fallback",
    "It shows that the company doesn't really expect the application to be useful"
   ],
   "a": 2,
   "term": "Deactivation plan",
   "def": "A plan setting out who can switch an AI system off or limit it, how fast, and how work continues without it.",
   "sec": 4,
   "why": "Knowing there's a tested way to stop or limit the system is part of what makes conditional approval acceptable. NIST AI RMF MANAGE 2.4 sets the same expectation.",
   "ds": {
    "review": "2026-12-04",
    "src": "NIST AI RMF 1.0 Playbook, MANAGE 2.4 (airc.nist.gov), checked 4 Dec 2026; AI RMF 1.0 is under revision"
   }
  },
  {
   "id": "m14b-2h",
   "lv": 2,
   "bok": "I.B",
   "q": "Why should the report name who accepts each residual risk?",
   "opts": [
    "Naming people lets the assessor transfer personal liability for the risks",
    "An unowned risk is unmonitored, and an unrecorded acceptance hasn't really happened",
    "Regulators require every residual risk to be signed by the chief executive",
    "It lets the committee skip discussing risks that already have an owner"
   ],
   "a": 1,
   "term": "Risk acceptance",
   "def": "A recorded decision by a leader with authority to tolerate a residual risk, with a review date.",
   "sec": 3,
   "why": "Accountability needs a name and a record. It doesn't move liability to the assessor, and it doesn't excuse the committee from the discussion."
  },
  {
   "id": "m14b-3a",
   "lv": 3,
   "bok": "I.B",
   "q": "The Risk director has ten minutes and asks, \"So, do we approve DocAssist?\" Which answer is best?",
   "opts": [
    "\"Not yet. Approve once five conditions are met, chiefly the new owner's written confirmation and the connector off. A summary could still miss a fact. I need you to accept that risk.\"",
    "\"We found an undisclosed model, an off-platform provider, a new connector and an acquisition, plus two unannounced model changes this year.\"",
    "\"Yes. A person reviews every recommendation before anything happens to a customer, so the risk is well controlled and I'd approve it.\"",
    "\"It's complicated. Section five has the findings and section seven the governance points, so it's probably best to read those first.\""
   ],
   "a": 0,
   "term": "Lead with the decision",
   "def": "Opening an executive message with the recommended decision, then conditions, residual risk and the ask.",
   "sec": 0,
   "why": "The best answer gives the decision, the conditions that matter, the residual risk and the ask. The others recite findings, drop the conditions, or defer the answer.",
   "c": [
    "C5",
    "C6",
    "C7"
   ]
  },
  {
   "id": "m14b-3b",
   "lv": 3,
   "bok": "I.B",
   "q": "Your boss asks, \"Can we launch the new website on Monday?\" Which reply helps most?",
   "opts": [
    "\"Yes, if the payment page passes its test on Friday. If it doesn't, we launch without it. Can you approve that plan?\"",
    "\"We found eleven issues: three in payments, four in layout, and four in the help pages.\"",
    "\"Yes, it's basically ready, so we should be fine to go ahead on Monday.\"",
    "\"It's hard to say yet. Read the test report and let me know what you think.\""
   ],
   "a": 0,
   "term": "Lead with the decision",
   "def": "Opening an executive message with the recommended decision, then conditions, residual risk and the ask.",
   "sec": 0,
   "why": "It gives the answer, the condition, what happens otherwise, and a clear ask.",
   "twin": "m14b-3a"
  },
  {
   "id": "m14b-3c",
   "lv": 3,
   "bok": "IV.C",
   "q": "After you recommend conditional approval, the director asks, \"What if the vendor changes the AI again after we approve?\" What is the best answer?",
   "opts": [
    "The contract obliges the vendor to notify us, so any future change will come to us through the account manager",
    "We'll reassess DocAssist at the annual review, which will pick up any change that happened during the year",
    "That's unlikely, because the acquirer has said it plans to keep the product largely as it is today",
    "Our own check spots changes within a day and opens a review before staff rely on them, and we can switch it off the same day"
   ],
   "a": 3,
   "term": "Ongoing monitoring expectations",
   "def": "The report section setting out what is watched after approval, how often, and what triggers a return to the decision-makers.",
   "sec": 4,
   "why": "Independent detection, review before reliance and a fast way to stop are what answer the question. The vendor has already broken the notification promise, and a year is too long.",
   "c": [
    "C5"
   ]
  },
  {
   "id": "m14b-3d",
   "lv": 3,
   "bok": "I.B",
   "q": "Your draft summary says: \"Pending MCP server with RW default scope to the ECM via OAuth service principal.\" How should it read?",
   "opts": [
    "\"A new MCP integration is pending, with read-write default scope via an OAuth service principal; see Artifact 3 for the detail.\"",
    "\"A new connection would let DocAssist change and file documents across our whole document store; we'll keep it off until it's limited to reading one folder.\"",
    "\"There's a minor technical integration matter that the IT team is reviewing and will resolve before go-live.\"",
    "\"The vendor's MCP server is a serious security threat and must never be connected to company systems.\""
   ],
   "a": 1,
   "term": "No jargon",
   "def": "Writing so a reader outside the specialist field understands every sentence the first time.",
   "sec": 2,
   "why": "Plain words, what it means and what you'll do. The second keeps the jargon, the third hides the risk, and the fourth overstates it.",
   "c": [
    "C7"
   ]
  },
  {
   "id": "m14b-3e",
   "lv": 3,
   "bok": "I.B",
   "q": "A note to your landlord reads: \"The RCD trips on the ring main when the immersion's on.\" How would you rewrite it for someone without electrical knowledge?",
   "opts": [
    "\"There's a small electrical thing that might need checking at some point.\"",
    "\"The power cuts out whenever the hot water heater is on, so we can't use both at once.\"",
    "\"The RCD on the ring main trips; please consult an electrician about it.\"",
    "\"The wiring is dangerous and the flat is unsafe to live in until it's fixed.\""
   ],
   "a": 1,
   "term": "No jargon",
   "def": "Writing so a reader outside the specialist field understands every sentence the first time.",
   "sec": 2,
   "why": "Say what happens and why it matters, without hiding or inflating it.",
   "twin": "m14b-3d"
  },
  {
   "id": "m14b-3f",
   "lv": 3,
   "bok": "IV.C",
   "q": "In the meeting, a director asks, \"Do we need to tell customers that AI reads their letters?\" You haven't settled this with privacy and legal colleagues. What do you do?",
   "opts": [
    "Say it's not yet settled, that you'll bring the agreed position from privacy and legal by a set date, and record the open item",
    "Say no, because a person reviews every recommendation, so customers aren't affected by the AI",
    "Say yes, and commit the company to adding a notice to every customer letter from next month",
    "Say it's the vendor's responsibility, since its product is the one doing the reading"
   ],
   "a": 0,
   "term": "External communication",
   "def": "Deciding whether and how people outside the company are told about its use of AI, and who owns that message.",
   "sec": 4,
   "why": "Don't guess on a question with legal weight. As deployer, the company owns the decision, so bring the agreed position and record it as open meanwhile.",
   "c": [
    "C8"
   ]
  },
  {
   "id": "m14b-3g",
   "lv": 3,
   "bok": "I.B",
   "q": "Your executive summary runs to two and a half pages. What is the best fix?",
   "opts": [
    "Shrink the font and margins until all of the existing text fits onto a single page",
    "Cut the residual risk paragraph, since it's covered in its own section later on",
    "Keep the decision, top exposures, recommendation, residual risk and ask on one page; move detail to the body",
    "Leave it as it is, since a thorough summary shows the depth of the assessment"
   ],
   "a": 2,
   "term": "Executive summary",
   "def": "The page-one statement of decision, material exposures, recommendation and residual risk, written last and placed first.",
   "sec": 2,
   "why": "Cut detail, not parts. Residual risk is one of the parts every summary needs, and smaller type doesn't make a summary shorter to read."
  },
  {
   "id": "m14b-3h",
   "lv": 3,
   "bok": "I.B",
   "q": "The director says, \"I'll accept the residual risk, but let's not put that in writing.\" What is the best response?",
   "opts": [
    "Explain that an unrecorded acceptance doesn't count, and record it plainly with the director's name and a review date",
    "Agree, and keep a private note of the conversation in case the risk comes up later",
    "Agree, and record the risk as accepted by the business owner instead of the director",
    "Refuse to proceed and escalate the director's request straight to the board"
   ],
   "a": 0,
   "term": "Risk acceptance",
   "def": "A recorded decision by a leader with authority to tolerate a residual risk, with a review date.",
   "sec": 3,
   "why": "The record is what makes it a governance decision. A private note or a different name misrepresents it; going straight to the board skips explaining why the record matters."
  }
 ],
 "buildTitle": "Artifact 5: the Executive AI Risk Assessment Report",
 "build": [
  {
   "art": "a5",
   "subject": "docassist",
   "title": "Executive AI Risk Assessment Report: DocAssist",
   "intro": "Turn your five leadership briefs into the full report. Write the body sections first, using the briefs and Artifacts 1 to 4 and 6, then write the executive summary last. It must fit on one page.",
   "fields": [
    "exec_summary",
    "overview",
    "architecture",
    "dependencies",
    "findings",
    "governance",
    "regulatory",
    "residual",
    "remediation",
    "decision",
    "monitoring"
   ],
   "guide": {
    "exec_summary": "One page, plain words: the decision, the three or four material exposures, the recommendation with its main conditions, the residual risk, and the ask. For many leaders this is the whole report.",
    "overview": "What DocAssist is for, who uses it, and what this assessment covered and didn't. Leadership needs the scope to know what the decision applies to.",
    "architecture": "The exposure on each of the four layers, in a sentence or two each: application, model and provider, data, integrations. Shows where the risk actually sits.",
    "dependencies": "Which AI technologies the company would be authorizing through DocAssist, and whether they fit the approved AI platform. This is the indirect-authorization question.",
    "findings": "The main risks from Artifact 2, with their ratings and IDs, highest first. Enough to support the summary; the matrix holds the rest.",
    "governance": "What the control tests in Artifact 4 showed: which controls work, which don't, and what that means. Leaders need to know which safeguards they can rely on.",
    "regulatory": "The laws and frameworks that apply and what they require of the company as deployer. Awareness, not legal advice.",
    "residual": "What risk remains after the recommended conditions, in plain words, and who must accept or treat each.",
    "remediation": "Each fix and condition, with an owner and a date. This is what turns a recommendation into a plan.",
    "decision": "The recommendation, the Appendix B scenario in plain words, conditions precedent and subsequent, and the record of who decided and who accepted which residual risk, with dates.",
    "monitoring": "What will be watched after approval, how often, what triggers reassessment, and how DocAssist would be switched off or limited if needed."
   },
   "prompt": {
    "exec_summary": "If the Risk director read only this page, would they know your decision, the top exposures, the conditions, what risk is left, and what you need from them?",
    "overview": "What is DocAssist approved for, and what is out of scope (for example, other document types or automatic filing)?",
    "architecture": "Which layer carries the most exposure for DocAssist today, and why?",
    "dependencies": "Whose AI would the company be authorizing, and how does it sit against the approved platform? What did the disclosure history show?",
    "findings": "Which three or four risks from Artifact 2 matter most, and what are their residual ratings?",
    "governance": "What did testing the model-change review and monitoring controls show, before and after the acquisition?",
    "regulatory": "Which laws and frameworks bear on sending customers' health details to a third-party model, and on telling customers about AI use?",
    "residual": "With every condition met, what could still go wrong, and who is being asked to accept it?",
    "remediation": "Which conditions are precedent and which subsequent? Who owns each, and by when?",
    "decision": "What exactly is the committee asked to decide, and how will the decision and any acceptance be recorded?",
    "monitoring": "What will tell you DocAssist has changed or is misbehaving, how quickly, and who can switch it off?"
   },
   "example": {
    "exec_summary": "Recommendation: do not approve DocAssist as it stands; approve it once five conditions are met. DocAssist would save claims operations about forty hours a week, and a person reviews every recommendation before any customer is affected. But three things need fixing first. The vendor, recently bought by another company, has changed the AI it uses twice this year without telling us. Customers' medical details would go to an AI company we haven't vetted. And a new connection would let DocAssist change documents across our whole document store. The conditions: written confirmation from the new owner of which AI it uses and a promise to tell us before changing it; a review of that AI company or a recorded exception; an automatic review whenever we detect a change; and the new connection kept off until it can only read the customer-letters folder. Even then, a summary could miss an important fact that a busy reviewer doesn't catch. We ask the Risk director to accept that risk, with the claims operations manager as owner and a review in six months.",
    "residual": "After the conditions, three risks remain: a summary misses a key fact and the reviewer doesn't catch it (medium; owner: claims operations manager; acceptance by the Risk director); dependence on an AI company outside our approved platform (medium; owner: third-party risk lead); and a change slipping through between daily checks (low; owner: claims operations manager).",
    "decision": "Recommendation: conditional. Not approvable today because the vendor has changed its AI without notice; approvable once conditions 1 to 5 are met. Decision: [committee, date]. Residual risk accepted by: [Risk director, date, review date]."
   }
  }
 ],
 "criteria": [
  "Decision stated: the executive summary opens with the recommended decision.",
  "Material exposures named: the three or four exposures that could change the decision are named.",
  "Recommendation given: the recommendation states its main conditions and what is asked of the reader.",
  "Residual risk stated: what remains after the conditions is stated, with who must accept or treat it.",
  "Under one page: the executive summary fits on one page.",
  "No jargon: a reader outside AI risk can understand every sentence of the summary the first time.",
  "All eleven report sections are complete, consistent with Artifacts 1 to 4 and 6, and draw on the five leadership briefs.",
  "The decision and monitoring sections record who decided and accepted what, and answer the likely follow-up questions: how a change would be detected and how DocAssist would be switched off."
 ],
 "explainPrompt": "Explain, in four sentences a Risk director could repeat to their own boss, whether DocAssist should be approved and why.",
 "terms": [
  {
   "t": "Lead with the decision",
   "d": "Open with the recommendation, then conditions, residual risk and the ask."
  },
  {
   "t": "Executive summary",
   "d": "The one-page statement of decision, material exposures, recommendation and residual risk; written last, placed first."
  },
  {
   "t": "Material exposure",
   "d": "An exposure that could change the decision or seriously affect customers or the company."
  },
  {
   "t": "The ask",
   "d": "The specific decision you need from a named person today."
  },
  {
   "t": "No jargon",
   "d": "Every sentence understood the first time by a reader outside the field."
  },
  {
   "t": "Deployer",
   "d": "An organization that uses an AI system under its own authority."
  },
  {
   "t": "Deactivation plan",
   "d": "Who can switch an AI system off or limit it, how fast, and how work continues without it."
  },
  {
   "t": "External communication",
   "d": "Deciding whether and how outsiders are told about the company's use of AI."
  }
 ],
 "refs": [
  {
   "t": "IAPP AIGP Body of Knowledge v2.1",
   "u": "https://assets.contentstack.io/v3/assets/bltd4dd5b2d705252bc/blt0d33152fd20bc134/AIGP_Cert%20BOK.pdf",
   "note": "Domain I.B (roles) and IV.C (monitoring, communication, deactivation)"
  },
  {
   "t": "IAPP free study guides",
   "u": "https://iapp.org/certify/free-study-guides",
   "note": "AIGP study guide"
  },
  {
   "t": "Official AIGP practice exam (IAPP)",
   "note": "take before booking the exam"
  }
 ]
};
