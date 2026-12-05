/* M06 content. Generated from tools/src/m06.py by tools/gen_unit.py; edit the source, not this file. */
window.UNIT_CONTENT["m06"] = {
 "focus": "The main elements of AI-specific laws, led by the EU AI Act: risk classification, provider and deployer duties, enforcement and timing, and the US state and sector rules to watch.",
 "verified": "Legal dates reviewed 4 Dec 2026 against Regulation (EU) 2024/1689, Regulation (EU) 2026/1744 (Digital Omnibus on AI, OJ 24 Jul 2026), the European Commission's AI Act FAQ and Colorado SB 26-189. AIGP Body of Knowledge v2.1 predates the Omnibus. Awareness and exam preparation only, not legal advice.",
 "objectives": [
  "Explain risk classification under the EU AI Act and what each tier requires.",
  "Tell provider and deployer duties apart, including for general-purpose AI models.",
  "Describe enforcement and penalties, and the main US state and sector rules to watch."
 ],
 "primer": [
  {
   "h": "The EU AI Act: scope and risk tiers",
   "body": "\n<p><b>The situation.</b> The company's EU business wants DocAssist. Someone asks, \"We're not an EU company and the vendor isn't either. Does the AI Act even reach us?\"</p>\n<p><b>Scope (Article 2).</b> The EU AI Act, Regulation (EU) 2024/1689, reaches providers that place AI systems or general-purpose AI models on the EU market wherever they are based, deployers established in the EU, and providers and deployers outside the EU where the system's output is used in the EU. A US company whose EU subsidiary uses DocAssist, or whose DocAssist outputs are used for EU customers, is in scope.</p>\n<p><b>Four tiers for AI systems</b>, plus a separate track for models:</p>\n<ol>\n<li><b>Prohibited practices (Article 5)</b>: banned outright. Examples: manipulative or deceptive techniques that cause significant harm, exploiting vulnerabilities, social scoring, predicting crime from profiling alone, untargeted scraping of facial images, emotion recognition at work or in education, biometric categorisation by sensitive traits, and most real-time remote biometric identification by police in public. The Digital Omnibus on AI added AI that generates child sexual abuse material or non-consensual intimate images of identifiable people.</li>\n<li><b>High-risk systems (Article 6)</b>: allowed, with strict requirements. Either a safety component of a product covered by EU product law listed in Annex I (medical devices, machinery, toys), or a use listed in Annex III.</li>\n<li><b>Transparency risk (Article 50)</b>: tell people they're dealing with an AI system, mark AI-generated content, disclose deepfakes and emotion recognition.</li>\n<li><b>Minimal risk</b>: everything else; no new obligations, voluntary codes encouraged.</li>\n</ol>\n<p><b>General-purpose AI (GPAI) models</b>, such as the LLM behind DocAssist, have their own duties (Articles 53 to 55), whatever the system built on them is used for.</p>\n<p>Two duties reach almost everyone: AI literacy for staff (Article 4) and the prohibitions. Both have applied since 2 February 2025. The Omnibus reworded the literacy duty so organisations take measures to support literacy rather than guarantee a level of it.</p>\n<p class=\"callout\">The AI Act sits beside the GDPR, not instead of it. When DocAssist processes health data (C8 in this program's concern list), GDPR duties apply now, whatever the AI Act's timetable says.</p>"
  },
  {
   "h": "Classifying a use: Annex III and the Article 6(3) filter",
   "body": "\n<p><b>The situation.</b> A vendor says, \"It's only a summarizer, and a human decides, so it can't be high-risk.\" Classification turns on the use, not the technology or the label.</p>\n<p><b>Annex III</b> lists eight areas: biometrics; critical infrastructure; education; employment and worker management; access to essential private and public services; law enforcement; migration and border control; and administration of justice and democratic processes. For financial services and insurance, point 5 matters most:</p>\n<ul>\n<li><b>5(b)</b>: evaluating creditworthiness or establishing a credit score of natural persons (fraud detection is excluded).</li>\n<li><b>5(c)</b>: risk assessment and pricing for natural persons in life and health insurance.</li>\n<li><b>5(a)</b>: public authorities assessing eligibility for public benefits.</li>\n</ul>\n<p><b>The Article 6(3) filter.</b> A system in an Annex III area is <i>not</i> high-risk if it doesn't pose a significant risk of harm and doesn't materially influence the decision's outcome, for example because it only:</p>\n<ul>\n<li>performs a narrow procedural task;</li>\n<li>improves the result of a human activity already completed;</li>\n<li>detects decision patterns or deviations without replacing human assessment; or</li>\n<li>performs a preparatory task for an assessment.</li>\n</ul>\n<p><b>But</b> a system that profiles natural persons is always high-risk. A provider relying on the filter must document its assessment and register the system in the EU database before placing it on the market.</p>\n<p><b>Apply it function by function.</b> One product can have several uses. Summarizing a claim letter is not an Annex III use. Flagging a health-insurance customer for premium review from their conditions and claim history is risk assessment and pricing under 5(c), and it profiles them, so the filter can't apply. \"A human decides\" doesn't change the classification; human oversight is one of the high-risk <i>requirements</i>.</p>\n<p class=\"callout\">Always classify before reaching for a date. A date is only useful once you know which obligations, if any, it switches on.</p>"
  },
  {
   "h": "Provider, deployer and GPAI duties",
   "body": "\n<p><b>The situation.</b> If DocAssist's premium-review flag is high-risk, who has to do what: the vendor, the LLM provider behind it, or the company using it?</p>\n<p><b>Provider</b> (Article 3(3)): develops the system, or has it developed, and places it on the market under its own name. For a high-risk system the provider carries the heaviest load (Articles 9 to 17 and 43): a risk management system, data governance, technical documentation, automatic logging, instructions for deployers, design for human oversight, accuracy, robustness and cybersecurity, a quality management system, conformity assessment, CE marking, registration and post-market monitoring.</p>\n<p><b>Deployer</b> (Article 3(4)): uses the system under its authority in a professional context. Under Article 26 a deployer of a high-risk system must:</p>\n<ul>\n<li>use it according to the provider's instructions;</li>\n<li>assign human oversight to people with the competence, training and authority to do it;</li>\n<li>make sure input data it controls is relevant and sufficiently representative;</li>\n<li>monitor operation, report serious incidents and risks to the provider and authorities;</li>\n<li>keep the logs under its control for at least six months;</li>\n<li>inform workers, and tell people when a high-risk Annex III system makes or helps make decisions about them.</li>\n</ul>\n<p><b>Fundamental rights impact assessment (Article 27).</b> Required before first use from public bodies, private bodies providing public services, and deployers of Annex III 5(b) credit and 5(c) life and health insurance systems. People affected also have a right to an explanation of decisions (Article 86).</p>\n<p><b>When a deployer becomes a provider (Article 25).</b> If the company puts its own name on a high-risk system, substantially modifies it, or changes its intended purpose so that it becomes high-risk, it takes on provider duties. Adding a premium-review use to a tool sold as a summarizer could do exactly that.</p>\n<p><b>GPAI model providers</b> (Article 53) must keep technical documentation, give downstream providers the information they need to comply, have a copyright policy, and publish a summary of training content. Models with systemic risk (presumed above 10<sup>25</sup> floating-point operations of training compute, Article 51) must also evaluate and mitigate systemic risks, report serious incidents and ensure cybersecurity (Article 55). The Commission's GPAI Code of Practice (July 2025) is a voluntary way to show compliance.</p>"
  },
  {
   "h": "Timing: what the exam may expect vs current law",
   "body": "\n<p><b>The situation.</b> A practice question says high-risk obligations apply from 2 August 2026. The vendor says nothing applies until 2027. Both can be \"right,\" depending on which version of the law they mean.</p>\n<p>The AI Act entered into force on 1 August 2024 with staged dates. The <b>Digital Omnibus on AI, Regulation (EU) 2026/1744</b>, was published in the Official Journal on 24 July 2026 and entered into force on 27 July 2026. It moved the high-risk dates. AIGP Body of Knowledge v2.1 was approved before this change, so the exam may still expect the original timetable.</p>\n<div class=\"tablewrap\"><table class=\"wide\">\n<tr><th>Obligation</th><th>What the exam may expect (original timetable; reviewed 4 Dec 2026)</th><th>Current law (as of 2026-12-04)</th></tr>\n<tr><td>Prohibited practices; AI literacy</td><td>2 February 2025</td><td>2 February 2025 (unchanged)</td></tr>\n<tr><td>New prohibitions: AI generating child sexual abuse material or non-consensual intimate images</td><td>Not in the original Act</td><td>2 December 2026</td></tr>\n<tr><td>GPAI model obligations; governance; penalties</td><td>2 August 2025</td><td>2 August 2025 (unchanged)</td></tr>\n<tr><td>Transparency (Article 50); general application</td><td>2 August 2026</td><td>2 August 2026; marking of AI-generated content for systems already on the market by then: 2 December 2026</td></tr>\n<tr><td>High-risk, stand-alone (Annex III)</td><td>2 August 2026</td><td><b>2 December 2027</b></td></tr>\n<tr><td>High-risk, product-embedded (Annex I)</td><td>2 August 2027</td><td><b>2 August 2028</b></td></tr>\n</table></div>\n<p><b>How to use the two columns.</b> In an exam answer, recognise the original dates and the logic behind them. In a real assessment, use current law and write the review date beside every date you rely on. When the IAPP issues a new Body of Knowledge, recheck both columns.</p>\n<p><b>What \"later\" doesn't mean.</b> The deferral covers the high-risk requirements only. Prohibitions, AI literacy, GPAI duties and transparency already apply, and GDPR has applied throughout. A deferral is time to prepare, not a reason to wait: classification, vendor documentation and a fundamental rights impact assessment take months.</p>\n<p class=\"callout\">The order that holds in both columns: is it prohibited? Is it an Annex I or Annex III use, and does Article 6(3) take it out? Only then, which date applies to that classification.</p>"
  },
  {
   "h": "Enforcement and penalties",
   "body": "\n<p><b>The situation.</b> Leadership asks, \"What's the worst case if we get this wrong?\" The answer depends on which obligation is breached and by whom.</p>\n<p><b>Who enforces.</b> Each Member State designates market surveillance authorities to supervise AI systems; the Commission's AI Office supervises GPAI models and, after the Omnibus, certain AI systems built on a provider's own GPAI model or embedded in very large online platforms. The European Artificial Intelligence Board coordinates across Member States.</p>\n<p><b>Fines (Article 99)</b>, each \"up to\" the higher of a fixed amount or a share of worldwide annual turnover:</p>\n<ul>\n<li><b>Prohibited practices</b>: up to EUR 35 million or 7%.</li>\n<li><b>Most other obligations</b>, including provider and deployer duties for high-risk systems and transparency duties: up to EUR 15 million or 3%.</li>\n<li><b>Supplying incorrect, incomplete or misleading information</b> to authorities or notified bodies: up to EUR 7.5 million or 1%.</li>\n</ul>\n<p>For SMEs and start-ups, the <i>lower</i> of the two amounts applies, and the Omnibus extended that relief to small mid-cap companies. <b>GPAI providers</b> can be fined by the Commission up to EUR 15 million or 3% (Article 101).</p>\n<p><b>Beyond fines.</b> Authorities can require corrective action, restrict or withdraw a non-compliant system from the market, and recall it. For a deployer, the practical exposure is losing the use of a system the business depends on, and the overlap with GDPR fines when personal data is involved.</p>\n<p><b>Evidence is the defence.</b> Authorities ask for documents: the classification record and any Article 6(3) assessment, the provider's instructions for use, logs, human-oversight assignments, the fundamental rights impact assessment, and incident reports. An assessor's job is to make sure those exist before anyone asks.</p>\n<p class=\"callout\">Penalty tiers are a favourite exam topic. Remember the order: prohibited (7%), other obligations (3%), misleading information (1%).</p>"
  },
  {
   "h": "US state and sector rules to watch",
   "body": "\n<p><b>The situation.</b> The US business asks whether there's a \"US AI Act.\" There isn't a comprehensive federal AI statute. Instead, a patchwork of state laws, city rules and sector regulators applies, and its status keeps moving.</p>\n<p><b>State and city rules (status as of 4 December 2026):</b></p>\n<ul>\n<li><b>Colorado.</b> The Colorado AI Act (SB 24-205, 2024) was the first broad state law on high-risk AI: developers and deployers had to use reasonable care against algorithmic discrimination, with risk programmes and impact assessments. After delays and a court challenge, SB 26-189 (signed 14 May 2026) repealed and replaced it with narrower rules on automated decision-making technology used in consequential decisions: notice before use, an adverse-outcome notice within 30 days, correction and human review on request, enforced by the Attorney General with no private right of action. It is scheduled to apply from 1 January 2027, subject to pending litigation. The exam may still describe SB 24-205.</li>\n<li><b>New York City Local Law 144</b>: an independent bias audit within a year before using an automated employment decision tool, a published audit summary, and notice to candidates (enforced since July 2023).</li>\n<li><b>California</b>: CCPA regulations on automated decision-making technology took effect on 1 January 2026; businesses using it for significant decisions must comply by 1 January 2027, with risk assessments and pre-use notices.</li>\n<li><b>Illinois</b>: amendments to the Human Rights Act (from 1 January 2026) bar employers from using AI that discriminates and require notice of AI use.</li>\n<li><b>Texas and Utah</b>: Texas's TRAIGA (from 1 January 2026) and Utah's AI Policy Act focus on specific prohibited uses and disclosure of generative AI.</li>\n</ul>\n<p><b>Sector rules</b> often bite first: the NAIC Model Bulletin on insurers' use of AI (adopted by many states), fair lending law (ECOA, FCRA), HIPAA for health data, and employment discrimination law (M5).</p>\n<p><b>Federal direction.</b> A December 2025 executive order directed federal action against state AI laws the administration considers burdensome, including a Justice Department litigation task force, and preemption proposals continue in Congress. Treat every state item above as date-sensitive.</p>"
  }
 ],
 "scene": {
  "title": "High-risk, and from when?",
  "product": "DocAssist",
  "idle": "DocAssist · EU pilot scope",
  "intro": "The company's EU subsidiary wants DocAssist for its life and health insurance customers. Elena, who runs EU operations, has set up a call with the vendor to agree the pilot scope, and asks you to join.",
  "cast": [
   {
    "id": "elena",
    "name": "Elena",
    "role": "EU operations lead",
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
    "who": "elena",
    "say": "Our team handles health-policy claims and hardship requests for EU customers. I'd like DocAssist live there in the new year."
   },
   {
    "who": "raj",
    "say": "Good timing. The EU pushed the high-risk rules back, so there's nothing to do until 2027 at the earliest."
   },
   {
    "cap": "Elena shares the draft pilot scope.",
    "action": {
     "aid": "scope",
     "label": "Show the EU pilot scope",
     "note": true,
     "a": "EU pilot scope (draft): 1. Summarize claim and hardship documents. 2. Recommend a next step on hardship requests. 3. New for the EU: flag health-policy customers for premium review at renewal, based on claim history and conditions mentioned in their documents."
    }
   },
   {
    "who": "elena",
    "say": "Point 3 was underwriting's idea. It saves them hours at renewal."
   },
   {
    "cap": "You ask DocAssist what the flag is based on.",
    "note": [
     "rows:a2"
    ],
    "action": {
     "aid": "flag",
     "label": "Ask DocAssist about the flag",
     "q": "What does the premium-review flag use, and what does it output?",
     "a": "Inputs: medical conditions extracted from customer documents, claim frequency, hardship indicators. Output per customer: \"Recommend premium review: elevated risk profile.\" Underwriter accepts or dismisses the flag."
    }
   },
   {
    "who": "raj",
    "say": "And an underwriter makes the final call, so it can't be high-risk."
   },
   {
    "who": "you",
    "think": "Two questions are getting mixed up: whether any part of DocAssist is high-risk, and when the rules apply. The date means nothing until the classification is settled."
   },
   {
    "pause": true,
    "prompt": "What would you ask here?",
    "options": [
     {
      "lv": 1,
      "q": "When do the EU AI Act's high-risk rules apply?",
      "note": "Asks for the date before the classification.",
      "outcome": "Your L1 question got a date, but not whether any date applies to DocAssist. Nobody classified the premium-review flag, so the team planned around a deadline without knowing what it switched on, or for whom.",
      "branch": [
       {
        "who": "raj",
        "say": "It was August 2026. I'm fairly sure it's 2027 now."
       },
       {
        "who": "elena",
        "say": "So we've got a year. Let's launch everything and sort out the paperwork later."
       },
       {
        "cap": "The pilot launches with all three functions. Two months later, an internal audit note lands.",
        "note": [
         "rows:a2",
         "rows:a3"
        ],
        "action": {
         "aid": "audit",
         "label": "Show the audit note",
         "note": true,
         "a": "Internal audit: the EU pilot includes a premium-review flag based on customers' health conditions. No AI Act classification on file. No assessment of whether Annex III point 5(c) applies, no deployer duties planned, no fundamental rights impact assessment. GDPR basis for using health data in pricing not documented."
        }
       },
       {
        "who": "elena",
        "say": "We knew the date. We never asked what it applied to."
       }
      ]
     },
     {
      "lv": 2,
      "q": "Is any part of DocAssist a high-risk use under Annex III?",
      "note": "Classifies first, but stops there.",
      "outcome": "Your L2 question classified the premium flag correctly as an Annex III use. But the team then reached for the original timetable, and nobody settled who is provider and who is deployer, or what the company itself must do.",
      "branch": [
       {
        "who": "raj",
        "say": "Summaries aren't on Annex III. The flag... is health-insurance risk assessment, I suppose."
       },
       {
        "who": "you",
        "say": "Yes: point 5(c), risk assessment and pricing in health insurance. The summaries on their own aren't Annex III."
       },
       {
        "who": "elena",
        "say": "Then the high-risk deadline is August 2026. We're already late!"
       },
       {
        "cap": "A week of escalation follows before legal replies.",
        "note": [
         "rows:a2",
         "rows:a3"
        ],
        "action": {
         "aid": "legal",
         "label": "Show legal's reply",
         "note": true,
         "a": "Legal: Stand-alone Annex III obligations now apply from 2 December 2027 (Regulation (EU) 2026/1744, in force 27 July 2026). Still open: does the company become a provider by adding this use (Article 25)? If deployer: Article 26 duties and an Article 27 fundamental rights impact assessment are required."
        }
       }
      ]
     },
     {
      "lv": 3,
      "q": "For the EU pilot, is any DocAssist function an Annex III use, such as health-insurance risk assessment; does Article 6(3) take it out; who is provider and who is deployer; and which date applies under current law?",
      "note": "Classification first, then roles, then the current date.",
      "outcome": "Your L3 question settled the classification first: the premium flag is Annex III 5(c) and profiles customers, so Article 6(3) can't remove it. Then the roles and the date: the vendor as provider, the company as deployer with Article 26 duties and a fundamental rights impact assessment, from 2 December 2027 under Regulation (EU) 2026/1744.",
      "branch": [
       {
        "who": "raj",
        "say": "The flag scores customers on their conditions and claims. I can't call that a narrow procedural task."
       },
       {
        "who": "you",
        "say": "Then it's Annex III 5(c), and because it profiles people, Article 6(3) can't take it out. If the vendor offers it as a product feature, they're the provider and we're the deployer: Article 26 duties and an Article 27 fundamental rights impact assessment. Stand-alone Annex III obligations apply from 2 December 2027 under the Omnibus.",
        "note": [
         "rows:a2",
         "rows:a3"
        ]
       },
       {
        "who": "elena",
        "say": "And the summaries and hardship recommendations?"
       },
       {
        "who": "you",
        "say": "Not Annex III on their own. But GDPR applies to the health data today, and AI literacy has applied since February 2025. We can launch those two functions now and decide on the flag separately.",
        "note": [
         "rows:a2"
        ]
       },
       {
        "cap": "The EU pilot goes ahead with summaries and hardship recommendations. The premium flag gets its own classification record, a deployer-duty plan, and a dated note to recheck the timetable.",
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
    "takeaway": "Classify before you date. Decide whether each function is prohibited, Annex III or Annex I, and whether Article 6(3) applies; then name the roles; only then pick the date, from current law, with its review date.",
    "terms": [
     "Annex III",
     "Article 6(3) filter",
     "Deployer",
     "Digital Omnibus on AI"
    ],
    "sec": 1
   }
  ]
 },
 "keyQs": [
  {
   "lv": 1,
   "who": "owner",
   "when": "A business owner plans to use an AI tool for EU customers",
   "q": "Will the tool's outputs be used for people in the EU? If so, the AI Act can apply even though we're not an EU company."
  },
  {
   "lv": 1,
   "who": "vendor",
   "when": "A vendor says the AI Act doesn't apply to its product",
   "q": "Which risk tier have you classified each function in, and can we see that classification?"
  },
  {
   "lv": 1,
   "who": "owner",
   "when": "The tool scores, ranks or flags customers",
   "q": "Does it touch credit, life or health insurance pricing, employment or another Annex III area?"
  },
  {
   "lv": 2,
   "who": "vendor",
   "when": "A vendor relies on \"a human makes the final decision\"",
   "q": "Have you documented an Article 6(3) assessment, and does the function profile people? Profiling keeps it high-risk."
  },
  {
   "lv": 2,
   "who": "vendor",
   "when": "The tool is built on a third-party LLM",
   "q": "Which GPAI model provider is upstream, and what documentation have they given you to meet your own duties?"
  },
  {
   "lv": 2,
   "who": "owner",
   "when": "The team wants to add a new use to an existing tool",
   "q": "Does the new use change the intended purpose in a way that makes us a provider under Article 25?"
  },
  {
   "lv": 3,
   "who": "vendor",
   "when": "You need the classification and the date in one pass",
   "q": "For each function: prohibited, Annex I, Annex III or neither; does Article 6(3) apply; who is provider; and which date applies under current law?"
  },
  {
   "lv": 3,
   "who": "owner",
   "when": "A high-risk use is confirmed and the company is the deployer",
   "q": "Who will be assigned human oversight, who keeps the logs for six months, and who leads the fundamental rights impact assessment?"
  },
  {
   "lv": 3,
   "who": "leadership",
   "when": "Leadership asks for \"the AI Act deadline\"",
   "q": "It depends on classification: most of DocAssist isn't high-risk; the premium flag would be, from 2 December 2027 under current law, and GDPR applies now."
  }
 ],
 "quiz": [
  {
   "id": "m06-1a",
   "lv": 1,
   "bok": "II.C",
   "q": "Which of these is a prohibited practice under Article 5 of the EU AI Act?",
   "opts": [
    "Credit scoring of natural persons by a bank for consumer loans",
    "Social scoring that leads to unjustified detrimental treatment of people",
    "A chatbot that tells customers they are talking to an AI system",
    "Spam filtering of incoming customer email by a classifier"
   ],
   "a": 1,
   "term": "Prohibited practices (Article 5)",
   "def": "AI practices banned outright under the EU AI Act, such as social scoring, manipulation causing significant harm and untargeted facial scraping.",
   "sec": 0,
   "why": "Social scoring is banned. Credit scoring is high-risk (Annex III 5(b)), not prohibited; the chatbot is a transparency case; spam filtering is minimal risk.",
   "ds": {
    "review": "2026-12-04",
    "src": "Regulation (EU) 2024/1689 as amended by Regulation (EU) 2026/1744; European Commission, Navigating the AI Act FAQ"
   }
  },
  {
   "id": "m06-1b",
   "lv": 1,
   "bok": "II.C",
   "q": "Under the EU AI Act, which use is banned outright rather than just regulated?",
   "opts": [
    "Checking job applicants' CVs with an AI screening tool",
    "Using AI to set prices for life insurance policies",
    "Labelling images that were created by an AI tool",
    "Scoring citizens' general behaviour to decide how they're treated"
   ],
   "a": 3,
   "term": "Prohibited practices (Article 5)",
   "def": "AI practices banned outright under the EU AI Act, such as social scoring, manipulation causing significant harm and untargeted facial scraping.",
   "sec": 0,
   "why": "Social scoring is prohibited. CV screening and life-insurance pricing are high-risk uses; labelling AI images is a transparency duty.",
   "twin": "m06-1a",
   "ds": {
    "review": "2026-12-04",
    "src": "Regulation (EU) 2024/1689 as amended by Regulation (EU) 2026/1744; European Commission, Navigating the AI Act FAQ"
   }
  },
  {
   "id": "m06-1c",
   "lv": 1,
   "bok": "II.C",
   "q": "Under the EU AI Act, what is a deployer?",
   "opts": [
    "The company that develops an AI system and places it on the market under its own name",
    "A body designated by a Member State to assess the conformity of high-risk systems",
    "Any individual who is affected by a decision that an AI system helped to make",
    "A person or organisation using an AI system under its authority in a professional context"
   ],
   "a": 3,
   "term": "Deployer",
   "def": "Under the EU AI Act, a natural or legal person using an AI system under its authority, other than for personal non-professional activity.",
   "sec": 2,
   "why": "A company using DocAssist is a deployer. The developer that markets it is the provider; a notified body assesses conformity; affected persons are a separate category."
  },
  {
   "id": "m06-1d",
   "lv": 1,
   "bok": "II.C",
   "q": "Your company buys an AI tool from a vendor and its staff use it at work. In EU AI Act terms, what is your company?",
   "opts": [
    "The provider",
    "The notified body",
    "The deployer",
    "The importer"
   ],
   "a": 2,
   "term": "Deployer",
   "def": "Under the EU AI Act, a natural or legal person using an AI system under its authority, other than for personal non-professional activity.",
   "sec": 2,
   "why": "Using a system under your authority makes you the deployer. The vendor that builds and sells it is the provider.",
   "twin": "m06-1c"
  },
  {
   "id": "m06-1e",
   "lv": 1,
   "bok": "II.C",
   "q": "What is the highest fine tier under the EU AI Act, and what does it apply to?",
   "opts": [
    "Up to EUR 20 million or 4% of worldwide turnover, for any high-risk breach",
    "Up to EUR 15 million or 3% of worldwide turnover, for prohibited practices",
    "Up to EUR 35 million or 7% of worldwide turnover, for prohibited practices",
    "Up to EUR 7.5 million or 1% of worldwide turnover, for any obligation"
   ],
   "a": 2,
   "term": "AI Act penalty tiers",
   "def": "Up to EUR 35m/7% for prohibited practices, EUR 15m/3% for most other obligations, EUR 7.5m/1% for misleading information.",
   "sec": 4,
   "why": "The top tier is for prohibited practices. EUR 20m/4% is the GDPR's top tier, a common mix-up.",
   "ds": {
    "review": "2026-12-04",
    "src": "Regulation (EU) 2024/1689, Articles 99 and 101; European Commission, Navigating the AI Act FAQ"
   }
  },
  {
   "id": "m06-1f",
   "lv": 1,
   "bok": "II.C",
   "q": "When is a general-purpose AI model presumed to have systemic risk under the EU AI Act?",
   "opts": [
    "When it is offered to more than 10,000 business users in the European Union",
    "When it is released under an open-source licence that permits modification",
    "When a deployer uses it in any of the high-risk areas listed in Annex III",
    "When its training used more than 10^25 floating-point operations of compute"
   ],
   "a": 3,
   "term": "GPAI model with systemic risk",
   "def": "A general-purpose AI model with high-impact capabilities, presumed when training compute exceeds 10^25 FLOPs (Article 51).",
   "sec": 2,
   "why": "The presumption is set by training compute (Article 51). The Commission can also designate models; how a deployer uses a model doesn't decide it.",
   "ds": {
    "review": "2026-12-04",
    "src": "Regulation (EU) 2024/1689 as amended by Regulation (EU) 2026/1744; European Commission, Navigating the AI Act FAQ"
   }
  },
  {
   "id": "m06-1g",
   "lv": 1,
   "bok": "II.C",
   "q": "Which of these uses is listed in Annex III of the EU AI Act as high-risk?",
   "opts": [
    "Summarizing customer letters for an internal claims team",
    "Detecting financial fraud in card payment transactions",
    "Translating policy documents into other EU languages",
    "Risk assessment and pricing for natural persons in life and health insurance"
   ],
   "a": 3,
   "term": "Annex III",
   "def": "The EU AI Act's list of high-risk use areas, such as employment, credit scoring and life and health insurance pricing.",
   "sec": 1,
   "why": "Point 5(c) covers life and health insurance risk assessment and pricing. Fraud detection is expressly excluded from the credit-scoring point, and summarizing or translating isn't listed."
  },
  {
   "id": "m06-1h",
   "lv": 1,
   "bok": "II.C",
   "q": "Under current law, as amended by Regulation (EU) 2026/1744, when do the obligations for stand-alone high-risk systems under Annex III apply?",
   "opts": [
    "2 August 2026",
    "2 December 2027",
    "2 August 2027",
    "2 August 2028"
   ],
   "a": 1,
   "term": "Digital Omnibus on AI",
   "def": "Regulation (EU) 2026/1744, in force 27 July 2026, which amended the AI Act and moved the high-risk application dates.",
   "sec": 3,
   "why": "The Omnibus moved Annex III from 2 August 2026 to 2 December 2027. 2 August 2028 is the new date for product-embedded Annex I systems.",
   "ds": {
    "review": "2026-12-04",
    "src": "Regulation (EU) 2026/1744 (OJ 24 Jul 2026; in force 27 Jul 2026); European Commission, Navigating the AI Act FAQ; White & Case and Orrick alerts (Jul 2026)"
   }
  },
  {
   "id": "m06-2a",
   "lv": 2,
   "bok": "II.C",
   "q": "A provider says its system, used in an Annex III area, isn't high-risk because it only performs a preparatory task. When does that argument fail?",
   "opts": [
    "When the system is sold to more than one deployer, because the filter only covers bespoke systems",
    "When a human reviews the output, because human review is one of the conditions of the filter",
    "When the system profiles natural persons, because profiling keeps an Annex III system high-risk",
    "When the provider is based outside the EU, because only EU providers can use the filter"
   ],
   "a": 2,
   "term": "Article 6(3) filter",
   "def": "The rule that an Annex III system isn't high-risk if it doesn't materially influence decisions, unless it profiles natural persons.",
   "sec": 1,
   "why": "Article 6(3) allows narrow, preparatory or pattern-detection uses out, but never a system that profiles people. Human review isn't a condition of the filter."
  },
  {
   "id": "m06-2b",
   "lv": 2,
   "bok": "II.C",
   "q": "A vendor says its tool only \"prepares\" a ranking of customers for a person to check, so it isn't high-risk. What makes that claim weak?",
   "opts": [
    "Any tool used by a person is automatically high-risk under the AI Act",
    "Only tools from EU vendors can claim they aren't high-risk",
    "Ranking customers on their personal traits is profiling, and profiling stays high-risk",
    "The claim is fine; preparing work for a person is never high-risk"
   ],
   "a": 2,
   "term": "Article 6(3) filter",
   "def": "The rule that an Annex III system isn't high-risk if it doesn't materially influence decisions, unless it profiles natural persons.",
   "sec": 1,
   "why": "Preparatory tasks can fall outside high-risk, but profiling people keeps the system in.",
   "twin": "m06-2a"
  },
  {
   "id": "m06-2c",
   "lv": 2,
   "bok": "II.C",
   "q": "An AIGP practice question says Annex III high-risk obligations apply from 2 August 2026. Why might that differ from current law?",
   "opts": [
    "The question confuses Annex III with the GPAI obligations, which have applied from 2 August 2026",
    "The date was moved earlier by the Omnibus, so Annex III obligations now apply from February 2025",
    "The Body of Knowledge predates the Digital Omnibus on AI, which moved that date to 2 December 2027",
    "Practice questions use the date the AI Act entered into force rather than the date it applies"
   ],
   "a": 2,
   "term": "Exam vs current law",
   "def": "AIGP BoK v2.1 predates Regulation (EU) 2026/1744, so the exam may expect the original AI Act dates.",
   "sec": 3,
   "why": "The original Act set 2 August 2026 for Annex III; the Omnibus, in force 27 July 2026, moved it to 2 December 2027. GPAI duties applied from 2 August 2025.",
   "ds": {
    "review": "2026-12-04",
    "src": "Regulation (EU) 2026/1744 (OJ 24 Jul 2026; in force 27 Jul 2026); European Commission, Navigating the AI Act FAQ; White & Case and Orrick alerts (Jul 2026)"
   }
  },
  {
   "id": "m06-2d",
   "lv": 2,
   "bok": "II.C",
   "q": "A company buys a vendor's document summarizer and then configures it to recommend credit limits for consumers under its own brand. Why does this matter under Article 25?",
   "opts": [
    "Rebranding a vendor's system is prohibited under Article 5, so the configuration must be removed",
    "Changing the intended purpose so the system becomes high-risk can make the company a provider",
    "The vendor becomes the deployer once the customer changes the system's purpose or its name",
    "Article 25 only applies to GPAI models, so the change has no effect on the company's role"
   ],
   "a": 1,
   "term": "Deployer becoming provider (Article 25)",
   "def": "A deployer takes on provider duties if it brands, substantially modifies or repurposes a system so that it becomes high-risk.",
   "sec": 2,
   "why": "Adding a credit use turns a non-high-risk tool into an Annex III 5(b) system, and the company that did it takes on provider duties."
  },
  {
   "id": "m06-2e",
   "lv": 2,
   "bok": "II.C",
   "q": "For a high-risk AI system, which duty falls on the deployer rather than the provider?",
   "opts": [
    "Carrying out the conformity assessment and affixing the CE marking before release",
    "Establishing the quality management system and the technical documentation",
    "Assigning human oversight to competent people and keeping the logs it controls for at least six months",
    "Designing the system so that it can be effectively overseen by natural persons"
   ],
   "a": 2,
   "term": "Deployer duties (Article 26)",
   "def": "Use per instructions, assign competent human oversight, ensure relevant input data, monitor, keep logs at least six months, inform workers and affected persons.",
   "sec": 2,
   "why": "The provider designs for oversight and does conformity assessment; the deployer actually assigns the people and keeps the logs.",
   "c": [
    "C8"
   ]
  },
  {
   "id": "m06-2f",
   "lv": 2,
   "bok": "II.C",
   "q": "Which job is the company's, not the vendor's, when it uses a high-risk AI tool?",
   "opts": [
    "Picking trained staff to oversee it and keeping its usage logs",
    "Getting the tool its CE marking before it goes on sale",
    "Writing the tool's technical documentation",
    "Building oversight features into the tool's design"
   ],
   "a": 0,
   "term": "Deployer duties (Article 26)",
   "def": "Use per instructions, assign competent human oversight, ensure relevant input data, monitor, keep logs at least six months, inform workers and affected persons.",
   "sec": 2,
   "why": "The vendor builds and certifies; the company using it staffs the oversight and keeps the logs.",
   "twin": "m06-2e"
  },
  {
   "id": "m06-2g",
   "lv": 2,
   "bok": "II.C",
   "q": "DocAssist's vendor builds on a third-party general-purpose LLM. What does the AI Act require of that LLM's provider that helps the vendor?",
   "opts": [
    "A conformity assessment and CE marking for every application that is built on top of the model",
    "A fundamental rights impact assessment for each deployer that uses an application built on it",
    "Registration of every downstream application in the EU database before it reaches customers",
    "Information and documentation that let downstream providers understand the model and meet their own duties"
   ],
   "a": 3,
   "term": "GPAI provider duties (Article 53)",
   "def": "Technical documentation, information for downstream providers, a copyright policy and a public summary of training content.",
   "sec": 2,
   "why": "Article 53 makes GPAI providers pass information down the chain. The conformity assessment and FRIA belong to high-risk providers and deployers.",
   "ds": {
    "review": "2026-12-04",
    "src": "Regulation (EU) 2024/1689 as amended by Regulation (EU) 2026/1744; European Commission, Navigating the AI Act FAQ"
   }
  },
  {
   "id": "m06-2h",
   "lv": 2,
   "bok": "II.C",
   "q": "Why would an insurer deploying an Annex III 5(c) system need a fundamental rights impact assessment when many private deployers don't?",
   "opts": [
    "Article 27 expressly requires it from deployers of credit-scoring and life and health insurance systems",
    "Every deployer of any high-risk system must complete one, whatever sector it operates in",
    "Insurers count as public bodies under the AI Act, so all public-body duties apply to them",
    "The GDPR requires it in place of a DPIA whenever an AI system processes health data"
   ],
   "a": 0,
   "term": "Fundamental rights impact assessment (Article 27)",
   "def": "A pre-use assessment required from public bodies, private providers of public services, and deployers of Annex III 5(b) and 5(c) systems.",
   "sec": 2,
   "why": "Article 27 names public bodies, private bodies providing public services, and deployers of 5(b) and 5(c) systems. It complements, and doesn't replace, a GDPR DPIA.",
   "c": [
    "C8"
   ],
   "ds": {
    "review": "2026-12-04",
    "src": "Regulation (EU) 2024/1689 as amended by Regulation (EU) 2026/1744; European Commission, Navigating the AI Act FAQ"
   }
  },
  {
   "id": "m06-3a",
   "lv": 3,
   "bok": "II.C",
   "q": "The EU pilot adds a DocAssist flag that recommends premium reviews for health-policy customers based on conditions in their documents. The vendor says nothing applies until 2027. What is the best analysis?",
   "opts": [
    "Classify first: the flag is Annex III 5(c) and profiles people, so it is high-risk from 2 December 2027 under current law",
    "Rely on the date first: no AI Act obligation applies until 2027, so the pilot can launch the flag now unchanged",
    "Treat the whole product as high-risk from 2 August 2026, since one high-risk feature makes every function high-risk",
    "Treat the flag as minimal risk, because an underwriter accepts or dismisses each flag before any action is taken"
   ],
   "a": 0,
   "term": "Classify before you date",
   "def": "Decide whether each function is prohibited, Annex I or Annex III (and whether Article 6(3) applies) before choosing the application date.",
   "sec": 1,
   "why": "The classification decides which date matters. Human review doesn't remove the flag from Annex III, and the summaries aren't high-risk just because the flag is.",
   "c": [
    "C8"
   ],
   "ds": {
    "review": "2026-12-04",
    "src": "Regulation (EU) 2026/1744 (OJ 24 Jul 2026; in force 27 Jul 2026); European Commission, Navigating the AI Act FAQ; White & Case and Orrick alerts (Jul 2026)"
   }
  },
  {
   "id": "m06-3b",
   "lv": 3,
   "bok": "II.C",
   "q": "A tool for EU customers adds a feature that suggests raising health insurance prices based on people's medical history. What should you settle first?",
   "opts": [
    "Which deadline applies, and then plan the launch around that date",
    "Whether the vendor is based in the EU, since only EU vendors are covered",
    "Whether that feature is a high-risk use, and only then which deadline applies",
    "Whether customers like the feature, since that decides the risk tier"
   ],
   "a": 2,
   "term": "Classify before you date",
   "def": "Decide whether each function is prohibited, Annex I or Annex III (and whether Article 6(3) applies) before choosing the application date.",
   "sec": 1,
   "why": "Health-insurance pricing is an Annex III use. Settle the classification, then find the date that applies to it.",
   "c": [
    "C8"
   ],
   "twin": "m06-3a",
   "ds": {
    "review": "2026-12-04",
    "src": "Regulation (EU) 2026/1744 (OJ 24 Jul 2026; in force 27 Jul 2026); European Commission, Navigating the AI Act FAQ; White & Case and Orrick alerts (Jul 2026)"
   }
  },
  {
   "id": "m06-3c",
   "lv": 3,
   "bok": "II.C",
   "q": "A vendor tells the EU team: \"The AI Act was postponed, so there's nothing for you to do yet.\" What is the best response?",
   "opts": [
    "Agree, because the Digital Omnibus postponed the whole AI Act, including prohibitions, until December 2027",
    "Agree for now, but ask the vendor to send a reminder before the AI Act takes effect for its product",
    "Disagree, because the Digital Omnibus brought every high-risk obligation forward to apply from 2025",
    "Only high-risk duties moved; prohibitions and AI literacy already apply, transparency from August 2026, and GDPR throughout"
   ],
   "a": 3,
   "term": "Scope of the deferral",
   "def": "The Omnibus deferred high-risk requirements only; prohibitions, AI literacy, GPAI duties and transparency kept their dates.",
   "sec": 3,
   "why": "The deferral is narrow. Several obligations already apply, and GDPR has applied to personal data all along.",
   "ds": {
    "review": "2026-12-04",
    "src": "Regulation (EU) 2026/1744 (OJ 24 Jul 2026; in force 27 Jul 2026); European Commission, Navigating the AI Act FAQ; White & Case and Orrick alerts (Jul 2026)"
   }
  },
  {
   "id": "m06-3d",
   "lv": 3,
   "bok": "II.C",
   "q": "A US company with no EU office uses DocAssist to recommend outcomes for customers who live in the EU. Its counsel says the AI Act can't apply to a non-EU company. What is the best response?",
   "opts": [
    "Counsel is right: the Act applies only to organisations established or registered in the EU",
    "The Act reaches non-EU providers and deployers where the system's output is used in the EU",
    "The Act applies only if the vendor is EU-based, whatever the company using it does",
    "The Act applies only to GPAI providers outside the EU, not to deployers of systems"
   ],
   "a": 1,
   "term": "Territorial scope (Article 2)",
   "def": "The AI Act reaches providers placing systems on the EU market and providers and deployers abroad whose system output is used in the EU.",
   "sec": 0,
   "why": "Article 2 has extraterritorial reach, much like the GDPR. Output used in the EU brings non-EU deployers in."
  },
  {
   "id": "m06-3e",
   "lv": 3,
   "bok": "II.C",
   "q": "The HR team in New York City wants to use an AI tool to screen job applicants. Under Local Law 144, what must happen before use?",
   "opts": [
    "Registration of the tool with the EU database, and a conformity assessment by a notified body",
    "A fundamental rights impact assessment filed with the state attorney general before each hiring round",
    "Approval of the tool by the federal equal employment agency, renewed every two years",
    "An independent bias audit within the past year, a published summary of it, and notice to candidates"
   ],
   "a": 3,
   "term": "NYC Local Law 144",
   "def": "New York City rule requiring a bias audit, a public summary and candidate notice before using an automated employment decision tool.",
   "sec": 5,
   "why": "Local Law 144 requires a recent independent bias audit, a published summary and notice to candidates. The other options borrow from EU or invented processes.",
   "ds": {
    "review": "2026-12-04",
    "src": "NYC Local Law 144 of 2021 and DCWP rules (enforced from 5 Jul 2023); California Privacy Protection Agency announcement, 23 Sep 2025"
   }
  },
  {
   "id": "m06-3f",
   "lv": 3,
   "bok": "II.C",
   "q": "A New York City team wants an AI tool to help pick which job applicants to interview. What does the city's rule require first?",
   "opts": [
    "A recent independent check of the tool for bias, made public, plus telling applicants",
    "A licence from the city for each recruiter who will use the tool",
    "Proof that the tool was built by a company based in New York",
    "Nothing, as long as a recruiter makes the final hiring decision"
   ],
   "a": 0,
   "term": "NYC Local Law 144",
   "def": "New York City rule requiring a bias audit, a public summary and candidate notice before using an automated employment decision tool.",
   "sec": 5,
   "why": "The rule centres on a bias audit, its public summary and notice to candidates.",
   "twin": "m06-3e",
   "ds": {
    "review": "2026-12-04",
    "src": "NYC Local Law 144 of 2021 and DCWP rules (enforced from 5 Jul 2023); California Privacy Protection Agency announcement, 23 Sep 2025"
   }
  },
  {
   "id": "m06-3g",
   "lv": 3,
   "bok": "II.C",
   "q": "A US business unit plans to use DocAssist to help decide hardship outcomes for Colorado consumers in 2027. Which statement best reflects Colorado law as of December 2026?",
   "opts": [
    "The original Colorado AI Act (SB 24-205) applies unchanged, with full impact assessments required from June 2026",
    "SB 26-189 replaced the Colorado AI Act with notice and adverse-outcome duties, scheduled from 1 January 2027, subject to litigation",
    "Colorado has no AI-related law, so only federal fair lending and consumer protection laws would apply",
    "Colorado adopted the EU AI Act's risk tiers, so the Annex III timetable applies to Colorado consumers"
   ],
   "a": 1,
   "term": "Colorado SB 26-189",
   "def": "The 2026 Colorado law that repealed SB 24-205 and regulates automated decision-making technology in consequential decisions.",
   "sec": 5,
   "why": "SB 26-189 (signed May 2026) repealed and replaced SB 24-205 with narrower transparency duties. Its start date is scheduled but contested, so recheck before relying on it.",
   "ds": {
    "review": "2026-12-04",
    "src": "Colorado SB 26-189 (signed 14 May 2026, repealing SB 24-205); Davis Wright Tremaine, May 2026"
   }
  },
  {
   "id": "m06-3h",
   "lv": 3,
   "bok": "II.C",
   "q": "Leadership asks for \"the EU AI Act deadline\" for DocAssist so it can be added to the risk calendar. What is the best answer?",
   "opts": [
    "2 August 2026, because that is the AI Act's general date of application for every system",
    "2 August 2028, because that is the latest date in the AI Act and covers every obligation",
    "There is no deadline, because the Digital Omnibus withdrew the high-risk rules for vendor tools",
    "There isn't one date: it depends on each function's classification, and the dates under current law need a review date"
   ],
   "a": 3,
   "term": "Classify before you date",
   "def": "Decide whether each function is prohibited, Annex I or Annex III (and whether Article 6(3) applies) before choosing the application date.",
   "sec": 3,
   "why": "Different classifications carry different dates, and the dates have already moved once. Give the classification, the date under current law and its review date.",
   "ds": {
    "review": "2026-12-04",
    "src": "Regulation (EU) 2026/1744 (OJ 24 Jul 2026; in force 27 Jul 2026); European Commission, Navigating the AI Act FAQ; White & Case and Orrick alerts (Jul 2026)"
   }
  }
 ],
 "buildTitle": "Artifacts 2 and 3: regulatory risks and references",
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
   "minRows": 2,
   "title": "Regulatory risks for DocAssist",
   "intro": "Add at least two regulatory risks from AI-specific law: one from the EU AI Act (from the scene) and one from a US state or sector rule. Classify first, then record the date that applies under current law with its review date.",
   "guide": {
    "category": "Regulatory: name the law and the provision, for example \"EU AI Act, Annex III 5(c).\" Leadership cares because each law brings its own regulator, deadline and penalty tier.",
    "layer": "The assessment layer (1 to 4) where the obligation attaches. A high-risk use is usually layer 1 (decisions influenced); GPAI documentation duties sit in layer 2. This shows where the control belongs.",
    "description": "The function, its classification and the company's role (provider or deployer), plus the date that applies under current law and its review date. A date without a classification misleads.",
    "impact": "The consequence of non-compliance: penalty tier, corrective orders or withdrawal of the system, and losing the business benefit. This is what leadership weighs."
   },
   "prompt": {
    "category": "Which AI-specific law and provision creates this risk for DocAssist?",
    "layer": "Is the obligation triggered by what DocAssist decides (layer 1), the model behind it (layer 2), the data it uses (layer 3) or its connections (layer 4)?",
    "description": "Which DocAssist function is affected, how is it classified, is the company provider or deployer, and which date applies under current law (with review date)?",
    "impact": "If the company is out of compliance on that date, what could an authority do, and what would the business lose?"
   },
   "example": "Regulatory · Layer 1 · EU pilot premium-review flag for health-policy customers: Annex III 5(c), profiles people so Article 6(3) can't apply; vendor is provider, company deployer; applies from 2 December 2027 (Regulation (EU) 2026/1744; reviewed 4 Dec 2026) · Fines up to EUR 15m or 3% for deployer breaches, an order to stop using the flag, and underwriting time savings lost."
  },
  {
   "art": "a3",
   "rows": true,
   "cols": [
    "principle",
    "risk",
    "control",
    "reference"
   ],
   "minRows": 2,
   "title": "Regulatory references in the control framework",
   "intro": "Add at least two controls that meet a regulatory requirement, each with a precise legal reference. These sit beside the principle-and-owner rows from M3; M7 adds standards references.",
   "guide": {
    "principle": "The governance principle the control serves, such as accountability, transparency or human oversight. It links the legal duty to the company's own principles.",
    "risk": "The regulatory risk the control addresses, ideally a row you added to Artifact 2. Leadership wants each control tied to a reason.",
    "control": "What the company will do, stated so someone could test it: who does what, when. Vague controls can't be evidenced.",
    "reference": "The exact legal source: law, article and point (for example \"EU AI Act Art. 26(2)\" or \"NYC Local Law 144\"). Precise references let audit and legal check the mapping."
   },
   "prompt": {
    "principle": "Which governance principle does this control put into practice for DocAssist?",
    "risk": "Which regulatory risk from your Artifact 2 rows does it address?",
    "control": "What exactly will the company do, who does it, and when (for example, before the premium flag is switched on)?",
    "reference": "Which article or rule requires it, and is the date you rely on current law with a review date?"
   },
   "example": "Human oversight · Premium flag used without competent oversight · Underwriting lead assigns trained underwriters to review every flag and records overrides; logs kept 6 months · EU AI Act Art. 26(2) and 26(6), as amended by Regulation (EU) 2026/1744."
  }
 ],
 "criteria": [
  "Each regulatory risk states the function's classification before any date.",
  "Every date relied on is the current-law date and carries a review date.",
  "The company's role (provider or deployer) is stated for the EU AI Act risk.",
  "At least one US state or sector rule is considered, with its status noted as date-sensitive.",
  "Each control has a testable action and a precise legal reference (law and article or rule)."
 ],
 "explainPrompt": "Explain to Elena why \"when do the high-risk rules apply?\" is the second question, not the first.",
 "terms": [
  {
   "t": "Provider",
   "d": "Develops an AI system or GPAI model, or has it developed, and places it on the market under its own name."
  },
  {
   "t": "Deployer",
   "d": "Uses an AI system under its authority in a professional context."
  },
  {
   "t": "High-risk AI system",
   "d": "A product safety component under Annex I or a use listed in Annex III, subject to strict requirements."
  },
  {
   "t": "Annex III",
   "d": "The AI Act's list of high-risk use areas, such as employment, credit scoring and life and health insurance pricing."
  },
  {
   "t": "Article 6(3) filter",
   "d": "An Annex III system isn't high-risk if it doesn't materially influence decisions, unless it profiles people."
  },
  {
   "t": "GPAI model",
   "d": "A general-purpose AI model; systemic risk is presumed above 10^25 FLOPs of training compute."
  },
  {
   "t": "Fundamental rights impact assessment",
   "d": "Article 27 assessment required before first use by public bodies and deployers of credit and life or health insurance systems."
  },
  {
   "t": "Digital Omnibus on AI",
   "d": "Regulation (EU) 2026/1744, in force 27 July 2026; moved Annex III to 2 Dec 2027 and Annex I to 2 Aug 2028."
  },
  {
   "t": "AI Act penalty tiers",
   "d": "EUR 35m/7% prohibited practices; EUR 15m/3% other obligations; EUR 7.5m/1% misleading information."
  }
 ],
 "refs": [
  {
   "t": "European Commission: Navigating the AI Act (FAQ)",
   "u": "https://digital-strategy.ec.europa.eu/en/faqs/navigating-ai-act",
   "note": "timeline, risk tiers and penalties"
  },
  {
   "t": "Regulation (EU) 2026/1744, Digital Omnibus on AI",
   "u": "https://eur-lex.europa.eu/eli/reg/2026/1744/oj",
   "note": "Official Journal, 24 July 2026; amended application dates"
  },
  {
   "t": "Regulation (EU) 2024/1689, the AI Act",
   "u": "https://eur-lex.europa.eu/eli/reg/2024/1689/oj",
   "note": "Articles 5, 6, 25 to 27, 50, 53, 99 and Annex III"
  }
 ]
};
