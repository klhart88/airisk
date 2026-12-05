# M8 Design, build and impact assessments. Part C. BoK III.A. Concern C1.
# Helpers Q, K are injected by tools/gen_unit.py. In Q, the FIRST option is the correct one.

UNIT = {
  "focus": "Governing an AI system as it is designed and built, by the vendor or internally.",
  "objectives": [
    "Define the business context and use case a design must serve.",
    "Perform or review an AI impact assessment.",
    "Identify design and build risks and how the process should be documented."
  ],
  "verified": "ISO/IEC 42005 facts checked 4 Dec 2026 against the ISO catalogue page (published May 2025, edition 1); NIST AI 600-1 actions checked against the July 2024 publication.",
  "primer": [
    {"h": "Business context first: what the design must serve", "body": """
<p><b>The situation.</b> DocAssist's vendor offers to "make it smarter" by fine-tuning its model on five years of the company's claim files. The business owner likes the idea. Nobody has yet written down what problem a smarter DocAssist would solve, for whom, or how anyone would know it worked.</p>
<p>Every design decision is judged against a business context. Without one, "better" has no meaning and risk has no baseline. Before a system is built or changed, the context should state:</p>
<ul>
<li><b>The problem and the use case.</b> What task does the AI support, inside which process? "Summarize incoming customer letters for a claims handler" is a use case; "use AI on claims" is not.</li>
<li><b>Intended use and out-of-scope use.</b> What the system is for, and what it must not be used for (for example, deciding a claim without human review).</li>
<li><b>Users and affected people.</b> The employees who use it and the customers whose documents and outcomes it touches.</li>
<li><b>Success measures.</b> Accuracy, time saved, error rates, complaint rates: the numbers that would show the design works, set before the build.</li>
<li><b>Whether AI is the right tool.</b> A rule, a form or a search box may solve the problem with less risk. The comparison belongs in the record.</li>
<li><b>Constraints.</b> Laws, policies, data limits and the level of human oversight required.</li>
</ul>
<p>The NIST AI RMF makes this the first step of its MAP function: MAP 1.1 asks that intended purposes, beneficial uses and context-specific laws and expectations be understood and documented, and MAP 2.1 that the specific tasks the system will support be defined. A design that cannot be traced back to those statements cannot be governed.</p>
<p class="callout">A vendor offer to customize a system is a design change. The company is now shaping how the AI behaves, so it inherits design questions, not just purchasing ones.</p>"""},
    {"h": "Design and build choices that change the risk", "body": """
<p><b>The situation.</b> The vendor presents three ways to improve DocAssist: better instructions (prompt engineering), retrieving more company documents at answer time (RAG), or fine-tuning the model on company files. The business owner hears "three options, same result." They are not the same risk.</p>
<ul>
<li><b>Prompt engineering</b> changes the instructions sent with each request. Easy to inspect and reverse; it changes no data held by anyone.</li>
<li><b>Retrieval (RAG)</b> sends relevant documents with each request. The model itself is unchanged, and access can be controlled document by document, but company content travels with every call.</li>
<li><b>Fine-tuning</b> further trains the model on the company's data and changes its weights. What it learns is embedded: it can be hard to remove, can resurface in outputs (memorization), and raises questions about who owns the tuned model and whether the vendor reuses it for other clients.</li>
</ul>
<p>Fine-tuning on historical claim files also teaches the model past patterns, including past mistakes and any bias in past decisions. If the files include outcomes ("claim denied"), the model may drift from summarizing to recommending outcomes, which changes the capability, not just its quality.</p>
<p>Other design choices that move risk: which base model is used; whether outputs are recommendations or actions; where human review sits; what guardrails filter inputs and outputs; and how the system fails (does it say "I don't know," or guess?).</p>
<p>NIST AI 600-1 (the Generative AI Profile) treats customization as a reason to look again: MP-4.1-007 asks organizations to re-evaluate models fine-tuned on top of third-party models, and MG-3.1-003 to reassess model risks after fine-tuning or retrieval-augmented generation. A design review should record which technique was chosen, why, and what it changes in each of the four layers.</p>"""},
    {"h": "The AI impact assessment: what it is and where it fits", "body": """
<p><b>The situation.</b> The vendor sends a "risk assessment" for the fine-tuning project. It covers uptime, security and the vendor's liability. It says nothing about the customers whose letters will be summarized differently.</p>
<p>An <b>AI impact assessment</b> asks how an AI system, and its foreseeable uses, may affect individuals, groups and society. That is a different question from an organizational risk assessment, which asks how risk affects the organization's objectives. Both are needed; one does not replace the other.</p>
<p><b>ISO/IEC 42005:2025</b> (AI system impact assessment, published May 2025) gives guidance on doing this. In outline, it:</p>
<ul>
<li>applies to any organization that develops, provides or uses AI systems, of any size or sector;</li>
<li>expects assessment throughout the life cycle, from design and development through deployment and monitoring, and reassessment when something significant changes;</li>
<li>covers intended uses and foreseeable unintended uses, the people affected, and both harms and benefits;</li>
<li>complements ISO/IEC 42001, the AI management system standard, which requires organizations to carry out AI system impact assessments as part of the management system.</li>
</ul>
<p>It is guidance, not a certification scheme: you do not get "42005 certified." Its value is a consistent structure, so assessments of different systems can be compared and reviewed.</p>
<p><b>Related assessments.</b> A privacy impact assessment (a DPIA under the GDPR) focuses on personal data. The EU AI Act adds a fundamental rights impact assessment for certain deployers of high-risk systems. An AI impact assessment can feed or reuse these, but it is broader: it covers harms that do not involve personal data, such as unfair outcomes or loss of a service.</p>
<p><b>Who does it?</b> Whoever controls the design should produce one. When a vendor builds and the company deploys, the vendor's assessment covers its product; the company still needs one for its own use, because only the company knows its customers, its process and its oversight.</p>"""},
    {"h": "Performing or reviewing an impact assessment: six fields", "body": """
<p><b>The situation.</b> You are asked to complete the impact assessment for fine-tuned DocAssist, and to review the vendor's. The same six fields serve both jobs.</p>
<ol>
<li><b>Intended use.</b> The specific task, process and users, and what is out of scope. Precise enough that a misuse is recognizable as one.</li>
<li><b>Affected people.</b> Directly affected (customers whose documents are processed, the claims handlers) and indirectly affected (customers whose past files train the model, vulnerable customers such as those in hardship or ill health).</li>
<li><b>Foreseeable misuse.</b> Uses that are not intended but are predictable: treating a recommendation as a decision, using the tool on document types it was not tested on, or repurposing it to flag suspected fraud.</li>
<li><b>Harms and their likelihood.</b> For each harm, how likely and how severe. NIST AI RMF MAP 5.1 asks for the likelihood and magnitude of each identified impact, beneficial and harmful. Record the benefits too, since they are what the harms are weighed against.</li>
<li><b>Mitigations.</b> What reduces each harm: design changes, human review, testing, monitoring, limits on use. Each should name an owner.</li>
<li><b>Sign-off.</b> An accountable business owner, not the assessor, accepts the residual impact, with a date and the conditions that would trigger reassessment.</li>
</ol>
<p><b>Reviewing a vendor's assessment.</b> Check that it describes your use, not a generic one; that it names the model version it was done on; that it is dated after the last significant change; that it considers affected people, not only the vendor's risks; and that its mitigations are things the vendor actually does. Gaps become questions in writing.</p>
<p class="callout">A useful test: could someone reading the assessment predict who would be hurt if the system went wrong, and how? If not, it is a risk register for the vendor, not an impact assessment.</p>"""},
    {"h": "Documenting the build, and when to redo the assessment", "body": """
<p><b>The situation.</b> A year after go-live, an auditor asks why DocAssist was fine-tuned, on what, and who agreed. The people involved have moved on. Only the documents remain.</p>
<p>The design and build process should leave a trail that someone outside the project can follow:</p>
<ul>
<li><b>Requirements:</b> the business context, intended use and success measures from the start.</li>
<li><b>Design decisions and rationale:</b> which model, which customization technique and why, and the alternatives rejected.</li>
<li><b>Data used:</b> what trained or tuned the model, under what rights (M9 goes deeper).</li>
<li><b>Testing:</b> what was tested, on what data, against which thresholds, and the results (M10 goes deeper).</li>
<li><b>The impact assessment and its sign-off.</b></li>
<li><b>Transparency artifacts:</b> model or system cards describing capabilities, limits and intended use.</li>
</ul>
<p><b>When to redo it.</b> ISO/IEC 42005 expects reassessment when something significant changes. For a vendor application the triggers include a new AI capability, a new customization such as fine-tuning, a new data source, a new user group or use, a model or provider change, and a change in the law.</p>
<p>This is where concern C1 returns. An application can gain AI risk without being resubmitted: the product name, contract and screen stay the same while fine-tuning changes how the model behaves. The intake should treat customization as a change that reopens the impact assessment, rather than waiting for a new application request.</p>
<p>In Artifact 1, the AI impact assessment section sits beside the four layers. The layers describe what the system is; the impact assessment describes what it could do to people. Both are needed before sign-off.</p>"""}
  ],
  "scene": {
    "title": "Make it smarter",
    "product": "DocAssist",
    "idle": "DocAssist · customization proposal",
    "intro": "DocAssist has been in a limited pilot for two months. The vendor proposes to fine-tune its model on the company's historical claim files. Dana, the business owner, wants to say yes before the quarter ends. You are in the call.",
    "cast": [
      {"id": "dana", "name": "Dana", "role": "Claims operations manager", "tone": "c1"},
      {"id": "raj", "name": "Raj", "role": "Vendor solutions engineer", "tone": "c2"},
      {"id": "you", "name": "You", "role": "AI risk assessor", "tone": "c3"}
    ],
    "beats": [
      {"intro": True},
      {"who": "raj", "say": "The pilot's going well, but the summaries are generic. If we tune the model on your own files, it'll learn your language and your outcomes."},
      {"cap": "Raj shares the proposal on screen.",
       "action": {"aid": "proposal", "label": "Open the fine-tuning proposal", "note": True,
                  "a": "Fine-tuning proposal: train on about 48,000 historical claim files (2021 to 2026), including customer letters, handler notes and claim outcomes. Tuned model hosted by the vendor. Improvements may be incorporated into the shared base model. Delivery: six weeks."}, "note": ["a1:docassist:affected", "a1:docassist:harms"]},
      {"who": "dana", "say": "My team would love recommendations that match how we actually decide claims. Six weeks is fine.", "note": ["a1:docassist:intended_use"]},
      {"who": "raj", "say": "Here's a preview from a similar client's tuned model.",
       "action": {"aid": "preview", "label": "Ask the tuned preview about a sample letter", "q": "Customer letter: request for payment pause after job loss; mentions two missed payments.",
                  "a": "Summary: customer requests a payment pause after job loss; two payments missed. Recommended outcome: decline pause, refer to collections (matches 71% of similar historical cases)."}, "note": ["a1:docassist:intended_use", "a1:docassist:harms"]},
      {"cap": "The untuned DocAssist suggested a hardship review for a letter like this. The tuned preview recommends an outcome, and justifies it by past decisions.", "note": ["a1:docassist:intended_use", "a1:docassist:harms"]},
      {"who": "dana", "say": "Honestly, if it says decline, most of my handlers will just click decline.", "note": ["a1:docassist:misuse"]},
      {"who": "you", "think": "This isn't just a better summary. It changes what DocAssist does, what it learns from, and who could be affected. What has to be assessed before anyone agrees?"},
      {"pause": True, "prompt": "What would you ask here?", "options": [
        {"lv": 1, "q": "Will fine-tuning make the summaries more accurate?", "note": "Asks about the benefit only.",
         "outcome": "Your L1 question got a confident yes and a metric. Nobody looked at what the tuned model learns from, how its role changes, or who it could harm, so the change went ahead as a product upgrade.",
         "branch": [
           {"who": "raj", "say": "Definitely. Similar clients saw summary accuracy go from 82 to 91 percent."},
           {"who": "dana", "say": "That's all I need. Let's sign the change order."},
           {"cap": "Four months later, a complaint review asks a question nobody had asked.",
            "action": {"aid": "complaint", "label": "Show the complaint review note", "note": True,
                       "a": "Complaint review: hardship requests from customers recommended for 'decline' rose sharply after the DocAssist update. Handlers followed most recommendations. No impact assessment on file for the change; the tuned model also carries the company's data into the vendor's shared base model."}, "note": ["a1:docassist:harms", "a1:docassist:affected", "a1:docassist:misuse"]},
           {"who": "dana", "say": "We thought we were buying better summaries, not a different way of deciding claims.", "note": ["a1:docassist:intended_use"]}
         ]},
        {"lv": 2, "q": "Which of our files go into training, and who owns the tuned model and can reuse it?", "note": "Covers the data and ownership design risks.",
         "outcome": "Your L2 question caught the data and ownership problems: customer letters in training and reuse in the shared base model. But nobody asked how the change affects customers, so the shift from summarizing to recommending outcomes went unassessed.",
         "branch": [
           {"who": "raj", "say": "All 48,000 files, letters and notes included. The tuned weights are ours, and improvements can flow into the shared model.", "note": ["a1:docassist:affected", "a1:docassist:harms"]},
           {"who": "you", "say": "Then we need contract terms on reuse and a decision on whether customer letters can be used at all. Let's take that to privacy and legal.", "note": ["a1:docassist:mitigations"]},
           {"cap": "The data terms are renegotiated: no reuse, letters de-identified. The change goes ahead.",
            "action": {"aid": "terms", "label": "Show the revised terms", "note": True,
                       "a": "Revised terms: training limited to de-identified files; tuned model dedicated to this company; no incorporation into shared models. Not covered: change in recommendation behaviour, affected customers, sign-off by the business owner."}, "note": ["a1:docassist:mitigations", "a1:docassist:signoff"]},
           {"who": "dana", "say": "The data's protected. But nobody's checked what the recommendations will do to hardship cases.", "note": ["a1:docassist:harms", "a1:docassist:affected"]}
         ]},
        {"lv": 3, "q": "Before we agree, can we run an impact assessment on the tuned system: its intended use, whose data and past decisions it learns from, how it could be misused or harm customers, the mitigations, and who signs off?", "note": "Treats fine-tuning as a design change that needs an impact assessment.",
         "outcome": "Your L3 question treated the proposal as a design change. The impact assessment surfaced the shift to recommending outcomes, the bias risk in past decisions, hardship customers as the most affected group, and the data reuse terms, and it named Dana as the person who signs off.",
         "branch": [
           {"who": "raj", "say": "We can share our standard assessment, but it covers our platform, not your customers."},
           {"who": "you", "say": "Then we'll do our own and use yours as an input. Intended use stays summarizing and flagging for review, not recommending outcomes. Training on past decisions needs a bias test first.", "note": ["a1:docassist:intended_use", "a1:docassist:mitigations"]},
           {"who": "dana", "say": "And hardship letters always go to a person. I'll sign it if those conditions are in.", "note": ["a1:docassist:affected", "a1:docassist:mitigations", "a1:docassist:signoff"]},
           {"cap": "The fine-tuning goes ahead on narrower terms, with an impact assessment in Artifact 1 that names the affected people, the foreseeable misuse and the sign-off.", "note": ["a1:docassist:affected", "a1:docassist:misuse", "a1:docassist:signoff"]}
         ]}
      ]},
      {"end": True, "takeaway": "Customizing a vendor's model is a design change. Before agreeing, assess the changed system's impact on people: intended use, who is affected, foreseeable misuse, harms and likelihood, mitigations, and an accountable sign-off.",
       "terms": ["AI impact assessment", "Fine-tuning", "Foreseeable misuse", "ISO/IEC 42005"], "sec": 3}
    ]
  },
  "keyQs": [
    K(1, "owner", "A business owner wants to \"make the AI smarter\"", "What problem would a smarter system solve, and how would we measure that it worked?"),
    K(1, "vendor", "A vendor offers to customize its model", "Is this prompt changes, retrieval, or fine-tuning that changes the model itself?"),
    K(1, "vendor", "You need the vendor's own assessment", "Do you have an AI impact assessment for this system, dated and tied to the model version we would use?"),
    K(2, "vendor", "The vendor proposes fine-tuning on company files", "Which files, who owns the tuned model, can it be reused for other clients, and can our data be removed later?"),
    K(2, "owner", "Training data includes past decisions", "Do we want the system to learn our past outcomes, including any mistakes or bias in them?"),
    K(2, "owner", "The impact assessment needs affected people", "Beyond our users, whose documents, outcomes or services could this system affect, and who among them is most vulnerable?"),
    K(3, "vendor", "The vendor's assessment covers only its platform", "Can you give us the inputs we need (intended use, test results, known limits) so we can assess the impact on our customers?"),
    K(3, "owner", "Sign-off is requested", "Do you accept these residual impacts and conditions, and what change would make you want this reassessed?"),
    K(3, "leadership", "Leadership asks why a product upgrade needs an assessment", "Fine-tuning changes how the AI behaves and what it learns from. Same product name, different system, so the impact assessment has to be redone.")
  ],
  "quiz": [
    # ---------- L1 Aware ----------
    Q("m08-1a", 1, "III.A", "What does an AI impact assessment primarily examine?",
      ["How an AI system and its foreseeable uses may affect individuals, groups and society", "How an AI project's cost, schedule and staffing compare with the approved business case", "How well the AI system performs on the vendor's benchmark tests before it is released", "How the vendor's security controls compare with the company's information security policy"],
      "AI impact assessment", "An assessment of how an AI system and its foreseeable uses may affect individuals, groups and society.", 2,
      "An impact assessment looks outward at people and society. Project cost, benchmarks and security controls matter, but they belong to other reviews."),
    Q("m08-1b", 1, "III.A", "Before switching on a new AI feature, a team writes down who could be helped or hurt by it and how. What is that exercise called?",
      ["An AI impact assessment", "A user acceptance test", "A penetration test", "A business continuity plan"],
      "AI impact assessment", "An assessment of how an AI system and its foreseeable uses may affect individuals, groups and society.", 2,
      "Thinking through who could be affected, and how, is the core of an impact assessment. The other options test the software or plan for outages.", twin="m08-1a"),
    Q("m08-1c", 1, "III.A", "Which standard gives guidance specifically on conducting AI system impact assessments?",
      ["ISO/IEC 42005", "ISO/IEC 27001", "ISO/IEC 22989", "ISO 9001"],
      "ISO/IEC 42005", "The ISO/IEC standard (published 2025) giving guidance on AI system impact assessment across the life cycle.", 2,
      "ISO/IEC 42005:2025 covers AI system impact assessment. 27001 is information security management, 22989 is AI concepts and terminology, and 9001 is quality management.",
      ds={"review": "2026-12-04", "src": "ISO catalogue page for ISO/IEC 42005:2025 (published 2025-05, edition 1)"}),
    Q("m08-1d", 1, "III.A", "What is fine-tuning?",
      ["Further training a model on additional data so that its weights change", "Rewriting the instructions sent with each request to shape the answer", "Retrieving relevant documents and sending them with each request", "Filtering a model's outputs to block unsafe or off-topic answers"],
      "Fine-tuning", "Further training an existing model on additional data, which changes its weights.", 1,
      "Fine-tuning changes the model itself. Prompt changes, retrieval and output filters leave the model's weights untouched, which is why they are easier to reverse."),
    Q("m08-1e", 1, "III.A", "A vendor offers to \"teach\" its AI using the company's old files so the AI permanently picks up the company's style. What is this called?",
      ["Fine-tuning", "Prompt engineering", "Data retention", "Load testing"],
      "Fine-tuning", "Further training an existing model on additional data, which changes its weights.", 1,
      "Teaching the model itself with new data is fine-tuning. What it learns is built in, which is why the data used deserves scrutiny.", twin="m08-1d"),
    Q("m08-1f", 1, "III.A", "In an impact assessment, what is foreseeable misuse?",
      ["A use the system was not intended for but that can reasonably be predicted", "A use explicitly approved in the contract but rarely exercised by users", "A deliberate cyberattack that the vendor has already patched and closed", "A use that is prohibited by law in every jurisdiction where it operates"],
      "Foreseeable misuse", "A use the system was not designed for but that can reasonably be predicted, such as treating a recommendation as a decision.", 3,
      "Foreseeable misuse is predictable, not exotic: treating a recommendation as a final decision is the classic example. It is assessed so that mitigations can be designed in."),
    Q("m08-1g", 1, "III.A", "What does \"intended use\" mean in an AI design or impact assessment?",
      ["The specific purpose, process and users the system is designed for, including what is out of scope", "Every use the vendor's marketing says the product could support across all of its customers", "The uses employees adopt in practice once the system has been deployed for a few months", "The single most valuable use that the business case identifies for the annual budget"],
      "Intended use", "The specific purpose, process and users a system is designed for, stated precisely enough that out-of-scope use is recognizable.", 0,
      "Intended use is the baseline every later finding is measured against. A broad marketing claim or observed behaviour is not a design statement."),
    Q("m08-1h", 1, "III.A", "Who should sign off an AI impact assessment for a system the company deploys?",
      ["An accountable business owner who accepts the residual impact and its conditions", "The assessor who wrote it, since they understand the findings in the most detail", "The vendor's account manager, because the vendor built and supports the system", "Any member of the IT team who has administrator access to the system"],
      "Impact assessment sign-off", "Acceptance of the residual impact by an accountable business owner, with a date and reassessment conditions.", 3,
      "The assessor documents; the accountable owner decides. Sign-off by someone who answers for the outcome is what turns an assessment into a decision."),

    # ---------- L2 Conversant ----------
    Q("m08-2a", 2, "III.A", "How does an AI impact assessment differ from an organizational risk assessment?",
      ["It focuses on effects on people and society, while a risk assessment focuses on effects on the organization's objectives", "It is performed only once after deployment, while a risk assessment is repeated every year during operation", "It is a legal requirement in every jurisdiction, while a risk assessment is a voluntary good practice everywhere", "It covers only personal data, while a risk assessment covers every other kind of harm the system might cause"],
      "Impact vs. risk assessment", "Impact assessment asks how AI affects people and society; risk assessment asks how risk affects the organization.", 2,
      "The two look in different directions and feed each other. An impact assessment is not limited to personal data, which is the DPIA's focus."),
    Q("m08-2b", 2, "III.A", "A vendor sends a \"risk assessment\" covering uptime, security and its own liability, and calls it an impact assessment. What is missing?",
      ["Any account of how customers and other people could be affected by the system", "A detailed breakdown of the vendor's licence fees and payment schedule", "The vendor's plans for new features over the next two product releases", "A list of the vendor's office locations and its number of employees"],
      "Impact vs. risk assessment", "Impact assessment asks how AI affects people and society; risk assessment asks how risk affects the organization.", 2,
      "Uptime and liability are the vendor's risks. An impact assessment has to say who could be helped or harmed by the system and how.", twin="m08-2a"),
    Q("m08-2c", 2, "III.A", "Why does fine-tuning raise different risks from retrieval-augmented generation (RAG)?",
      ["Fine-tuning embeds the data in the model's weights, where it is hard to remove and may resurface; RAG leaves the model unchanged", "Fine-tuning sends company documents to the provider with every request, while RAG keeps all data inside the company", "RAG permanently changes the model's behaviour for every client, while fine-tuning only affects the current session", "There is no real difference, because both techniques give the model access to the same company documents"],
      "Fine-tuning vs. RAG", "Fine-tuning changes the model's weights with the data; RAG sends retrieved data with each request and leaves the model unchanged.", 1,
      "With RAG, content travels per request and access can be controlled per document. With fine-tuning, what was learned stays in the model, raising removal, memorization and ownership questions."),
    Q("m08-2d", 2, "III.A", "Why should a company care whether a vendor will reuse a model fine-tuned on the company's files for other clients?",
      ["Patterns or content learned from the company's data could surface in outputs for other clients", "Reuse means the vendor will charge the company a higher fee at contract renewal", "Reuse makes the model slower, because it must serve more clients at the same time", "Reuse is only a concern for open-source models, not for commercial vendor models"],
      "Tuned-model ownership and reuse", "Who owns a fine-tuned model, and whether it can be reused for others, determines where the company's data can resurface.", 1,
      "What a model learns from training data can resurface. Reuse carries the company's data into other clients' outputs, which is a confidentiality and privacy issue, not a pricing one.", c=["C8"]),
    Q("m08-2e", 2, "III.A", "Why is training a model on historical claim outcomes a design risk, even if the data is accurate?",
      ["The model learns past patterns, including past mistakes or bias, and may move from summarizing to recommending outcomes", "Historical data is always too old to be useful, so the model's accuracy will fall below the original version", "Claim outcomes are public information, so the company has no rights over them and cannot use them for training", "Training on outcomes only affects the speed of the model's responses, not the content of its recommendations"],
      "Learning from past decisions", "A model trained on past outcomes reproduces their patterns, including bias, and may take on a decision-making role.", 1,
      "Accurate records of past decisions still encode how those decisions were made. Learning outcomes can also change the capability from summary to recommendation."),
    Q("m08-2f", 2, "III.A", "A team plans to train an AI tool on how staff handled past cases, so it suggests the same results. What is the hidden risk?",
      ["It copies old habits, including unfair ones, and starts telling staff what to decide", "It needs more storage space than the team's current budget allows", "It will stop working if any staff member who handled past cases leaves", "It will make the old case files easier for staff to find in searches"],
      "Learning from past decisions", "A model trained on past outcomes reproduces their patterns, including bias, and may take on a decision-making role.", 1,
      "Learning from past results repeats past patterns. And a tool that suggests results is doing a different job from one that summarizes.", twin="m08-2e"),
    Q("m08-2g", 2, "III.A", "Why is a vendor's own impact assessment not enough for a company deploying the vendor's AI?",
      ["Only the company knows its own customers, process and oversight, so it must assess the impact of its own use", "Vendor assessments are not permitted to mention how customers use the product, under ISO/IEC 42001", "A vendor's assessment is always out of date by the time a contract is signed, so it should be discarded", "The company needs its own document only so that it can negotiate a lower price with the vendor"],
      "Deployer impact assessment", "The deploying organization's assessment of its own use, which may use the vendor's assessment as an input.", 2,
      "The vendor assesses its product; the deployer assesses its use. The vendor's assessment is a useful input, not a substitute."),
    Q("m08-2h", 2, "III.A", "Why should customization of a vendor's model reopen the impact assessment, even though the product name and contract stay the same?",
      ["It changes how the model behaves and what it learns from, so the system being assessed is different", "Contract law requires a fresh assessment whenever any vendor setting is changed by the customer", "The original assessment expires automatically once the vendor releases a new version number", "A new assessment is needed only so the business owner can update the budget for the system"],
      "Customization as a change trigger", "Treating fine-tuning or other customization as a change that reopens the impact assessment.", 4,
      "Concern C1 in another form: AI risk can grow without a new application request. The trigger is a change in behaviour, not a change in name.", c=["C1"]),

    # ---------- L3 Applied ----------
    Q("m08-3a", 3, "III.A", "A vendor proposes fine-tuning DocAssist on 48,000 historical claim files, including outcomes, with the tuned model hosted by the vendor. The business owner wants to sign this week. What is the best next step?",
      ["Treat it as a design change: complete an impact assessment on the tuned system and resolve data use and reuse terms before agreeing", "Approve it, because DocAssist already passed intake and fine-tuning only improves accuracy on the same task", "Ask the vendor for the accuracy figures from similar clients and approve if they show a clear improvement", "Decline any customization permanently, because fine-tuning always creates unacceptable privacy risk for the company"],
      "Customization as a change trigger", "Treating fine-tuning or other customization as a change that reopens the impact assessment.", 4,
      "Fine-tuning changes the system's behaviour and data exposure. Accuracy figures address the benefit only; a blanket refusal ignores that the risk may be manageable.", c=["C1"]),
    Q("m08-3b", 3, "III.A", "A supplier offers to retrain its tool on your company's old records so it \"works the way you do.\" Your manager says it's just an upgrade. What should you say?",
      ["It changes how the tool behaves, so we should check who it could affect before agreeing", "It's an upgrade, so it can go ahead under the contract we already have", "We should wait and see whether customers complain after the change", "We should ask the supplier to retrain it on someone else's records instead"],
      "Customization as a change trigger", "Treating fine-tuning or other customization as a change that reopens the impact assessment.", 4,
      "Retraining on company records makes it a different tool. The check comes before the change, not after complaints.", c=["C1"], twin="m08-3a"),
    Q("m08-3c", 3, "III.A", "You review a vendor's impact assessment for DocAssist. It is dated before the vendor's last model change, describes the product generically, and lists only the vendor's own mitigations. What do you do?",
      ["Use it as an input, record its gaps, and ask for an assessment tied to the current model version and your use case", "Accept it as complete, because the vendor is the developer and knows the system better than the deployer does", "Reject DocAssist outright, because a vendor that provides an outdated assessment cannot be trusted at all", "File it with the contract and rely on the vendor's indemnity clause in case any customer is harmed"],
      "Reviewing a vendor impact assessment", "Checking that a vendor's assessment covers your use, the current model version and affected people, and recording gaps.", 3,
      "An outdated, generic assessment still has value as an input. The gaps become written questions, and the company completes its own assessment of its use."),
    Q("m08-3d", 3, "III.A", "In DocAssist's impact assessment, which group is most important to add to \"affected people\" after the fine-tuning proposal?",
      ["Customers whose past files would train the model, and customers in hardship whose requests it would assess", "The vendor's engineering team, who would carry out the fine-tuning work over six weeks", "The company's shareholders, whose returns depend on the efficiency gains from the change", "Other clients of the vendor, who might see slightly faster response times after the change"],
      "Affected people", "Everyone directly or indirectly affected by an AI system, including those whose data trains it and vulnerable groups.", 3,
      "Fine-tuning adds a new group (people whose past data trains the model) and raises the stakes for vulnerable customers whose outcomes it would influence."),
    Q("m08-3e", 3, "III.A", "DocAssist's impact assessment says recommendations are reviewed by a handler. A pilot shows handlers accept 96% of recommendations without changes. How should the assessment treat this?",
      ["Record over-reliance as foreseeable misuse and add mitigations such as sampling reviews and override tracking", "Treat it as proof that the recommendations are accurate and remove human review to save time", "Ignore it, because the assessment already states that a handler reviews every recommendation", "Ask the vendor to reduce the quality of recommendations so that handlers pay more attention"],
      "Foreseeable misuse", "A use the system was not designed for but that can reasonably be predicted, such as treating a recommendation as a decision.", 3,
      "A high acceptance rate may mean rubber-stamping. Treating a recommendation as a decision is predictable, so it belongs in the assessment with mitigations."),
    Q("m08-3f", 3, "III.A", "Staff using an AI helper almost always click \"accept\" on its suggestions without reading them. What should the review of the helper do about this?",
      ["Note it as a predictable problem and add checks, like spot reviews of accepted suggestions", "Treat it as proof the helper is always right and stop the human checks", "Leave it alone, because staff were told to read every suggestion", "Remove the accept button so staff have to type every answer themselves"],
      "Foreseeable misuse", "A use the system was not designed for but that can reasonably be predicted, such as treating a recommendation as a decision.", 3,
      "Rubber-stamping is a predictable way an AI helper gets misused. The fix is a mitigation that checks it, not an assumption that the policy is followed.", twin="m08-3e"),
    Q("m08-3g", 3, "III.A", "A business owner asks for DocAssist's recommendations to also flag letters as possible fraud, using the same model. What is the best response?",
      ["Treat it as a new intended use: update the impact assessment for the new affected people and harms before enabling it", "Enable it, because the model already reads every letter and flagging fraud uses no new data at all", "Enable it as a trial for three months and complete the impact assessment afterwards if problems appear", "Refuse it, because AI must never be used for fraud detection in any regulated financial setting"],
      "Intended use", "The specific purpose, process and users a system is designed for, stated precisely enough that out-of-scope use is recognizable.", 0,
      "A new purpose changes who is affected and how badly. Using existing data does not make the use pre-approved; the assessment comes before enablement.", c=["C1"]),
    Q("m08-3h", 3, "III.A", "An auditor asks why DocAssist was fine-tuned, on what data, and who approved it. Which record best answers all three?",
      ["The design record: business context and rationale, data used, test results, and the signed impact assessment", "The vendor's marketing brochure for the tuned product, with its accuracy claims and client logos", "The invoice for the fine-tuning work and the purchase order approved by procurement", "The email thread in which the business owner first asked the vendor about customization"],
      "Design documentation", "The record of requirements, design decisions and rationale, data, testing and sign-off for an AI system.", 4,
      "Only a design record ties the why, the what and the who together. Invoices and emails show that something happened, not why or on what basis.")
  ],
  "buildTitle": "Artifact 1: the AI impact assessment for DocAssist",
  "build": [{
    "art": "a1", "subject": "docassist", "title": "AI impact assessment: fine-tuned DocAssist",
    "intro": "Complete the impact assessment section of DocAssist's Artifact 1 for the system as it would be after the vendor's fine-tuning proposal. The four layers describe what DocAssist is; this section describes what it could do to people.",
    "fields": ["intended_use", "affected", "misuse", "harms", "mitigations", "signoff"],
    "guide": {
      "intended_use": "The specific task, process and users the system serves, and what is out of scope. Leadership cares because every harm and misuse is judged against this statement.",
      "affected": "Everyone the system could affect, directly or indirectly, including vulnerable groups and people whose data trains it. Leadership cares because these are the people a failure lands on.",
      "misuse": "Uses that are not intended but can reasonably be predicted, such as treating a recommendation as a decision. Leadership cares because predictable misuse is the organization's responsibility to design against.",
      "harms": "Each potential harm (and benefit), with its likelihood and severity. Leadership cares because this is what they are being asked to accept.",
      "mitigations": "What reduces each harm, with an owner: design limits, human review, testing, monitoring. Leadership cares because mitigations are commitments someone must keep.",
      "signoff": "Who accepts the residual impact, when, on what conditions, and what would trigger reassessment. Leadership cares because sign-off is where accountability is recorded."
    },
    "prompt": {
      "intended_use": "What should fine-tuned DocAssist do, for whom, and what must it not do? Does the proposal's move toward recommending outcomes fit the intended use?",
      "affected": "Who is affected by fine-tuned DocAssist: customers whose letters it reads, customers whose past files train it, handlers? Which group is most vulnerable?",
      "misuse": "How could fine-tuned DocAssist predictably be used outside its intended use? Consider over-reliance on recommendations and use on untested document types.",
      "harms": "What harms could follow (for example, hardship requests wrongly declined, customer data resurfacing), how likely is each, and how severe? What are the benefits?",
      "mitigations": "What reduces each harm, and who owns it? Consider bias testing before tuning, human review of hardship letters, de-identified training data and no model reuse.",
      "signoff": "Who signs off, on what conditions, and what changes (new use, new data, model change) would reopen this assessment?"
    },
    "example": {
      "intended_use": "Summarize incoming customer letters and flag items for a claims handler's review. Out of scope: recommending or deciding claim outcomes; use on document types not covered by testing.",
      "affected": "Customers whose letters are processed, especially those in hardship or ill health; customers whose 2021 to 2026 files would train the model; claims handlers who rely on the output.",
      "signoff": "Dana (claims operations manager), conditional on bias testing of training data, human review of all hardship letters and no reuse of the tuned model. Reassess on any new use, data source or model change."
    }
  }],
  "criteria": [
    "Intended use states what fine-tuned DocAssist does and what is out of scope, including whether it may recommend outcomes.",
    "Affected people include customers whose past files would train the model and at least one vulnerable group.",
    "At least two foreseeable misuses are named, including over-reliance on recommendations.",
    "Each harm has a likelihood and severity, and the benefits are stated.",
    "Each mitigation has an owner, and the sign-off names an accountable business owner, conditions and reassessment triggers."
  ],
  "explainPrompt": "Explain to a business owner why a vendor's offer to fine-tune its model on company files needs an impact assessment, even though the product stays the same.",
  "terms": [
    {"t": "AI impact assessment", "d": "An assessment of how an AI system and its foreseeable uses may affect individuals, groups and society."},
    {"t": "ISO/IEC 42005", "d": "The 2025 ISO/IEC standard giving guidance on AI system impact assessment across the life cycle."},
    {"t": "Intended use", "d": "The specific purpose, process and users a system is designed for, including what is out of scope."},
    {"t": "Foreseeable misuse", "d": "A use the system was not designed for but that can reasonably be predicted."},
    {"t": "Fine-tuning", "d": "Further training an existing model on additional data, which changes its weights."},
    {"t": "Fine-tuning vs. RAG", "d": "Fine-tuning changes the model; RAG sends retrieved content with each request and leaves the model unchanged."},
    {"t": "Impact vs. risk assessment", "d": "Impact assessment looks at effects on people and society; risk assessment at effects on the organization."},
    {"t": "Design documentation", "d": "The record of requirements, design decisions, data, testing and sign-off for an AI system."}
  ],
  "refs": [
    {"t": "IAPP AIGP Body of Knowledge and study guide", "u": "https://iapp.org/certify/free-study-guides", "note": "Domain III.A"},
    {"t": "ISO/IEC 42005:2025 AI system impact assessment", "u": "https://www.iso.org/standard/42005", "note": "overview page (full standard is paid)"},
    {"t": "NIST AI 600-1 Generative AI Profile", "u": "https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf", "note": "MP-4.1 and MG-3.1 actions on fine-tuned and third-party models"}
  ]
}
