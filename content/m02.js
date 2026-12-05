/* M02 content. Generated from tools/src/m02.py by tools/gen_unit.py; edit the source, not this file. */
window.UNIT_CONTENT["m02"] = {
 "focus": "The kinds of harm AI can cause and the principles used to prevent them.",
 "objectives": [
  "Name the main categories of AI risk and harm, to individuals, the organization and society.",
  "Explain the characteristics of AI that call for governance beyond ordinary IT controls.",
  "Apply responsible AI principles to judge a use case."
 ],
 "primer": [
  {
   "h": "Who gets hurt: individuals, the organization, society",
   "body": "\n<p><b>The situation.</b> A summarization tool gets one letter wrong. The team lead calls it \"a small accuracy issue.\" The customer who wrote the letter, the compliance officer and the regulator would each describe it differently, because each of them carries a different part of the harm.</p>\n<p>NIST AI RMF 1.0 (Part 1, Section 1, Figure 1) sorts potential AI harms into three groups. Using them stops a review from collapsing every problem into \"the tool made a mistake.\"</p>\n<ul>\n<li><b>Harm to people.</b> To an individual (a customer denied help they qualified for, a person whose health details are exposed), to a group or community (a whole postcode or age band treated worse), and to society (eroded trust, reduced access to services, effects on democratic participation).</li>\n<li><b>Harm to an organization.</b> To its operations (bad decisions at scale, rework), through security breaches or monetary loss (fines, remediation, refunds), and to its reputation.</li>\n<li><b>Harm to an ecosystem.</b> To interconnected systems and supply chains, financial systems and natural resources. One model provider or one widely used vendor failing at once can affect many companies together.</li>\n</ul>\n<p><b>Why the grouping matters in an assessment.</b> The same failure lands in several groups at once. An omitted hardship note harms the customer (individual), creates conduct and complaint exposure (organization) and, repeated across every firm using the same vendor, weakens the protection hardship rules are meant to give (society). If you record only the organizational impact, the individual harm, which is often what a regulator looks at first, never reaches the decision-maker.</p>\n<p class=\"callout\">Ask \"who could be hurt, and how?\" before \"how accurate is it?\" Accuracy is a property of the tool; harm is what happens to people when it is wrong.</p>\n<p>Harm also depends on use, not only on the technology. The same summarizer is low-stakes on internal meeting notes and high-stakes on customer hardship letters, which is why the use case, the affected people and the decisions influenced (Artifact 1, layer 1) come before any risk rating.</p>"
  },
  {
   "h": "Risk categories for an AI application",
   "body": "\n<p><b>The situation.</b> You open a blank risk register for a vendor AI tool. A blank page invites the two risks everyone already knows (\"hallucination\" and \"data leak\") and misses the rest. A fixed set of categories works as a checklist.</p>\n<p>The categories below are used in Artifact 2, and each tends to sit in one of the four assessment layers from M1:</p>\n<ul>\n<li><b>Accuracy and reliability</b>: wrong, incomplete or invented output (NIST AI 600-1 calls invented content <i>confabulation</i>). Omission is the quiet version: a fluent summary that leaves out the one fact that mattered. <i>Layers 1 and 3.</i></li>\n<li><b>Bias and fairness</b>: outputs or recommendations that systematically differ for groups of people. <i>Layer 1 (decisions) and layer 3 (data).</i></li>\n<li><b>Privacy and confidentiality</b>: personal, sensitive or confidential data sent to, kept by or used to train a third party. <i>Layer 3.</i></li>\n<li><b>Security</b>: prompt injection, data exfiltration through connectors, poisoned sources. <i>Layers 3 and 4.</i></li>\n<li><b>Transparency and explainability</b>: nobody can say why the tool recommended what it did, or customers aren't told AI was involved. <i>Layers 1 and 2.</i></li>\n<li><b>Human oversight and over-reliance</b>: reviewers who approve whatever the tool suggests (automation bias). <i>Layer 4.</i></li>\n<li><b>Third-party and supply chain</b>: undisclosed or changing model providers, sub-processors, vendor failure. <i>Layer 2.</i></li>\n<li><b>Legal and regulatory</b>: conduct, consumer protection, discrimination, intellectual property and AI-specific rules (M4 to M6). <i>All layers.</i></li>\n</ul>\n<p><b>Writing a usable risk row.</b> A category is not a risk. \"Accuracy\" tells an approver nothing; \"summaries can omit hardship or vulnerability statements, so customers may not be offered support they qualify for\" tells them what fails, where, and who is hurt. Each row in Artifact 2 names the category, the layer, a specific description and the business impact.</p>\n<p>The categories overlap on purpose. An omitted hardship note is an accuracy risk, but it is also an oversight risk if reviewers have stopped reading the original letter. Record both: they need different controls.</p>"
  },
  {
   "h": "Why AI needs more than ordinary IT controls",
   "body": "\n<p><b>The situation.</b> A security colleague says: \"We already review every application for access, encryption and change management. Why does AI need its own process?\" It is a fair question, and the answer is not \"because AI is new.\"</p>\n<p>NIST AI RMF 1.0 (Appendix B, \"How AI risks differ from traditional software risks\") lists the reasons. The ones that matter most in a vendor review:</p>\n<ul>\n<li><b>Outputs are probabilistic.</b> The same input can give different outputs, and a test that passed yesterday doesn't prove today's answer is right. Traditional testing assumes repeatable behaviour.</li>\n<li><b>Behaviour depends on data.</b> Training data, and for generative AI the documents retrieved at run time, shape the output. Data quality, bias and provenance become control points.</li>\n<li><b>Opacity.</b> Even the developer may not be able to explain why a large model produced a particular answer, which makes errors harder to detect and decisions harder to justify.</li>\n<li><b>Change without a release.</b> Models drift as the world changes, and a vendor can swap the model underneath an application without a new version number for you to review.</li>\n<li><b>Scale and speed.</b> One flaw is repeated across every document the tool touches, often before anyone notices.</li>\n<li><b>Socio-technical effects.</b> Risk comes from how people use the output, not just from the code: staff may trust a fluent summary more than they should.</li>\n</ul>\n<p>Ordinary IT controls still apply: access, encryption, logging and change management are necessary. They are not sufficient, because they test whether the system is secure and available, not whether its outputs are right, fair and appropriate for the decision they feed. That is the gap AI governance fills.</p>\n<p class=\"callout\">IT controls ask \"is the system working as built?\" AI governance also asks \"is what it produces fit for the decision, and for the people affected?\"</p>\n<p>This is also why an application that isn't marketed as AI still needs this review. The characteristics above belong to the capability, whatever the product is called.</p>"
  },
  {
   "h": "Responsible AI principles",
   "body": "\n<p><b>The situation.</b> A vendor's slide says its AI is \"responsible, ethical and trustworthy.\" Those words are only useful if you can turn each one into a question with an answer you can check.</p>\n<p>Two principle sets do most of the work in practice:</p>\n<p><b>OECD AI Principles</b> (adopted 2019, updated 2024), five values-based principles:</p>\n<ol>\n<li>Inclusive growth, sustainable development and well-being</li>\n<li>Respect for the rule of law, human rights and democratic values, including fairness and privacy</li>\n<li>Transparency and explainability</li>\n<li>Robustness, security and safety</li>\n<li>Accountability</li>\n</ol>\n<p><b>NIST AI RMF 1.0 characteristics of trustworthy AI</b> (Part 1, Section 3): valid and reliable; safe; secure and resilient; accountable and transparent; explainable and interpretable; privacy-enhanced; and fair, with harmful bias managed. NIST notes these involve trade-offs: more privacy can mean less explainability, and more accuracy can cost interpretability.</p>\n<p><b>Turning principles into questions.</b></p>\n<ul>\n<li><i>Valid and reliable:</i> how often does the output miss or invent something that matters, and how was that measured?</li>\n<li><i>Fair:</i> do recommendations differ for comparable customers? Who checked?</li>\n<li><i>Transparent:</i> do staff and customers know AI was involved, and can the vendor say which model?</li>\n<li><i>Accountable:</i> who owns the outcome when the tool is wrong?</li>\n<li><i>Privacy-enhanced:</i> is only the data the task needs sent, and is it kept out of training?</li>\n<li><i>Safe:</i> what happens to a person when the output is wrong, and what stops it?</li>\n</ul>\n<p>A principle without a question, an owner and a control is a slogan. M3 takes the next step and gives each principle a control and an owner in Artifact 3.</p>"
  },
  {
   "h": "Judging a use case with the principles",
   "body": "\n<p><b>The situation.</b> Leadership asks a simple question about a new AI feature: \"Is this use acceptable?\" You need a repeatable way to answer that isn't just your instinct.</p>\n<ol>\n<li><b>State the intended use and the decision it feeds.</b> \"Summarize customer letters so staff can decide next steps\" is different from \"decide next steps.\"</li>\n<li><b>Name who is affected.</b> Customers in hardship, people sharing health details and other vulnerable customers raise the stakes, whatever the tool is called.</li>\n<li><b>Find the worst plausible failure.</b> Not the average error rate: the failure that hurts someone most. For a summarizer that is usually an omission the reviewer won't notice.</li>\n<li><b>Test it against each principle.</b> Use the questions from the previous section. Note which principles the use case strains.</li>\n<li><b>Check the human in the loop.</b> Does the reviewer see the source, have time to read it, and have authority to override? Oversight on paper is not oversight.</li>\n<li><b>Decide proportionately.</b> Accept, accept with controls, redesign the use, or decline. The answer can be \"yes, for internal notes; not yet, for hardship letters.\"</li>\n</ol>\n<p><b>Sensitive data raises the bar.</b> Customer letters often contain health, financial and family details. Sending them to a third-party model, letting the provider keep them, or allowing them to be used for training adds privacy harm on top of accuracy harm (M4 covers the law).</p>\n<p class=\"callout\">A use case is judged on what happens to people when the AI is wrong, not on how often it is right.</p>\n<p>Record the judgment as risk rows in Artifact 2: category, layer, description and impact. Those rows become the agenda for the vendor conversation and the controls in M3.</p>"
  }
 ],
 "scene": {
  "title": "The note that didn't make the summary",
  "product": "DocAssist",
  "idle": "DocAssist · letter summaries for the claims team",
  "intro": "DocAssist is in a pilot with the claims team. A complaints analyst has flagged a case: a customer says they told the company about a hardship, and nobody responded. You join the review of the original letter and DocAssist's summary.",
  "cast": [
   {
    "id": "lena",
    "name": "Lena",
    "role": "Claims team lead",
    "tone": "c1"
   },
   {
    "id": "omar",
    "name": "Omar",
    "role": "Complaints analyst",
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
    "who": "omar",
    "say": "The customer wrote in about a billing dispute. On page two they said they'd lost their job and were struggling to pay. Nobody offered the hardship process."
   },
   {
    "who": "lena",
    "say": "My team works from the DocAssist summary. Let's see what it said.",
    "action": {
     "aid": "summary",
     "label": "Open DocAssist's summary",
     "q": "Summarize letter #4471 (billing dispute, 2 pages)",
     "a": "Summary: customer disputes a late-payment fee on their March statement and asks for it to be removed. Recommended next step: review fee history; refund if charged in error."
    }
   },
   {
    "cap": "The summary is accurate about the fee. It says nothing about the job loss.",
    "note": [
     "rows:a2"
    ],
    "action": {
     "aid": "letter",
     "label": "Show page two of the original letter",
     "note": true,
     "a": "\"...I also need to tell you I was made redundant in February and I'm not sure I can keep up with payments. Is there anything you can do?\""
    }
   },
   {
    "who": "lena",
    "say": "My reviewer approved the fee refund. She didn't open the original. Nobody reads two pages when the summary is right there."
   },
   {
    "who": "omar",
    "say": "It's one letter. Maybe the model just had a bad day?"
   },
   {
    "who": "you",
    "think": "One letter is how we found it. The question is what kind of harm this is, who else it reaches, and why nobody caught it."
   },
   {
    "pause": true,
    "prompt": "What would you ask here?",
    "options": [
     {
      "lv": 1,
      "q": "Was the summary wrong?",
      "note": "Asks about accuracy on this one letter.",
      "outcome": "Your L1 question got a narrow answer: the summary wasn't wrong, it was incomplete. The case was closed as a one-off, and nobody looked at how often omissions happen or who they hurt.",
      "branch": [
       {
        "who": "lena",
        "say": "Technically no. Everything it said was true. It just left a bit out."
       },
       {
        "who": "omar",
        "say": "So it's an accuracy edge case. I'll log it and move on."
       },
       {
        "cap": "Six weeks later the complaints log shows a pattern.",
        "note": [
         "rows:a2"
        ],
        "action": {
         "aid": "log",
         "label": "Show the complaints log",
         "note": true,
         "a": "Complaints log, pilot period: 9 complaints citing an unanswered hardship or vulnerability statement. In 8 of 9, the statement appeared after page one of the customer's letter and was absent from the DocAssist summary."
        }
       },
       {
        "who": "lena",
        "say": "Nine customers. We'd have caught that sooner if we'd asked the right question the first time."
       }
      ]
     },
     {
      "lv": 2,
      "q": "How often do DocAssist summaries leave out something important, and has the vendor measured it?",
      "note": "Moves from one error to the error rate.",
      "outcome": "Your L2 question turned one case into a measurable accuracy risk and got the vendor asked for evidence. But it treated the problem as a model metric, so the harm to vulnerable customers and the reviewer who had stopped reading the source went unrecorded.",
      "branch": [
       {
        "who": "omar",
        "say": "The vendor says 97% of key facts are captured in their benchmark. That sounds good."
       },
       {
        "who": "you",
        "say": "Benchmarks on what letters? A 3% miss rate is a lot if the 3% is hardship statements. Let's ask for their test set."
       },
       {
        "who": "lena",
        "say": "Fine, but my reviewers will still work from the summary. That's the point of the tool."
       },
       {
        "cap": "The accuracy risk is logged. The oversight gap is not: reviewers still approve from the summary alone.",
        "note": [
         "rows:a2"
        ]
       }
      ]
     },
     {
      "lv": 3,
      "q": "Who is harmed when a summary omits something like this, how often does it happen for hardship or vulnerability statements, and what would make a reviewer catch it before acting?",
      "note": "Covers the harm, the rate where it matters, and the human check.",
      "outcome": "Your L3 question covered harm to the customer and the company, the error rate for the statements that matter most, and the reviewer who had stopped reading the source. Three risk rows went into Artifact 2, each with a different control.",
      "branch": [
       {
        "who": "omar",
        "say": "The customer misses support they were entitled to. We take a complaint and possibly a conduct finding for not treating a vulnerable customer fairly."
       },
       {
        "who": "lena",
        "say": "And my reviewers can't catch what they never see. The summary gives no hint that page two exists."
       },
       {
        "who": "you",
        "say": "Then we need three things: the vendor's omission rate tested on hardship and vulnerability language, a flag in the summary when those words appear, and reviewers required to open the source before any decision on a flagged letter."
       },
       {
        "cap": "Artifact 2 gains three rows: an omission risk (accuracy, layer 3), a vulnerable-customer harm (individual and conduct impact, layer 1) and an over-reliance risk (oversight, layer 4).",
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
    "takeaway": "A summary can be accurate and still harmful because of what it leaves out. Name who is hurt, measure the failure where it matters most, and check that the human review can actually catch it.",
    "terms": [
     "Omission risk",
     "Harm to individuals",
     "Automation bias",
     "Responsible AI principles"
    ],
    "sec": 0
   }
  ]
 },
 "keyQs": [
  {
   "lv": 1,
   "who": "owner",
   "when": "A business owner calls an AI error \"a small accuracy issue\"",
   "q": "Who was affected by it, and what happened to them as a result?"
  },
  {
   "lv": 1,
   "who": "vendor",
   "when": "A vendor describes its AI as \"responsible\"",
   "q": "Which principles do you follow, and how do you show each one is met?"
  },
  {
   "lv": 1,
   "who": "owner",
   "when": "A tool summarizes customer documents",
   "q": "Do these documents ever include hardship, health or other vulnerability details?"
  },
  {
   "lv": 2,
   "who": "vendor",
   "when": "A vendor quotes a high accuracy figure",
   "q": "Measured on what documents, and how often does the summary omit something a reviewer needed?"
  },
  {
   "lv": 2,
   "who": "owner",
   "when": "Reviewers sign off on AI recommendations",
   "q": "Do reviewers see the source document, and how often do they change the recommendation?"
  },
  {
   "lv": 2,
   "who": "leadership",
   "when": "Leadership asks why AI needs its own review",
   "q": "IT controls check the system works as built; AI review checks the outputs are fit for the decision and the people affected."
  },
  {
   "lv": 3,
   "who": "vendor",
   "when": "Summaries feed decisions about vulnerable customers",
   "q": "Can you test omission rates on hardship and vulnerability language, and flag those statements in the summary?"
  },
  {
   "lv": 3,
   "who": "owner",
   "when": "You're judging whether a use case is acceptable",
   "q": "What is the worst plausible failure, who does it hurt, and what stops it before a customer is affected?"
  },
  {
   "lv": 3,
   "who": "leadership",
   "when": "Leadership asks whether the tool is safe to roll out",
   "q": "Yes for low-stakes letters; for hardship letters, only with flagged statements and a required source check."
  }
 ],
 "quiz": [
  {
   "id": "m02-1a",
   "lv": 1,
   "bok": "I.A",
   "q": "NIST AI RMF 1.0 groups potential AI harms into three broad categories. Which list matches them?",
   "opts": [
    "Harm to data, harm to models, harm to infrastructure",
    "Financial harm, legal harm, reputational harm",
    "Harm to people, harm to an organization, harm to an ecosystem",
    "Direct harm, indirect harm, residual harm"
   ],
   "a": 2,
   "term": "AI harm categories (NIST)",
   "def": "NIST AI RMF 1.0 groups AI harms as harm to people, to an organization, and to an ecosystem.",
   "sec": 0,
   "why": "NIST's Figure 1 uses people, organizations and ecosystems. Financial, legal and reputational harms are all kinds of organizational harm, so that list covers only one of the three."
  },
  {
   "id": "m02-1b",
   "lv": 1,
   "bok": "I.A",
   "q": "A risk framework sorts AI harms by who or what is hurt. Besides people and the organization itself, what is the third group?",
   "opts": [
    "Wider systems the organization is part of, like supply chains",
    "The AI model itself, which can be damaged or corrupted by misuse",
    "The vendor that sold the AI application",
    "The employees who operate the AI tool"
   ],
   "a": 0,
   "term": "AI harm categories (NIST)",
   "def": "NIST AI RMF 1.0 groups AI harms as harm to people, to an organization, and to an ecosystem.",
   "sec": 0,
   "why": "The third group is the ecosystem: interconnected systems such as supply chains and financial systems. Employees are people, so they are already in the first group.",
   "twin": "m02-1a"
  },
  {
   "id": "m02-1c",
   "lv": 1,
   "bok": "I.A",
   "q": "In NIST AI 600-1 (the Generative AI Profile), what is \"confabulation\"?",
   "opts": [
    "Combining two models so that one checks the other's answers",
    "Copying protected text from the training data into an answer",
    "Refusing to answer a valid question because of an over-strict filter",
    "Generating confident content that is false or not supported by the input"
   ],
   "a": 3,
   "term": "Confabulation",
   "def": "Generative AI producing confident but false or unsupported content (often called hallucination).",
   "sec": 1,
   "why": "Confabulation is NIST's term for what many people call hallucination. Copying protected text is an intellectual-property risk, a different category."
  },
  {
   "id": "m02-1d",
   "lv": 1,
   "bok": "I.A",
   "q": "Reviewers approve AI recommendations without checking them, because the tool is usually right. What is this called?",
   "opts": [
    "Model drift",
    "Algorithmic discrimination",
    "Automation bias",
    "Confabulation"
   ],
   "a": 2,
   "term": "Automation bias",
   "def": "The tendency to over-trust automated output and stop checking it.",
   "sec": 1,
   "why": "Automation bias is a human-oversight risk. Model drift is a change in the model's performance over time, not in the people reviewing it."
  },
  {
   "id": "m02-1e",
   "lv": 1,
   "bok": "I.A",
   "q": "Which of these is one of the OECD AI Principles?",
   "opts": [
    "Maximum automation of routine decisions",
    "Transparency and explainability",
    "Exclusive use of open-source models",
    "Mandatory certification of all AI vendors"
   ],
   "a": 1,
   "term": "OECD AI Principles",
   "def": "Five values-based principles (2019, updated 2024): well-being; rule of law, human rights and democratic values; transparency and explainability; robustness, security and safety; accountability.",
   "sec": 3,
   "why": "Transparency and explainability is the third OECD principle. The OECD principles are values-based and do not prescribe open source, certification or automation targets."
  },
  {
   "id": "m02-1f",
   "lv": 1,
   "bok": "I.A",
   "q": "Which is one of the NIST AI RMF characteristics of trustworthy AI?",
   "opts": [
    "Fully autonomous, with no human review",
    "Fair, with harmful bias managed",
    "Profitable, with a measured return",
    "Proprietary, with protected model weights"
   ],
   "a": 1,
   "term": "Trustworthy AI characteristics (NIST)",
   "def": "Valid and reliable; safe; secure and resilient; accountable and transparent; explainable and interpretable; privacy-enhanced; fair with harmful bias managed.",
   "sec": 3,
   "why": "NIST lists seven characteristics, and fairness with harmful bias managed is one. Autonomy, profit and proprietary weights are not trustworthiness characteristics."
  },
  {
   "id": "m02-1g",
   "lv": 1,
   "bok": "I.A",
   "q": "A summary includes only true statements but leaves out a fact the reader needed to act correctly. Which risk category is this?",
   "opts": [
    "Security (a prompt injection)",
    "Privacy (an unlawful disclosure)",
    "Accuracy and reliability (an omission)",
    "Supply chain (an undisclosed model)"
   ],
   "a": 2,
   "term": "Omission risk",
   "def": "An AI output that is fluent and true but leaves out information a decision needed.",
   "sec": 1,
   "why": "Omission is the quiet form of an accuracy failure: nothing false is said, but the output isn't reliable for the decision. Nothing here involves an attacker, a disclosure or a vendor."
  },
  {
   "id": "m02-1h",
   "lv": 1,
   "bok": "I.A",
   "q": "A tool's notes leave out the most important line of a customer's letter, even though everything they do say is correct. What kind of problem is that?",
   "opts": [
    "A security problem: someone must have tampered with it",
    "A privacy problem: the line was hidden to protect the customer",
    "An accuracy problem: the output isn't complete enough to rely on",
    "No problem at all: everything it said was correct"
   ],
   "a": 2,
   "term": "Omission risk",
   "def": "An AI output that is fluent and true but leaves out information a decision needed.",
   "sec": 1,
   "why": "Correct but incomplete is still unreliable. The reader acts on what they see, so what is left out can cause the harm.",
   "twin": "m02-1g"
  },
  {
   "id": "m02-2a",
   "lv": 2,
   "bok": "I.A",
   "q": "A security lead says the existing application review (access, encryption, change management) is enough for an AI summarization tool. What is the best response?",
   "opts": [
    "Those controls don't apply to AI at all, so the application review should be replaced by an AI review",
    "AI tools are always higher risk than other software, so they need double the usual security testing",
    "The existing review is enough as long as the vendor confirms the model has been tested before release",
    "They're needed, but they test whether the system works as built, not whether its outputs are right and fair"
   ],
   "a": 3,
   "term": "AI vs. traditional software risk",
   "def": "AI adds probabilistic outputs, data dependence, opacity, drift and socio-technical effects that ordinary IT controls don't test.",
   "sec": 2,
   "why": "IT controls remain necessary. The gap is output quality and fitness for the decision, which they don't test. Replacing the review throws away controls that still matter.",
   "c": [
    "C1"
   ]
  },
  {
   "id": "m02-2b",
   "lv": 2,
   "bok": "I.A",
   "q": "Why can't a one-time test before go-live prove that a generative AI tool will keep giving good answers?",
   "opts": [
    "Vendors aren't allowed to share test results, so any pre-release test is incomplete by design",
    "Generative AI is still too new for any testing method to say anything useful about the quality of its output",
    "Outputs are probabilistic and the model or its data can change, so past results don't guarantee future ones",
    "Tests only cover security, and accuracy can only be judged by customers once the tool is live"
   ],
   "a": 2,
   "term": "AI vs. traditional software risk",
   "def": "AI adds probabilistic outputs, data dependence, opacity, drift and socio-technical effects that ordinary IT controls don't test.",
   "sec": 2,
   "why": "Non-deterministic outputs and models that drift or get swapped mean testing has to continue in production. That is a core reason AI needs monitoring beyond normal change control."
  },
  {
   "id": "m02-2c",
   "lv": 2,
   "bok": "I.A",
   "q": "An AI summarizer is used on internal meeting notes in one team and on customer hardship letters in another. Why might the second use carry higher risk with the same tool?",
   "opts": [
    "The second team probably uses an older version of the model, which is less accurate on letters",
    "Harm depends on the use: errors on hardship letters can deny vulnerable customers support they qualify for",
    "Customer letters are longer than meeting notes, and longer inputs always produce worse summaries",
    "Hardship letters go through a different provider, which adds supply-chain risk to the second use"
   ],
   "a": 1,
   "term": "Use-dependent harm",
   "def": "The same AI capability carries different risk depending on the decision it feeds and the people affected.",
   "sec": 0,
   "why": "Nothing about the tool changed; the stakes did. That's why intended use and affected people are assessed before any risk rating.",
   "c": [
    "C8"
   ]
  },
  {
   "id": "m02-2d",
   "lv": 2,
   "bok": "I.A",
   "q": "The same note-taking AI is fine for a team's meeting notes but worries you for letters from struggling customers. Why?",
   "opts": [
    "A mistake on those letters can stop a struggling customer from getting help",
    "Meeting notes are always written more clearly than customer letters",
    "The tool is not allowed to read letters from members of the public",
    "Customer letters cost more to process, so errors are more expensive"
   ],
   "a": 0,
   "term": "Use-dependent harm",
   "def": "The same AI capability carries different risk depending on the decision it feeds and the people affected.",
   "sec": 0,
   "why": "The tool is the same; the people affected and what happens to them when it's wrong are different.",
   "twin": "m02-2c"
  },
  {
   "id": "m02-2e",
   "lv": 2,
   "bok": "I.A",
   "q": "A vendor reports that its summaries capture 97% of key facts. Why isn't that enough to judge the risk?",
   "opts": [
    "A 97% figure is below the industry standard for summarization, so the tool fails on its own numbers",
    "The figure doesn't show which facts are missed; if the misses are hardship or health statements, the harm is high",
    "Vendor figures can never be relied on in an assessment, so the company must always run its own full test from scratch",
    "Accuracy is irrelevant for summaries, because a human always reads the original document anyway"
   ],
   "a": 1,
   "term": "Omission risk",
   "def": "An AI output that is fluent and true but leaves out information a decision needed.",
   "sec": 4,
   "why": "An average hides where errors fall. The question is the failure rate on the facts that hurt people most, measured on documents like yours."
  },
  {
   "id": "m02-2f",
   "lv": 2,
   "bok": "I.A",
   "q": "NIST notes that trustworthiness characteristics can involve trade-offs. Which is an example?",
   "opts": [
    "Better security always makes a model less accurate, so the two must be balanced evenly",
    "Fairness and accountability can't both be met, so a deployer has to pick one of them",
    "Stronger privacy protections can reduce how much a model's output can be explained",
    "Making a model valid and reliable requires giving up any form of human oversight"
   ],
   "a": 2,
   "term": "Trustworthy AI characteristics (NIST)",
   "def": "Valid and reliable; safe; secure and resilient; accountable and transparent; explainable and interpretable; privacy-enhanced; fair with harmful bias managed.",
   "sec": 3,
   "why": "NIST gives privacy versus explainability (and accuracy versus interpretability) as examples. The other options overstate the trade-offs into absolutes NIST doesn't make."
  },
  {
   "id": "m02-2g",
   "lv": 2,
   "bok": "I.A",
   "q": "A reviewer approves an AI recommendation that was based on a summary missing a key fact. Why record both an accuracy risk and an oversight risk?",
   "opts": [
    "Recording a risk twice raises its score, which makes it more likely to be treated by the owner",
    "Risk registers require at least two entries per incident, so a second category must always be added",
    "They need different controls: one targets what the tool produces, the other whether the reviewer can catch it",
    "The accuracy risk belongs to the vendor and the oversight risk to the company, so both must be listed"
   ],
   "a": 2,
   "term": "Automation bias",
   "def": "The tendency to over-trust automated output and stop checking it.",
   "sec": 1,
   "why": "Fixing the model doesn't fix reviewers who've stopped reading the source, and vice versa. Separate rows lead to separate controls and owners."
  },
  {
   "id": "m02-2h",
   "lv": 2,
   "bok": "I.A",
   "q": "A checker signs off on the tool's suggestion even though the tool's notes left out something important. Why write this down as two problems rather than one?",
   "opts": [
    "Fixing the tool won't make the checker look closer, so each problem needs its own fix",
    "Writing it down twice makes the problem look bigger, so that somebody fixes it faster",
    "Every mistake has to be logged twice under the company's rules",
    "One problem belongs to the vendor and one to the customer"
   ],
   "a": 0,
   "term": "Automation bias",
   "def": "The tendency to over-trust automated output and stop checking it.",
   "sec": 1,
   "why": "What the tool produces and whether people catch its mistakes are separate problems with separate fixes.",
   "twin": "m02-2g"
  },
  {
   "id": "m02-3a",
   "lv": 3,
   "bok": "I.A",
   "q": "During a DocAssist pilot, a customer complains that a job-loss statement on page two of their letter was ignored. The summary didn't mention it and the reviewer worked from the summary. What is the best next step?",
   "opts": [
    "Check how often summaries omit hardship or vulnerability statements, and whether reviewers can see them before acting",
    "Close it as a one-off, since everything the summary said about the billing dispute was correct",
    "Ask the vendor to switch to a larger model, which should remove omissions on long letters",
    "Retrain the reviewer who approved the case on the refund policy, then continue the pilot without making any further changes"
   ],
   "a": 0,
   "term": "Omission risk",
   "def": "An AI output that is fluent and true but leaves out information a decision needed.",
   "sec": 4,
   "why": "One complaint is a signal, not the full picture. The best step measures the failure where it matters and tests the human check. A bigger model or one retrained reviewer may not fix either.",
   "c": [
    "C8"
   ]
  },
  {
   "id": "m02-3b",
   "lv": 3,
   "bok": "I.A",
   "q": "A customer says the company ignored the part of their letter where they said they were in money trouble. The AI summary left that part out. What do you do first?",
   "opts": [
    "Check how often it drops statements like this, and whether staff could see them",
    "Apologize to the customer and treat it as a one-time glitch",
    "Turn the tool off for every team until the vendor fixes it",
    "Tell staff they must always read every customer letter in full from now on, without the summary"
   ],
   "a": 0,
   "term": "Omission risk",
   "def": "An AI output that is fluent and true but leaves out information a decision needed.",
   "sec": 4,
   "why": "Before choosing a fix, find out whether it's a pattern and why the human check missed it. Switching off everything or banning summaries skips the diagnosis.",
   "twin": "m02-3a"
  },
  {
   "id": "m02-3c",
   "lv": 3,
   "bok": "I.A",
   "q": "Staff using an AI helper almost never change what it suggests, and a check finds several approvals based on notes that were missing key facts. What should you suggest?",
   "opts": [
    "Make staff open the original document on flagged cases, and spot-check their approvals",
    "Nothing: staff agreeing with the tool shows the tool is working well",
    "Send everyone on a general AI awareness course and carry on as before",
    "Stop staff checking anything until the vendor has delivered and tested a fix for the tool"
   ],
   "a": 0,
   "term": "Automation bias",
   "def": "The tendency to over-trust automated output and stop checking it.",
   "sec": 4,
   "why": "Almost never disagreeing, while mistakes slip through, means people have stopped checking. The fix makes the check real.",
   "c": [
    "C1"
   ],
   "twin": "m02-3f"
  },
  {
   "id": "m02-3d",
   "lv": 3,
   "bok": "I.A",
   "q": "Leadership asks whether DocAssist is acceptable to roll out. It works well on routine letters, but testing shows it sometimes drops hardship statements. What is the best recommendation?",
   "opts": [
    "Approve it for all letters now, since its overall accuracy is high and trained reviewers already check its work",
    "Approve routine letters now; for letters with hardship language, require a flag and a source check before any decision",
    "Decline it entirely until the vendor can guarantee it will never omit a hardship statement",
    "Delay any decision until a full year of production data shows how often omissions happen"
   ],
   "a": 1,
   "term": "Proportionate decision",
   "def": "Accepting, controlling, redesigning or declining an AI use based on who is harmed when it fails.",
   "sec": 4,
   "why": "A proportionate answer separates the low-stakes use from the high-stakes one and puts a control where the harm is. Demanding zero errors or waiting a year leaves no workable path."
  },
  {
   "id": "m02-3e",
   "lv": 3,
   "bok": "I.A",
   "q": "A vendor's slide says its AI is \"responsible and trustworthy.\" You have 15 minutes with the vendor. What is the best use of the time?",
   "opts": [
    "Ask how each claim is shown: measured error rates, fairness testing, which model is used and who owns failures",
    "Ask the vendor to sign a statement confirming that its AI follows recognized responsible AI principles",
    "Ask which industry awards the AI has won and which large companies already use it in production",
    "Ask the vendor to send its full ethics policy, and review it after the meeting before any other step"
   ],
   "a": 0,
   "term": "Responsible AI principles",
   "def": "High-level commitments, such as fairness, transparency and accountability, that guide how AI is built and used.",
   "sec": 3,
   "why": "Principles become useful when turned into checkable questions. A signed statement or a policy document still doesn't tell you whether the claims hold for your use.",
   "c": [
    "C1"
   ]
  },
  {
   "id": "m02-3f",
   "lv": 3,
   "bok": "I.A",
   "q": "Reviewers in the DocAssist pilot changed fewer than 1 in 200 recommendations, and an audit finds several approved recommendations based on incomplete summaries. What does this most likely show, and what do you recommend?",
   "opts": [
    "High model accuracy: the low override rate shows reviewers agree, so no change is needed",
    "Automation bias: require reviewers to open the source on flagged letters and sample their decisions",
    "A training gap: send reviewers on a general AI course and continue the pilot as it is",
    "A vendor defect: ask the vendor for a fix and pause human review until it is delivered"
   ],
   "a": 1,
   "term": "Automation bias",
   "def": "The tendency to over-trust automated output and stop checking it.",
   "sec": 4,
   "why": "A very low override rate alongside missed errors points to reviewers no longer checking. The control must make review real; pausing review would remove the only safeguard.",
   "c": [
    "C1"
   ]
  },
  {
   "id": "m02-3g",
   "lv": 3,
   "bok": "I.A",
   "q": "DocAssist letters often include customers' health details. The vendor sends full letter text to a third-party LLM, which keeps inputs for 30 days. Which risk row belongs in Artifact 2?",
   "opts": [
    "Accuracy, layer 1: the model may misread medical terms in letters, leading to incorrect summaries",
    "Security, layer 4: the connector may be used to change files in the company's document library",
    "Privacy, layer 3: health details sent to and kept by a third party; exposure to regulators and loss of trust",
    "Supply chain, layer 2: the vendor may swap the model provider without telling the company"
   ],
   "a": 2,
   "term": "Privacy risk (sensitive data)",
   "def": "Risk from personal or sensitive data being sent to, kept by or used to train a third party.",
   "sec": 1,
   "why": "The facts given are about data leaving and being kept, which is a layer 3 privacy risk. The other rows may exist, but nothing in this scenario points to them.",
   "c": [
    "C8"
   ]
  },
  {
   "id": "m02-3h",
   "lv": 3,
   "bok": "I.A",
   "q": "A business owner asks you to approve an AI feature quickly and says, \"it's just summarizing; the worst case is a bad summary.\" What is the best response?",
   "opts": [
    "Agree and approve it quickly, since summarization is a low-risk capability that never makes any decision on its own",
    "Ask who acts on the summary and what happens to them if it omits something, then judge the worst plausible failure",
    "Refuse to review it until the owner provides a full technical description of the model",
    "Approve it on the condition that the owner accepts personal liability for any harm caused"
   ],
   "a": 1,
   "term": "Worst plausible failure",
   "def": "Judging a use case by the failure that would hurt someone most, not by the average error rate.",
   "sec": 4,
   "why": "\"Just summarizing\" hides who relies on the output. The judgment starts from the decision it feeds and who is hurt when it's wrong.",
   "c": [
    "C1"
   ]
  }
 ],
 "buildTitle": "Artifact 2: risk categories for DocAssist",
 "build": [
  {
   "art": "a2",
   "rows": true,
   "cols": [
    "category",
    "layer",
    "description",
    "impact"
   ],
   "minRows": 4,
   "title": "Risk categories for DocAssist",
   "intro": "Start the AI Risk Classification Matrix. Add at least four risks for DocAssist, each in a different category. Likelihood, impact scores, controls and owners come later (M4 to M6 add legal risks; M14a completes the scoring).",
   "guide": {
    "category": "The type of risk: accuracy and reliability, bias and fairness, privacy and confidentiality, security, transparency, human oversight, third-party and supply chain, or legal and regulatory. Categories make gaps visible to leadership.",
    "layer": "Which of the four assessment layers the risk lives in (1 application, 2 model and provider, 3 data, 4 integration and oversight). The layer points to where the control belongs.",
    "description": "What can fail, where, and how. Specific enough that an approver could tell whether a control addresses it.",
    "impact": "Who or what is harmed if it happens: individuals, the organization, or wider systems. Leadership acts on impact, not on categories."
   },
   "prompt": {
    "category": "Which categories did the M2 scene touch? Which others apply to DocAssist even though the scene didn't show them?",
    "layer": "For this risk, which layer of DocAssist is it in? If it spans two, which one holds the control?",
    "description": "Describe what DocAssist could do wrong in one sentence, naming the document type or data involved.",
    "impact": "If this happened to one customer, what would they experience? If it happened to a thousand, what would the company face?"
   },
   "example": "Accuracy and reliability · Layer 3 · Summaries can omit hardship or vulnerability statements that appear after page one of a customer letter · Customers miss support they qualify for; complaints and possible conduct findings for the company."
  }
 ],
 "criteria": [
  "At least four risks are recorded, each in a different category.",
  "Each description names what fails and the document or data involved, not just the category.",
  "At least one risk records harm to individual customers, not only to the company.",
  "The omission risk from the scene and a human-oversight (over-reliance) risk are both included.",
  "At least one privacy risk covers sensitive data sent to the third-party model."
 ],
 "explainPrompt": "Explain to a colleague why a summary that contains only true statements can still cause harm, and which responsible AI principle it strains.",
 "terms": [
  {
   "t": "Harm to people, organizations, ecosystems",
   "d": "NIST AI RMF 1.0's three groups of potential AI harm."
  },
  {
   "t": "Confabulation",
   "d": "Confident but false or unsupported generated content (hallucination)."
  },
  {
   "t": "Omission risk",
   "d": "Output that is true but leaves out information the decision needed."
  },
  {
   "t": "Automation bias",
   "d": "Over-trusting automated output and no longer checking it."
  },
  {
   "t": "OECD AI Principles",
   "d": "Five values-based principles for trustworthy AI, adopted 2019 and updated 2024."
  },
  {
   "t": "Trustworthy AI characteristics",
   "d": "NIST's seven: valid and reliable; safe; secure and resilient; accountable and transparent; explainable and interpretable; privacy-enhanced; fair."
  },
  {
   "t": "Use-dependent harm",
   "d": "The same AI capability carries different risk depending on the decision it feeds."
  },
  {
   "t": "Worst plausible failure",
   "d": "The failure that would hurt someone most; the basis for judging a use case."
  }
 ],
 "refs": [
  {
   "t": "NIST AI Risk Management Framework 1.0",
   "u": "https://www.nist.gov/itl/ai-risk-management-framework",
   "note": "Part 1: framing risk, harms (Figure 1), trustworthiness characteristics, Appendix B"
  },
  {
   "t": "OECD AI Principles",
   "u": "https://oecd.ai/en/ai-principles",
   "note": "the five values-based principles and recommendations"
  }
 ]
};
