/* M14A content. Generated from tools/src/m14a.py by tools/gen_unit.py; edit the source, not this file. */
window.UNIT_CONTENT["m14a"] = {
 "focus": "Completing the assessment of DocAssist: one consistent file across all four layers, an Appendix B recommendation with conditions, and the residual risks leadership must own.",
 "objectives": [
  "Complete Artifacts 1–4 and 6 for DocAssist across all four layers.",
  "Reach an approval recommendation under Appendix B, with conditions where needed.",
  "Identify the residual risks that leadership must accept or treat."
 ],
 "verified": "Framework references reviewed 4 Dec 2026 against the NIST AI RMF 1.0 Playbook (MANAGE and GOVERN functions) and ISO's published pages for ISO/IEC 42001:2023 and ISO/IEC 42005:2025.",
 "primer": [
  {
   "h": "What a complete assessment file looks like",
   "body": "\n<p><b>The situation.</b> The approval committee meets on Thursday. Over fifteen units you have built five artifacts for DocAssist, one piece at a time. A committee member will open the file and, within a minute, try to follow one risk from start to finish. If the thread breaks, the file isn't complete, however many fields are filled.</p>\n<p><b>Complete means consistent, not just full.</b> Five checks catch most broken threads:</p>\n<ol>\n<li><b>Intake to inventory.</b> The provider, model, hosting, sensitive data and integrations in Artifact 1 match the DocAssist entry in Artifact 6. Two different answers to \"which model?\" is a finding against your own file.</li>\n<li><b>Risk to control.</b> Every risk in Artifact 2 with a high inherent rating names an existing or planned control in Artifact 3.</li>\n<li><b>Control to evidence.</b> Every control that Artifact 2 relies on to lower a residual rating has a test in Artifact 4. A control that failed its test, or was never tested, can't lower anything.</li>\n<li><b>Complication to record.</b> Each of the four DocAssist complications appears where it belongs: the undisclosed model and the off-platform provider in layer 2 and Artifact 6, the MCP connection in layer 4 and Artifact 3's change triggers, the acquisition in Artifact 4's reliability column and the change trigger.</li>\n<li><b>Owner everywhere.</b> Every risk, control and remediation has a named owner. An unowned risk is a risk nobody will treat.</li>\n</ol>\n<p><b>Why AI needs this discipline.</b> An AI application's risk doesn't sit in one place. A summary that drops a hardship note (M2) is a model behaviour, a data issue and an oversight question at once; a provider change (M10, M13) can alter all of them without any change to the application screen. That is what makes AI different from ordinary IT: probabilistic outputs, dependence on third-party models, and behaviour that can change after approval. A file organized by layer, with threads that join, is how the committee can see it.</p>\n<p class=\"callout\">Read your own file as the committee will: pick the highest residual risk and follow it from Artifact 1 to its test in Artifact 4. Then do the same for each complication.</p>"
  },
  {
   "h": "Four complications, one picture",
   "body": "\n<p><b>The situation.</b> Each complication arrived in a different unit and was handled there. The committee will see them together, and together they are worse than the sum of the parts.</p>\n<ul>\n<li><b>Undisclosed model</b> (C4, M7 and M11b). The vendor called its AI proprietary until a customer case study pointed to a third-party foundation model. The provider was named only when pressed. <i>Layer 2; Artifact 6 transparency.</i></li>\n<li><b>Provider outside the approved platform</b> (C2, C3, M11a). The named provider isn't one the company has approved, so its data handling, retention and terms sit outside the governed environment. <i>Layer 2; Appendix B.</i></li>\n<li><b>MCP connection to the document repository</b> (C7, M12). The vendor's new connector can search, read, tag and file documents, with a default scope of every library. <i>Layer 4; Artifact 3 change triggers.</i></li>\n<li><b>Acquisition and rebrand</b> (C5, C6, M13). The acquirer's arrival coincided with two model changes that nobody announced or reviewed, and the pre-acquisition documents no longer describe the service reliably. <i>Artifact 4 reliability; change trigger.</i></li>\n</ul>\n<p><b>How they compound.</b> The MCP connector widens what company content can reach a model provider that has not been assessed. The acquisition means the provider named in July could change again, and the vendor has already shown it changes models silently. The disclosure history means a vendor statement on its own carries little weight. Read separately, each looks manageable with one condition. Read together, they describe a vendor whose AI supply chain the company can't yet see or control.</p>\n<p>Two layers stay comparatively sound: the use case is bounded (a person reviews every recommendation before any customer outcome), and the company's own version-detection control works. Say so. A fair file names strengths as well as gaps, and those strengths shape the conditions.</p>\n<p>Artifact 1's \"downstream AI sub-processors\", \"agents and autonomy\", \"downstream systems\" and \"change trigger\" fields are where most of this lands. If the MCP connector can file documents, DocAssist has moved from recommending to acting, and that belongs in \"agents and autonomy\" in plain words.</p>"
  },
  {
   "h": "Reaching the Appendix B decision",
   "body": "\n<p><b>The situation.</b> The business owner asks for \"approve with a note.\" The committee needs a recommendation it can defend: which scenario applies, what must happen, and by when.</p>\n<p>Appendix B gives three scenarios:</p>\n<ul>\n<li><b>A, approved provider:</b> standard application-level security, privacy and data-flow review.</li>\n<li><b>B, new provider:</b> additional review, meaning a provider assessment or a policy exception.</li>\n<li><b>C, undisclosed or uncontrolled:</b> the vendor can't name its provider, changes models without notice, or can't explain data processing. Withhold approval until transparency and controls are sufficient.</li>\n</ul>\n<p><b>Apply the most severe scenario that fits today's facts.</b> DocAssist's provider has now been named, which on its own would point to B. But the vendor changed models twice without notice, and the acquirer hasn't confirmed the provider or the notification terms. That is the C pattern: \"changes models without notice.\" The honest recommendation today is C, with a defined path to B.</p>\n<p><b>Conditions turn \"no\" into \"not yet.\"</b> Write them so each can be checked:</p>\n<ul>\n<li><b>Conditions precedent</b> must be met before go-live (or before a feature is switched on): written attestation from the acquirer of the current provider, model version and sub-processors; a change-notification clause confirmed or re-signed with the acquirer; a provider assessment or a recorded policy exception; the review step triggered automatically by the company's own version detection; the MCP connector off until it is scoped to read-only on the customer-letters library with dedicated credentials.</li>\n<li><b>Conditions subsequent</b> apply after approval: periodic re-attestation, output sampling against a baseline, reassessment on any change trigger.</li>\n</ul>\n<p>Each condition needs an owner and a date, and the decision record should say what happens if a condition is missed: the approval lapses, or the feature stays off.</p>\n<p class=\"callout\">A different provider isn't a problem in itself. The problem is technology, data flows and exposures the company hasn't evaluated or authorized, and a vendor whose changes it can't see.</p>"
  },
  {
   "h": "Residual risk: what is left, and who owns it",
   "body": "\n<p><b>The situation.</b> With every condition met, DocAssist still summarizes medical hardship letters with a model that can omit or invent facts. No control takes that to zero. Someone with authority has to decide whether what remains is acceptable.</p>\n<p><b>Inherent risk</b> is the rating before controls; <b>residual risk</b> is what remains after the controls that actually work. The NIST AI RMF expects both halves of this to be recorded: MANAGE 1.3 asks that responses to high-priority risks are developed, planned and documented, and MANAGE 1.4 asks that negative residual risks to downstream acquirers and end users are documented.</p>\n<p><b>Only effective controls count.</b> If Artifact 4 found the model-change review control effective for only three of five changes, Artifact 2 can't credit it in full. Rate residual risk on tested reality, and say so.</p>\n<p>For each residual risk, the treatment is one of four:</p>\n<ul>\n<li><b>Treat</b> further: another control, a narrower scope, more review.</li>\n<li><b>Transfer</b> part of it: contract terms, indemnities, insurance. This shifts cost, not harm to customers.</li>\n<li><b>Avoid:</b> don't use the feature (for example, keep the MCP connector off).</li>\n<li><b>Accept:</b> a named leader with the authority to do so accepts it, within the company's risk appetite, with a review date.</li>\n</ul>\n<p><b>The assessor doesn't accept risk.</b> Your role is to state each residual risk plainly, show the evidence behind its rating, propose a treatment, and make sure acceptance is made by the right person and recorded. Leadership's role is to decide.</p>\n<p>For DocAssist, the residual risks leadership is most likely to face are: inaccurate or incomplete summaries reaching a decision despite human review (over-reliance); dependence on a provider outside the approved platform, even after assessment; and the chance of future silent changes between detection runs. Each needs an owner in Artifact 2 and a line in the Part E brief.</p>"
  },
  {
   "h": "The frameworks behind the file",
   "body": "\n<p><b>The situation.</b> A committee member asks, \"Which standard says we need a re-attestation from the acquirer?\" Artifact 3's reference column is where that answer lives, and the capstone is when it gets checked.</p>\n<p>The controls in the DocAssist file map to a small set of references:</p>\n<ul>\n<li><b>NIST AI RMF 1.0.</b> GOVERN 6.1 (policies and procedures for third-party AI risks) supports provider disclosure and re-attestation. GOVERN 6.2 (contingency processes for failures in high-risk third-party data or AI systems) supports exit and deactivation plans. MANAGE 3.1 (third-party risks regularly monitored, with controls applied and documented) and MANAGE 4.1 (post-deployment monitoring plans implemented) support the M10 monitoring controls. MANAGE 2.4 (mechanisms to supersede, disengage or deactivate a system performing outside its intended use) supports keeping the MCP connector off.</li>\n<li><b>ISO/IEC 42001:2023</b>, the AI management system standard. Its Annex A controls include third-party and customer relationships, and its internal audit and monitoring clauses frame Artifact 4.</li>\n<li><b>ISO/IEC 42005:2025</b>, guidance on AI system impact assessment, behind the impact section of Artifact 1.</li>\n<li><b>ISO/IEC 22989</b>, AI concepts and terminology, behind the shared vocabulary of provider, model and system.</li>\n<li><b>OECD AI Principles</b>, especially transparency and accountability, behind the disclosure conditions.</li>\n</ul>\n<p>Cite the reference that actually supports the control. A long list of references on every row reads as decoration; one precise reference per control reads as reasoning. And keep the status visible: NIST has said AI RMF 1.0 is being revised, so subcategory wording may change.</p>\n<p>A crosswalk also shows gaps. If a high-priority risk in Artifact 2 has no control in Artifact 3 with a reference behind it, either the control is missing or the risk is one the company has not yet decided how to govern. Both belong in the brief.</p>"
  }
 ],
 "scene": {
  "title": "The file is due",
  "product": "DocAssist",
  "idle": "DocAssist · Halvern Intake · assessment file",
  "intro": "The AI approval committee meets on Thursday. The committee secretary needs the DocAssist assessment file by noon tomorrow, with a recommendation. Every complication from the past months is still in it.",
  "cast": [
   {
    "id": "lena",
    "name": "Lena",
    "role": "Approval committee secretary",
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
    "who": "lena",
    "say": "Thursday's agenda has DocAssist at item three. I need a recommendation, the conditions, and the residual risks someone has to own."
   },
   {
    "who": "dana",
    "say": "We've been at this for months. Can't we approve it with a note and sort the rest out later?"
   },
   {
    "cap": "You open the file to see where it stands.",
    "action": {
     "aid": "status",
     "label": "Open the file status",
     "note": true,
     "a": "Artifact 1: layer 2 sub-processors, layer 4 autonomy and downstream systems, and change trigger blank. Artifact 2: 14 risks; 5 with no residual rating, 3 with no owner. Artifact 3: monitoring and change-trigger controls defined; 4 with no framework reference. Artifact 4: model-change review ineffective (3 of 5 changes reviewed). Artifact 6: last verified before the acquisition."
    },
    "note": [
     "rows:a2",
     "rows:a3",
     "rows:a6"
    ]
   },
   {
    "cap": "Four threads are still open: a provider named only after the case study, and not on the approved list; two unannounced model changes since the acquisition; the acquirer's silence on notification terms; and a new repository connector.",
    "note": [
     "a1:docassist:subprocessors",
     "a1:docassist:trigger",
     "rows:a2",
     "rows:a6"
    ]
   },
   {
    "who": "you",
    "say": "Let's see what that connector would actually do.",
    "action": {
     "aid": "mcp",
     "label": "Ask the app about the repository connector",
     "q": "What will the repository connector be able to do once enabled?",
     "a": "Halvern Connect (MCP) lets the assistant search, read, tag and file documents in your repository. Default scope: all libraries. Enable it from Settings > Integrations."
    },
    "note": [
     "a1:docassist:agents_autonomy",
     "a1:docassist:downstream",
     "rows:a6"
    ]
   },
   {
    "who": "dana",
    "say": "Tagging and filing would save my team even more time. It's just a setting.",
    "note": [
     "a1:docassist:agents_autonomy"
    ]
   },
   {
    "who": "you",
    "think": "Four complications, one decision. Which Appendix B scenario are we really in, and what would have to be true to approve?"
   },
   {
    "pause": true,
    "prompt": "What would you ask here?",
    "options": [
     {
      "lv": 1,
      "q": "Are all the artifact fields filled in, so we can submit the file on time?",
      "note": "Treats completeness as filled fields.",
      "outcome": "Your L1 question got the blanks filled, but not a decision. The file reached the committee without a scenario, conditions or owned residual risks, and the threads between the artifacts didn't join.",
      "branch": [
       {
        "who": "dana",
        "say": "I can fill the blanks tonight. Most of it is copy and paste."
       },
       {
        "cap": "The file goes in on time, every field complete.",
        "action": {
         "aid": "minutes",
         "label": "Show the committee minutes",
         "note": true,
         "a": "Item 3, DocAssist: deferred. The chair asked which Appendix B scenario applies and what conditions are proposed; the file did not say. Artifact 2 credits the model-change review control in full although Artifact 4 found it ineffective."
        },
        "note": [
         "rows:a2",
         "rows:a3"
        ]
       },
       {
        "who": "lena",
        "say": "They'll look at it again next month. They want a recommendation, not a form."
       }
      ]
     },
     {
      "lv": 2,
      "q": "The provider isn't on our approved list, so this is scenario B. Should we recommend approval subject to a provider assessment?",
      "note": "Applies Appendix B to the provider, but only to the provider.",
      "outcome": "Your L2 question applied Appendix B, but to one complication. Silent changes and the acquirer's silence point to scenario C, the connector went unconditioned, and nobody was named to own the residual risk.",
      "branch": [
       {
        "who": "lena",
        "say": "Scenario B with one condition. The committee will like that it's simple."
       },
       {
        "cap": "DocAssist is approved subject to a provider assessment. Six weeks later, a change-monitoring alert fires.",
        "action": {
         "aid": "alert",
         "label": "Show the alert",
         "note": true,
         "a": "Version detection: model ID changed (third change since July). Integration log: Halvern Connect enabled by a team admin, scope all libraries, read and write. No review ticket."
        },
        "note": [
         "a1:docassist:trigger",
         "a1:docassist:agents_autonomy",
         "a1:docassist:downstream",
         "rows:a6",
         "rows:a3"
        ]
       },
       {
        "who": "dana",
        "say": "The approval only mentioned the provider. Nobody said the connector needed anything."
       }
      ]
     },
     {
      "lv": 3,
      "q": "Taking all four complications together, which Appendix B scenario applies today, what conditions would make DocAssist approvable, and which residual risks must leadership accept or treat, with an owner for each?",
      "note": "Integrates the complications into one decision, conditions and owned residual risk.",
      "outcome": "Your L3 question produced a defensible recommendation: scenario C today because of silent changes and stale vendor evidence, a checkable path to B through conditions precedent, the connector held off until scoped, and three residual risks each with a named owner.",
      "branch": [
       {
        "who": "you",
        "say": "Today it's scenario C: the vendor changed models twice without notice and the acquirer hasn't confirmed the provider or the notification terms. So: withhold approval for now, and approve once the conditions are met.",
        "note": [
         "a1:docassist:subprocessors",
         "a1:docassist:trigger",
         "rows:a6"
        ]
       },
       {
        "who": "you",
        "say": "Before go-live: the acquirer's written attestation and a re-signed notification clause, a provider assessment or exception, automatic review on every detected change, and the connector off until it's read-only on the customer-letters library.",
        "note": [
         "rows:a3",
         "a1:docassist:agents_autonomy"
        ]
       },
       {
        "who": "dana",
        "say": "And after that, what's still on us?"
       },
       {
        "who": "you",
        "say": "Summaries that miss a fact despite review, dependence on an off-platform provider, and changes between detection runs. Each goes to an owner for leadership to accept or treat. You'd own the first.",
        "note": [
         "rows:a2",
         "a1:docassist:downstream"
        ]
       },
       {
        "cap": "Lena puts it on the agenda as \"Conditional: scenario C today, approvable as B once five conditions are met\", with the residual risks listed for acceptance.",
        "note": [
         "rows:a2"
        ]
       }
      ]
     }
    ]
   },
   {
    "end": true,
    "takeaway": "A capstone file is complete when its threads join and it ends in a decision. Apply the most severe Appendix B scenario today's facts support, write conditions that can be checked, and name an owner for every residual risk leadership must accept or treat.",
    "terms": [
     "Appendix B scenario C",
     "Conditions precedent",
     "Residual risk",
     "Risk acceptance"
    ],
    "sec": 2
   }
  ]
 },
 "keyQs": [
  {
   "lv": 1,
   "who": "owner",
   "when": "The business owner wants \"approve with a note\"",
   "q": "Which conditions are you able to meet before go-live, and who on your team will own them?"
  },
  {
   "lv": 1,
   "who": "vendor",
   "when": "The file still lists the pre-acquisition provider",
   "q": "Which provider, model and version serve our requests today, confirmed in writing by the acquiring entity?"
  },
  {
   "lv": 1,
   "who": "leadership",
   "when": "A committee member asks what is being decided",
   "q": "Whether to approve DocAssist now, approve it with conditions, or withhold approval until the vendor's AI supply chain is visible."
  },
  {
   "lv": 2,
   "who": "vendor",
   "when": "The MCP connector defaults to every library",
   "q": "Can the connector be scoped to read-only on one library with dedicated credentials, and can we keep it disabled until then?"
  },
  {
   "lv": 2,
   "who": "owner",
   "when": "Artifact 2 credits a control that failed testing",
   "q": "If the review control worked for three of five changes, what residual rating can we honestly give this risk?"
  },
  {
   "lv": 2,
   "who": "leadership",
   "when": "Leadership asks why a named provider is still scenario C",
   "q": "Because the vendor has changed models without notice, and the acquirer hasn't confirmed the provider or our notification terms."
  },
  {
   "lv": 3,
   "who": "vendor",
   "when": "You are setting conditions precedent",
   "q": "Will the acquiring entity sign a change-notification clause and attest to the provider, model and sub-processors before we go live?"
  },
  {
   "lv": 3,
   "who": "owner",
   "when": "Residual risk remains after every condition",
   "q": "Will you accept the risk of a summary missing a fact despite review, and how will your team check recommendations before customer outcomes?"
  },
  {
   "lv": 3,
   "who": "leadership",
   "when": "Leadership must sign off the residual risks",
   "q": "These three risks remain after the conditions. For each, will you accept it, fund further treatment, or should we avoid the feature?"
  }
 ],
 "quiz": [
  {
   "id": "m14a-1a",
   "lv": 1,
   "bok": "I.A",
   "q": "In a risk assessment, what is residual risk?",
   "opts": [
    "The risk rating given before any controls have been considered at all",
    "The risk that the vendor has agreed to carry under the terms of its contract",
    "The average of all risk ratings recorded for an application in the matrix",
    "The risk that remains after the controls that actually work are taken into account"
   ],
   "a": 3,
   "term": "Residual risk",
   "def": "The risk that remains after effective controls are taken into account.",
   "sec": 3,
   "why": "Residual risk is what's left after effective controls. The rating before controls is inherent risk, and contract terms transfer cost rather than remove risk."
  },
  {
   "id": "m14a-1b",
   "lv": 1,
   "bok": "I.A",
   "q": "You fit a lock and an alarm to your shed. The chance it is broken into is lower, but not zero. What is the name for the risk that is left?",
   "opts": [
    "Inherent risk",
    "Transferred risk",
    "Residual risk",
    "Avoided risk"
   ],
   "a": 2,
   "term": "Residual risk",
   "def": "The risk that remains after effective controls are taken into account.",
   "sec": 3,
   "why": "What remains after your controls is residual risk. Inherent risk is the risk before the lock and alarm.",
   "twin": "m14a-1a"
  },
  {
   "id": "m14a-1c",
   "lv": 1,
   "bok": "IV.B",
   "q": "Under Appendix B, what does scenario C describe?",
   "opts": [
    "A vendor that uses a provider outside the approved ecosystem but has disclosed it in full",
    "A vendor that can't name its provider, changes models without notice, or can't explain data processing",
    "A vendor that uses an already approved model through an approved enterprise arrangement",
    "A vendor that builds and hosts its own model in its own environment without third parties"
   ],
   "a": 1,
   "term": "Appendix B scenario C",
   "def": "Undisclosed or uncontrolled: the vendor can't name its provider, changes models without notice, or can't explain data processing. Withhold approval.",
   "sec": 2,
   "why": "Scenario C is undisclosed or uncontrolled, and approval is withheld. A disclosed provider outside the ecosystem is B; an approved provider is A.",
   "c": [
    "C4",
    "C5"
   ]
  },
  {
   "id": "m14a-1d",
   "lv": 1,
   "bok": "II.D",
   "q": "Which ISO/IEC standard gives guidance on AI system impact assessment?",
   "opts": [
    "ISO/IEC 42005",
    "ISO/IEC 22989",
    "ISO/IEC 27001",
    "ISO/IEC 42006"
   ],
   "a": 0,
   "term": "ISO/IEC 42005",
   "def": "International guidance on carrying out AI system impact assessments (published 2025).",
   "sec": 4,
   "why": "ISO/IEC 42005 covers AI system impact assessment. 22989 is AI concepts and terminology, 27001 is information security management, and 42006 sets requirements for bodies certifying AI management systems."
  },
  {
   "id": "m14a-1e",
   "lv": 1,
   "bok": "IV.B",
   "q": "A supplier won't say whose AI their product uses and has switched it twice without telling you. Under the approval scenarios, how should you treat this?",
   "opts": [
    "As a normal case: do the standard security review and approve",
    "As a new-supplier case: run a short extra review and approve",
    "As the highest-concern case: hold approval until they are open about it",
    "As a low-concern case, since the product itself hasn't changed"
   ],
   "a": 2,
   "term": "Appendix B scenario C",
   "def": "Undisclosed or uncontrolled: the vendor can't name its provider, changes models without notice, or can't explain data processing. Withhold approval.",
   "sec": 2,
   "why": "An unnamed provider and unannounced changes are the scenario C pattern. Approval waits until transparency and controls are good enough.",
   "c": [
    "C4",
    "C5"
   ],
   "twin": "m14a-1c"
  },
  {
   "id": "m14a-1f",
   "lv": 1,
   "bok": "III.C",
   "q": "In an approval decision, what is a condition precedent?",
   "opts": [
    "A condition that must be met before go-live or before a feature is switched on",
    "A condition that applies after approval, such as periodic re-attestation",
    "A condition the vendor proposes, which the company may accept or decline",
    "A condition carried over unchanged from the previous approval of the app"
   ],
   "a": 0,
   "term": "Conditions precedent",
   "def": "Conditions that must be met before go-live or before a feature is enabled.",
   "sec": 2,
   "why": "Conditions precedent come before release. Ongoing obligations after approval are conditions subsequent.",
   "c": [
    "C6"
   ]
  },
  {
   "id": "m14a-1g",
   "lv": 1,
   "bok": "II.D",
   "q": "Which NIST AI RMF function covers prioritizing risk treatment and documenting residual risks?",
   "opts": [
    "MAP",
    "MEASURE",
    "MANAGE",
    "GOVERN"
   ],
   "a": 2,
   "term": "NIST AI RMF MANAGE function",
   "def": "The AI RMF function for prioritizing, responding to and monitoring AI risks, including documenting residual risk.",
   "sec": 4,
   "why": "MANAGE 1.2 to 1.4 cover prioritizing treatment, planning responses and documenting residual risk. MAP sets context, MEASURE assesses, GOVERN sets the culture and policies.",
   "ds": {
    "review": "2026-12-04",
    "src": "NIST AI RMF 1.0 and Playbook (airc.nist.gov), checked 4 Dec 2026; AI RMF 1.0 is under revision"
   }
  },
  {
   "id": "m14a-1h",
   "lv": 1,
   "bok": "I.A",
   "q": "Who should formally accept a residual risk for an AI application?",
   "opts": [
    "The assessor who rated the risk, since they understand it best",
    "The vendor's account manager, since the product belongs to the vendor",
    "A named leader with the authority to accept it, within the company's risk appetite",
    "Any member of the business team that uses the application each day"
   ],
   "a": 2,
   "term": "Risk acceptance",
   "def": "A decision by a leader with authority to tolerate a residual risk, recorded with a review date.",
   "sec": 3,
   "why": "Acceptance belongs to someone with authority over the risk. The assessor states and evidences it; the vendor can't accept risk on the company's behalf."
  },
  {
   "id": "m14a-2a",
   "lv": 2,
   "bok": "IV.B",
   "q": "DocAssist's vendor has now named its provider, which is outside the approved platform. Why is DocAssist still scenario C rather than B today?",
   "opts": [
    "Any provider outside the approved platform is automatically scenario C under Appendix B, once disclosed",
    "The vendor has changed models twice without notice and the acquirer hasn't confirmed the provider or notice terms",
    "The provider was disclosed by email rather than in the contract, and only contract terms count",
    "The business owner hasn't yet signed the residual risk acceptance, which scenario B requires first"
   ],
   "a": 1,
   "term": "Most severe applicable scenario",
   "def": "Applying the Appendix B scenario that the most concerning current fact supports.",
   "sec": 2,
   "why": "Naming the provider points to B, but changing models without notice is a scenario C condition. A provider outside the platform is B, not automatically C.",
   "c": [
    "C3",
    "C5"
   ]
  },
  {
   "id": "m14a-2b",
   "lv": 2,
   "bok": "IV.B",
   "q": "A builder finally tells you which firm makes your roof tiles, but has swapped tiles twice without asking. Why not just treat them like any newly named supplier?",
   "opts": [
    "Once the firm is named, earlier swaps no longer matter at all",
    "The unannounced swaps mean you still can't rely on knowing what you're getting",
    "Every new supplier must be treated as the highest concern anyway",
    "The builder should be replaced, whatever the tiles turn out to be"
   ],
   "a": 1,
   "term": "Most severe applicable scenario",
   "def": "Applying the Appendix B scenario that the most concerning current fact supports.",
   "sec": 2,
   "why": "Disclosure is one fact; unannounced changes are another, and the worse one sets the level of concern.",
   "c": [
    "C5"
   ],
   "twin": "m14a-2a"
  },
  {
   "id": "m14a-2c",
   "lv": 2,
   "bok": "III.C",
   "q": "Artifact 2 credits the model-change review control in full, but Artifact 4 found it reviewed only three of five changes. Why is that a problem for the residual rating?",
   "opts": [
    "Artifact 4 findings are advisory and should not influence Artifact 2 at all",
    "The residual rating should be raised to the maximum whenever a control fails",
    "A control that works more than half the time counts as fully effective",
    "Only controls that work can lower residual risk, so the rating is understated"
   ],
   "a": 3,
   "term": "Residual risk",
   "def": "The risk that remains after effective controls are taken into account.",
   "sec": 3,
   "why": "Residual risk should reflect tested reality. Partial operation earns partial credit, not full credit and not automatically the maximum rating.",
   "c": [
    "C5"
   ]
  },
  {
   "id": "m14a-2d",
   "lv": 2,
   "bok": "I.A",
   "q": "Why does the vendor's new MCP connector make the unassessed provider a bigger concern?",
   "opts": [
    "MCP connectors replace the model provider, so the provider assessment would have to start over",
    "MCP is a model in its own right, so DocAssist now relies on two unassessed providers",
    "Connectors slow down responses, so users will rely more heavily on unreviewed outputs",
    "It widens what company content can reach a model provider whose data handling hasn't been assessed"
   ],
   "a": 3,
   "term": "Compounding exposures",
   "def": "Risks in different layers that make each other worse when they occur together.",
   "sec": 1,
   "why": "The connector is not a model; it decides what the AI can reach. More reach into the repository means more content flowing to a provider nobody has assessed.",
   "c": [
    "C3",
    "C7"
   ]
  },
  {
   "id": "m14a-2e",
   "lv": 2,
   "bok": "I.A",
   "q": "A cleaner you haven't vetted is about to be given keys to every room instead of one. Why does that make vetting them more urgent?",
   "opts": [
    "Having more keys means they'll finish the cleaning faster and need less checking",
    "Keys are a separate matter that has nothing to do with whether they're trustworthy",
    "The more they can reach, the more is exposed if they turn out to be unreliable",
    "Once they have all the keys, vetting them won't make any difference"
   ],
   "a": 2,
   "term": "Compounding exposures",
   "def": "Risks in different layers that make each other worse when they occur together.",
   "sec": 1,
   "why": "Access and trust multiply: wide access for someone unvetted is worse than either problem alone.",
   "c": [
    "C7"
   ],
   "twin": "m14a-2d"
  },
  {
   "id": "m14a-2f",
   "lv": 2,
   "bok": "II.D",
   "q": "Which reference best supports the control \"require the acquirer to re-attest the model provider and sub-processors\" in Artifact 3?",
   "opts": [
    "NIST AI RMF MEASURE 2.11, evaluation of fairness and bias in model outputs",
    "NIST AI RMF GOVERN 6.1, policies and procedures for third-party AI risks",
    "ISO/IEC 22989, AI concepts and terminology used across the standard family",
    "The OECD principle of inclusive growth, sustainable development and well-being"
   ],
   "a": 1,
   "term": "Framework crosswalk",
   "def": "Mapping each control to the framework or legal reference that supports it.",
   "sec": 4,
   "why": "GOVERN 6.1 covers third-party AI risk policies, which is what re-attestation implements. The others are real references but don't support this control.",
   "c": [
    "C4"
   ],
   "ds": {
    "review": "2026-12-04",
    "src": "NIST AI RMF 1.0 and Playbook (airc.nist.gov), checked 4 Dec 2026; AI RMF 1.0 is under revision"
   }
  },
  {
   "id": "m14a-2g",
   "lv": 2,
   "bok": "IV.B",
   "q": "Which DocAssist condition should be a condition precedent rather than a condition subsequent?",
   "opts": [
    "Run output sampling against a baseline every week after DocAssist goes live",
    "Obtain the vendor's re-attestation of its provider and model every six months",
    "Reassess DocAssist whenever a change trigger is detected in future",
    "Keep the MCP connector off until it is scoped to read-only on the customer-letters library"
   ],
   "a": 3,
   "term": "Conditions precedent",
   "def": "Conditions that must be met before go-live or before a feature is enabled.",
   "sec": 2,
   "why": "Scoping must happen before the connector is switched on, or the exposure occurs first. Sampling, periodic re-attestation and trigger-based reassessment are ongoing obligations.",
   "c": [
    "C7"
   ]
  },
  {
   "id": "m14a-2h",
   "lv": 2,
   "bok": "I.A",
   "q": "Why check that every high-rated risk in Artifact 2 traces to a control in Artifact 3 and a test in Artifact 4?",
   "opts": [
    "Artifact 4 can only be exported once each of its rows links back to an Artifact 2 risk",
    "Auditors require the three artifacts to have the same number of rows in the same order",
    "A broken thread means a risk is either uncontrolled or relies on a control nobody has shown works",
    "It confirms that every risk has the same owner across all three of the artifacts"
   ],
   "a": 2,
   "term": "File consistency",
   "def": "Whether facts and threads agree across the artifacts, so one risk can be followed from intake to evidence.",
   "sec": 0,
   "why": "The trace shows whether the file's claims are supported. Rows needn't match one-to-one, and owners can differ by artifact."
  },
  {
   "id": "m14a-3a",
   "lv": 3,
   "bok": "IV.B",
   "q": "The committee meets in two days. DocAssist's provider is named but not approved, two model changes went unannounced after the acquisition, the acquirer hasn't confirmed notification terms, and an MCP connector is pending. What do you recommend?",
   "opts": [
    "Scenario B: approve now subject to a provider assessment, and handle the connector at the next renewal",
    "Scenario A: approve now, since a person reviews every recommendation before any customer outcome",
    "Reject DocAssist outright and ask the business owner to find a vendor on the approved platform",
    "Scenario C today: withhold approval, with conditions precedent that would make it approvable as scenario B"
   ],
   "a": 3,
   "term": "Conditional approval path",
   "def": "A recommendation that withholds approval now but sets checkable conditions that would make the application approvable.",
   "sec": 2,
   "why": "Silent changes put DocAssist in C today, but conditions give a defined path to B. Approving as B ignores the silent changes; rejecting outright skips a workable path.",
   "c": [
    "C2",
    "C3",
    "C5",
    "C7"
   ]
  },
  {
   "id": "m14a-3b",
   "lv": 3,
   "bok": "IV.B",
   "q": "A contractor is good but has changed materials twice without telling you, and their new owner hasn't returned your calls. Your board meets this week. What do you advise?",
   "opts": [
    "Approve them now, since their work has been good so far and the board is busy",
    "Not yet: set out what they must confirm in writing first, then approve once they have",
    "Drop them at once and start looking for a different contractor this week",
    "Approve them, then ask the new owner for details after the work begins"
   ],
   "a": 1,
   "term": "Conditional approval path",
   "def": "A recommendation that withholds approval now but sets checkable conditions that would make the application approvable.",
   "sec": 2,
   "why": "Hold approval, but say exactly what would change the answer. That keeps a good option open without accepting what you can't see.",
   "c": [
    "C5",
    "C6"
   ],
   "twin": "m14a-3a"
  },
  {
   "id": "m14a-3c",
   "lv": 3,
   "bok": "I.A",
   "q": "With every condition met, DocAssist can still produce a summary that misses a key fact, and a reviewer under time pressure may not catch it. How do you handle this in the file?",
   "opts": [
    "Record it as a residual risk with its rating and evidence, propose treatment, and route it to the business owner's leader to accept or treat",
    "Leave it out, since human review is a control and the risk is therefore treated",
    "Accept it yourself as the assessor, since you understand the risk better than anyone",
    "Ask the vendor to accept the risk in writing, since its model produces the summaries"
   ],
   "a": 0,
   "term": "Risk acceptance",
   "def": "A decision by a leader with authority to tolerate a residual risk, recorded with a review date.",
   "sec": 3,
   "why": "Human review lowers the risk but doesn't remove it. The assessor records and evidences it; acceptance sits with a leader with authority, not with the assessor or the vendor.",
   "c": [
    "C8"
   ]
  },
  {
   "id": "m14a-3e",
   "lv": 3,
   "bok": "I.A",
   "q": "Even after every safety step, a new staff rota could still leave a shift short now and then. Your manager will decide whether to go ahead. What do you hand over?",
   "opts": [
    "A plain note of the remaining risk, how likely it is, and options, for the manager to accept or not",
    "Nothing: the safety steps are in place, so there's no need to mention it",
    "Your own sign-off accepting the risk, so the manager doesn't have to",
    "A request that the staffing agency take responsibility for any gaps"
   ],
   "a": 0,
   "term": "Risk acceptance",
   "def": "A decision by a leader with authority to tolerate a residual risk, recorded with a review date.",
   "sec": 3,
   "why": "State what's left and let the person with authority decide. Hiding it, or deciding it yourself, takes the choice away from them.",
   "twin": "m14a-3c"
  },
  {
   "id": "m14a-3d",
   "lv": 3,
   "bok": "II.D",
   "q": "A committee member asks which framework supports keeping DocAssist's MCP connector disabled until it is properly scoped. What is the best answer?",
   "opts": [
    "ISO/IEC 22989, because it defines the terms used for AI systems and their components",
    "NIST AI RMF MAP 1.1, because it sets out the context in which the AI system will be used",
    "NIST AI RMF MANAGE 2.4: mechanisms to supersede, disengage or deactivate systems working outside intended use",
    "The OECD principle on inclusive growth, because the connector would improve productivity"
   ],
   "a": 2,
   "term": "Framework crosswalk",
   "def": "Mapping each control to the framework or legal reference that supports it.",
   "sec": 4,
   "why": "MANAGE 2.4 is the deactivation and disengagement expectation, which is what holding the connector off implements. The others are real but support different things.",
   "c": [
    "C7"
   ],
   "ds": {
    "review": "2026-12-04",
    "src": "NIST AI RMF 1.0 and Playbook (airc.nist.gov), checked 4 Dec 2026; AI RMF 1.0 is under revision"
   }
  },
  {
   "id": "m14a-3f",
   "lv": 3,
   "bok": "III.C",
   "q": "The business owner wants to go live on Monday with the vendor's MCP connector enabled, saying it can be tightened later. What is the best next step?",
   "opts": [
    "Go live with the connector on, and schedule a permissions review for the first month of use",
    "Go live with the connector off; enable it only once read-only scope and dedicated credentials are evidenced in Artifact 4",
    "Delay the whole go-live until the vendor removes the MCP connector from the product entirely",
    "Go live with the connector on, but ask users not to open sensitive libraries through it"
   ],
   "a": 1,
   "term": "Release readiness",
   "def": "Deciding a system or feature is ready to release against defined criteria and evidence.",
   "sec": 1,
   "why": "The connector is a separable feature: hold it until the condition precedent is met and evidenced. Enabling first creates the exposure; a user instruction isn't a control.",
   "c": [
    "C7"
   ]
  },
  {
   "id": "m14a-3g",
   "lv": 3,
   "bok": "IV.B",
   "q": "You're completing DocAssist's Artifact 6 entry. The only change-notification clause was signed with the pre-acquisition vendor, and the acquirer hasn't confirmed it. What do you record?",
   "opts": [
    "Change notice: in place, since a signed clause is on file and contracts normally transfer automatically",
    "Change notice: pre-acquisition clause, not yet confirmed by the acquirer; transparency limited; last verified before the acquisition",
    "Change notice: none, since the clause lapsed when the vendor was acquired and rebranded",
    "Change notice: to be decided by the committee, so the field is left blank for now"
   ],
   "a": 1,
   "term": "Change notification commitment",
   "def": "The vendor's contractual commitment to tell the customer before models or providers change.",
   "sec": 1,
   "why": "Record what you know and what you don't. Assuming the clause transferred, or that it lapsed, puts an unverified fact in the inventory.",
   "c": [
    "C5",
    "C6",
    "C9"
   ]
  },
  {
   "id": "m14a-3h",
   "lv": 3,
   "bok": "III.C",
   "q": "The residual risk of silent changes between detection runs is rated high, and the business wants to accept it so DocAssist can launch. What is your role?",
   "opts": [
    "Refuse to let the risk be accepted, since a high residual risk always means the application is rejected",
    "Lower the rating to medium so it falls within appetite and the launch can go ahead as planned",
    "Make sure acceptance is by a leader with authority, within appetite, recorded with monitoring and a review date",
    "Sign the acceptance on the business's behalf, since you rated the risk and know the evidence"
   ],
   "a": 2,
   "term": "Risk acceptance",
   "def": "A decision by a leader with authority to tolerate a residual risk, recorded with a review date.",
   "sec": 3,
   "why": "High residual risk can be accepted by the right person, on the record, with monitoring. Changing the rating to fit appetite, or signing it yourself, undermines the decision.",
   "c": [
    "C5"
   ]
  }
 ],
 "buildTitle": "Capstone: complete Artifacts 1–4 and 6 for DocAssist",
 "build": [
  {
   "art": "a1",
   "subject": "docassist",
   "title": "Artifact 1: the fields the complications changed",
   "intro": "Complete the remaining Artifact 1 fields for DocAssist. These are the ones the four complications changed: who else processes the data, what the connector lets DocAssist do, what it touches downstream, and what triggered reassessment.",
   "fields": [
    "subprocessors",
    "agents_autonomy",
    "downstream",
    "trigger"
   ],
   "guide": {
    "subprocessors": "Every downstream AI service provider that processes DocAssist data, including the foundation model provider and any the acquirer adds. Leadership cares because each one is a party the company has indirectly authorized.",
    "agents_autonomy": "What DocAssist can do on its own, not just recommend: search, tag, file, send. Leadership cares because acting is a different risk from advising.",
    "downstream": "The systems and customer outcomes DocAssist output or actions reach, and where a person must approve before anything consequential happens.",
    "trigger": "The change or changes that opened this reassessment: new provider, new AI feature, new MCP or integration, ownership change. This is what tells governance to look again next time."
   },
   "prompt": {
    "subprocessors": "Who processes DocAssist data besides the vendor? Which of these are confirmed by the acquirer, and which come only from pre-acquisition documents?",
    "agents_autonomy": "With the MCP connector enabled at its default scope, what could DocAssist do without a person? What scope do the conditions allow?",
    "downstream": "Which systems and customer decisions does DocAssist feed, and where is the human review step?",
    "trigger": "Which of the four complications are change triggers, and when did each occur?"
   },
   "example": {
    "agents_autonomy": "Today: recommends only; a person decides. With Halvern Connect at default scope it could also tag and file documents in every library without review. Condition: connector off until read-only on the customer-letters library with dedicated credentials; no write or filing actions approved.",
    "trigger": "Provider change (two unannounced model changes, Sep and Oct); new MCP integration (Halvern Connect announced); ownership change (acquisition by Halvern Group, July). Each requires reassessment under Artifact 3's change-trigger controls."
   }
  },
  {
   "art": "a2",
   "rows": true,
   "scope": "all",
   "add": true,
   "minRows": 1,
   "cols": [
    "rid",
    "likelihood",
    "severity",
    "inherent",
    "controls",
    "residual",
    "treatment",
    "owner"
   ],
   "title": "Artifact 2: rate and own every risk",
   "intro": "Complete every row in your risk matrix, and add any risk the complications revealed that isn't there yet (for example, the MCP connector's default scope, or silent changes after the acquisition).",
   "guide": {
    "rid": "A short unique ID, so a risk can be followed into Artifacts 3, 4 and 5.",
    "likelihood": "How likely, from 1 to 5, given what you now know about the vendor. Illustrative scores are a learning tool, not the company's risk appetite.",
    "severity": "How bad, from 1 to 5, if it happens, for customers and for the company.",
    "inherent": "The rating before controls. Leadership sees this to understand the size of the exposure.",
    "controls": "The controls in place or required as conditions, named as in Artifact 3.",
    "residual": "The rating after controls that Artifact 4 showed to work. A failed or untested control earns no credit.",
    "treatment": "Treat, transfer, avoid or accept, with the condition or action that carries it out.",
    "owner": "The person who owns the risk and, if it is accepted, who accepts it."
   },
   "prompt": {
    "rid": "Does each DocAssist risk have an ID you can reuse in the brief and the report?",
    "likelihood": "Has this likelihood changed since the acquisition, the silent changes or the connector announcement?",
    "severity": "If this happened to a customer writing about a medical hardship, how severe would it be?",
    "inherent": "Before any control, how large is this exposure?",
    "controls": "Which Artifact 3 controls address this risk, and which are conditions not yet in place?",
    "residual": "Which of those controls did Artifact 4 find effective? What does that leave?",
    "treatment": "Is this risk treated by a condition precedent, a condition subsequent, avoidance (connector off), or acceptance?",
    "owner": "Who will own this risk after approval, and is that person able to accept it?"
   },
   "example": "R-12 Silent model change after acquisition: likelihood 4, severity 4, inherent 16 (high). Controls: independent version detection (effective); review on detection (ineffective, 3 of 5). Residual: high until review is automated and retested. Treatment: treat, as a condition precedent (auto-open review on each detected change) plus acquirer re-attestation. Owner: claims operations manager."
  },
  {
   "art": "a3",
   "rows": true,
   "scope": "all",
   "add": true,
   "minRows": 1,
   "cols": [
    "owner",
    "reference",
    "monitoring"
   ],
   "title": "Artifact 3: owner, reference and monitoring for every control",
   "intro": "For every control in your framework, confirm the owner, one precise framework or legal reference, and what is monitored and when it escalates. Add controls the conditions require (for example, connector scoping before enablement).",
   "guide": {
    "owner": "The person accountable for the control operating. A control without an owner won't run.",
    "reference": "The one framework or legal reference that best supports the control, cited precisely (for example, NIST AI RMF GOVERN 6.1). One precise reference beats a list.",
    "monitoring": "What is watched, how often, the threshold, and who is told when it is breached. This is what Artifact 4 tests."
   },
   "prompt": {
    "owner": "Who owns this control for DocAssist after the acquisition? Is it still a real person in a current role?",
    "reference": "Which reference actually requires or recommends this control? Would it answer a committee member's \"says who?\"",
    "monitoring": "What would show this control failing for DocAssist, how soon would you know, and who would be told?"
   },
   "example": "Control: re-attestation of provider, model and sub-processors on any ownership change and every six months. Owner: third-party risk lead. Reference: NIST AI RMF GOVERN 6.1. Monitoring: attestation due-date tracked; overdue by 30 days escalates to the approval committee and the application's approval is reviewed."
  },
  {
   "art": "a6",
   "rows": true,
   "scope": "all",
   "minRows": 1,
   "cols": [
    "sensitive_sent",
    "integrations",
    "transparency",
    "change_notice",
    "last_verified"
   ],
   "title": "Artifact 6: bring the DocAssist entry up to date",
   "intro": "Complete the remaining inventory fields for every entry, starting with DocAssist. Record what is verified and what is not; this is the enterprise view of the AI the company has indirectly authorized.",
   "guide": {
    "sensitive_sent": "Which sensitive data categories reach the model provider (health, financial, customer identifiers). Leadership cares because this sets privacy and contractual exposure.",
    "integrations": "Each API, connector and MCP server, with its scope and status (enabled, pending, held off).",
    "transparency": "How much the vendor has disclosed about its models: full, partial, limited. Disclosure history counts.",
    "change_notice": "Whether a contractual change-notification commitment exists, with whom, and whether the current owner has confirmed it.",
    "last_verified": "The date of the last vendor attestation supporting the entry, not the date you last looked at it."
   },
   "prompt": {
    "sensitive_sent": "What does DocAssist send to the provider with each request, and would the connector add more?",
    "integrations": "What integrations does DocAssist have, and what is the status and scope of Halvern Connect?",
    "transparency": "Given that the model was called proprietary until the case study, how would you rate transparency today?",
    "change_notice": "Is the notification clause signed with the old vendor binding on the acquirer? What do you actually know?",
    "last_verified": "When did the vendor last attest to these facts, and was that before or after the acquisition?"
   },
   "example": "DocAssist: sensitive data sent: full letter text including health and financial hardship details. Integrations: provider API (enabled); Halvern Connect MCP (pending; held off by condition). Transparency: limited (provider named only after case study). Change notice: pre-acquisition clause; acquirer confirmation requested. Last verified: 30 June (pre-acquisition); re-attestation open."
  }
 ],
 "criteria": [
  "Artifact 1's sub-processor, autonomy, downstream and change-trigger fields reflect all four complications, and match the DocAssist entry in Artifact 6.",
  "Every Artifact 2 risk has likelihood, severity, inherent and residual ratings, a treatment and an owner, and residual ratings credit only controls that Artifact 4 found effective.",
  "Every Artifact 3 control has a current owner, one precise framework or legal reference, and monitoring and escalation expectations.",
  "The DocAssist Artifact 6 entry records sensitive data sent, integrations including the MCP connector's status, transparency, the change-notice position after the acquisition, and the date of the last attestation.",
  "The Appendix B decision is stated: the scenario that applies today, the recommendation, and conditions precedent and subsequent, each with an owner.",
  "The residual risks leadership must accept or treat are listed, each with a proposed treatment and a named owner."
 ],
 "briefPrompt": "In three or four sentences, give the committee the Appendix B scenario for DocAssist today and why, the conditions that would make it approvable, and the residual risks leadership must accept or treat, with their owners.",
 "explainPrompt": "Explain to the committee secretary why DocAssist is scenario C today even though its provider has been named, and what would move it to scenario B.",
 "terms": [
  {
   "t": "Residual risk",
   "d": "The risk that remains after effective controls are taken into account."
  },
  {
   "t": "Inherent risk",
   "d": "The risk rating before any controls are considered."
  },
  {
   "t": "Risk acceptance",
   "d": "A recorded decision by a leader with authority to tolerate a residual risk, with a review date."
  },
  {
   "t": "Appendix B scenario C",
   "d": "Undisclosed or uncontrolled provider: withhold approval until transparency and controls are sufficient."
  },
  {
   "t": "Conditions precedent",
   "d": "Conditions that must be met before go-live or before a feature is enabled."
  },
  {
   "t": "Conditions subsequent",
   "d": "Ongoing obligations after approval, such as re-attestation and monitoring."
  },
  {
   "t": "Compounding exposures",
   "d": "Risks in different layers that make each other worse when they occur together."
  },
  {
   "t": "File consistency",
   "d": "Facts and threads that agree across the artifacts, so one risk can be followed from intake to evidence."
  },
  {
   "t": "Framework crosswalk",
   "d": "Mapping each control to the framework or legal reference that supports it."
  }
 ],
 "refs": [
  {
   "t": "IAPP AIGP Body of Knowledge v2.1",
   "u": "https://assets.contentstack.io/v3/assets/bltd4dd5b2d705252bc/blt0d33152fd20bc134/AIGP_Cert%20BOK.pdf",
   "note": "the full Body of Knowledge, for a final review across all four domains"
  },
  {
   "t": "IAPP free study guides",
   "u": "https://iapp.org/certify/free-study-guides",
   "note": "AIGP study guide"
  },
  {
   "t": "Official AIGP practice exam (IAPP)",
   "note": "take before booking the exam"
  },
  {
   "t": "NIST AI RMF Playbook: MANAGE",
   "u": "https://airc.nist.gov/airmf-resources/playbook/manage/",
   "note": "MANAGE 1.2 to 1.4, risk treatment and residual risk"
  }
 ]
};
