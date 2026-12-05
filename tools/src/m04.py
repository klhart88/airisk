# M4 Privacy law applied to AI. Part B. BoK II.A. Concern C8.
# Helpers Q, K are injected by tools/gen_unit.py. In Q, the FIRST option is the correct one.
# Legal content: checked 4 Dec 2026 against GDPR text (Arts 5, 9, 28; gdpr-info.eu), Virginia Code
# 59.1-578 and 59.1-580 (law.lis.virginia.gov), CPPA announcement of 23 Sep 2025, 11 CCR 7050 (via prighter.com),
# MultiState (28 Oct 2026) on state law count, European Parliament Legislative Train (updated 20 Nov 2026) on the Digital Omnibus.

DS_CPPA = {"review": "2026-12-04", "src": "CPPA announcement, 23 Sep 2025: CCPA regulations effective 1 Jan 2026; ADMT compliance from 1 Jan 2027"}
DS_7050 = {"review": "2026-12-04", "src": "Cal. Code Regs. tit. 11, s. 7050(a)(3), service provider internal use"}
DS_VA = {"review": "2026-12-04", "src": "Va. Code 59.1-578(A)(5) and 59.1-580(A)"}
DS_SPI = {"review": "2026-12-04", "src": "Cal. Civ. Code 1798.140(ae) and 1798.121 (CCPA as amended by CPRA)"}

UNIT = {
  "focus": "How existing privacy duties apply when personal data reaches AI.",
  "objectives": [
    "Apply transparency, lawful basis, purpose limitation and minimization to an AI use case.",
    "Explain controller obligations and the extra care sensitive data requires.",
    "Identify when customer data sent to a third-party model raises privacy risk."
  ],
  "verified": "Legal points reviewed 4 Dec 2026 against the GDPR text (Arts 4, 5, 6, 9, 22, 28, 35), Virginia Code 59.1-578 and 59.1-580, the CCPA and its regulations (CPPA, 23 Sep 2025), and the EU Digital Omnibus status (European Parliament, 20 Nov 2026).",
  "primer": [
    {"h": "Where personal data meets AI, and who is responsible", "body": """
<p><b>The situation.</b> A vendor says, "We're just a processor. Your data is safe with us." The privacy screening ticks a box and moves on. But nobody has checked what happens to the data after it leaves the vendor's application.</p>
<p><b>Where personal data enters an AI application.</b> Privacy law doesn't care that it's AI; it cares where personal data goes. In a tool like DocAssist that is at five points: the <i>input</i> (the customer letter), <i>grounding</i> (older letters retrieved from the library), the <i>output</i> (a summary is personal data too), <i>logs and retention</i> at the vendor and its model provider, and possible <i>training or improvement</i> use.</p>
<p><b>Controller and processor.</b> Under the GDPR, the <b>controller</b> decides the purposes and means of processing (Article 4(7)); the <b>processor</b> processes personal data on the controller's behalf (Article 4(8)). The company deploying DocAssist is the controller of its customers' data. The vendor is normally a processor, and the model provider it calls is a <i>sub-processor</i>.</p>
<ul>
<li>A controller may only use processors that give sufficient guarantees of appropriate safeguards (Article 28(1)).</li>
<li>The processor must act only on the controller's documented instructions, set out in a contract (Article 28(3)(a)).</li>
<li>A processor may not bring in another processor without the controller's written authorization, specific or general; under a general authorization it must give notice of changes so the controller can object (Article 28(2)).</li>
<li>A processor that decides the purposes and means of processing itself is treated as a controller for that processing (Article 28(10)).</li>
</ul>
<p><b>US equivalents.</b> Most US state comprehensive privacy laws (Virginia's is the common model) use the same controller and processor terms and require a contract that limits the processor to the controller's instructions. California's CCPA uses <i>business</i> and <i>service provider</i>, with similar limits on what a service provider may do with the data.</p>
<p class="callout">"Processor" is a description of behaviour, not a label the vendor chooses. If the vendor uses your customers' data for its own purposes, it is no longer acting only for you.</p>"""},
    {"h": "The core principles, applied to an AI use", "body": """
<p><b>The situation.</b> Claims staff want DocAssist to summarize every incoming letter, retrieve all of the customer's past letters for context, and keep summaries indefinitely "in case they're useful." Each part sounds reasonable. Each one touches a privacy principle.</p>
<p>GDPR Article 5 sets out the principles. US state laws echo most of them, especially data minimization and purpose limits.</p>
<ul>
<li><b>Lawfulness, fairness and transparency</b> (5(1)(a)). There must be a lawful basis, and customers must be told how their data is used, including the recipients or categories of recipients (Articles 13 and 14). If a privacy notice doesn't cover sending letters to an AI service, transparency is a gap.</li>
<li><b>Purpose limitation</b> (5(1)(b)). Data collected to handle a customer's request shouldn't be reused for an incompatible purpose. Training a vendor's general model is a different purpose from answering this customer.</li>
<li><b>Data minimization</b> (5(1)(c)). Only what is adequate, relevant and necessary. Does the summarizer need account numbers? Does retrieval need every past letter, or the last two? Virginia's law requires collection to be limited to what is "adequate, relevant, and reasonably necessary" (59.1-578(A)(1)).</li>
<li><b>Accuracy</b> (5(1)(d)). An AI summary that omits or invents facts creates inaccurate personal data, which then drives decisions.</li>
<li><b>Storage limitation</b> (5(1)(e)). Keep it no longer than needed. Prompts, outputs and provider logs all count.</li>
<li><b>Integrity and confidentiality</b> (5(1)(f)), plus <b>accountability</b> (5(2)): the controller must be able to show compliance.</li>
</ul>
<p><b>Lawful basis.</b> Article 6(1) gives six: consent, contract, legal obligation, vital interests, public task and legitimate interests. For an AI tool used to handle customer correspondence, the basis is usually the one already used for that correspondence (often contract or legitimate interests). Legitimate interests needs a documented balancing test: the purpose, the necessity, and whether customers' interests override it. Consent is often a poor fit for operational processing, because it must be freely given and can be withdrawn at any time.</p>
<p>The EDPB's Opinion 28/2024 on AI models (December 2024) confirms that legitimate interests can support AI development or deployment only after that three-step test, and that the reasonable expectations of the people concerned weigh heavily in it.</p>"""},
    {"h": "Sensitive data needs extra care", "body": """
<p><b>The situation.</b> A customer letter says the writer was in hospital and has lost their job. Both facts matter to how the company should respond. Only one of them is a special category under the GDPR, but both call for care.</p>
<p><b>GDPR special categories (Article 9(1)).</b> Racial or ethnic origin, political opinions, religious or philosophical beliefs, trade union membership, genetic data, biometric data used to uniquely identify a person, health data, and data about sex life or sexual orientation. Processing is prohibited unless an Article 9(2) condition applies, such as explicit consent, legal claims, or employment and social protection law. Health details in a letter are special category data; financial hardship and job loss are not, though they still reveal vulnerability and need careful handling.</p>
<p><b>US state laws.</b> Most comprehensive state laws define <i>sensitive data</i> and set a higher bar for it. Virginia's law, the common template, says a controller may not process sensitive data without the consumer's consent (59.1-578(A)(5)); its definition includes a mental or physical health diagnosis. California's CCPA defines <i>sensitive personal information</i> more widely: it includes health information, government ID numbers, account log-ins and financial account numbers with their access codes, and precise geolocation. Consumers can limit its use to what is necessary to provide the goods or services they asked for (Civil Code 1798.121).</p>
<p><b>Sector law and exemptions.</b> Many state laws exempt entities or data already covered by sector laws such as GLBA (financial institutions) or HIPAA (health information). Check scope with privacy counsel before assuming which law applies to which data.</p>
<p><b>What extra care looks like in an AI review.</b></p>
<ul>
<li>Know which sensitive categories reach the model. Record them in Artifact 1, layer 3.</li>
<li>Confirm the condition or consent that covers that processing.</li>
<li>Minimize or redact before sending where the task allows it.</li>
<li>Require that sensitive inputs are excluded from training and kept for the shortest period.</li>
<li>Treat sensitive data as a trigger for an impact assessment (next sections).</li>
</ul>"""},
    {"h": "\"Service improvement\": when the vendor uses your inputs", "body": """
<p><b>The situation.</b> DocAssist's terms say the vendor may use "customer inputs and outputs for service improvement." It sounds harmless. It could mean fixing bugs, or it could mean training a model that serves every other customer, using your customers' hardship and health letters.</p>
<p><b>Why the wording matters under the GDPR.</b> A processor may process personal data only on the controller's documented instructions (Article 28(3)(a)). If the vendor uses the data to improve its own general product, it is deciding the purpose itself and may be treated as a controller for that processing (Article 28(10)). That raises three problems: the vendor needs its own lawful basis; the company's privacy notice may not cover the disclosure; and purpose limitation is strained, because customers sent the letter to resolve their own issue.</p>
<p><b>Under the CCPA.</b> The regulations do allow a service provider to use personal information internally "to build or improve the quality of" its services, provided it does not use that information to perform services for another business (11 CCR 7050(a)(3)). So a narrow improvement clause is not automatically a breach, but using your customers' letters to train a model offered to other clients goes further than that allowance permits.</p>
<p><b>Questions that turn a vague clause into facts.</b></p>
<ol>
<li>What exactly does "service improvement" include: debugging, quality review, evaluation, fine-tuning, or training?</li>
<li>Does it apply to the vendor only, or also to the model provider behind it?</li>
<li>Is the data de-identified first, and how?</li>
<li>Can the company opt out, and is the opt-out the default in an enterprise contract?</li>
<li>How long are inputs and outputs kept, by whom, and where?</li>
</ol>
<p class="callout">The fix is usually contractual: no training or fine-tuning on company data, improvement use limited to the company's own service, defined retention, sub-processors listed and flowed down, and notice before any change.</p>
<p>Many enterprise AI terms already exclude training on customer data. The point of the review is to confirm it in writing for both the vendor and its model provider, not to assume it.</p>"""},
    {"h": "Assessments and automated decisions", "body": """
<p><b>The situation.</b> DocAssist recommends next steps on hardship letters, and staff mostly accept them. The privacy team asks whether this needs an assessment, and whether customers have rights about decisions that AI influences.</p>
<p><b>Impact assessments.</b> The GDPR requires a <b>data protection impact assessment (DPIA)</b> before processing that is likely to result in a high risk to individuals, particularly when using new technologies (Article 35). Large-scale processing of health data, or systematic evaluation that affects people, are typical triggers. Virginia's law requires a documented <b>data protection assessment</b> for processing sensitive data and for profiling that presents a reasonably foreseeable risk of unfair treatment, financial injury or other substantial injury, among other activities (59.1-580(A)). California's CCPA regulations, effective 1 January 2026, require risk assessments for certain processing, with attestations due to the regulator by 1 April 2028.</p>
<p><b>Automated decisions.</b> GDPR Article 22 gives people the right not to be subject to a decision based <i>solely</i> on automated processing that has legal or similarly significant effects, subject to exceptions with safeguards such as the right to human intervention. A human in the loop only takes a process outside Article 22 if the review is meaningful: the reviewer has the authority, the information and the time to change the outcome. A reviewer who approves almost every recommendation without reading the source is close to rubber-stamping.</p>
<p>California's regulations on automated decisionmaking technology (ADMT) apply to businesses that use ADMT to make significant decisions about consumers, with compliance required from <b>1 January 2027</b> (CPPA, 23 September 2025). They include pre-use notice and rights to opt out of, and access information about, that use.</p>
<p class="callout">For DocAssist, the privacy question and the oversight question are the same question: does a person genuinely decide, with the source in front of them?</p>
<p>Record the outcome in Artifact 1: which assessment applies, who owns it, and whether human review is meaningful enough to rely on.</p>"""},
    {"h": "The landscape, and what is changing", "body": """
<p><b>The situation.</b> A colleague asks, "Which privacy law applies to this tool?" The honest answer is usually "several," depending on where the customers are, what data it is and what sector the company is in.</p>
<ul>
<li><b>EU and UK.</b> The GDPR (and the UK GDPR) applies to processing of personal data in the context of an establishment in the EU or UK, or to offering goods or services to, or monitoring, people there. Transfers of personal data outside the EU need a transfer mechanism under GDPR Chapter V, which matters when a model provider processes data in another country.</li>
<li><b>United States.</b> There is no comprehensive federal privacy law. As of October 2026, 24 states have comprehensive consumer privacy laws, depending on whether Florida's narrower law is counted (MultiState, 28 October 2026); four were enacted in 2026. Most follow the Virginia template (controller and processor duties, sensitive-data consent, data protection assessments); California's CCPA is the most detailed. Sector laws such as GLBA and HIPAA sit alongside them.</li>
<li><b>AI-specific laws</b> (M6) add their own duties on top of privacy law; they don't replace it.</li>
</ul>
<p><b>Dated note: the EU Digital Omnibus.</b> In November 2025 the European Commission proposed a Digital Omnibus that would amend the GDPR, including provisions on processing personal data for AI. As of 20 November 2026 it is still a proposal under negotiation: the Council adopted its negotiating mandate on 21 October 2026, and the Parliament's committees are working on more than 1,750 amendments (European Parliament Legislative Train). Assess against the GDPR as it stands, and recheck before relying on any proposed change. (This is separate from the Digital Omnibus on AI, which amended the EU AI Act and is covered in M6.)</p>
<p class="callout">Privacy law already applies to AI. You don't need to wait for new AI rules to ask what data goes where, on what basis, for how long, and for whose purposes.</p>"""}
  ],
  "scene": {
    "title": "\"For service improvement\"",
    "product": "DocAssist",
    "idle": "DocAssist · vendor terms and data processing",
    "intro": "DocAssist's contract is up for signature. The privacy analyst has flagged one line in the vendor's data processing terms. You join a call with her and the business owner, who wants the contract signed this week.",
    "cast": [
      {"id": "priya", "name": "Priya", "role": "Privacy analyst", "tone": "c1"},
      {"id": "dana", "name": "Dana", "role": "Claims operations manager (business owner)", "tone": "c2"},
      {"id": "you", "name": "You", "role": "AI risk assessor", "tone": "c3"}
    ],
    "beats": [
      {"intro": True},
      {"who": "priya", "say": "The vendor signs as our processor, which is standard. But there's a clause I don't like."},
      {"cap": "Priya shares the clause.", "note": ["a1:docassist:training_use", "a1:docassist:retention", "a1:docassist:flows", "rows:a2"],
       "action": {"aid": "clause", "label": "Show the data processing clause", "note": True,
                  "a": "Section 4.3: \"Vendor and its service providers may use Customer Inputs and Outputs, including in aggregated or de-identified form, for service improvement and the development of new features.\" Section 7.1: \"Inputs are retained for up to 30 days.\""}},
      {"who": "dana", "say": "Every vendor has a clause like that. It just means they fix bugs."},
      {"who": "priya", "say": "Our letters include health details and hardship situations. We take them in to handle each customer's own request, and that's all our privacy notice covers. I want to know what \"improvement\" means before we sign.", "note": ["a1:docassist:sensitive_categories", "a1:docassist:lawful_basis"]},
      {"cap": "You check the vendor's public help center.",
       "action": {"aid": "help", "label": "Ask the vendor help center about training", "q": "Are customer documents used to train DocAssist's AI?",
                  "a": "DocAssist continuously improves its models using anonymized customer interactions. Enterprise customers can request an opt-out through their account manager."}},
      {"who": "dana", "say": "There you go, it's anonymized. Can we sign?"},
      {"who": "you", "think": "\"Anonymized\" by whom, how, and before or after it reaches the model provider? And if they're improving their own models with our customers' letters, are they still only acting for us?"},
      {"pause": True, "prompt": "What would you ask here?", "options": [
        {"lv": 1, "q": "Do you use our data to train your AI?", "note": "Asks the obvious yes-or-no question.",
         "outcome": "Your L1 question got a reassuring answer about anonymization, but nobody pinned down what \"service improvement\" covers, whether the model provider also uses the data, or which sensitive data is involved. The clause was signed as written.",
         "branch": [
           {"who": "dana", "say": "I asked the account manager. She says only anonymized data is used, and it's industry standard."},
           {"who": "priya", "say": "That's a sales answer. The contract still says \"service improvement and new features\" for the vendor and its service providers.", "note": ["a1:docassist:training_use", "a1:docassist:flows"]},
           {"cap": "The contract is signed unchanged. A month later, a customer asks a question nobody can answer.", "note": ["rows:a2", "a1:docassist:sensitive_categories"],
            "action": {"aid": "dsar", "label": "Show the customer's request", "note": True,
                       "a": "Customer request: \"I sent you a letter about my medical treatment. Has it been used to train any AI system, and by which companies?\" Internal note: vendor has not confirmed which service providers received the letter or whether it was de-identified before use."}},
           {"who": "priya", "say": "We're the controller. We have to answer her, and we can't."}
         ]},
        {"lv": 2, "q": "What exactly does \"service improvement\" include, does it cover training or fine-tuning, and can we opt out in the contract?", "note": "Turns the clause into specific uses and a contractual fix.",
         "outcome": "Your L2 question got training excluded by contract for the vendor. But it didn't ask about the model provider behind it, the health data in scope, or the retention, so layer 3 of Artifact 1 still has gaps.",
         "branch": [
           {"who": "priya", "say": "The vendor confirms it includes fine-tuning their summarization model. They'll add an enterprise opt-out to the contract.", "note": ["a1:docassist:training_use"]},
           {"who": "dana", "say": "Great. Opt out, sign, done."},
           {"cap": "The opt-out is added for the vendor. Nobody asked whether \"its service providers\" includes the third-party LLM provider, which keeps inputs for 30 days under its own terms.", "note": ["a1:docassist:flows", "a1:docassist:retention", "rows:a2"]},
           {"who": "priya", "say": "We fixed our contract with the vendor. We don't know what the provider's terms say."}
         ]},
        {"lv": 3, "q": "If the vendor and its model provider use our customers' letters for their own improvement, they're acting as controllers, not just processors. Which data, including health data, would be used, by whom, for how long, and can we contract it out for both before we sign?", "note": "Covers role, sensitive data, the sub-processor, retention and the contractual fix.",
         "outcome": "Your L3 question covered the controller-processor issue, the health data in scope, the model provider as sub-processor and the retention, and got a contractual fix for all of them. Layer 3 of Artifact 1 and two privacy risks in Artifact 2 were recorded from it.",
         "branch": [
           {"who": "priya", "say": "Right. If they train on health letters for their own product, they need their own lawful basis, and our privacy notice doesn't cover it. That's a problem for us as controller.", "note": ["a1:docassist:lawful_basis", "a1:docassist:sensitive_categories", "rows:a2"]},
           {"who": "dana", "say": "So what do we need from them?"},
           {"who": "you", "say": "No training or fine-tuning on our data by the vendor or the model provider; improvement use limited to our own service; the provider listed as a sub-processor with the same terms; retention set and justified; and notice before any change.", "note": ["a1:docassist:training_use", "a1:docassist:flows", "a1:docassist:retention"]},
           {"cap": "The vendor agrees to an enterprise addendum. Artifact 1 records the lawful basis, health data as a sensitive category, 30-day retention at the provider, no training use, and the data flow through the sub-processor.", "note": ["a1:docassist:lawful_basis", "a1:docassist:sensitive_categories", "a1:docassist:retention", "a1:docassist:training_use", "a1:docassist:flows", "rows:a2"]}
         ]}
      ]},
      {"end": True, "takeaway": "\"Service improvement\" can turn a processor into a controller of your customers' data. Find out what it covers, who it covers (including the model provider), which sensitive data is in scope and how long it's kept, and fix it in the contract before you sign.",
       "terms": ["Controller and processor", "Purpose limitation", "Special category data", "Sub-processor"], "sec": 3}
    ]
  },
  "keyQs": [
    K(1, "vendor", "A vendor says it's \"just a processor\"", "Do you or your model provider use our data for any purpose of your own, including improvement or training?"),
    K(1, "owner", "A tool will process customer letters", "Do the letters include health, financial or other sensitive information?"),
    K(1, "owner", "Retrieval pulls older documents into each request", "Does the task need all past letters, or only the recent ones?"),
    K(2, "vendor", "Terms allow use for \"service improvement\"", "Does that include training or fine-tuning, does it apply to your model provider too, and can we opt out in the contract?"),
    K(2, "vendor", "The vendor says data is \"anonymized\"", "Anonymized by whom, using what method, and before or after it reaches the model provider?"),
    K(2, "leadership", "Leadership asks if privacy law applies to AI tools", "Yes, it already does: lawful basis, purpose limits, minimization and retention apply whatever the technology."),
    K(3, "vendor", "Health data reaches a third-party model", "Which sub-processors receive it, under what terms, how long is it kept, and is it excluded from training in writing?"),
    K(3, "owner", "Staff mostly accept the tool's recommendations", "Is the human review meaningful enough that decisions aren't solely automated, and is an impact assessment needed?"),
    K(3, "leadership", "Leadership wants the contract signed this week", "We can sign once training on our customers' data is excluded for both the vendor and its model provider.")
  ],
  "quiz": [
    # ---------- L1 Aware ----------
    Q("m04-1a", 1, "II.A", "Under the GDPR, what is a controller?",
      ["The party that decides the purposes and means of processing personal data", "The party that processes personal data on another organization's behalf", "The public authority that supervises compliance with data protection law", "The person whose personal data is collected, stored or processed"],
      "Controller", "The party that decides the purposes and means of processing personal data (GDPR Article 4(7)).", 0,
      "The controller decides why and how. Processing on another's behalf describes a processor; the supervisor is the data protection authority.", c=["C8"]),
    Q("m04-1b", 1, "II.A", "Your company collects customer letters and decides to use a vendor's AI tool to summarize them. In privacy terms, what is your company?",
      ["The controller: it decides why and how the data is used", "The processor: it handles the data for the vendor", "The regulator: it sets the rules for the vendor", "The data subject: the letters were sent to it"],
      "Controller", "The party that decides the purposes and means of processing personal data (GDPR Article 4(7)).", 0,
      "The company chose the purpose and the tool, so it's the controller. The vendor acts for it as a processor.", c=["C8"], twin="m04-1a"),
    Q("m04-1c", 1, "II.A", "Which of these is a special category of personal data under GDPR Article 9?",
      ["Information about a person's health", "A person's bank account number", "A person's home address", "A person's employment history"],
      "Special category data", "Personal data the GDPR protects more strictly (Article 9), including health, genetic, biometric, racial or ethnic origin, religious belief and sexual orientation data.", 2,
      "Health data is a special category. Bank details are sensitive in practice and under some US laws, but they aren't an Article 9 category.", c=["C8"]),
    Q("m04-1d", 1, "II.A", "What does the GDPR principle of purpose limitation require?",
      ["Data collected for specified purposes isn't further processed in a way incompatible with them", "Data is kept for no longer than is necessary for the purposes it was collected for", "Only the minimum data that is adequate and relevant to the purpose is collected", "Each purpose for processing is approved in advance by the relevant national data protection authority"],
      "Purpose limitation", "Personal data collected for specified purposes must not be further processed in a way incompatible with them (GDPR Article 5(1)(b)).", 1,
      "Purpose limitation is about reuse. Keeping data no longer than needed is storage limitation, and collecting only what's needed is data minimization."),
    Q("m04-1e", 1, "II.A", "How many lawful bases for processing does GDPR Article 6(1) set out?",
      ["Six: consent, contract, legal obligation, vital interests, public task, legitimate interests", "Four: consent, contract, legal obligation and legitimate interests, with no others", "Three: consent, contract and legitimate interests, each of which requires a balancing test first", "Two: consent, or a specific authorization granted by the supervisory authority"],
      "Lawful basis", "One of the six grounds in GDPR Article 6(1) that makes processing lawful.", 1,
      "There are six. Consent is only one of them, and often not the best fit for operational processing."),
    Q("m04-1f", 1, "II.A", "Under California's CCPA, what right do consumers have over their sensitive personal information?",
      ["To limit its use to what is necessary to provide the goods or services they requested", "To require that it is never collected by any business without written consent", "To have it deleted automatically after twelve months, whatever the purpose", "To block any transfer of it to a service provider, including for core services"],
      "Sensitive personal information (CCPA)", "A CCPA category including health information, government IDs, account log-ins with credentials and precise geolocation, which consumers can limit the use of.", 2,
      "The CCPA gives a right to limit use and disclosure to what's necessary for the requested service (Civil Code 1798.121). It doesn't impose a blanket consent requirement or automatic deletion.", c=["C8"], ds=DS_SPI),
    Q("m04-1g", 1, "II.A", "When does GDPR Article 35 require a data protection impact assessment (DPIA)?",
      ["Before processing likely to result in a high risk to individuals, especially with new technologies", "After any personal data breach, to work out whether regulators and the people affected need to be notified", "Every year, for each system that processes the personal data of EU residents", "Only when the processing relies on consent as its lawful basis under Article 6"],
      "DPIA", "A data protection impact assessment, required by GDPR Article 35 before processing likely to result in high risk.", 4,
      "A DPIA comes before high-risk processing. Breach assessments are a separate duty, and a DPIA isn't an annual exercise or tied to consent.", c=["C8"]),
    Q("m04-1h", 1, "II.A", "A customer's letter mentions a hospital stay, their bank details and their address. Which detail does EU privacy law treat as a specially protected type of data?",
      ["The hospital stay, because it is health information", "The bank details, because they are financial", "The address, because it shows where they live", "None of them, because they were sent by letter"],
      "Special category data", "Personal data the GDPR protects more strictly (Article 9), including health, genetic, biometric, racial or ethnic origin, religious belief and sexual orientation data.", 2,
      "Health information is a special category. Bank details deserve care, but the GDPR doesn't list them as a special category.", c=["C8"], twin="m04-1c"),

    # ---------- L2 Conversant ----------
    Q("m04-2a", 2, "II.A", "A vendor signed as your processor, but its terms let it use your customers' inputs to improve its own general product. Why is this a problem under the GDPR?",
      ["Deciding its own purpose for the data can make it a controller for that processing, needing its own lawful basis", "Processors may never use any customer data at all, even to deliver and support the service itself", "It's only a problem if the vendor charges for the improved product, because then the use is commercial", "Improvement use is always lawful once the data is de-identified, so the only issue is the contract wording"],
      "Processor acting as controller", "A processor that decides the purposes and means of processing is treated as a controller for that processing (GDPR Article 28(10)).", 3,
      "A processor acts on the controller's documented instructions. Using data for its own product is deciding its own purpose. De-identification helps but doesn't settle the issue by itself.", c=["C8"]),
    Q("m04-2b", 2, "II.A", "A company that handles your customers' letters for you starts using them to make its own product better for all its clients. Why does that matter?",
      ["It's now using your customers' data for its own reasons, not just for you", "It's fine as long as the product gets better for everyone, you included", "It only matters if the company starts charging you more money", "It doesn't matter, because the company already had the letters anyway"],
      "Processor acting as controller", "A processor that decides the purposes and means of processing is treated as a controller for that processing (GDPR Article 28(10)).", 3,
      "Using data for its own purposes changes the company's role and needs its own justification.", c=["C8"], twin="m04-2a"),
    Q("m04-2c", 2, "II.A", "Why is consent often a weak lawful basis for sending customer correspondence through an AI summarizer?",
      ["Consent must be freely given and can be withdrawn at any time, which fits poorly with routine operational processing", "Consent isn't recognized as a lawful basis for any processing that involves AI tools under the GDPR", "Consent is only valid for processing special category data, so it can never be used to cover ordinary customer correspondence", "Consent must be renewed by the supervisory authority every year, which makes it costly to maintain"],
      "Lawful basis", "One of the six grounds in GDPR Article 6(1) that makes processing lawful.", 1,
      "If customers withdrew consent, the process would break. The basis is usually the one already used for handling the correspondence, with a documented balancing test if it's legitimate interests."),
    Q("m04-2d", 2, "II.A", "A letter says the customer lost their job and can't keep up payments. Under the GDPR, how should this information be treated?",
      ["It isn't a special category, but it reveals vulnerability and still calls for minimization and care", "It's a special category under Article 9, so processing it needs an Article 9(2) condition", "It isn't personal data at all, because it describes the customer's job rather than the customer", "It's exempt from the GDPR, because the customer chose to share it with the company voluntarily"],
      "Special category data", "Personal data the GDPR protects more strictly (Article 9), including health, genetic, biometric, racial or ethnic origin, religious belief and sexual orientation data.", 2,
      "Financial hardship isn't on the Article 9 list, but it is personal data that shows vulnerability. Look-alike traps go both ways: not every sensitive fact is a special category.", c=["C8"]),
    Q("m04-2e", 2, "II.A", "Under the CCPA regulations, may a service provider use a business's personal information to improve its own service?",
      ["Yes, internally to build or improve its services, but not to perform services for another business", "No, a service provider may never use personal information for anything beyond the contracted task", "Yes, for any purpose, provided the service provider names the use in its public privacy policy", "Only if each consumer opts in individually, which the business must collect on its behalf"],
      "Service provider (CCPA)", "A party that processes personal information for a business under a contract that limits its use (the CCPA counterpart of a processor).", 3,
      "11 CCR 7050(a)(3) allows narrow internal improvement. Training a model then offered to other clients goes beyond it, which is why the clause's exact scope matters.", c=["C8"], ds=DS_7050),
    Q("m04-2f", 2, "II.A", "A company's privacy notice says customer letters are used \"to handle your request.\" It now sends them to a vendor AI tool backed by a third-party model. Which principle is most directly strained?",
      ["Transparency: customers should be told about recipients or categories of recipients", "Storage limitation: the letters are now being kept for longer than before", "Accuracy: AI summaries may change the meaning of what customers originally wrote in letters", "Integrity: sending data to any third party is a security breach in itself"],
      "Transparency", "Telling people how their personal data is used, including who receives it (GDPR Articles 5(1)(a), 13 and 14).", 1,
      "GDPR Articles 13 and 14 require information about recipients. Sharing with a processor isn't a breach, but the notice should reflect it.", c=["C8"]),
    Q("m04-2g", 2, "II.A", "DocAssist recommends next steps and an employee approves them. Why does it matter for GDPR Article 22 whether that review is meaningful?",
      ["Article 22 covers decisions based solely on automated processing; rubber-stamp review may not take a decision outside it", "Article 22 bans any AI involvement in decisions about customers, so the human review must replace the AI tool's role entirely", "Article 22 only applies when no employee is involved at all, so any review, however brief, is enough", "Article 22 requires that every AI recommendation be approved by a data protection officer before use"],
      "Automated decision-making (Article 22)", "The GDPR right not to be subject to a decision based solely on automated processing with legal or similarly significant effects.", 4,
      "A human in the loop only counts if they have the authority, information and time to change the outcome. A token review doesn't.", c=["C8"]),
    Q("m04-2h", 2, "II.A", "A person signs off each AI suggestion in two seconds without reading the customer's letter. Why might privacy law treat the decision as made by the AI?",
      ["Because a person who doesn't really check isn't really deciding", "Because privacy law ignores any decision that takes under a minute", "Because only managers count as human reviewers under privacy law", "Because the AI is legally responsible for every suggestion it makes"],
      "Automated decision-making (Article 22)", "The GDPR right not to be subject to a decision based solely on automated processing with legal or similarly significant effects.", 4,
      "Human review has to be real to count: the reviewer must be able and willing to change the outcome.", c=["C8"], twin="m04-2g"),

    # ---------- L3 Applied ----------
    Q("m04-3a", 3, "II.A", "DocAssist's terms let the vendor \"and its service providers\" use inputs and outputs for service improvement and new features. Letters include health details. The business owner wants to sign this week. What is the best next step?",
      ["Clarify the clause, then contract out training and own-purpose use by both the vendor and its model provider", "Sign now, since the vendor says the data is anonymized and similar clauses are standard across the market", "Refuse the contract outright, since any improvement clause makes a vendor unsuitable for health data", "Sign now, and update the company's privacy notice afterwards so that it mentions service improvement use by vendors"],
      "Processor acting as controller", "A processor that decides the purposes and means of processing is treated as a controller for that processing (GDPR Article 28(10)).", 3,
      "Clarify, then fix it in the contract for both parties. Taking \"anonymized\" on trust or patching the notice afterward leaves the company exposed as controller.", c=["C8"]),
    Q("m04-3b", 3, "II.A", "A vendor's contract says it may use your customers' documents \"to improve our services.\" The documents include medical details. What should you do before signing?",
      ["Ask what that covers, and get training on your data ruled out in writing", "Sign it: the vendor says everything is anonymized", "Refuse to work with any vendor whose contract includes a line like that one at all", "Sign it, and mention it in your privacy notice later"],
      "Processor acting as controller", "A processor that decides the purposes and means of processing is treated as a controller for that processing (GDPR Article 28(10)).", 3,
      "Clarify the clause and fix it in the contract. Assurances in a sales conversation aren't the contract.", c=["C8"], twin="m04-3a"),
    Q("m04-3c", 3, "II.A", "The DocAssist vendor sends letter text to a third-party LLM provider that keeps inputs for 30 days under its own terms. The vendor's contract with your company doesn't mention that provider. What should you do?",
      ["Require the provider to be listed as an authorized sub-processor, with your terms flowed down and retention recorded", "Accept it, since the vendor alone is responsible for its own suppliers and your contract is only with the vendor itself", "Ask the LLM provider directly to sign a contract with your company, bypassing the vendor entirely", "Ask the vendor to switch to a model it hosts itself, since any third-party provider is unacceptable"],
      "Sub-processor", "A processor engaged by another processor to carry out processing for the controller; it needs the controller's authorization.", 0,
      "A processor needs the controller's authorization to engage another processor (Article 28(2)), with the same obligations passed on. Ignoring the provider leaves a gap in the data flow.", c=["C8"]),
    Q("m04-3d", 3, "II.A", "A company subject to a Virginia-style state privacy law plans to have an AI tool process customers' health information. What does that law most directly require?",
      ["Consent for processing the sensitive data, and a documented data protection assessment", "Registration of the AI tool with the state attorney general before it goes live", "A human review of every output, recorded and kept for a minimum of seven years", "Nothing extra, because state privacy laws don't apply to AI tools from vendors"],
      "Sensitive data (US state laws)", "Data that state privacy laws protect more strictly; Virginia-model laws require consent to process it and a data protection assessment.", 2,
      "Virginia's law requires consent for sensitive data (59.1-578(A)(5)) and a data protection assessment for processing it (59.1-580(A)). Check exemptions such as GLBA or HIPAA first.", c=["C8"], ds=DS_VA),
    Q("m04-3e", 3, "II.A", "DocAssist retrieves all of a customer's past letters, going back years, and sends them to the model with each new letter. The task only needs recent correspondence. What is the best recommendation?",
      ["Limit retrieval to the recent letters the task needs, applying data minimization to grounding", "Keep full retrieval, since more context always makes the summaries more accurate for the staff", "Delete all letters older than one year from the document library to reduce exposure", "Ask customers to consent to full retrieval the next time they write in to the company"],
      "Data minimization", "Processing only personal data that is adequate, relevant and necessary for the purpose (GDPR Article 5(1)(c)).", 1,
      "Grounding sends data to the model too, so minimization applies to what's retrieved. Deleting records is a different decision, with its own retention rules.", c=["C8"]),
    Q("m04-3f", 3, "II.A", "It is December 2026. A business subject to the CCPA plans to let an AI tool make significant decisions about consumers, such as approving or denying requests, from February 2027. What is the best advice?",
      ["Plan now for the CCPA ADMT rules that apply from 1 January 2027, such as pre-use notice and opt-out rights", "Nothing is needed yet, since California's ADMT rules are still only in draft and don't have a compliance date", "Register the tool with the California Privacy Protection Agency before it makes any decisions", "Move the decisions to a non-AI system, since California bans automated significant decisions"],
      "ADMT (CCPA)", "Automated decisionmaking technology; California regulations govern its use for significant decisions about consumers.", 4,
      "The regulations were finalized in September 2025, with ADMT compliance from 1 January 2027. They regulate the use; they don't ban it or require registration.", c=["C8"], ds=DS_CPPA),
    Q("m04-3g", 3, "II.A", "A DPIA for DocAssist is under way. Letters often contain customers' account numbers, which the summaries never use. What is the most effective mitigation to record?",
      ["Redact account numbers before letters are sent to the model, and record it as a minimization control", "Ask the vendor to encrypt account numbers in transit, which removes the need to change the data sent", "Add a line to the privacy notice that account numbers may be shared with AI service providers", "Accept the risk, since account numbers alone don't count as special category data under the GDPR"],
      "Data minimization", "Processing only personal data that is adequate, relevant and necessary for the purpose (GDPR Article 5(1)(c)).", 2,
      "Data that isn't needed shouldn't be sent. Encryption protects it in transit but the provider still receives it; a notice tells people without reducing the risk.", c=["C8"]),
    Q("m04-3h", 3, "II.A", "An AI tool sends every letter a customer has ever written along with each new one, but staff only need the last few. What should you suggest?",
      ["Send only the recent letters the task actually needs", "Keep sending everything, since more is always better", "Delete all the old letters from the company's files", "Ask customers if they mind next time they get in touch"],
      "Data minimization", "Processing only personal data that is adequate, relevant and necessary for the purpose (GDPR Article 5(1)(c)).", 1,
      "Only send what the task needs. Deleting records is a separate decision with its own rules.", c=["C8"], twin="m04-3e")
  ],
  "buildTitle": "Artifact 1 layer 3 privacy fields, and privacy risks in Artifact 2",
  "build": [
    {
      "art": "a1", "subject": "docassist", "title": "DocAssist layer 3: privacy fields",
      "intro": "Deepen the data layer of DocAssist's intake with what the M4 scene revealed. M1 recorded what is sent and retrieved; these fields record on what basis, which sensitive data, for how long, for whose purposes, and along which path.",
      "fields": ["lawful_basis", "sensitive_categories", "retention", "training_use", "flows"],
      "guide": {
        "lawful_basis": "The legal ground for processing customer data in DocAssist, and the purpose it is limited to. Leadership cares because a use without a basis, or beyond its purpose, is unlawful however useful it is.",
        "sensitive_categories": "Which sensitive or special categories reach DocAssist and its model provider (health, financial, government IDs, others). These raise the legal bar and the harm if exposed.",
        "retention": "How long inputs, outputs and logs are kept, by whom (vendor, model provider) and where. Storage limitation applies to every copy, not only the company's.",
        "training_use": "Whether the vendor or its model provider may use inputs or outputs for training, fine-tuning or \"service improvement,\" and what the contract says. Own-purpose use can turn a processor into a controller.",
        "flows": "The path the data takes: company to vendor to model provider and any other sub-processors, with countries where relevant. Every party on the path needs to be authorized and bound."
      },
      "prompt": {
        "lawful_basis": "What lawful basis covers sending customer letters through DocAssist, and is the purpose limited to handling the customer's own request? Does the privacy notice cover it?",
        "sensitive_categories": "Which sensitive categories appeared in the DocAssist letters you've seen in M1, M2 and M4? Which condition or consent covers them?",
        "retention": "How long does DocAssist keep inputs, and how long does its model provider keep them? Is each period justified?",
        "training_use": "What did Section 4.3 allow, what did the vendor confirm it includes, and what does the contract now say for the vendor and for the model provider?",
        "flows": "Trace one letter from the company to DocAssist to the model provider. Which parties receive it, and is each one listed and bound by contract?"
      },
      "example": {
        "training_use": "Original terms allowed \"service improvement and new features\" for the vendor and its service providers; the vendor confirmed this included fine-tuning. Enterprise addendum now excludes training and fine-tuning on company data by both the vendor and the model provider.",
        "flows": "Company document library → DocAssist (processor) → third-party LLM provider via API (sub-processor, 30-day retention). Provider to be listed as an authorized sub-processor with terms flowed down."
      }
    },
    {
      "art": "a2", "rows": True, "cols": ["category", "layer", "description", "impact"], "minRows": 2,
      "title": "Privacy risks for DocAssist",
      "intro": "Add at least two privacy risks to the Risk Classification Matrix you started in M2, drawn from what the M4 scene revealed.",
      "guide": {
        "category": "Use privacy and confidentiality, or legal and regulatory where the risk is a breach of a specific duty. The category keeps privacy risks visible as a group.",
        "layer": "Most privacy risks sit in layer 3 (data). A sub-processor or provider issue may also touch layer 2.",
        "description": "What could happen to which personal data, naming the party and the duty: for example, a processor using data for its own purposes, or sensitive data kept longer than needed.",
        "impact": "The harm to customers (loss of control over health information) and to the company (regulatory action, customer complaints, inability to answer a data subject's questions)."
      },
      "prompt": {
        "category": "Is this a general privacy risk, or a breach of a specific legal duty?",
        "layer": "Does this DocAssist risk sit in the data layer, or in the provider layer, or both?",
        "description": "Which DocAssist data, which party, and which privacy principle or duty is at stake?",
        "impact": "In the L1 ending, a customer asked whether her medical letter trained an AI. What did not being able to answer cost the company?"
      },
      "example": "Privacy and confidentiality · Layer 3 · Vendor and its model provider may use customer letters, including health details, for their own model improvement, acting beyond processor instructions · Customers lose control of their health information; the company cannot answer data subject questions and faces regulatory exposure as controller."
    }
  ],
  "criteria": [
    "The lawful basis is stated and the purpose is limited to handling the customer's own request.",
    "Health data is recorded as a sensitive category, with the condition or consent that covers it.",
    "Retention is recorded separately for the vendor and the model provider.",
    "Training and improvement use is recorded with what the contract now says, for both the vendor and the model provider.",
    "The data flow names every party a letter passes through, including the model provider as sub-processor.",
    "At least two privacy risks are added to Artifact 2, each naming the data, the party and the duty at stake."
  ],
  "explainPrompt": "Explain to a colleague how a \"service improvement\" clause can turn an AI vendor from a processor into a controller, and what you would change in the contract.",
  "terms": [
    {"t": "Controller", "d": "Decides the purposes and means of processing personal data (GDPR Art. 4(7))."},
    {"t": "Processor", "d": "Processes personal data on the controller's behalf and documented instructions (GDPR Arts 4(8), 28)."},
    {"t": "Sub-processor", "d": "A processor engaged by another processor; needs the controller's authorization (GDPR Art. 28(2))."},
    {"t": "Purpose limitation", "d": "No further processing incompatible with the purposes the data was collected for."},
    {"t": "Data minimization", "d": "Only data that is adequate, relevant and necessary for the purpose."},
    {"t": "Special category data", "d": "GDPR Art. 9 data, including health, needing an Art. 9(2) condition."},
    {"t": "Sensitive personal information (CCPA)", "d": "Includes health, IDs, account log-ins with credentials and precise geolocation; consumers can limit its use."},
    {"t": "DPIA", "d": "Data protection impact assessment, required before high-risk processing (GDPR Art. 35)."},
    {"t": "Article 22", "d": "The right not to be subject to solely automated decisions with legal or similarly significant effects."}
  ],
  "refs": [
    {"t": "IAPP AIGP Body of Knowledge and study guide", "u": "https://iapp.org/certify/free-study-guides", "note": "Domain II.A: privacy law applied to AI"},
    {"t": "GDPR full text (Regulation (EU) 2016/679)", "u": "https://eur-lex.europa.eu/eli/reg/2016/679/oj", "note": "Articles 5, 6, 9, 22, 28 and 35"},
    {"t": "California Privacy Protection Agency: regulations", "u": "https://cppa.ca.gov/regulations/", "note": "CCPA regulations, including ADMT and risk assessments"}
  ]
}
