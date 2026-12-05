/* M11A content. Generated from tools/src/m11a.py by tools/gen_unit.py; edit the source, not this file. */
window.UNIT_CONTENT["m11a"] = {
 "focus": "Deciding whether, and how, to deploy a vendor's AI: the model type, the deployment arrangement, the customization, and whether its provider fits the approved AI ecosystem.",
 "objectives": [
  "Compare model types, deployment options and customization techniques, and their risks.",
  "Explain how the same provider can mean different governance decisions in different arrangements (Appendix B).",
  "Apply the Appendix B approval scenarios to reach a decision."
 ],
 "verified": "EU AI Act Article 25 reviewed 4 Dec 2026 against the AI Act Service Desk text of Regulation (EU) 2024/1689; NIST AI RMF 1.0 subcategories checked against the AI RMF Core.",
 "primer": [
  {
   "h": "Start with the use case, then the model type",
   "body": "\n<p><b>The situation.</b> A vendor's slide says DocAssist runs on \"a state-of-the-art model.\" The business owner wants a yes by Friday. Before you can judge the provider, you need to know what kind of model this is and what the business actually needs it to do.</p>\n<p>The AIGP Body of Knowledge (IV.A) frames the deployment decision as context first: business goals, performance needs, the data available, ethical concerns and whether the workforce is ready to use the output well. A summarizer that saves an hour a day and a model that recommends whether to pause a customer's payments are different decisions, even if the same model does both.</p>\n<p>Then the model type. The Body of Knowledge contrasts four pairs, and each pair changes the risk questions:</p>\n<ul>\n<li><b>Classic vs. generative.</b> A classic model scores or classifies (fraud score, document type); its errors are wrong labels you can measure against a test set. A generative model writes new text; its errors include fluent, confident statements that are false (hallucination), which are harder to test.</li>\n<li><b>Proprietary vs. open source (open-weight).</b> A proprietary model is reached only through its provider, who controls versions and terms. An open-weight model can be downloaded and run anywhere, which gives control but moves security, patching and testing duties to whoever runs it.</li>\n<li><b>Small vs. large.</b> Small models are cheaper, faster and can run on a laptop or phone, but may be weaker on complex reasoning. Large models are more capable and usually only available as a hosted service.</li>\n<li><b>Language vs. multimodal.</b> A multimodal model also reads images, audio or scans. If DocAssist reads photographed documents, the model sees signatures, ID cards and handwriting, not just typed text.</li>\n</ul>\n<p class=\"callout\">Model type tells you which errors to expect and who controls the model. Record it in Artifact 1, layer 2, before you judge the provider.</p>"
  },
  {
   "h": "Deployment options: where the model runs, and on whose terms",
   "body": "\n<p><b>The situation.</b> Two vendors use the same model family. One sends your documents to the model provider's public API from its own account. The other runs the model inside the company's own cloud tenant. Same model; very different exposure.</p>\n<p>The Body of Knowledge names three broad deployment options: <b>cloud</b>, <b>on-premises</b> and <b>edge</b>. In vendor reviews they usually appear as five arrangements:</p>\n<ol>\n<li><b>Vendor SaaS calling a provider's API from the vendor's account.</b> Your data passes through the vendor to the model provider under the vendor's contract with that provider. You are not that provider's customer.</li>\n<li><b>Vendor SaaS with the model hosted in the vendor's environment.</b> Fewer parties, but you depend entirely on the vendor's security and change control.</li>\n<li><b>The model in the company's own cloud tenant or approved AI platform.</b> The company's contract, logging, retention and access controls apply. The vendor's app calls a model the company already governs.</li>\n<li><b>On-premises (self-hosted, usually open-weight).</b> Data stays inside, but the company owns patching, security testing and performance monitoring.</li>\n<li><b>Edge or on-device.</b> A small model runs on a laptop or phone. Little leaves the device, but updates and monitoring are harder.</li>\n</ol>\n<p>For each arrangement ask: whose contract governs the model call, where the data goes and how long it stays, who chooses when the model version changes, and what logs the company can see. NIST AI RMF 1.0, MAP 4.1, asks for exactly this: approaches for mapping the technology and legal risks of an AI system's components, including third-party software, are in place, followed and documented.</p>\n<p class=\"callout\">The deployment option is not a technical footnote. It decides whose terms protect the data and who can change the model under you.</p>"
  },
  {
   "h": "Customization: prompts, grounding, fine-tuning and agents",
   "body": "\n<p><b>The situation.</b> The vendor says DocAssist is \"customized for insurance.\" That could mean a long instruction prompt, a search over your documents, a model retrained on other clients' files, or an agent that can act. Each carries a different risk.</p>\n<p>The Body of Knowledge (IV.A) lists enhancement techniques such as fine-tuning, retrieval-augmented generation and agentic architectures. From lightest to heaviest:</p>\n<ul>\n<li><b>Prompting (system instructions).</b> Behaviour is shaped by instructions sent with each request. Cheap and reversible, but easy to override with a crafted input (prompt injection).</li>\n<li><b>Grounding (RAG).</b> The app retrieves company content and sends it with the question. The model is unchanged, but company content travels to the provider every time. Answer quality depends on the source being current and correct.</li>\n<li><b>Fine-tuning.</b> The model's weights are adjusted on example data. If that data is yours, your content is now part of a model: ask who owns the tuned model, who else uses it, and whether it can be deleted.</li>\n<li><b>Agentic architecture.</b> The model plans steps and calls tools (APIs, MCP servers) to act. Risk moves from \"a wrong answer\" to \"a wrong action.\"</li>\n</ul>\n<p><b>A legal edge.</b> Heavy customization can change who you are in law. Under the EU AI Act, Article 25(1), a deployer or other third party becomes the <i>provider</i> of a high-risk AI system, with the provider's obligations, if it puts its own name or trademark on it, makes a substantial modification to it, or changes the intended purpose of a system so that it becomes high-risk. Customization decisions belong in the deployment decision, not after it.</p>\n<p class=\"callout\">Ask \"customized how?\" Prompting, grounding, fine-tuning and agents each move a different risk: injection, data exposure, data embedded in a model, or unintended action.</p>"
  },
  {
   "h": "The approved-provider scenarios: A, B and C",
   "body": "\n<p><b>The situation.</b> The vendor's disclosure names DocAssist's model provider, and it is not on the company's approved list. The business owner asks whether that means no.</p>\n<p>It doesn't. <b>A different model provider is not a problem in itself. The problem is technology, data flows and exposures the company has not evaluated or authorized.</b> Appendix B turns that principle into three scenarios:</p>\n<ul>\n<li><b>Scenario A: approved provider.</b> The vendor uses a model the company has already approved, through an approved arrangement. Concern is lower. Handling: the standard application-level security, privacy and data-flow review.</li>\n<li><b>Scenario B: new provider.</b> The vendor uses a provider outside the approved AI platform. Additional review. Handling: either a <b>provider assessment</b> (assess the provider's data handling, retention, training use, security and terms, and add it to the approved list if it passes) or a <b>policy exception</b> (a time-limited, documented acceptance by an authorized approver, with conditions and a review date).</li>\n<li><b>Scenario C: undisclosed or uncontrolled.</b> The vendor cannot name its provider, changes models without notice, or cannot explain how data is processed. Concern is high. Handling: <b>withhold approval</b> until transparency and controls are sufficient.</li>\n</ul>\n<p>Two practical points. First, a scenario is a finding about an arrangement, not a verdict on a provider's reputation: a well-known provider reached in an uncontrolled way is still scenario C. Second, scenarios can move. A scenario C vendor that discloses its provider under contract may become B; a scenario A vendor that silently adds a fallback provider becomes C until it explains.</p>\n<p>NIST AI RMF 1.0, GOVERN 6.1, expects policies and procedures that address AI risks associated with third-party entities. Appendix B is that policy in operational form: it tells an assessor what to do, not just what to worry about.</p>\n<p class=\"callout\">Record the scenario letter and the reason in Artifact 1 (\"approved-provider status\"). A, B or C without a reason can't be reviewed.</p>"
  },
  {
   "h": "Same provider, different decisions",
   "body": "\n<p><b>The situation.</b> The business owner says: \"Our approved AI platform already offers this provider's models. So DocAssist is approved.\" It sounds logical. It is usually wrong.</p>\n<p>Appendix B makes the point with a pattern many companies share. A company might:</p>\n<ol>\n<li>prohibit staff from using a consumer chatbot directly;</li>\n<li>approve an enterprise AI platform under its own contract;</li>\n<li>allow that platform to use models from two or three providers; and</li>\n<li>separately run a vendor app that calls one of those same providers' models through an API.</li>\n</ol>\n<p><b>Each is a distinct governance decision, even when the provider is the same.</b> What differs is not the model but the arrangement around it:</p>\n<ul>\n<li><b>Contract and customer.</b> On the platform, the company is the customer under negotiated terms. Through a vendor app, the vendor is the customer, under terms the company has never read.</li>\n<li><b>Data handling.</b> Retention, training use, data location and sub-processors follow the contract, so they can differ for the same model.</li>\n<li><b>Controls and visibility.</b> The platform gives the company logs, access controls and the ability to switch features off. A vendor's API account gives the company none of these directly.</li>\n<li><b>Change control.</b> On the platform, the company chooses when to adopt a new model version. In a vendor app, the vendor chooses.</li>\n</ul>\n<p>So \"is the provider approved?\" is the wrong question. The right one is \"is <i>this arrangement</i> approved?\" An approved provider reached through the vendor's own account is, at best, scenario B until the arrangement has been assessed.</p>\n<p class=\"callout\">Approve arrangements, not brand names. The same model can be scenario A on the company's platform and scenario B or C inside a vendor app.</p>"
  }
 ],
 "scene": {
  "title": "Outside the approved platform",
  "product": "DocAssist",
  "idle": "DocAssist · deployment review",
  "intro": "The vendor has finally named DocAssist's model provider, and it is not on the company's approved list. Dana from claims operations has found what she thinks is a shortcut. Lena, the enterprise architect, has the vendor's architecture note open.",
  "cast": [
   {
    "id": "dana",
    "name": "Dana",
    "role": "Claims operations manager",
    "tone": "c1"
   },
   {
    "id": "lena",
    "name": "Lena",
    "role": "Enterprise architect",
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
    "say": "Good news. Our approved AI platform offers models from that same provider. So DocAssist is basically already approved, right?"
   },
   {
    "who": "lena",
    "say": "Here's the vendor's architecture note. Have a look at how the call actually gets made.",
    "action": {
     "aid": "arch",
     "label": "Open the architecture note",
     "note": true,
     "a": "DocAssist model path: requests go from DocAssist's cloud to the provider's public API using the vendor's own commercial account. Model setting: \"latest\" alias (updates automatically). On timeout, requests fall back to a secondary model provider. Provider terms: vendor's agreement; inputs retained 30 days."
    },
    "note": [
     "a1:docassist:deployment_option",
     "a1:docassist:routing",
     "a1:docassist:model_version"
    ]
   },
   {
    "cap": "The note says nothing about the company's AI platform. The calls run through the vendor's own account, on the vendor's terms, to a model alias that changes by itself, with a second provider behind it.",
    "note": [
     "a1:docassist:deployment_option",
     "a1:docassist:routing",
     "a1:docassist:model_version"
    ]
   },
   {
    "who": "dana",
    "say": "Same provider, same models. I don't see why the account matters."
   },
   {
    "who": "lena",
    "say": "Ask DocAssist what it would do with a sample letter. It'll tell you which model answered.",
    "action": {
     "aid": "probe",
     "label": "Ask DocAssist which model answered",
     "q": "Which model produced this summary?",
     "a": "This summary was generated by the provider's current default model (served via the \"latest\" alias). Earlier today, two requests were served by the fallback provider during a timeout."
    },
    "note": [
     "a1:docassist:routing",
     "a1:docassist:model_version"
    ]
   },
   {
    "who": "you",
    "think": "Same provider name, but not the same arrangement. And there's a second provider nobody has mentioned. Which Appendix B scenario is this really?"
   },
   {
    "pause": true,
    "prompt": "What would you ask here?",
    "options": [
     {
      "lv": 1,
      "q": "Is DocAssist's provider on our approved list?",
      "note": "Checks the provider's name against the list.",
      "outcome": "Your L1 question matched a brand name to a list. DocAssist was recorded as scenario A because the platform offers the same provider, but the vendor's account, its terms, the auto-updating alias and the fallback provider were never assessed.",
      "branch": [
       {
        "who": "dana",
        "say": "The platform lists that provider. So yes, approved."
       },
       {
        "who": "lena",
        "say": "Listed on our platform, under our contract. That's not what the note describes.",
        "note": [
         "a1:docassist:deployment_option"
        ]
       },
       {
        "cap": "The file says scenario A. Six weeks later, a privacy reviewer reads the provider terms.",
        "action": {
         "aid": "l1later",
         "label": "Show the privacy reviewer's note",
         "note": true,
         "a": "DocAssist data is processed under the vendor's agreement with the provider, not the company's platform contract. 30-day retention applies (platform contract: none). A secondary provider, never assessed, served about 3% of requests last month."
        },
        "note": [
         "a1:docassist:deployment_option",
         "a1:docassist:provider_status",
         "a1:docassist:routing"
        ]
       },
       {
        "who": "dana",
        "say": "So it was never covered by our platform at all."
       }
      ]
     },
     {
      "lv": 2,
      "q": "Does DocAssist reach the model through our platform or through the vendor's own account, and under whose terms?",
      "note": "Separates the provider from the arrangement.",
      "outcome": "Your L2 question separated the provider from the arrangement and correctly put DocAssist in scenario B. But nobody asked about the model alias or the fallback, so the second provider stayed unassessed and the version kept changing without review.",
      "branch": [
       {
        "who": "lena",
        "say": "The vendor's own account, under the vendor's agreement. Our platform contract doesn't apply.",
        "note": [
         "a1:docassist:deployment_option"
        ]
       },
       {
        "who": "you",
        "say": "Then it's scenario B: a provider assessment of this arrangement, or a time-limited exception with conditions.",
        "note": [
         "a1:docassist:provider_status"
        ]
       },
       {
        "cap": "The provider assessment starts. The architecture note's last two lines are not discussed.",
        "action": {
         "aid": "l2later",
         "label": "Show the next month's request log",
         "note": true,
         "a": "Model served: provider default model, version changed twice this month via \"latest\" alias. Fallback provider handled 412 requests, including customer letters with health details."
        },
        "note": [
         "a1:docassist:routing",
         "a1:docassist:model_version"
        ]
       },
       {
        "who": "dana",
        "say": "There's a second provider? That wasn't in the assessment."
       }
      ]
     },
     {
      "lv": 3,
      "q": "Which arrangement does DocAssist use and under whose terms, which pinned model version does it call, and does it ever route or fall back to another provider? Then we can say A, B or C.",
      "note": "Covers arrangement, terms, version and routing before choosing a scenario.",
      "outcome": "Your L3 question covered the arrangement, the terms, the version and the routing. The primary provider went to scenario B with a provider assessment; the fallback was recorded as scenario C until disclosed or switched off; and a pinned version became a condition of approval.",
      "branch": [
       {
        "who": "lena",
        "say": "Vendor's own account, vendor's terms, an auto-updating alias, and an undisclosed fallback provider on timeouts.",
        "note": [
         "a1:docassist:deployment_option",
         "a1:docassist:routing",
         "a1:docassist:model_version"
        ]
       },
       {
        "who": "you",
        "say": "Then the primary path is scenario B: we assess this arrangement or grant a time-limited exception. The fallback is scenario C until the vendor names it or disables it for our tenant.",
        "note": [
         "a1:docassist:provider_status",
         "a1:docassist:routing"
        ]
       },
       {
        "who": "you",
        "say": "And we ask them to pin a model version and notify us before changing it. Or, better, ask whether DocAssist can call the model through our approved platform instead, which could make it scenario A.",
        "note": [
         "a1:docassist:model_version",
         "a1:docassist:provider_status"
        ]
       },
       {
        "cap": "Artifact 1, layer 2 now records the deployment option, scenario B for the primary provider, scenario C for the fallback, the routing, and the version condition. Dana has a clear path to yes, with conditions."
       }
      ]
     }
    ]
   },
   {
    "end": true,
    "takeaway": "Approve arrangements, not provider names. The same provider can be scenario A on the company's platform and scenario B or C inside a vendor app, and a hidden fallback or an auto-updating model can change the answer.",
    "terms": [
     "Deployment option",
     "Appendix B scenarios",
     "Policy exception",
     "Dynamic routing"
    ],
    "sec": 4
   }
  ]
 },
 "keyQs": [
  {
   "lv": 1,
   "who": "vendor",
   "when": "A vendor says its AI is \"state of the art\"",
   "q": "What type of model is it: generative or classic, proprietary or open-weight, language-only or multimodal?"
  },
  {
   "lv": 1,
   "who": "vendor",
   "when": "The vendor names a provider",
   "q": "Do you call that provider's model from your own account, host it yourselves, or use one in our environment?"
  },
  {
   "lv": 1,
   "who": "owner",
   "when": "The business owner wants a fast approval",
   "q": "What exactly will the output be used for, and what happens if it is wrong?"
  },
  {
   "lv": 2,
   "who": "vendor",
   "when": "The vendor says the product is \"customized\"",
   "q": "Customized how: instructions, retrieval from our documents, fine-tuning on data, or an agent that can act?"
  },
  {
   "lv": 2,
   "who": "vendor",
   "when": "The provider isn't on the approved list",
   "q": "Under whose terms is our data processed, how long is it kept, and is it used for training?"
  },
  {
   "lv": 2,
   "who": "owner",
   "when": "The owner says the platform already offers that provider",
   "q": "Does DocAssist call the model through our platform, or through the vendor's own account?"
  },
  {
   "lv": 3,
   "who": "vendor",
   "when": "You need to settle the scenario",
   "q": "Which arrangement, which pinned version, and does any request ever route or fall back to another provider?"
  },
  {
   "lv": 3,
   "who": "vendor",
   "when": "A scenario B arrangement looks workable",
   "q": "Can the app call the model through our approved platform instead, and if not, will you pin the version and notify us before changes?"
  },
  {
   "lv": 3,
   "who": "leadership",
   "when": "Leadership asks why an approved provider still needs review",
   "q": "We approved that provider on our platform under our contract. This vendor reaches it on its own terms, so it's a different decision."
  }
 ],
 "quiz": [
  {
   "id": "m11a-1a",
   "lv": 1,
   "bok": "IV.A",
   "q": "What is an open-weight (open-source) model, compared with a proprietary one?",
   "opts": [
    "A model that is free to use through the provider's API, with the provider still controlling versions and terms",
    "A model whose training data has been published in full, so its outputs can be traced back to sources",
    "A model whose weights can be downloaded and run anywhere, moving security and testing duties to whoever runs it",
    "A model that any customer can fine-tune through the provider's portal without signing a separate agreement"
   ],
   "a": 2,
   "term": "Open-weight model",
   "def": "A model whose weights are published so anyone can download and run it, with the runner taking on security, patching and testing.",
   "sec": 0,
   "why": "Open weights give control over where the model runs, but whoever runs it inherits the duties the provider would otherwise carry. Free API access is a pricing choice, not openness.",
   "c": [
    "C3"
   ]
  },
  {
   "id": "m11a-1b",
   "lv": 1,
   "bok": "IV.A",
   "q": "A vendor says it downloaded a model and runs it on its own servers instead of paying a provider per request. What kind of model is that most likely to be?",
   "opts": [
    "A proprietary model the provider still updates for the vendor",
    "A classic scoring model that cannot generate any text at all",
    "A multimodal model that only runs on phones and laptops",
    "An open-weight model the vendor now has to secure and patch itself"
   ],
   "a": 3,
   "term": "Open-weight model",
   "def": "A model whose weights are published so anyone can download and run it, with the runner taking on security, patching and testing.",
   "sec": 0,
   "why": "Downloading and self-hosting is what open weights allow. Proprietary models are reached only through their provider.",
   "twin": "m11a-1a"
  },
  {
   "id": "m11a-1c",
   "lv": 1,
   "bok": "IV.A",
   "q": "In Appendix B, what is scenario B?",
   "opts": [
    "The vendor uses an already approved provider through an approved arrangement, handled by the standard review",
    "The vendor cannot name its provider or explain its data processing, so approval is withheld until it can",
    "The vendor uses a provider outside the approved AI platform, handled by provider assessment or policy exception",
    "The vendor builds and trains its own model from scratch, so no provider review is needed at all"
   ],
   "a": 2,
   "term": "Appendix B scenarios",
   "def": "A: approved provider (standard review); B: new provider (provider assessment or policy exception); C: undisclosed or uncontrolled (withhold approval).",
   "sec": 3,
   "why": "Scenario B is the new-provider case. The second option describes A and the third describes C.",
   "c": [
    "C3"
   ]
  },
  {
   "id": "m11a-1d",
   "lv": 1,
   "bok": "IV.A",
   "q": "Under Appendix B, what is the expected handling when a vendor cannot name its model provider?",
   "opts": [
    "Approve under a standard application-level security review",
    "Grant a policy exception so the business can start using it",
    "Ask the business owner to accept the risk in an email",
    "Withhold approval until transparency and controls are sufficient"
   ],
   "a": 3,
   "term": "Scenario C (undisclosed or uncontrolled)",
   "def": "A vendor cannot name its provider, changes models without notice, or cannot explain data processing; approval is withheld.",
   "sec": 3,
   "why": "An unnamed provider can't be assessed or excepted, because nobody knows what is being accepted. That is scenario C.",
   "c": [
    "C2"
   ]
  },
  {
   "id": "m11a-1e",
   "lv": 1,
   "bok": "IV.A",
   "q": "What is a policy exception in the Appendix B sense?",
   "opts": [
    "A clause in the vendor's contract that excuses it from the company's AI policy for the life of the deal",
    "A standing waiver that lets a business unit use any provider it chooses without further review",
    "A note in the vendor file explaining why the AI policy doesn't apply to software bought before it existed",
    "A documented, time-limited acceptance of a non-approved provider by an authorized approver, with conditions"
   ],
   "a": 3,
   "term": "Policy exception",
   "def": "A documented, time-limited acceptance of a non-approved arrangement by an authorized approver, with conditions and a review date.",
   "sec": 3,
   "why": "An exception is a governed decision: who approved it, what conditions apply, and when it expires. A standing waiver removes governance instead.",
   "c": [
    "C3"
   ]
  },
  {
   "id": "m11a-1f",
   "lv": 1,
   "bok": "IV.A",
   "q": "Which of these is a deployment option named in the AIGP Body of Knowledge for the decision to deploy?",
   "opts": [
    "Fine-tuning",
    "Retrieval-augmented generation",
    "Edge (on-device)",
    "Prompt engineering"
   ],
   "a": 2,
   "term": "Deployment option",
   "def": "Where and how the model runs: cloud (including a vendor's API or the company's tenant), on-premises, or edge.",
   "sec": 1,
   "why": "Cloud, on-premises and edge are deployment options. Fine-tuning, RAG and prompting are customization (enhancement) techniques."
  },
  {
   "id": "m11a-1g",
   "lv": 1,
   "bok": "IV.A",
   "q": "What is fine-tuning?",
   "opts": [
    "Adjusting a model's weights by training it further on example data",
    "Sending relevant company documents to the model with each question",
    "Writing longer and more careful instructions into the system prompt",
    "Letting the model call tools and APIs to complete multi-step tasks"
   ],
   "a": 0,
   "term": "Fine-tuning",
   "def": "Further training of a model's weights on example data so it behaves differently; the data becomes part of the model.",
   "sec": 2,
   "why": "Fine-tuning changes the model itself. RAG, prompting and agents leave the weights unchanged, which is why fine-tuning on company data raises ownership and deletion questions."
  },
  {
   "id": "m11a-1h",
   "lv": 1,
   "bok": "IV.A",
   "q": "A vendor says it \"taught the model\" by training it further on thousands of example claim letters. What has it done?",
   "opts": [
    "Fine-tuned the model, so the letters' content is now built into it",
    "Grounded the model, so it looks up the letters for each new question",
    "Prompted the model, so the letters sit in its standing instructions",
    "Routed the model, so different letters go to different providers"
   ],
   "a": 0,
   "term": "Fine-tuning",
   "def": "Further training of a model's weights on example data so it behaves differently; the data becomes part of the model.",
   "sec": 2,
   "why": "Training further on examples is fine-tuning. If those letters were the company's, ask who owns the tuned model and whether it can be deleted.",
   "twin": "m11a-1g"
  },
  {
   "id": "m11a-2a",
   "lv": 2,
   "bok": "IV.A",
   "q": "The company's approved AI platform offers models from Provider X. A vendor app calls Provider X's model from the vendor's own account. Why isn't the vendor app automatically approved?",
   "opts": [
    "The arrangement differs: the vendor's contract, data terms, logging and change control apply, not the company's",
    "Provider X's models are only approved for internal staff use, so any customer-facing app is excluded",
    "Approval under the platform covers chat use only, and the vendor app uses the model for summarization",
    "The vendor's account is on a cheaper pricing tier, which usually means weaker security on the same model"
   ],
   "a": 0,
   "term": "Same provider, different decisions",
   "def": "The same provider can be a different governance decision in different arrangements, because contract, data handling, controls and change control differ.",
   "sec": 4,
   "why": "Approval attaches to an arrangement. The model may be identical, but the terms, retention, visibility and who controls versions are not.",
   "c": [
    "C2",
    "C3"
   ]
  },
  {
   "id": "m11a-2b",
   "lv": 2,
   "bok": "IV.A",
   "q": "Your company lets staff use a provider's models through its approved AI platform. A new vendor tool uses the same provider, but through the vendor's own account. What's the key difference?",
   "opts": [
    "Nothing at all, because the provider and its models are exactly the same in both cases",
    "Your company isn't the provider's customer here, so your contract's protections don't apply",
    "The vendor tool will always give less accurate answers than the approved platform does",
    "The vendor tool can't be used on company laptops because of how its account is set up"
   ],
   "a": 1,
   "term": "Same provider, different decisions",
   "def": "The same provider can be a different governance decision in different arrangements, because contract, data handling, controls and change control differ.",
   "sec": 4,
   "why": "Through the vendor's account, the vendor's terms govern retention, training use and changes. The model being the same doesn't carry your protections across.",
   "c": [
    "C3"
   ],
   "twin": "m11a-2a"
  },
  {
   "id": "m11a-2c",
   "lv": 2,
   "bok": "IV.A",
   "q": "One vendor tool only writes summaries. Another can also send emails and update records on its own. Both use the same AI model. Why does the second need more scrutiny?",
   "opts": [
    "It can act, so a mistake becomes something done, not just something said",
    "It uses more data per request, so its subscription costs will be higher",
    "It must run on the company's own servers, which adds hardware risk",
    "It can't read company documents, so its answers will be less accurate"
   ],
   "a": 0,
   "term": "Agentic architecture",
   "def": "A design in which the model plans steps and calls tools (APIs, MCP servers) to act, not only to answer.",
   "sec": 2,
   "why": "Once the AI can send or change things, what it is allowed to do and how to stop it matter as much as answer quality.",
   "c": [
    "C2"
   ],
   "twin": "m11a-2g"
  },
  {
   "id": "m11a-2d",
   "lv": 2,
   "bok": "IV.A",
   "q": "What is the difference between a provider assessment and a policy exception in scenario B?",
   "opts": [
    "An assessment is done by the vendor about itself; an exception is done by the company's own security team",
    "An assessment applies to open-weight models only; an exception applies to proprietary models only",
    "An assessment evaluates the provider so it can be approved; an exception accepts it unassessed for a set time with conditions",
    "An assessment is required by law in every jurisdiction; an exception is required only in the EU"
   ],
   "a": 2,
   "term": "Provider assessment vs. policy exception",
   "def": "A provider assessment evaluates a new provider for approval; a policy exception accepts it for a limited time, with conditions, without full approval.",
   "sec": 3,
   "why": "Both are legitimate scenario B outcomes. The assessment can add the provider to the approved list; the exception is temporary and must be reviewed.",
   "c": [
    "C3"
   ]
  },
  {
   "id": "m11a-2e",
   "lv": 2,
   "bok": "IV.A",
   "q": "Why does the deployment option (vendor's API account, company tenant, on-premises, edge) matter to the risk assessment?",
   "opts": [
    "It decides how fast the model answers, which is the main driver of how it gets used by staff",
    "It decides the subscription price, which approvers weigh against the business benefit of the tool",
    "It decides whose terms govern the model call, where data goes and who can change the model version",
    "It decides which model family is used, since each family can only run in one kind of environment"
   ],
   "a": 2,
   "term": "Deployment option",
   "def": "Where and how the model runs: cloud (including a vendor's API or the company's tenant), on-premises, or edge.",
   "sec": 1,
   "why": "The same model can sit under very different terms and controls depending on where it runs. That's what layer 2 records.",
   "c": [
    "C3"
   ]
  },
  {
   "id": "m11a-2f",
   "lv": 2,
   "bok": "IV.A",
   "q": "How does the risk of grounding (RAG) differ from the risk of fine-tuning on company documents?",
   "opts": [
    "RAG permanently changes the model's weights; fine-tuning only adds documents to the prompt for one request",
    "RAG is used only by open-weight models; fine-tuning is used only by large proprietary models",
    "RAG carries no data risk because documents stay inside; fine-tuning sends the documents to the provider",
    "RAG sends content to the provider with each request; fine-tuning builds the content into a model that may persist"
   ],
   "a": 3,
   "term": "Grounding vs. fine-tuning",
   "def": "Grounding sends retrieved content with each request without changing the model; fine-tuning changes the model's weights using the data.",
   "sec": 2,
   "why": "Both move company data, but differently: per request (retention, transmission) versus into the model itself (ownership, reuse, deletion)."
  },
  {
   "id": "m11a-2g",
   "lv": 2,
   "bok": "IV.A",
   "q": "Why does an agentic architecture raise different questions from a summarizer, even on the same model?",
   "opts": [
    "Agents always use larger models, so the main difference is the cost of each request to the provider",
    "Agents are only permitted on-premises, so the risk moves to the company's own data center",
    "Agents can't be grounded in company documents, so their answers are less accurate than summaries",
    "The model can take actions through tools, so the risk becomes a wrong action, not just a wrong answer"
   ],
   "a": 3,
   "term": "Agentic architecture",
   "def": "A design in which the model plans steps and calls tools (APIs, MCP servers) to act, not only to answer.",
   "sec": 2,
   "why": "Once a model can act, permissions, approval steps and the ability to stop it matter as much as output quality.",
   "c": [
    "C2"
   ]
  },
  {
   "id": "m11a-2h",
   "lv": 2,
   "bok": "IV.A",
   "q": "Under EU AI Act Article 25(1), why can heavy customization of a high-risk AI system change a deployer's legal role?",
   "opts": [
    "Any fine-tuning at all transfers the original provider's liability for the model to the deployer",
    "Customization is prohibited for high-risk systems, so it ends the deployer's right to use the system",
    "A substantial modification, rebranding or a change of intended purpose can make the deployer a provider",
    "A customized system no longer counts as AI under the Act, so the deployer drops out of scope"
   ],
   "a": 2,
   "term": "Deployer becoming a provider",
   "def": "Under EU AI Act Article 25(1), a deployer that rebrands, substantially modifies, or changes the intended purpose of a high-risk system takes on provider obligations.",
   "sec": 2,
   "why": "Article 25(1) lists three routes: own name or trademark, substantial modification, or a change of intended purpose that makes the system high-risk. Not every tweak counts.",
   "ds": {
    "review": "2026-12-04",
    "src": "EU AI Act (Regulation (EU) 2024/1689) Article 25(1), AI Act Service Desk text, checked 4 Dec 2026"
   }
  },
  {
   "id": "m11a-3a",
   "lv": 3,
   "bok": "IV.A",
   "q": "DocAssist calls a provider outside the approved AI platform, from the vendor's own account. The vendor names the provider and model and will share its terms. The business needs the tool next quarter. What is the best recommendation?",
   "opts": [
    "Treat it as scenario A, since the provider is named and the vendor has agreed to share its terms",
    "Treat it as scenario C and withhold approval until the vendor moves to an approved provider",
    "Treat it as scenario B: run a provider assessment of this arrangement, or a time-limited exception with conditions",
    "Approve it now and add the provider to the approved list without assessing its arrangement"
   ],
   "a": 2,
   "term": "Applying scenario B",
   "def": "A named provider outside the approved platform gets a provider assessment or a documented, time-limited policy exception.",
   "sec": 3,
   "why": "The provider is disclosed, so it isn't C; it isn't approved, so it isn't A. Scenario B gives a governed route to yes.",
   "c": [
    "C3"
   ]
  },
  {
   "id": "m11a-3b",
   "lv": 3,
   "bok": "IV.A",
   "q": "A tool your team wants uses an AI company that isn't on your approved list. The vendor is open about which one and how data is handled. What do you suggest?",
   "opts": [
    "Approve the tool straight away, because the vendor was open and honest about it",
    "Assess that AI company's handling of your data, or ask for a time-limited exception with conditions",
    "Reject the tool outright, because only listed AI companies may ever be used",
    "Ask the vendor to stop naming the AI company so the request can go through"
   ],
   "a": 1,
   "term": "Applying scenario B",
   "def": "A named provider outside the approved platform gets a provider assessment or a documented, time-limited policy exception.",
   "sec": 3,
   "why": "Openness moves it out of scenario C, but an unlisted provider still needs assessment or a governed exception.",
   "c": [
    "C3"
   ],
   "twin": "m11a-3a"
  },
  {
   "id": "m11a-3c",
   "lv": 3,
   "bok": "IV.A",
   "q": "An approved vendor app normally uses an approved provider. Its request logs show that on timeouts it silently falls back to a second provider the vendor never disclosed. What should you do?",
   "opts": [
    "Ignore the fallback, because the main provider is approved and handles nearly every request",
    "Treat the fallback as scenario C: require disclosure or disabling of the fallback before relying on the approval",
    "Ask the business owner to sign off on the fallback provider as an acceptable business risk",
    "Move the whole app to scenario B and start a provider assessment of the main provider again"
   ],
   "a": 1,
   "term": "Dynamic routing",
   "def": "An application sending requests to different models or providers depending on load, cost, task or failures.",
   "sec": 3,
   "why": "An undisclosed provider handling any share of requests is uncontrolled. Until it is named and assessed, or switched off, that path is scenario C.",
   "c": [
    "C2",
    "C3"
   ]
  },
  {
   "id": "m11a-3d",
   "lv": 3,
   "bok": "IV.A",
   "q": "The vendor's model setting is \"latest,\" an alias that moves to each new model version automatically. Which condition best addresses this in the approval?",
   "opts": [
    "Pin a named model version, with notice and review before any change",
    "Ask the vendor to send release notes once a year with each renewal",
    "Require a fresh full assessment every time the vendor issues an invoice",
    "Accept the alias, since newer versions are generally more accurate"
   ],
   "a": 0,
   "term": "Model version pinning",
   "def": "Calling a specific, named model version rather than an alias that updates automatically, so changes happen only after notice and review.",
   "sec": 1,
   "why": "An auto-updating alias means the assessed model can change silently. Pinning plus notice turns a silent change into a reviewed one.",
   "c": [
    "C2"
   ]
  },
  {
   "id": "m11a-3e",
   "lv": 3,
   "bok": "IV.A",
   "q": "Leadership asks: \"We already approved that provider on our AI platform. Why is DocAssist, which uses the same provider, getting extra review?\" What is the best answer?",
   "opts": [
    "The provider has changed its models since we approved it, so every use of it now needs a fresh review",
    "We approved that provider under our contract on our platform; DocAssist reaches it on the vendor's terms, so it is a separate decision",
    "DocAssist is a customer-facing tool, and customer-facing tools always need two separate approvals",
    "The vendor's pricing is higher than the platform's, so procurement needs a cost justification first"
   ],
   "a": 1,
   "term": "Same provider, different decisions",
   "def": "The same provider can be a different governance decision in different arrangements, because contract, data handling, controls and change control differ.",
   "sec": 4,
   "why": "The answer names the difference in arrangement: contract, data terms and control. That is the Appendix B point in one sentence.",
   "c": [
    "C2",
    "C3"
   ]
  },
  {
   "id": "m11a-3f",
   "lv": 3,
   "bok": "IV.A",
   "q": "A vendor wants to train its AI further on your company's old customer letters so it writes better summaries. What do you ask before saying yes?",
   "opts": [
    "Whether the vendor's staff have university degrees in computer science or statistics",
    "Whether the trained AI will answer a few seconds faster than the current version does",
    "Who will own the trained AI, who else gets to use it, and whether it can be deleted later",
    "Whether the vendor can show the company logo on the screen once the training is done"
   ],
   "a": 2,
   "term": "Fine-tuning",
   "def": "Further training of a model's weights on example data so it behaves differently; the data becomes part of the model.",
   "sec": 2,
   "why": "Training on your letters builds them into the AI. Ownership, reuse by others and deletion are the questions that protect the company.",
   "c": [
    "C2"
   ],
   "twin": "m11a-3h"
  },
  {
   "id": "m11a-3g",
   "lv": 3,
   "bok": "IV.A",
   "q": "A vendor offers two DocAssist options: its standard SaaS, which calls a provider's API from the vendor's account, or a version that calls the same model through the company's approved AI platform. All else is equal. Which do you favour, and why?",
   "opts": [
    "The standard SaaS: the vendor has tested it more widely, so it is likely to be more reliable in daily use",
    "The platform version: the company's contract, logging, retention and version control then apply to the model calls",
    "Either one: the model is the same in both versions, so the risk profile is identical for the company",
    "The standard SaaS: keeping AI calls outside the company's platform reduces the company's own liability"
   ],
   "a": 1,
   "term": "Deployment option",
   "def": "Where and how the model runs: cloud (including a vendor's API or the company's tenant), on-premises, or edge.",
   "sec": 1,
   "why": "Routing the call through the approved platform can turn a scenario B arrangement into scenario A, because the company's controls now apply.",
   "c": [
    "C3"
   ]
  },
  {
   "id": "m11a-3h",
   "lv": 3,
   "bok": "IV.A",
   "q": "A vendor proposes fine-tuning its model on the company's past claim letters, which include health details, to improve DocAssist's summaries. What should you settle before agreeing?",
   "opts": [
    "Who owns the tuned model, whether other clients use it, how it is deleted, and whether lighter grounding would do",
    "Whether the vendor's data scientists hold recognized qualifications in machine learning and statistics",
    "Whether the fine-tuned model will run faster than the current model on the same customer letters",
    "Whether the vendor will add the company's logo to the DocAssist interface once fine-tuning is done"
   ],
   "a": 0,
   "term": "Fine-tuning",
   "def": "Further training of a model's weights on example data so it behaves differently; the data becomes part of the model.",
   "sec": 2,
   "why": "Fine-tuning embeds the data in a model. Ownership, reuse, deletion and whether a lighter technique would do are the decision points.",
   "c": [
    "C2"
   ]
  }
 ],
 "buildTitle": "Artifact 1, layer 2: deployment option and approved-provider status",
 "build": [
  {
   "art": "a1",
   "subject": "docassist",
   "title": "Layer 2: how DocAssist reaches its model, and which scenario that is",
   "intro": "Complete the layer 2 fields that decide DocAssist's Appendix B scenario. M1 recorded the provider; this step records the arrangement around it.",
   "fields": [
    "deployment_option",
    "provider_status",
    "routing",
    "model_version"
   ],
   "guide": {
    "deployment_option": "Where the model runs and whose account makes the call: vendor's API account, vendor-hosted, the company's tenant or approved platform, on-premises or edge. Leadership cares because this decides whose contract protects the data.",
    "provider_status": "The Appendix B scenario (A, B or C) and the reason, with the handling: standard review, provider assessment or policy exception, or approval withheld. This is the line approvers read first.",
    "routing": "Whether requests can go to different models or providers depending on load, cost, task or failure. A hidden fallback adds an unassessed provider.",
    "model_version": "The model family and the exact version called, and whether it is pinned or an alias that updates by itself. An auto-updating alias means the assessed model can change without notice."
   },
   "prompt": {
    "deployment_option": "How does DocAssist reach its model, from whose account, and under whose terms? Does the company's platform contract apply?",
    "provider_status": "Which Appendix B scenario applies to DocAssist's primary provider, and to any fallback provider? What handling do you recommend for each?",
    "routing": "Does DocAssist ever route or fall back to another provider? What share of requests, and what data, went there?",
    "model_version": "Which model and version does DocAssist call? Is it pinned, and what condition will you set on version changes?"
   },
   "example": {
    "deployment_option": "Vendor SaaS calling the provider's public API from the vendor's own commercial account; vendor's terms apply (30-day retention); the company's AI platform contract does not apply.",
    "provider_status": "Primary provider: scenario B (outside the approved platform, named). Recommend a provider assessment of this arrangement, or a 6-month exception with conditions. Fallback provider: scenario C until named or disabled.",
    "routing": "Falls back to an undisclosed secondary provider on timeout; served 412 requests last month, including letters with health details."
   }
  }
 ],
 "criteria": [
  "The deployment option names whose account makes the model call and whose terms apply.",
  "A scenario letter (A, B or C) is given for each provider in the path, with the reason.",
  "The handling for each scenario is stated: standard review, provider assessment or exception with conditions, or approval withheld.",
  "Any routing or fallback to another provider is recorded, or confirmed absent.",
  "The model version is recorded, with whether it is pinned and the condition set on changes."
 ],
 "explainPrompt": "Explain to a business owner why \"our platform already offers that provider\" doesn't mean their vendor tool is approved.",
 "terms": [
  {
   "t": "Open-weight model",
   "d": "A model whose weights anyone can download and run; the runner takes on security, patching and testing."
  },
  {
   "t": "Deployment option",
   "d": "Where and how the model runs: cloud (vendor's API or company tenant), on-premises, or edge."
  },
  {
   "t": "Fine-tuning",
   "d": "Further training of a model's weights on example data; the data becomes part of the model."
  },
  {
   "t": "Agentic architecture",
   "d": "The model plans steps and calls tools to act, not only to answer."
  },
  {
   "t": "Appendix B scenarios",
   "d": "A approved provider (standard review); B new provider (assessment or exception); C undisclosed or uncontrolled (withhold)."
  },
  {
   "t": "Policy exception",
   "d": "A documented, time-limited acceptance of a non-approved arrangement by an authorized approver, with conditions."
  },
  {
   "t": "Dynamic routing",
   "d": "Sending requests to different models or providers by load, cost, task or failure."
  },
  {
   "t": "Model version pinning",
   "d": "Calling a named model version instead of an auto-updating alias, so changes come only after notice and review."
  }
 ],
 "refs": [
  {
   "t": "IAPP AIGP Body of Knowledge and study guide",
   "u": "https://iapp.org/certify/free-study-guides",
   "note": "Domain IV.A: the decision to deploy"
  },
  {
   "t": "NIST AI Risk Management Framework",
   "u": "https://www.nist.gov/itl/ai-risk-management-framework",
   "note": "MAP 4.1 and GOVERN 6.1 (third-party components)"
  }
 ]
};
