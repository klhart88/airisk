# M10 Release readiness, monitoring and incidents. Part C (last unit). BoK III.C. Concerns C5, C6.
# Helpers Q, K are injected by tools/gen_unit.py. In Q, the FIRST option is the correct one.

UNIT = {
  "focus": "Deciding a system is ready, then watching it.",
  "objectives": [
    "Assess release readiness against criteria.",
    "Set monitoring, periodic assessment and maintenance schedules.",
    "Manage and document incidents, find root causes, and meet disclosure duties, including when a vendor changes a model silently."
  ],
  "verified": "Reviewed 4 Dec 2026: NIST AI 600-1 (July 2024) actions; NIST AI RMF 1.0 subcategories; EU AI Act Art. 73 timelines (AI Act Service Desk text), with high-risk application dates per Regulation (EU) 2026/1744.",
  "primer": [
    {"h": "Release readiness: deciding a system is ready", "body": """
<p><b>The situation.</b> Fine-tuned DocAssist has finished its pilot. The vendor says it is "production ready." The business owner wants to switch it on for the whole claims team on Monday. Ready by whose criteria?</p>
<p>Release readiness is a go/no-go decision against criteria set <i>before</i> testing, not after. For a deployer of a vendor system, typical criteria are:</p>
<ul>
<li><b>Performance on your own data.</b> Accuracy and error rates measured on a held-back sample of the company's documents, against thresholds agreed in the design (M8). Vendor benchmarks are an input, not the test.</li>
<li><b>Known limitations documented.</b> Document types, languages or cases where it performs badly, written down for users.</li>
<li><b>Adversarial testing.</b> Red-teaming for prompt injection, leakage of sensitive data and harmful outputs.</li>
<li><b>Impact assessment signed</b>, with its mitigations in place, not just planned.</li>
<li><b>Human oversight working.</b> Reviewers trained, review steps built into the workflow, override recorded.</li>
<li><b>Monitoring live before go-live.</b> If the monitoring isn't running on day one, the first weeks are unwatched.</li>
<li><b>Rollback and fallback.</b> A tested way to switch the AI off and return to a manual process.</li>
<li><b>Incident route agreed</b> with the vendor: who calls whom, how fast.</li>
</ul>
<p>NIST AI 600-1 is candid about the limits of testing: current pre-deployment test methods may be inadequate or mismatched to the deployment context, and lab benchmarks often fail to predict real-world behaviour. That is why the deployer's own testing on its own documents matters, and why readiness includes monitoring: testing reduces uncertainty, it does not remove it.</p>
<p class="callout">The decision belongs to an accountable owner, recorded with the evidence for each criterion. "The vendor says it's ready" is a claim; the readiness record is the evidence.</p>"""},
    {"h": "Monitoring: what to watch after go-live", "body": """
<p><b>The situation.</b> Three months after go-live, DocAssist's error rate has crept up. Nobody noticed, because nobody was measuring it. A complaint found it first.</p>
<p>AI systems change after release even when nobody touches them: the documents arriving change (data drift), the relationship between inputs and the right answer shifts (concept drift), and vendors update models. Monitoring watches for that. The NIST AI RMF asks for it directly: MEASURE 2.4 expects the functionality and behaviour of the system and its components to be monitored in production, and MANAGE 4.1 expects post-deployment monitoring plans to be implemented.</p>
<p>What to monitor for a system like DocAssist:</p>
<ul>
<li><b>Output quality:</b> a regular sample of summaries checked by a person against the source letter.</li>
<li><b>Override and acceptance rates:</b> a sudden rise in overrides suggests worse outputs; a rise in blind acceptance suggests over-reliance.</li>
<li><b>Drift in inputs:</b> new document types, languages or volumes the system wasn't tested on.</li>
<li><b>Fairness signals:</b> outcomes compared across customer groups where it is lawful to do so.</li>
<li><b>User feedback and complaints,</b> routed to the owner, not just the help desk.</li>
<li><b>Vendor changes:</b> model, version, provider and configuration (next section).</li>
</ul>
<p>Every monitored measure needs three things to be a control rather than a dashboard: a <b>threshold</b> (what level triggers action), an <b>owner</b> (who acts), and an <b>escalation path</b> (what happens if the threshold is crossed). Controls are classified by what they do: <b>preventive</b> controls stop a problem (contract terms, approval gates), <b>detective</b> controls find it (monitoring, sampling), and <b>corrective</b> controls fix it (rollback, retraining, notification).</p>
<p>In this program, monitoring controls are defined in Artifact 3 here and their evidence is tested in Artifact 4 in M13: define in 3, test in 4.</p>"""},
    {"h": "Silent model changes", "body": """
<p><b>The situation.</b> On Tuesday morning, DocAssist's summaries are shorter, blunter and more likely to recommend declining a request. The vendor's release notes show nothing new. The model behind DocAssist has changed, and nobody told the company.</p>
<p>This is concern C5. A vendor, or the vendor's model provider, can switch provider, upgrade a model version, change the system prompt or adjust settings without notifying customers. The application, its name and its contract stay the same while the risk profile changes. Because nothing new was requested, the company's application process never sees it (concern C6).</p>
<p>Controls work in layers:</p>
<ul>
<li><b>Preventive: contract terms.</b> Advance notice of changes to provider, model or version, and a right to test or delay. NIST AI 600-1 action GV-6.2-007 suggests vendor contracts address liability for system changes over time (such as fine-tuning, drift and decay) and request notification of serious incidents.</li>
<li><b>Detective: a fixed test set run on a schedule.</b> A set of reference documents (sometimes called a golden set) sent through DocAssist daily or weekly, with outputs compared to a baseline. A change in tone, length or recommendation shows up even if nobody announced it.</li>
<li><b>Detective: version capture.</b> Logging the model identifier or version returned with each response, where the vendor exposes it, and alerting when it changes.</li>
<li><b>Detective: periodic vendor attestation</b> that the model, provider and data practices recorded in Artifact 6 are still accurate.</li>
<li><b>Corrective: a change-response procedure.</b> When a change is detected, treat it as a change trigger: assess, retest against readiness criteria, and decide whether to continue, restrict or roll back.</li>
</ul>
<p class="callout">A contract clause alone is a promise. The company should also be able to detect a change itself, because a vendor that forgets to notify is indistinguishable from one that chose not to.</p>"""},
    {"h": "Periodic assessment and maintenance schedules", "body": """
<p><b>The situation.</b> DocAssist's assessment file was completed a year ago. Since then the vendor has been acquired, a new document type has been added and the model has been upgraded twice. The file still says everything is fine.</p>
<p>Monitoring catches events. Periodic assessment steps back and asks whether the whole picture still holds. NIST AI RMF GOVERN 1.5 calls for ongoing monitoring and periodic review of the risk management process and its outcomes, with responsibilities clearly defined.</p>
<p>A workable schedule is set by risk tier:</p>
<ul>
<li><b>Continuous or daily:</b> automated checks such as the fixed test set, version capture and error alerts.</li>
<li><b>Monthly or quarterly:</b> human review of sampled outputs, override trends, complaints and fairness signals.</li>
<li><b>Annually, or more often for high-risk use:</b> full reassessment, refreshed impact assessment, vendor re-attestation of models, providers, sub-processors and data practices, and an update of Artifacts 1 and 6.</li>
<li><b>On any change trigger:</b> a new feature, integration, data source, use, model or provider, or an ownership change at the vendor. These don't wait for the calendar.</li>
</ul>
<p><b>Maintenance</b> is what follows when monitoring or review finds a problem: adjusting prompts or settings, retraining or re-tuning, tightening human review, restricting use to cases where performance is good, or retiring the system. NIST AI RMF MANAGE 2.4 expects mechanisms, with assigned responsibilities, to supersede, disengage or deactivate AI systems that perform outside their intended use. Decommissioning should be planned before it is needed, including what happens to the company's data held by the vendor.</p>
<p>Write the schedule into Artifact 3 as monitoring and escalation expectations for each control, so it is owned and testable.</p>"""},
    {"h": "Incidents: manage, find the root cause, disclose", "body": """
<p><b>The situation.</b> The tone change has been running for three days. In that time, DocAssist recommended declining 140 hardship requests, and handlers accepted most of them. Is this an incident, and what do you owe to whom?</p>
<p>NIST AI 600-1 describes an AI incident as an event in which AI development, use or malfunction directly or indirectly contributes to harm, such as injury, disruption, violation of rights, or harm to property or communities. Customers wrongly declined is harm. An incident process for AI follows the familiar shape, with AI-specific steps:</p>
<ol>
<li><b>Detect and log.</b> From monitoring, users, complaints or the vendor.</li>
<li><b>Contain.</b> Switch off the feature, roll back, or move to human-only review for the affected work.</li>
<li><b>Assess impact.</b> Which customers and decisions were affected, over what period. Logs of inputs, outputs and model versions make this possible; without them it is guesswork.</li>
<li><b>Find the root cause.</b> Model or version change? Prompt change? New data? An integration? A user practice? Fix the cause, not only the symptom.</li>
<li><b>Remediate.</b> Re-review affected cases, correct outcomes, and add or strengthen the control that should have caught it.</li>
<li><b>Communicate and disclose.</b> To affected customers where required, to the vendor, and to regulators where the law requires it. NIST AI RMF MANAGE 4.3 expects incidents and errors to be communicated to relevant AI actors, including affected communities.</li>
<li><b>Review.</b> An after-action review that checks the response worked (NIST AI 600-1 MG-4.3-001), recorded for audit.</li>
</ol>
<p><b>Disclosure duties.</b> These depend on the law and the system. If personal data was exposed, data breach rules apply. Under the EU AI Act, providers of high-risk AI systems must report serious incidents to market surveillance authorities: immediately, and no later than 15 days after becoming aware; within 2 days for a widespread infringement or serious disruption of critical infrastructure; within 10 days where a person has died. Deployers that identify a serious incident must inform the provider. For stand-alone high-risk systems these obligations apply from 2 December 2027 under the Digital Omnibus on AI; check current dates before relying on them. Contracts should also require the vendor to tell the company promptly about incidents on its side.</p>"""}
  ],
  "scene": {
    "title": "Overnight",
    "product": "DocAssist",
    "idle": "DocAssist · claims inbox, Tuesday 09:10",
    "intro": "Fine-tuned DocAssist went live for the claims team last month. On Tuesday morning, Dana messages you: something is off with the summaries. You call her and the vendor.",
    "cast": [
      {"id": "dana", "name": "Dana", "role": "Claims operations manager", "tone": "c1"},
      {"id": "raj", "name": "Raj", "role": "Vendor solutions engineer", "tone": "c2"},
      {"id": "you", "name": "You", "role": "AI risk assessor", "tone": "c3"}
    ],
    "beats": [
      {"intro": True},
      {"who": "dana", "say": "Since Saturday the summaries read differently. Shorter, blunter, and it keeps recommending we decline hardship requests. My team has been going along with it.", "note": ["rows:a3"]},
      {"cap": "Dana sends two summaries of near-identical letters, a week apart.",
       "action": {"aid": "compare", "label": "Compare last week's and today's summaries", "note": True,
                  "a": "Last Tuesday: 'Customer requests a 60-day pause after hospitalization; eligible for hardship review. Suggest: route to hardship team.' Today: 'Payment pause requested. Two missed payments. Suggest: decline; standard terms apply.'"}},
      {"who": "raj", "say": "We haven't shipped a release in three weeks. Nothing's changed on our side."},
      {"who": "you", "say": "Let me check what DocAssist says about itself.",
       "action": {"aid": "version", "label": "Ask DocAssist for its model information", "q": "What model and version are you running?",
                  "a": "DocAssist is powered by our proprietary document intelligence engine. (No version information available.)"}},
      {"cap": "The company has no record of which model version produced which summary, and no test that would have flagged the change.", "note": ["rows:a3"]},
      {"who": "dana", "say": "We've probably processed about 140 hardship letters since Saturday."},
      {"who": "you", "think": "Something changed under DocAssist with no release note, and customers may already be affected. What do I need to find out and do, right now and after?"},
      {"pause": True, "prompt": "What would you ask here?", "options": [
        {"lv": 1, "q": "Did you release an update over the weekend?", "note": "Asks about the vendor's release process only.",
         "outcome": "Your L1 question got a truthful \"no\" and stopped there. The real change, in the provider's model underneath, went unexamined, the affected hardship cases stayed as decided, and nothing was put in place to catch the next change.",
         "branch": [
           {"who": "raj", "say": "No release. Maybe your team's letters are just different this week."},
           {"who": "dana", "say": "Maybe. I'll tell the team to read more carefully."},
           {"cap": "Two months later, an internal audit sample finds a pattern.",
            "action": {"aid": "audit", "label": "Show the audit note", "note": True,
                       "a": "Audit note: hardship declines rose 3x from one weekend onward. Vendor later confirmed its provider auto-upgraded the base model that weekend. No monitoring control, no incident record, no customer remediation. Affected decisions not yet reviewed."}, "note": ["rows:a3"]},
           {"who": "dana", "say": "So it was the model all along, and we never treated it as an incident."}
         ]},
        {"lv": 2, "q": "Did the underlying model, its version or its provider change, even if you didn't ship a release? Can you show us the version history?", "note": "Looks beneath the vendor's release notes (C5).",
         "outcome": "Your L2 question found the silent change: the provider auto-upgraded the base model. But it was handled as a vendor fix, not an incident: the 140 affected cases weren't reviewed, and no monitoring control was defined to catch the next one.",
         "branch": [
           {"who": "raj", "say": "Let me check... Our provider moved us to a new model version on Saturday. We're on an auto-upgrade setting. I didn't know it had happened."},
           {"who": "you", "say": "Then pin the old version until we've retested. We'll need notice of any future change.", "note": ["rows:a3"]},
           {"cap": "The vendor pins the previous version by the afternoon. Summaries return to normal.",
            "action": {"aid": "pin", "label": "Show the vendor's confirmation", "note": True,
                       "a": "Vendor confirmation: model version pinned to the prior release. Auto-upgrade disabled for your tenant. Note: summaries produced Saturday to Tuesday were generated by the new version."}, "note": ["rows:a3"]},
           {"who": "dana", "say": "Good. But what about the hardship letters we already declined?"}
         ]},
        {"lv": 3, "q": "Let's treat this as an incident: confirm whether the model, version, prompt or provider changed; contain it by moving hardship letters to human-only review; identify every affected case; find the root cause; and set a monitoring control so we detect the next change ourselves.", "note": "Contains, investigates, remediates and adds a detective control.",
         "outcome": "Your L3 question ran it as an incident. Containment came first, the provider's silent auto-upgrade was found as the root cause, all 140 affected cases went back for human review, and a fixed weekly test set plus version logging went into Artifact 3 as monitoring controls, with a contract notice clause to follow.",
         "branch": [
           {"who": "dana", "say": "Hardship letters go to people only, starting now. I'll pull the list of everything since Saturday."},
           {"who": "raj", "say": "Found it. Our provider auto-upgraded the base model on Saturday. I'll pin the old version and send you the change log."},
           {"who": "you", "say": "Thanks. We'll log the incident, re-review the 140 cases, and add two controls: a fixed test set run weekly against a baseline, and version capture on every response. And we need a change-notice clause in the contract.", "note": ["rows:a3"]},
           {"cap": "The incident record names the root cause, the affected customers and the remediation. Artifact 3 gains monitoring controls that don't depend on the vendor remembering to call."}
         ]}
      ]},
      {"end": True, "takeaway": "A silent model change is a change trigger and can be an incident. Contain first, find the root cause beneath the vendor's release notes, remediate affected cases, and define monitoring controls that detect the next change without relying on notice.",
       "terms": ["Silent model change", "Fixed test set (golden set)", "AI incident", "Detective control"], "sec": 2}
    ]
  },
  "keyQs": [
    K(1, "vendor", "A vendor says its system is \"production ready\"", "Ready against which criteria, tested on what data, and can we see the results?"),
    K(1, "vendor", "You want to know about future changes", "Will you notify us before the model, version or provider behind this application changes?"),
    K(1, "owner", "Go-live is scheduled", "Is monitoring running from day one, and who watches it?"),
    K(2, "vendor", "Outputs changed but there was no release", "Did the underlying model, version, prompt or provider change, including automatic upgrades by your provider?"),
    K(2, "owner", "A monitoring dashboard has been built", "For each measure, what threshold triggers action, who acts, and where does it escalate?"),
    K(2, "vendor", "You need to switch the AI off in a hurry", "How do we roll back or disable the AI feature, and how quickly, without losing the rest of the service?"),
    K(3, "owner", "Behaviour changed and customers may be affected", "Can we contain now, then identify every affected case from logs and re-review them?"),
    K(3, "vendor", "You want to detect changes yourselves", "Can you return the model identifier with each response, and will you support a fixed test set we run on a schedule?"),
    K(3, "leadership", "Leadership asks whether this could happen again", "Yes, unless we can detect changes ourselves. We've added a weekly fixed test set, version logging and a contract notice clause.")
  ],
  "quiz": [
    # ---------- L1 Aware ----------
    Q("m10-1a", 1, "III.C", "What is a silent model change?",
      ["A change to the model, version or provider behind an application that happens without notice to customers", "A model update that the vendor announces in advance and releases outside business hours", "A change in the volume of documents a model processes, recorded in the vendor's usage logs", "A model that stops responding without an error message, so users think it is still working"],
      "Silent model change", "A change to the model, version, provider or configuration behind an application, made without notifying customers.", 2,
      "The defining feature is the absence of notice. The application looks the same while the system underneath, and its risk profile, has changed.", c=["C5"]),
    Q("m10-1b", 1, "III.C", "A tool you use starts writing in a different style overnight, though its maker announced nothing. What is the most likely term for what happened?",
      ["A silent model change", "A planned outage", "A user error", "A licence renewal"],
      "Silent model change", "A change to the model, version, provider or configuration behind an application, made without notifying customers.", 2,
      "Changed behaviour with no announcement points to a change in the model underneath. That is why companies monitor for it themselves.", c=["C5"], twin="m10-1a"),
    Q("m10-1c", 1, "III.C", "What is model drift?",
      ["A decline or change in a model's performance after release as its inputs or environment change", "The gradual increase in a model's licence cost over the life of a vendor contract", "The movement of a model's hosting from one cloud region to another for cost reasons", "A deliberate update by the vendor to make the model's answers shorter and faster"],
      "Model drift", "A change or decline in a model's performance after release, caused by changes in its inputs or environment.", 1,
      "Drift happens even when nobody changes the model, because the world it works on changes. Monitoring is how it is caught."),
    Q("m10-1d", 1, "III.C", "Which is a detective control for an AI application?",
      ["Running a fixed set of reference documents through the system weekly and comparing outputs to a baseline", "A contract clause requiring the vendor to give notice before changing the underlying model", "An approval gate that blocks go-live until the impact assessment has been signed", "Rolling back to the previous model version after a problem has been confirmed"],
      "Detective control", "A control that finds a problem after it occurs, such as monitoring or sampling.", 1,
      "Detective controls find problems. Contract clauses and approval gates are preventive; rolling back is corrective."),
    Q("m10-1e", 1, "III.C", "What is a fixed test set (sometimes called a golden set) used for in monitoring?",
      ["Sending the same reference inputs through a system on a schedule to detect changes in its outputs", "Training the model on a small set of perfect examples before it is released to users", "Storing the best outputs the system has produced to show regulators during an audit", "Giving new users a set of examples so they learn how to write good prompts"],
      "Fixed test set (golden set)", "A set of reference inputs run through a system on a schedule and compared to a baseline to detect changes.", 2,
      "Because the inputs never change, any change in outputs points to a change in the system. It detects silent changes without relying on the vendor.", c=["C5"]),
    Q("m10-1f", 1, "III.C", "Every Monday, a team runs the same ten sample letters through its AI tool and compares the results with last week's. What is this practice for?",
      ["Spotting when the tool's behaviour has changed", "Training the tool to write better letters", "Keeping the tool's licence active", "Measuring how fast the team types"],
      "Fixed test set (golden set)", "A set of reference inputs run through a system on a schedule and compared to a baseline to detect changes.", 2,
      "Same inputs, compared over time: a change in the results means something changed in the tool.", c=["C5"], twin="m10-1e"),
    Q("m10-1g", 1, "III.C", "What does release readiness mean for an AI system?",
      ["A go/no-go decision against criteria set in advance, such as performance on representative data and monitoring in place", "The date on which the vendor's engineering team finishes building the final version of the system", "The point at which the business owner's budget for the system has been fully approved and allocated", "The vendor's confirmation that its own internal benchmark tests have all been passed successfully"],
      "Release readiness", "A go/no-go decision against criteria set before testing, recorded with evidence by an accountable owner.", 0,
      "Readiness is judged against criteria agreed in advance, with evidence. A vendor's statement or a finished build is not the same thing."),
    Q("m10-1h", 1, "III.C", "In NIST AI 600-1, what is an AI incident?",
      ["An event where AI development, use or malfunction directly or indirectly contributes to harm", "Any change to an AI system's configuration that was not approved by the change board", "A complaint from a user about the speed or availability of an AI application", "A vendor's failure to deliver an AI feature by the date promised in the contract"],
      "AI incident", "An event in which AI development, use or malfunction directly or indirectly contributes to harm.", 4,
      "The definition turns on harm, direct or indirect. An unapproved change or a missed deadline may be a problem, but it is an incident when it contributes to harm."),

    # ---------- L2 Conversant ----------
    Q("m10-2a", 2, "III.C", "Why should a deployer test a vendor's AI on its own documents before release, even if the vendor's benchmarks are strong?",
      ["Lab benchmarks often fail to predict behaviour in a specific deployment, so the deployer needs evidence on its own data", "Vendor benchmarks are always falsified, so any figure the vendor provides should be disregarded entirely", "Testing on company documents is the only way to train the model on the company's own business vocabulary", "Regulators require every deployer to repeat every vendor benchmark before any AI system goes live"],
      "Release readiness", "A go/no-go decision against criteria set before testing, recorded with evidence by an accountable owner.", 0,
      "NIST AI 600-1 notes that benchmarks often fail to predict real-world behaviour. The deployer's test measures performance in its own context, without implying the vendor is dishonest."),
    Q("m10-2b", 2, "III.C", "Why is a contract clause requiring notice of model changes not enough on its own?",
      ["It is a promise; the company also needs a way to detect changes itself, in case notice doesn't come", "Contract clauses about model changes cannot be enforced against vendors under most legal systems", "A notice clause stops the vendor from improving the model, which harms the company's interests", "Notice clauses apply only to changes of provider, not to changes of model version or settings"],
      "Change notification vs. detection", "A preventive contract term paired with a detective control, so changes are caught even without notice.", 2,
      "A preventive control can fail silently. Pairing it with detection (a fixed test set, version capture) catches the vendor that forgot as well as the one that chose not to tell.", c=["C5"]),
    Q("m10-2c", 2, "III.C", "Your supplier has promised in writing to tell you before it changes its AI. Why still check for changes yourself?",
      ["Because a promise can be forgotten, and you'd only find out from the damage", "Because written promises from suppliers are never legally valid", "Because checking yourself means you can stop paying the supplier", "Because the supplier is not allowed to change its AI at all"],
      "Change notification vs. detection", "A preventive contract term paired with a detective control, so changes are caught even without notice.", 2,
      "A promise only works if it's kept. Your own check catches the change when the promise isn't.", c=["C5"], twin="m10-2b"),
    Q("m10-2d", 2, "III.C", "What turns a monitoring dashboard into a monitoring control?",
      ["A threshold that triggers action, an owner who acts, and an escalation path", "A larger number of charts covering every measure the vendor can provide", "Real-time updates rather than daily or weekly refreshes of the figures", "Access for every employee so anyone can see the system's performance"],
      "Monitoring control", "A monitored measure with a threshold, an owner and an escalation path.", 1,
      "Without a threshold, an owner and escalation, a dashboard shows problems but nobody is obliged to act. That is the difference an auditor will test."),
    Q("m10-2e", 2, "III.C", "Why is a silent model change a reassessment trigger, not just a technical event?",
      ["It changes the system's behaviour and risk profile without any new request reaching the approval process", "It always breaches data protection law, which requires a full reassessment by the privacy team", "It means the vendor has been acquired, which is an automatic trigger under most contracts", "It invalidates the vendor's licence, so the application must be procured again from scratch"],
      "Change-triggered reassessment", "Reassessing an application when its AI changes, rather than only when a new application is requested.", 2,
      "Concerns C5 and C6 together: the risk changed but nothing was submitted. A change trigger brings it back into assessment.", c=["C5", "C6"]),
    Q("m10-2f", 2, "III.C", "Why does root-cause analysis matter for an AI incident, beyond fixing the immediate symptom?",
      ["The same symptom can come from a model change, a prompt change, new data or a user practice, and only the cause tells you which control failed", "Root-cause analysis is needed only for the incident report to regulators, not for fixing the system itself", "It shows which employee was responsible, so that disciplinary action can be taken quickly and visibly", "It determines how much compensation the vendor must pay under the service level agreement"],
      "Root-cause analysis", "Finding the underlying cause of an incident so that the right control is fixed, not just the symptom.", 4,
      "Reverting the model fixes the symptom; knowing it was an unannounced auto-upgrade tells you to add notice terms and detection. Blame is not the point."),
    Q("m10-2g", 2, "III.C", "Under the EU AI Act, who must report a serious incident involving a high-risk AI system to market surveillance authorities, and how does a deployer fit in?",
      ["The provider reports; a deployer that identifies a serious incident must inform the provider", "The deployer reports; the provider is only informed if the deployer decides it is relevant", "Both report separately within 24 hours, using the same European incident template", "Neither reports; serious incidents are handled privately under the parties' contract"],
      "Serious incident reporting", "The EU AI Act duty on providers of high-risk systems to report serious incidents to market surveillance authorities within set deadlines.", 4,
      "Article 73 places the reporting duty on providers. Deployers have a duty to inform the provider when they identify a serious incident.",
      ds={"review": "2026-12-04", "src": "EU AI Act Art. 73 (AI Act Service Desk text); application dates per Regulation (EU) 2026/1744"}),
    Q("m10-2h", 2, "III.C", "A team puts a chart of its AI tool's error rate on a screen in the office. Nobody is named to act on it and nothing says when a number is too high. Why isn't that yet a real check?",
      ["Nobody has to act, and nothing says when to act or who to tell", "The chart should be shown on every employee's own computer screen", "The chart needs to refresh every minute rather than once a day", "Error rates are the wrong thing to measure for an AI tool"],
      "Monitoring control", "A monitored measure with a threshold, an owner and an escalation path.", 1,
      "A chart only becomes a control with a trigger level, an owner and an escalation path. Otherwise problems are visible but nobody is obliged to act.", twin="m10-2d"),

    # ---------- L3 Applied ----------
    Q("m10-3a", 3, "III.C", "DocAssist's summaries change tone overnight and start recommending declines. The vendor says it shipped no release. About 140 hardship letters have been processed since. What should you do first?",
      ["Contain it by moving hardship letters to human-only review, then investigate whether the model, version or provider changed", "Ask the claims team to read DocAssist's summaries more carefully and continue using the system as normal", "Wait for the vendor's next scheduled release notes to see whether they explain the change in behaviour", "Terminate the DocAssist contract immediately and inform all customers that their claims will be reprocessed"],
      "Incident containment", "Limiting an incident's harm first, for example by switching to human-only review, before investigating.", 4,
      "Customers may be harmed now, so containment comes first. Telling staff to be careful is not containment, and termination skips the investigation.", c=["C5"]),
    Q("m10-3b", 3, "III.C", "An AI tool your team relies on suddenly starts giving harsher advice, and staff have been following it for three days. What's the first thing to do?",
      ["Stop relying on it for those cases right away, then find out what changed", "Keep using it while you wait for the supplier to explain", "Tell staff to use their judgement and carry on as before", "Cancel the contract and announce it to all customers"],
      "Incident containment", "Limiting an incident's harm first, for example by switching to human-only review, before investigating.", 4,
      "Stop the harm first, then investigate. Waiting lets it continue; cancelling skips finding the cause.", c=["C5"], twin="m10-3a"),
    Q("m10-3c", 3, "III.C", "After an incident, the vendor confirms its provider auto-upgraded the base model. The vendor pins the old version. What still needs to happen?",
      ["Identify and re-review affected cases, record the incident and root cause, and add a control to detect future changes", "Nothing further: pinning the old version has removed the cause, so the incident can be closed today", "Ask the vendor to apologize in writing, then close the incident without changing any of the controls", "Move all claims work to a different vendor's tool before the end of the current quarter"],
      "Incident remediation", "Correcting affected outcomes, recording the root cause and strengthening the control that should have caught the incident.", 4,
      "Pinning fixes the system going forward. Customers already affected need their cases reviewed, and the missing control needs to exist before the next change.", c=["C5", "C6"]),
    Q("m10-3d", 3, "III.C", "You are defining monitoring controls for DocAssist in Artifact 3. Which entry is most complete?",
      ["Weekly fixed test set compared to baseline; owner: AI risk; detective; alert on tone or recommendation shift beyond threshold; escalate to business owner within one day", "Monitor DocAssist's outputs regularly to make sure that they remain accurate, helpful and appropriate for customers", "The vendor monitors model performance continuously and will report any significant issues to the company", "Dashboard of DocAssist usage statistics made available to the claims team and to the IT service desk"],
      "Monitoring control", "A monitored measure with a threshold, an owner and an escalation path.", 1,
      "Only the first names what is checked, how often, by whom, the control type, the threshold and the escalation. The others are intentions or rely entirely on the vendor."),
    Q("m10-3e", 3, "III.C", "The business owner wants fine-tuned DocAssist live for the whole team on Monday. Testing on company documents is done and the impact assessment is signed, but monitoring won't be ready for two weeks. What do you recommend?",
      ["Delay full release, or limit it to a small group with manual sampling, until monitoring is live", "Release on Monday as planned, since testing passed and monitoring can be added later", "Cancel the release and repeat all testing once monitoring is ready in two weeks' time", "Release on Monday and ask the vendor to monitor on the company's behalf in the meantime"],
      "Release readiness", "A go/no-go decision against criteria set before testing, recorded with evidence by an accountable owner.", 0,
      "Monitoring live at go-live is a readiness criterion; without it, the first weeks are unwatched. A limited release with manual sampling is a proportionate middle path."),
    Q("m10-3f", 3, "III.C", "Your supplier has fixed a fault that made its AI tool give customers wrong advice for a week. The supplier says the matter is closed. What is still left for you to do?",
      ["Find the customers who got wrong advice, put it right, and add a check that would catch it next time", "Nothing, because the supplier fixed the fault and said the matter is closed", "Ask the supplier for a written apology and keep it on file", "Switch to a different supplier before anything else happens"],
      "Incident remediation", "Correcting affected outcomes, recording the root cause and strengthening the control that should have caught the incident.", 4,
      "The fix stops new harm. The people already affected still need their cases put right, and a missing check needs adding.", c=["C5"], twin="m10-3c"),
    Q("m10-3g", 3, "III.C", "A provider of a high-risk AI system in the EU becomes aware of a serious incident that is not a widespread infringement and involves no death. What is the reporting deadline under Article 73, once the obligation applies?",
      ["Immediately, and no later than 15 days after becoming aware", "Within 72 hours, matching the GDPR breach notification period", "Within 30 days, as part of the next periodic compliance report", "Only at the next annual conformity assessment of the system"],
      "Serious incident reporting", "The EU AI Act duty on providers of high-risk systems to report serious incidents to market surveillance authorities within set deadlines.", 4,
      "Article 73 sets 15 days as the general outer limit, with shorter limits for widespread infringements or critical infrastructure (2 days) and deaths (10 days). The 72-hour period is GDPR's, for personal data breaches.",
      ds={"review": "2026-12-04", "src": "EU AI Act Art. 73(2)-(4) (AI Act Service Desk text); stand-alone high-risk application date 2 Dec 2027 per Regulation (EU) 2026/1744"}),
    Q("m10-3h", 3, "III.C", "A year after go-live, DocAssist's vendor has been acquired, a new document type has been added and the model has changed twice. The assessment file hasn't been updated. What should the schedule have required?",
      ["Reassessment on each change trigger, plus a periodic review with vendor re-attestation, set by risk tier", "A full reassessment every five years, in line with the company's standard application review cycle", "No reassessment, because the original approval covers the application for as long as the contract runs", "A reassessment only if a customer complaint or regulator inquiry is received about DocAssist"],
      "Periodic assessment", "A scheduled step-back review of an AI system's assessment, vendor attestations and controls, set by risk tier.", 3,
      "Each of those events is a change trigger that shouldn't wait for the calendar, and a periodic review with re-attestation catches what triggers miss.", c=["C6"])
  ],
  "buildTitle": "Artifact 3: monitoring controls for DocAssist",
  "build": [{
    "art": "a3", "rows": True, "cols": ["principle", "risk", "control", "owner", "ctype", "monitoring"], "minRows": 3,
    "title": "Monitoring controls (defined here, tested in Artifact 4 in M13)",
    "intro": "Add at least three monitoring controls to Artifact 3 for DocAssist. Include one that detects a silent model change without relying on the vendor. These are defined here; M13 records the evidence that they operate.",
    "guide": {
      "principle": "The governance principle the control serves, such as accountability, transparency or reliability. Leadership cares because it ties each control to a stated commitment.",
      "risk": "The specific risk the control addresses, in a sentence. A control without a named risk can't be judged for adequacy.",
      "control": "What is done, how often and on what: specific enough that someone could test it. \"Monitor outputs\" isn't testable; \"weekly fixed test set of 25 letters compared to baseline\" is.",
      "owner": "The role accountable for operating the control and acting on its results. Leadership cares because an unowned control is not operated.",
      "ctype": "Preventive (stops it), detective (finds it) or corrective (fixes it). A good set for one risk usually has more than one type.",
      "monitoring": "The threshold that triggers action, who is told, how fast, and what happens next. This is what makes it a control rather than a report."
    },
    "prompt": {
      "principle": "Which principle from Artifact 3 (set in M3) does each DocAssist monitoring control serve?",
      "risk": "What went wrong in the scene that each control would address: silent model change, output quality decline, over-reliance, unreviewed hardship cases?",
      "control": "How would the company detect the Saturday model change next time without waiting for the vendor? What else should be sampled or logged?",
      "owner": "Who should run each control: the AI risk function, the claims operations manager, the vendor manager?",
      "ctype": "Is each control preventive, detective or corrective? Do the controls together cover more than one type?",
      "monitoring": "What threshold triggers escalation for each control, to whom, and within what time? When does it become an incident?"
    },
    "example": "Reliability | Vendor or provider changes the model without notice, altering recommendations | Weekly: run a fixed set of 25 reference letters through DocAssist and compare length, tone and recommendation to the approved baseline | AI risk analyst | Detective | Any recommendation change on more than 2 of 25 letters, or a marked tone shift: alert the business owner within one business day, open a change-trigger review and, if customers may be affected, an incident"
  }],
  "criteria": [
    "At least three monitoring controls are recorded for DocAssist.",
    "At least one control detects a silent model change without relying on the vendor's notice.",
    "Each control is specific enough to test: what, how often, on what.",
    "Each control has an owner and a type, and the set includes more than one type.",
    "Each control states a threshold, who is told and how fast, and when it becomes an incident."
  ],
  "briefPrompt": "In three or four sentences, tell leadership what Part C found about DocAssist: what the fine-tuning impact assessment showed, what the vendor could and could not evidence about its training data, and whether the company can now detect a silent model change, with your recommendation.",
  "explainPrompt": "Explain to a business owner why a vendor's promise to notify you of model changes isn't enough, and what the company should do itself.",
  "terms": [
    {"t": "Release readiness", "d": "A go/no-go decision against criteria set before testing, recorded with evidence."},
    {"t": "Model drift", "d": "A change or decline in a model's performance after release as inputs or environment change."},
    {"t": "Silent model change", "d": "A change to the model, version, provider or configuration made without notifying customers."},
    {"t": "Fixed test set (golden set)", "d": "Reference inputs run on a schedule and compared to a baseline to detect changes."},
    {"t": "Preventive, detective, corrective", "d": "Controls that stop a problem, find it, or fix it."},
    {"t": "Monitoring control", "d": "A monitored measure with a threshold, an owner and an escalation path."},
    {"t": "AI incident", "d": "An event where AI development, use or malfunction contributes to harm."},
    {"t": "Root-cause analysis", "d": "Finding the underlying cause of an incident so the right control is fixed."}
  ],
  "refs": [
    {"t": "IAPP AIGP Body of Knowledge and study guide", "u": "https://iapp.org/certify/free-study-guides", "note": "Domain III.C"},
    {"t": "OWASP Top 10 for LLM Applications (2026)", "u": "https://genai.owasp.org/llm-top-10/", "note": "risks to keep watching after release"},
    {"t": "NIST AI 600-1 Generative AI Profile", "u": "https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf", "note": "pre-deployment testing and incident disclosure (Appendix A); MG-4.1 and MG-4.3 actions"}
  ]
}
