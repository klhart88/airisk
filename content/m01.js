/* M01 content. Generated from tools/src/m01.py by tools/gen_unit.py; edit the source, not this file. */
window.UNIT_CONTENT["m01"] = {
 "focus": "The components that introduce AI-related risk, and how to find AI in an application that isn't marketed as AI.",
 "objectives": [
  "Distinguish provider, model, LLM, application, capability and MCP server, with an example of each.",
  "Trace a user request through application, model, MCP server and enterprise data, and name the risk at each hop.",
  "Explain how an application not marketed as AI can still introduce AI risk."
 ],
 "primer": [
  {
   "h": "Six terms that keep a vendor review precise",
   "body": "\n<p><b>The situation.</b> A business owner says a new tool \"uses ChatGPT.\" The vendor says it uses \"OpenAI.\" Security notes \"GPT.\" Three people, three words, and nobody has said what actually touches company data.</p>\n<ul>\n<li><b>AI developer / provider</b>: the company that builds models (OpenAI, Anthropic, Google, Meta, Microsoft). Governance question: which providers has the company approved, and on what terms?</li>\n<li><b>Model</b>: a system trained to predict, classify or generate. It may be traditional machine learning, like a fraud-detection classifier. Question: who built it, what was it trained to do, what data does it process?</li>\n<li><b>LLM (large language model)</b>: a type of model trained on language. Every LLM is a model; not every model is an LLM. Question: which specific model and version is deployed, and what is sent to it?</li>\n<li><b>AI application</b>: the product people use, which calls one or more models (ChatGPT, Claude.ai, Copilot, a vendor's SaaS tool). Question: what does the business use it for, and who owns it?</li>\n<li><b>AI capability</b>: what the AI does inside a process, such as summarization, document analysis, recommendations or an agentic workflow. Question: what decisions or actions does it influence?</li>\n<li><b>MCP server</b>: a connection layer that exposes tools and data to an AI application through the Model Context Protocol. It is not itself a model. Question: what can it reach, with what permissions, and what can it execute?</li>\n</ul>\n<p><b>The naming trap.</b> OpenAI is a company, GPT is a model family, GPT-5.6 is a specific model and ChatGPT is an application. Claude and Gemini are used both as model-family names and as application names, so ask which one is meant.</p>"
  },
  {
   "h": "Following one request",
   "body": "\n<p><b>The situation.</b> The fastest way to see an application's real AI exposure is to follow one request from the person who types it to the answer that comes back, and name the risk at each hop.</p>\n<ol>\n<li><b>User → application.</b> What is the business purpose, who uses it, and what decision does the answer feed? <i>Risk: scoping and intended use.</i></li>\n<li><b>Application → model.</b> Which provider and model receive the prompt? Hosted inside the vendor's environment, or reached through an external API? Does the app route between models? <i>Risk: model and supply-chain risk; a provider outside the approved environment.</i></li>\n<li><b>Application → enterprise data (grounding).</b> Retrieval-augmented generation (RAG) fetches relevant content, such as documents from a library, and sends it to the model with the question. <i>Risk: what leaves the company, what is kept, and whether the source is reliable.</i></li>\n<li><b>Model → tools (MCP or APIs).</b> Can the AI read, write, send or delete through a connector? With whose credentials? <i>Risk: access and unintended actions.</i></li>\n<li><b>Answer → person.</b> Does a human review the output before anything consequential happens? <i>Risk: over-reliance and missing oversight.</i></li>\n</ol>\n<p>The OWASP Top 10 for LLM Applications (2026 edition) is a useful check on the hops: prompt injection and sensitive information disclosure sit at the top of the list, and both live in these handoffs rather than in the model alone.</p>"
  },
  {
   "h": "The four-layer assessment model",
   "body": "\n<p><b>The situation.</b> \"Does this application use AI?\" gets a yes or no. Four sharper questions get an assessment.</p>\n<ol>\n<li><b>Application / AI capability</b>: business purpose, users, AI features (including embedded or background AI), decisions influenced. <i>Focus: scoping, intended use, human oversight.</i></li>\n<li><b>Model / LLM provider and dependencies</b>: provider, model family and version, hosting, routing between models, sub-processors, change notification. <i>Focus: model risk, supply-chain risk, ecosystem conflict.</i></li>\n<li><b>Data grounding and retrieval</b>: data sources, RAG, knowledge bases, what is transmitted, retention, training use. <i>Focus: privacy, confidentiality, hallucination, source reliability.</i></li>\n<li><b>Integration / MCP / tool access</b>: connected systems, permissions, authentication, executable tools, agent autonomy. <i>Focus: access risk, unintended actions, data exposure.</i></li>\n</ol>\n<p>An application can be low-risk on one layer and high-risk on another: a harmless use case on an undisclosed provider, or a vetted model with broad write permissions. That is why the layers are recorded separately in Artifact 1 rather than averaged into one score.</p>"
  },
  {
   "h": "Hidden AI: when the app isn't marketed as AI",
   "body": "\n<p><b>The situation.</b> A \"document management tool\" ships a smart-summary button. A CRM adds AI search. An HR system starts drafting replies. None of them were bought as AI products, and an intake form that asks \"is this an AI product?\" lets every one of them through.</p>\n<p>AI can enter an application through:</p>\n<ul>\n<li>embedded models (classification, scoring, extraction)</li>\n<li>AI search and summarization features</li>\n<li>retrieval over company content (RAG)</li>\n<li>calls to external AI APIs</li>\n<li>background agents that act without a visible chat box</li>\n</ul>\n<p><b>Where to look:</b> release notes (\"enhanced by AI\"), the vendor's sub-processor list (a model provider appearing there), privacy terms (\"service improvement\" use of inputs), the product's settings pages, and a traced request. Ask the vendor directly which models power which features. Don't infer it from the marketing.</p>"
  },
  {
   "h": "What this means for application approval",
   "body": "\n<p><b>The situation.</b> Your company's application approval process was built to review applications. AI exposure lives a layer down.</p>\n<p><b>Approving an application is not approving its AI.</b> A vendor app can bring in a model provider, data flows and tool access that nobody evaluated. The guiding principle:</p>\n<p class=\"callout\">The application tells us what the business is using; the model tells us what provides the intelligence; the MCP server tells us what the intelligence can access and potentially do.</p>\n<p>In practice this means the intake triggers on AI <i>capabilities</i>, not the AI label, and every AI-enabled application gets a four-layer intake (Artifact 1), started in this unit and deepened in M4, M8 and M11a. The NIST AI Risk Management Framework's MAP function makes the same point in its own terms: establish the context and the components of the system before judging its risk.</p>"
  }
 ],
 "scene": {
  "title": "Just a document tool",
  "product": "DocAssist",
  "idle": "DocAssist · document intake, summarized",
  "intro": "The claims operations team wants DocAssist, a vendor tool that reads incoming customer documents and suggests next steps. The intake form says it is \"not an AI product.\" You join the walkthrough with the vendor's solutions engineer.",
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
    "say": "It's just a document tool. It saves my team an hour a day. Can we get it approved this week?",
    "note": [
     "a1:docassist:purpose_owner",
     "a1:docassist:users_use"
    ]
   },
   {
    "who": "raj",
    "say": "Let me show you. Drop in a customer letter and DocAssist does the rest.",
    "action": {
     "aid": "upload",
     "label": "Upload a sample letter",
     "q": "Customer letter: request to pause payments after a hospital stay (3 pages)",
     "a": "Summary: customer requests a 60-day payment pause following hospitalization; mentions a hardship program. Recommended next step: offer hardship plan B. Related: 2 prior letters from this customer found in your document library."
    }
   },
   {
    "cap": "In seconds it summarized a medical hardship letter, recommended an action, and pulled two older letters from the company's own document library.",
    "note": [
     "a1:docassist:ai_capabilities",
     "a1:docassist:decisions",
     "a1:docassist:sources_grounding"
    ]
   },
   {
    "who": "dana",
    "say": "See? Simple. No AI chatbot, nothing like that. My handlers glance at the summary and usually just accept the recommendation.",
    "note": [
     "a1:docassist:oversight",
     "a1:docassist:decisions"
    ]
   },
   {
    "who": "you",
    "think": "Something wrote that summary, and something found those older letters. What is actually happening behind this screen?"
   },
   {
    "pause": true,
    "prompt": "What would you ask here?",
    "options": [
     {
      "lv": 1,
      "q": "Does DocAssist use AI?",
      "note": "Asks whether AI is present at all.",
      "outcome": "Your L1 question got a yes, but nothing you could assess. The provider, the data sent and the library connection went unrecorded, and the intake stayed marked \"not an AI product.\"",
      "branch": [
       {
        "who": "raj",
        "say": "Yes, there's some AI behind the summaries. It's all standard."
       },
       {
        "who": "dana",
        "say": "So it's fine. Lots of tools have a bit of AI now."
       },
       {
        "cap": "The intake is approved as a document tool. Three months later, a privacy review asks a question nobody had asked.",
        "action": {
         "aid": "later",
         "label": "Show the privacy review note",
         "note": true,
         "a": "Privacy review: DocAssist sends full document text, including health information, to an external model provider not on the approved list. Inputs retained 30 days by that provider. No record of this in the application file."
        }
       },
       {
        "who": "dana",
        "say": "Nobody told us it sent the letters to another company.",
        "note": [
         "a1:docassist:providers",
         "a1:docassist:transmitted"
        ]
       }
      ]
     },
     {
      "lv": 2,
      "q": "Which model writes the summaries, who provides it, and what do you send to it?",
      "note": "Separates the application from the model and the data.",
      "outcome": "Your L2 question surfaced the external provider and what is sent, which goes straight into layers 2 and 3. But nobody asked how DocAssist reached the document library, so the connector's access went unreviewed.",
      "branch": [
       {
        "who": "raj",
        "say": "We call a third-party LLM through its API. The letter text goes to it; the provider keeps inputs for 30 days."
       },
       {
        "who": "you",
        "say": "Then this is an AI application, and that provider has to be assessed. Let's record it.",
        "note": [
         "a1:docassist:providers",
         "a1:docassist:hosting",
         "a1:docassist:transmitted"
        ]
       },
       {
        "cap": "The provider and data flow are recorded. The library connection is not.",
        "action": {
         "aid": "conn",
         "label": "Show the connector settings",
         "note": true,
         "a": "Connector: DocAssist Library Sync. Scope: read and write, entire document repository. Credentials: shared service account."
        }
       },
       {
        "who": "dana",
        "say": "Write access to the whole repository? We only need it to read customer letters.",
        "note": [
         "a1:docassist:integrations_mcp",
         "a1:docassist:permissions"
        ]
       }
      ]
     },
     {
      "lv": 3,
      "q": "Can we trace this one request: which model and provider it goes to, what is sent and kept, what it pulls from our library, and what that connection can access or change?",
      "note": "Covers all four layers in one traced request.",
      "outcome": "Your L3 question traced one request across all four layers: an external provider, health data sent and kept 30 days, retrieval from the company library, and a connector with more access than the use case needs. Each one went into Artifact 1 with a question for the vendor.",
      "branch": [
       {
        "who": "raj",
        "say": "Sure. The app sends the letter text to a third-party LLM API. It also searches your library through our connector and sends the matches along as context."
       },
       {
        "who": "raj",
        "say": "The connector uses a service account with read and write access across the repository. The provider keeps inputs 30 days.",
        "note": [
         "a1:docassist:providers",
         "a1:docassist:hosting",
         "a1:docassist:transmitted",
         "a1:docassist:integrations_mcp",
         "a1:docassist:permissions"
        ]
       },
       {
        "who": "you",
        "say": "So it's an AI application on all four layers. Let's record the provider, the health data being sent, the 30-day retention, and cut the connector to read-only on the customer letters folder."
       },
       {
        "cap": "Dana's \"just a document tool\" now has a four-layer intake, and two vendor questions are already in writing."
       }
      ]
     }
    ]
   },
   {
    "end": true,
    "takeaway": "An application not marketed as AI can still send data to an external model, retrieve company content and act through connectors. Trace one request across all four layers before you decide what you're approving.",
    "terms": [
     "Hidden AI exposure",
     "Grounding (RAG)",
     "MCP server",
     "Four-layer model"
    ],
    "sec": 3
   }
  ]
 },
 "keyQs": [
  {
   "lv": 1,
   "who": "owner",
   "when": "A business owner calls a tool \"just software\"",
   "q": "Does any feature summarize, recommend, search or draft? Those are AI capabilities."
  },
  {
   "lv": 1,
   "who": "vendor",
   "when": "A vendor says \"we use OpenAI\"",
   "q": "Do you mean the company's models through its API, or the ChatGPT application? Which model?"
  },
  {
   "lv": 1,
   "who": "vendor",
   "when": "A demo shows the tool reaching company files",
   "q": "What connects it to our systems: an API, a connector, an MCP server?"
  },
  {
   "lv": 2,
   "who": "vendor",
   "when": "The tool sends text somewhere for an answer",
   "q": "Which provider and model receive it, is it hosted by you or reached through an external API, and what is retained?"
  },
  {
   "lv": 2,
   "who": "vendor",
   "when": "Answers cite company documents",
   "q": "What sources does it retrieve from, and does the retrieved content go to the model provider too?"
  },
  {
   "lv": 2,
   "who": "owner",
   "when": "The intake form says \"not an AI product\"",
   "q": "Which decisions does this feature influence, and who reviews its output before acting?"
  },
  {
   "lv": 3,
   "who": "vendor",
   "when": "You want the real exposure in one pass",
   "q": "Can we trace one request end to end: model and provider, what's sent and kept, what's retrieved, and what the connector can access or change?"
  },
  {
   "lv": 3,
   "who": "vendor",
   "when": "A connector needs repository access",
   "q": "What is the narrowest access this use case needs, and whose credentials does the connector use?"
  },
  {
   "lv": 3,
   "who": "leadership",
   "when": "Leadership asks why an approved app needs an AI review",
   "q": "Approving the application didn't approve its AI. The new feature adds a provider, data flows and access we haven't evaluated."
  }
 ],
 "quiz": [
  {
   "id": "m01-1a",
   "lv": 1,
   "bok": "I.A",
   "q": "In a vendor review, which of these is a model provider (AI developer), not a model or an application?",
   "opts": [
    "Claude Sonnet",
    "Anthropic",
    "ChatGPT",
    "A vendor's claims SaaS tool"
   ],
   "a": 1,
   "term": "AI developer / provider",
   "def": "The company that builds models, such as OpenAI, Anthropic, Google, Meta or Microsoft.",
   "sec": 0,
   "why": "Anthropic builds models. Claude Sonnet is a model, ChatGPT is an application, and the vendor's tool is an application that calls models.",
   "c": [
    "C3"
   ]
  },
  {
   "id": "m01-1b",
   "lv": 1,
   "bok": "I.A",
   "q": "A vendor says its tool \"runs on a model built by another company.\" What is that other company called in an assessment?",
   "opts": [
    "The application owner",
    "The deployer",
    "The model provider",
    "The end user"
   ],
   "a": 2,
   "term": "AI developer / provider",
   "def": "The company that builds models, such as OpenAI, Anthropic, Google, Meta or Microsoft.",
   "sec": 0,
   "why": "The company whose model powers the tool is the model provider, a separate party from the vendor whose application you're buying.",
   "twin": "m01-1a"
  },
  {
   "id": "m01-1c",
   "lv": 1,
   "bok": "IV.A",
   "q": "What is an MCP server?",
   "opts": [
    "A language model hosted inside the vendor's own environment rather than reached through an API",
    "A monitoring service that records model accuracy, drift and latency for each request",
    "A connection layer that exposes tools and data to an AI application through the Model Context Protocol",
    "A dedicated cloud region where a provider runs AI workloads for regulated customers"
   ],
   "a": 2,
   "term": "MCP server",
   "def": "A connection layer that exposes tools and data to an AI application through the Model Context Protocol; not itself a model.",
   "sec": 0,
   "why": "An MCP server isn't a model. It decides what the AI can reach and do, which is why it gets its own layer in the assessment.",
   "c": [
    "C7"
   ]
  },
  {
   "id": "m01-1d",
   "lv": 1,
   "bok": "IV.A",
   "q": "An AI assistant can read files in your document library and create tickets in your service desk because a small connector gives it those tools. What is that connector, in governance terms?",
   "opts": [
    "A second model that checks the first one's answers",
    "A connection layer that decides what the AI can reach and do, not a model itself",
    "Part of the model's training data",
    "A firewall between the assistant and the internet"
   ],
   "a": 1,
   "term": "MCP server",
   "def": "A connection layer that exposes tools and data to an AI application through the Model Context Protocol; not itself a model.",
   "sec": 0,
   "why": "Connectors like this (often MCP servers) grant the AI access and actions. They're assessed for permissions, not intelligence.",
   "c": [
    "C7"
   ],
   "twin": "m01-1c"
  },
  {
   "id": "m01-1e",
   "lv": 1,
   "bok": "I.A",
   "q": "Every LLM is a model. Is every model an LLM?",
   "opts": [
    "No: a fraud-detection classifier is a model but not an LLM",
    "Yes: all modern AI models are LLMs",
    "Only if the model runs in the cloud",
    "Only if the model was trained after 2020"
   ],
   "a": 0,
   "term": "LLM (large language model)",
   "def": "A type of model trained on language. Every LLM is a model; not every model is an LLM.",
   "sec": 0,
   "why": "Traditional machine-learning models (scoring, classification, forecasting) are models too, and they bring their own risks, but they aren't language models."
  },
  {
   "id": "m01-1f",
   "lv": 1,
   "bok": "I.A",
   "q": "OpenAI is a company and ChatGPT is an application. What is GPT-5.6?",
   "opts": [
    "A model provider",
    "An application",
    "An MCP server",
    "A specific model"
   ],
   "a": 3,
   "term": "Model",
   "def": "A computational system trained to predict, classify or generate.",
   "sec": 0,
   "why": "GPT is a model family and GPT-5.6 is a specific model in it. Recording the specific model and version matters because behaviour and terms change between versions."
  },
  {
   "id": "m01-1g",
   "lv": 1,
   "bok": "IV.A",
   "q": "What does grounding, or retrieval-augmented generation (RAG), mean?",
   "opts": [
    "Retrieving relevant content, such as documents from a library, and giving it to the model with the question",
    "Retraining the model on the company's documents each night so it remembers them",
    "Restricting the model so it can only answer from a fixed list of approved responses",
    "Encrypting the prompt and the answer so nobody else can read them in transit"
   ],
   "a": 0,
   "term": "Grounding (RAG)",
   "def": "Retrieving relevant content from a source, such as a document library, and sending it to the model with the question.",
   "sec": 1,
   "why": "With RAG, company content travels to the model with each request. That's why grounding sits in the data layer: what is retrieved, what is sent, what is kept.",
   "c": [
    "C8"
   ]
  },
  {
   "id": "m01-1h",
   "lv": 1,
   "bok": "I.A",
   "q": "Which of these is an AI capability rather than an AI application?",
   "opts": [
    "Microsoft Copilot, an AI assistant product",
    "The vendor's SaaS claims-management platform",
    "Claude.ai, used through a team subscription",
    "Summarizing incoming claim documents for the team"
   ],
   "a": 3,
   "term": "AI capability",
   "def": "What the AI does inside a process, such as summarization, document analysis, recommendations or an agentic workflow.",
   "sec": 0,
   "why": "Capabilities describe what the AI does. They're what intake should trigger on, because an application can gain a capability without being sold as AI.",
   "c": [
    "C1"
   ]
  },
  {
   "id": "m01-2a",
   "lv": 2,
   "bok": "I.A",
   "q": "Why is \"Does this application use AI?\" a weak intake question?",
   "opts": [
    "Vendors are contractually barred from confirming which features use AI, so the answer is always unreliable",
    "AI can arrive through embedded models, AI search, summaries, RAG, external AI APIs or background agents, so a \"no\" based on marketing misses it",
    "Business owners can't be expected to know what AI is, so the question should go to procurement instead",
    "AI use is already covered by the general security questionnaire, so asking again only duplicates work"
   ],
   "a": 1,
   "term": "Hidden AI exposure",
   "def": "AI introduced through features of an application that isn't marketed as AI.",
   "sec": 3,
   "why": "The question keys on a label. Intake should key on capabilities (summarize, recommend, search, draft, act) and on what the vendor actually calls.",
   "c": [
    "C1"
   ]
  },
  {
   "id": "m01-2b",
   "lv": 2,
   "bok": "I.A",
   "q": "A business owner submits a \"document management tool\" with a new smart-summary button powered by an outside AI service. The intake form asked only whether it is an AI product, and the owner said no. What went wrong?",
   "opts": [
    "Nothing: summarization doesn't count as AI",
    "The owner should have negotiated a lower price for the AI feature",
    "Security should have blocked the button before intake",
    "The form keyed on the marketing label, so AI inside a non-AI product slipped through"
   ],
   "a": 3,
   "term": "Hidden AI exposure",
   "def": "AI introduced through features of an application that isn't marketed as AI.",
   "sec": 3,
   "why": "The owner answered the question honestly; the question was the problem. A capability-based trigger would have caught the summary feature.",
   "c": [
    "C1"
   ],
   "twin": "m01-2a"
  },
  {
   "id": "m01-2c",
   "lv": 2,
   "bok": "I.A",
   "q": "A vendor says \"we use Gemini.\" What should the assessor do?",
   "opts": [
    "Treat Gemini as an approved provider, since it comes from a large and well-known company",
    "Assume they mean the consumer app, because that's how most vendors use the name",
    "Record the name as given, because the model-or-app distinction doesn't change the risk",
    "Ask whether they mean the model family (which model, which version, reached how) or the Gemini application"
   ],
   "a": 3,
   "term": "Model vs. application naming",
   "def": "Claude and Gemini name both model families and applications; GPT is a model family and ChatGPT an application.",
   "sec": 0,
   "why": "The same name can mean a model reached through an enterprise API or a consumer app with different data terms. Which one, which version and how it's reached changes the assessment.",
   "c": [
    "C3"
   ]
  },
  {
   "id": "m01-2d",
   "lv": 2,
   "bok": "I.A",
   "q": "A vendor says \"we use Claude.\" Why ask a follow-up question?",
   "opts": [
    "The name can mean the model family or the consumer app, and which one, which version and how it's reached change data handling",
    "Claude is never permitted inside enterprise tools, so the vendor must be asked to replace it before review",
    "Well-known providers are pre-approved, so the follow-up is only needed for the contract's pricing schedule",
    "The vendor is probably exaggerating its AI use, so a follow-up exposes the claim as marketing"
   ],
   "a": 0,
   "term": "Model vs. application naming",
   "def": "Claude and Gemini name both model families and applications; GPT is a model family and ChatGPT an application.",
   "sec": 0,
   "why": "A precise answer (for example, a named Claude model through the provider's API under enterprise terms) is something you can assess. \"We use Claude\" isn't yet.",
   "c": [
    "C3"
   ],
   "twin": "m01-2c"
  },
  {
   "id": "m01-2e",
   "lv": 2,
   "bok": "IV.A",
   "q": "Why is tool access through MCP servers or APIs assessed separately from model risk?",
   "opts": [
    "MCP servers are written by third parties, so they are always treated as malicious until proven otherwise",
    "Model risk applies only to traditional machine learning, so LLM tools need a different review entirely",
    "Tools decide what the AI can reach and do; a well-behaved model with broad write access can still cause harm",
    "Tool access is the vendor's responsibility under its contract, so the company doesn't assess it at all"
   ],
   "a": 2,
   "term": "Integration / tool access risk",
   "def": "Risk from what an AI can reach and do through connected systems, separate from how well the model performs.",
   "sec": 2,
   "why": "Access and action risk is its own dimension (layer 4). Least privilege on connectors limits the damage any model error or prompt injection can do.",
   "c": [
    "C7"
   ]
  },
  {
   "id": "m01-2f",
   "lv": 2,
   "bok": "IV.A",
   "q": "In the four-layer model, where do you record that a vendor sends customer documents to an external model and the provider keeps them for 30 days?",
   "opts": [
    "Layer 3, data grounding and retrieval",
    "Layer 1, application and AI capability",
    "Layer 4, integration and tool access",
    "Nowhere: retention is a contract matter only"
   ],
   "a": 0,
   "term": "Four-layer assessment model",
   "def": "Application/capability; model/provider and dependencies; data grounding and retrieval; integration/MCP/tool access.",
   "sec": 2,
   "why": "What is transmitted and how long it is kept are data-layer facts. The provider's identity itself goes in layer 2.",
   "c": [
    "C8"
   ]
  },
  {
   "id": "m01-2g",
   "lv": 2,
   "bok": "I.A",
   "q": "Why can an application be low-risk on one layer and high-risk on another?",
   "opts": [
    "The four layers are scored and averaged, so one strong layer can offset a weak one in the final rating",
    "Risk is only formally measured at the application layer; the other three layers are background notes",
    "Each layer has its own risk focus: a harmless use case can sit on an undisclosed provider, or a vetted model can have broad tool access",
    "The layers apply only to AI the company builds itself, so a vendor product is scored on one layer"
   ],
   "a": 2,
   "term": "Four-layer assessment model",
   "def": "Application/capability; model/provider and dependencies; data grounding and retrieval; integration/MCP/tool access.",
   "sec": 2,
   "why": "Averaging hides the high-risk layer. Recording each layer separately shows where the control effort belongs."
  },
  {
   "id": "m01-2h",
   "lv": 2,
   "bok": "IV.A",
   "q": "What is the risk difference between a model hosted in the vendor's environment and one reached through an external API?",
   "opts": [
    "With an external API, prompts and data leave the vendor's environment for another provider, adding a party to the data flow",
    "There is no meaningful difference, because both arrangements are covered by the vendor's own contract",
    "An external API is faster and better maintained, so it is lower risk than a model the vendor hosts",
    "A model hosted in the vendor's environment was always trained by the vendor, so supply-chain risk is lower"
   ],
   "a": 0,
   "term": "Hosting vs. external API",
   "def": "Whether the model runs inside the vendor's environment or is reached by sending data to another provider's service.",
   "sec": 1,
   "why": "An external API adds a party (and often a sub-processor) to the data flow. Hosting inside the vendor's environment doesn't mean the vendor built the model, though.",
   "c": [
    "C4"
   ]
  },
  {
   "id": "m01-3a",
   "lv": 3,
   "bok": "IV.A",
   "q": "A business owner submits a claims-intake tool as \"workflow software.\" In the demo a \"Suggest next action\" panel appears, and the release notes say \"enhanced by generative AI.\" What is the best next step?",
   "opts": [
    "Approve it as workflow software, since the business owner confirmed in writing that it isn't an AI product",
    "Ask security to switch the panel off for now and approve the rest of the tool without an AI review",
    "Reject the tool outright until the vendor removes the generative AI feature from the product",
    "Route it to AI assessment and ask the vendor which model and provider power the panel, what data is sent, and what it retrieves"
   ],
   "a": 3,
   "term": "AI capability-based intake",
   "def": "Triggering AI assessment on what a feature does (suggest, summarize, search, act), not on how the product is marketed.",
   "sec": 3,
   "why": "The panel is an AI capability, so the tool needs a four-layer intake. Asking the vendor directly is faster and more reliable than guessing from marketing.",
   "c": [
    "C1",
    "C2"
   ]
  },
  {
   "id": "m01-3b",
   "lv": 3,
   "bok": "IV.A",
   "q": "A tool's sales sheet says nothing about AI, but a button in the demo writes suggested replies to customers. What do you do first?",
   "opts": [
    "Assume it's a template feature and move on",
    "Ask the vendor for a discount on the feature",
    "Treat the button as AI and ask what powers it and what data it uses",
    "Send it straight to legal for a contract review"
   ],
   "a": 2,
   "term": "AI capability-based intake",
   "def": "Triggering AI assessment on what a feature does (suggest, summarize, search, act), not on how the product is marketed.",
   "sec": 3,
   "why": "Writing suggested replies is a generative capability. The first move is to find out which model does it and what customer data it sees.",
   "c": [
    "C1"
   ],
   "twin": "m01-3a"
  },
  {
   "id": "m01-3c",
   "lv": 3,
   "bok": "IV.A",
   "q": "Tracing one DocAssist request shows the app sends document text to an external LLM API and retrieves related files through a connector to the company document library. Which pair of questions matters most next?",
   "opts": [
    "Which provider and model receive the data and what they keep; and what the connector can reach, and with whose permissions",
    "What the subscription costs per user, and which executive signs the contract and the renewal",
    "Whether the interface supports mobile devices, accessibility settings and a dark-mode theme",
    "How many other insurers use the vendor, and whether any of them have reported problems"
   ],
   "a": 0,
   "term": "Request tracing",
   "def": "Following one request through application, model, data sources and tools to name the risk at each hop.",
   "sec": 1,
   "why": "The trace found two exposures: data going to a third party (layers 2 and 3) and access into company systems (layer 4). Those are the questions that change the decision.",
   "c": [
    "C7",
    "C8"
   ]
  },
  {
   "id": "m01-3d",
   "lv": 3,
   "bok": "IV.A",
   "q": "You learn a tool sends your text to another company's AI and can also open files in your shared drive. Which two things do you check?",
   "opts": [
    "Who receives the text and what they keep; and what the drive connection can open or change",
    "What the tool costs each year, and when the contract comes up for renewal",
    "Whether the screens are easy to use, and whether the help pages are clear",
    "How many people already use it, and which industry awards it has won"
   ],
   "a": 0,
   "term": "Request tracing",
   "def": "Following one request through application, model, data sources and tools to name the risk at each hop.",
   "sec": 1,
   "why": "One check is about data leaving the company, the other about access into it. Together they cover the two biggest hidden exposures.",
   "c": [
    "C7",
    "C8"
   ],
   "twin": "m01-3c"
  },
  {
   "id": "m01-3e",
   "lv": 3,
   "bok": "IV.A",
   "q": "A vendor's connector would give its assistant read and write access to the whole document repository, although the use case only needs to read one folder of customer letters. What do you recommend?",
   "opts": [
    "Approve it: the connector uses an open standard",
    "Limit the connector to read-only access on that folder, and record the permission in layer 4",
    "Ask the vendor to switch to a different model",
    "Require the business owner to review every answer instead"
   ],
   "a": 1,
   "term": "Least privilege for connectors",
   "def": "Granting an AI connector only the access its use case needs.",
   "sec": 1,
   "why": "The risk is the access, not the model. Narrowing permissions to the use case limits what an error or a prompt injection could touch.",
   "c": [
    "C7"
   ]
  },
  {
   "id": "m01-3f",
   "lv": 3,
   "bok": "IV.A",
   "q": "At intake the vendor calls its AI \"proprietary\" and declines to name any third-party model. Using the four-layer model, where is the gap and what do you do?",
   "opts": [
    "Layer 1: ask the business owner for more detail on the use case before going back to the vendor",
    "Layer 4: ask to review the vendor's API keys and connector settings for signs of an outside model",
    "No gap: \"proprietary\" means the vendor built the model itself, so layer 2 is already complete",
    "Layer 2: record the provider as undisclosed and ask for model and provider disclosure before relying on the claim"
   ],
   "a": 3,
   "term": "Undisclosed model supply chain",
   "def": "A vendor relying on a third-party foundation model without disclosing which one.",
   "sec": 2,
   "why": "\"Proprietary\" often wraps a third-party foundation model. Until the provider is named, layer 2 can't be assessed, so record it as undisclosed and ask.",
   "c": [
    "C4"
   ]
  },
  {
   "id": "m01-3g",
   "lv": 3,
   "bok": "I.A",
   "q": "Leadership asks: \"Security approved this application last year. Why does it need an AI review now that the vendor has added an assistant?\" What is the best answer?",
   "opts": [
    "Approving the application didn't approve its AI: the assistant adds a model provider, data flows and possibly tool access nobody evaluated",
    "Every application needs a fresh AI review each year, whether or not anything about it has changed",
    "Last year's security approval has expired, so the whole application has to be reviewed again from scratch",
    "The vendor has rebranded since the approval, and a new product name always triggers a full new review"
   ],
   "a": 0,
   "term": "Application approval vs. AI approval",
   "def": "Approving an application does not approve the AI technology it brings in.",
   "sec": 4,
   "why": "The new feature changes layers 2 to 4. That's a change to the risk profile, not a repeat of the old review.",
   "c": [
    "C2",
    "C6"
   ]
  },
  {
   "id": "m01-3h",
   "lv": 3,
   "bok": "IV.A",
   "q": "A trace shows that the search box in an HR application sends employee questions to an external model and retrieves policy documents to answer them. What should you complete first?",
   "opts": [
    "An executive report for leadership summarizing the HR application's AI use and the residual risk",
    "A public statement about the company's use of AI in HR, drafted with communications and legal",
    "An Artifact 1 intake for the HR application across all four layers, starting with what is sent and what is retrieved",
    "Nothing for now: wait until the vendor reports an incident before opening an AI assessment"
   ],
   "a": 2,
   "term": "Four-layer intake (Artifact 1)",
   "def": "The AI Application Intake & Exposure Map, organized by the four assessment layers.",
   "sec": 2,
   "why": "The intake comes first: it turns what the trace found into recorded facts and open questions for each layer.",
   "c": [
    "C1",
    "C8"
   ]
  }
 ],
 "buildTitle": "Artifact 1: a first pass across all four layers",
 "build": [
  {
   "art": "a1",
   "subject": "docassist",
   "title": "First pass: DocAssist across layers 1 to 4",
   "intro": "Record what the M1 scene revealed. This is a first pass; M4 deepens the data layer, M8 adds the impact assessment and M11a completes the provider fields.",
   "fields": [
    "purpose_owner",
    "users_use",
    "ai_capabilities",
    "decisions",
    "providers",
    "hosting",
    "sources_grounding",
    "transmitted",
    "integrations_mcp",
    "permissions",
    "oversight"
   ],
   "guide": {
    "purpose_owner": "What the application is for and who is accountable for it. Leadership cares because an owner is who answers for the risk.",
    "users_use": "Who uses it and for what. Intended use is the baseline every later finding is measured against.",
    "ai_capabilities": "Every AI capability, including embedded or background AI in an app not marketed as AI. This is the C1 check.",
    "decisions": "Which decisions or actions the output feeds. The closer to a consequential decision, the more oversight it needs.",
    "providers": "Each model provider behind the application, named. An unnamed provider is itself a finding.",
    "hosting": "Whether models run in the vendor's environment or are reached through an external API. An external API adds a party to the data flow.",
    "sources_grounding": "What the AI retrieves from to answer (document libraries, knowledge bases). Grounding sends company content to the model.",
    "transmitted": "What data leaves for the model provider with each request. This is the starting point for privacy review.",
    "integrations_mcp": "APIs, connectors and MCP servers the AI uses. These decide what it can reach.",
    "permissions": "What each connection can read, write or change, and with whose credentials.",
    "oversight": "Where a person reviews output before a consequential action."
   },
   "prompt": {
    "purpose_owner": "What does DocAssist do for claims operations, and who owns it on the business side?",
    "users_use": "Who will use DocAssist, and what is its intended use? What is out of scope?",
    "ai_capabilities": "List each AI capability you saw in the scene (summary, recommendation, retrieval). Which of them was the intake form missing?",
    "decisions": "Which customer outcomes could a DocAssist recommendation influence?",
    "providers": "Which provider receives DocAssist's requests? If the vendor hasn't named it, write \"undisclosed\" and the question you'll ask.",
    "hosting": "Is the model hosted by the vendor or reached through an external API? What did the trace show?",
    "sources_grounding": "What does DocAssist retrieve from the company, and how?",
    "transmitted": "What goes to the provider with each request? Note any health or financial information.",
    "integrations_mcp": "What connector links DocAssist to the document library?",
    "permissions": "What can that connector read or change, and what should it be limited to?",
    "oversight": "Who reviews a DocAssist recommendation before a customer is affected?"
   },
   "example": {
    "ai_capabilities": "Summarizes customer letters, recommends a next step, and retrieves related letters from the document library. None of these were on the intake form.",
    "transmitted": "Full letter text, including health information, plus retrieved related letters, sent to a third-party LLM API; retained 30 days by the provider.",
    "permissions": "Connector uses a shared service account with read and write access to the whole repository; the use case needs read-only access to one folder."
   }
  }
 ],
 "criteria": [
  "Every AI capability seen in the scene is listed, including retrieval from the document library.",
  "The provider is named, or recorded as undisclosed with the question to the vendor.",
  "What is sent to the provider, and whether it includes sensitive data, is stated.",
  "The connector's current access and the narrower access the use case needs are both recorded.",
  "The point of human review before a consequential action is identified."
 ],
 "explainPrompt": "Explain to a colleague why a tool marketed as \"just a document tool\" can still need an AI review, using the four layers.",
 "terms": [
  {
   "t": "AI developer / provider",
   "d": "The company that builds models."
  },
  {
   "t": "Model",
   "d": "A computational system trained to predict, classify or generate."
  },
  {
   "t": "LLM",
   "d": "A model trained on language; every LLM is a model, not every model is an LLM."
  },
  {
   "t": "AI application",
   "d": "The product people use, which calls one or more models."
  },
  {
   "t": "AI capability",
   "d": "What the AI does inside a process."
  },
  {
   "t": "MCP server",
   "d": "A connection layer exposing tools and data to AI through the Model Context Protocol; not a model."
  },
  {
   "t": "Grounding (RAG)",
   "d": "Retrieving content and sending it to the model with the question."
  },
  {
   "t": "Hidden AI exposure",
   "d": "AI introduced through features of an application not marketed as AI."
  }
 ],
 "refs": [
  {
   "t": "MCP Security Best Practices",
   "u": "https://modelcontextprotocol.io/docs/latest/tutorials/security/security_best_practices",
   "note": "purpose, scope and attack overview"
  },
  {
   "t": "OWASP Top 10 for LLM Applications (2026)",
   "u": "https://genai.owasp.org/llm-top-10/",
   "note": "introduction"
  },
  {
   "t": "NIST AI Risk Management Framework",
   "u": "https://www.nist.gov/itl/ai-risk-management-framework",
   "note": "MAP function"
  }
 ]
};
