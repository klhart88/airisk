/* M05 content. Generated from tools/src/m05.py by tools/gen_unit.py; edit the source, not this file. */
window.UNIT_CONTENT["m05"] = {
 "focus": "How intellectual property, nondiscrimination, consumer protection and product liability law already apply to AI outputs and decisions, without any AI-specific law.",
 "verified": "Legal points reviewed 4 Dec 2026 against Directive (EU) 2024/2853, the US Copyright Office's Part 2 report (Jan 2025), Thaler v. Perlmutter (D.C. Cir. 2025), Regulation B and the FTC Act. Awareness and exam preparation only, not legal advice.",
 "objectives": [
  "Explain how each body of law can apply to AI outputs or decisions.",
  "Recognize a nondiscrimination risk in an AI-assisted recommendation.",
  "Identify contract and disclosure points that limit legal exposure."
 ],
 "primer": [
  {
   "h": "No AI exemption: existing law already applies",
   "body": "\n<p><b>The situation.</b> A business owner says, \"There's no AI law in our state, so legal won't need to look at this.\" The tool recommends what to offer customers, writes text that goes out under the company's name, and was bought from a vendor. Four existing bodies of law already reach every one of those facts.</p>\n<ul>\n<li><b>Intellectual property</b>: who owns what the AI produces, whether it copies someone else's work, and whether company secrets stay secret once they are typed into it.</li>\n<li><b>Nondiscrimination</b>: whether the outcomes treat people differently, directly or through a proxy, in lending, insurance, housing, employment or services.</li>\n<li><b>Consumer protection</b>: whether what the company says about its AI, and what the AI tells customers, is truthful and fair.</li>\n<li><b>Product liability and negligence</b>: who pays when a defective product, including software, causes harm.</li>\n</ul>\n<p>US enforcement agencies said this plainly in their April 2023 joint statement on automated systems: existing legal authorities apply to automated systems, so pointing at the algorithm is not a defence. Federal enforcement priorities have shifted since 2025, but the statutes themselves, state laws and private lawsuits are unchanged. The EU says the same through its general laws, which sit alongside the AI Act rather than being replaced by it.</p>\n<p><b>Why this matters for approval.</b> Buying a tool does not transfer the company's legal duties to the vendor. The company that uses DocAssist's recommendation to decide what a customer is offered is the one the customer, the regulator or the court will look at first. A contract can move some of the cost back to the vendor afterwards (Section 6 of this primer); it cannot move the duty.</p>\n<p class=\"callout\">AIGP Body of Knowledge II.B asks you to know how these existing laws apply to AI. For an assessor, the practical test is: for each output, which law would a complaining customer reach for?</p>"
  },
  {
   "h": "Intellectual property: inputs, outputs and secrets",
   "body": "\n<p><b>The situation.</b> The marketing team wants to publish customer guides that DocAssist drafted, and asks whether the company owns them. Meanwhile an underwriter pastes a confidential pricing memo into a public chatbot to get a summary.</p>\n<p>IP risk sits in three places:</p>\n<ol>\n<li><b>Training data.</b> Models are trained on large bodies of text and images, much of it copyrighted. Whether that training is lawful is being fought in courts in several countries. In the EU, text and data mining is allowed unless the rightsholder has opted out (Copyright in the Digital Single Market Directive, Article 4), and the AI Act requires general-purpose model providers to have a copyright policy that respects those opt-outs. For a deployer, the practical questions are: does the vendor warrant its right to use the model, and will it defend you if that is challenged?</li>\n<li><b>Outputs.</b> In the US, copyright protects human authorship. The US Copyright Office's January 2025 report on copyrightability concluded that prompts alone do not make the user the author; protection reaches only the human contribution, such as selection, arrangement or substantial editing. The D.C. Circuit confirmed the human-authorship requirement in <i>Thaler v. Perlmutter</i> (March 2025). Separately, an output can reproduce someone else's protected work, and publishing it can infringe.</li>\n<li><b>Trade secrets and confidential information.</b> A trade secret stays protected only while reasonable steps keep it secret. Entering it into an AI service whose terms let the provider keep or reuse inputs can weaken that protection and breach confidentiality duties owed to clients.</li>\n</ol>\n<p>NIST AI RMF 1.0 builds this into its third-party category: GOVERN 6.1 calls for policies covering risks of infringing a third party's intellectual property or other rights.</p>\n<p><b>Assessor questions:</b> what rights does the vendor claim in our inputs and outputs; is there an IP indemnity, and what does it exclude; and are outputs reviewed before publication?</p>"
  },
  {
   "h": "Nondiscrimination: proxies and disparate impact",
   "body": "\n<p><b>The situation.</b> An analyst notices DocAssist recommends the generous hardship plan far more often for customers in some postcodes than in others, for letters that read much the same. The vendor says, \"We never use race or any protected characteristic.\"</p>\n<p>That answer misses how discrimination law works. There are two main theories:</p>\n<ul>\n<li><b>Disparate treatment</b>: treating people differently <i>because of</i> a protected characteristic. Leaving the characteristic out of the model's inputs is a defence against this, but only this.</li>\n<li><b>Disparate impact</b>: a neutral-looking practice that falls more heavily on a protected group and isn't justified by a legitimate need, or where a less discriminatory alternative would serve that need. In US employment law this is written into Title VII (Section 703(k)); it is also applied under fair lending and fair housing law.</li>\n</ul>\n<p><b>Proxies.</b> A model doesn't need a protected characteristic to discriminate. Postcode, first language, school, device type or shopping patterns can stand in for race, national origin, age or disability. Postcode-based decisions are the classic case: redlining was done with maps, not with a race field. A model trained on past decisions can also learn and repeat the bias in those decisions.</p>\n<p><b>Where it applies.</b> In the US: the Equal Credit Opportunity Act for credit, the Fair Housing Act, Title VII for employment, state insurance laws against unfair discrimination, and state civil rights laws; New York City's Local Law 144 adds bias audits for automated hiring tools. In the EU and UK, equality law bans indirect discrimination on the same logic. A 2025 US executive order told federal agencies to deprioritise disparate-impact enforcement; it did not change the statutes, state enforcement or private claims.</p>\n<p><b>What a human reviewer does and doesn't fix.</b> Review helps only if reviewers can see why a recommendation was made and actually override it. If they accept 95% of recommendations, the pattern passes straight through.</p>\n<p class=\"callout\">Test outcomes, not just inputs: compare results across groups (or reasonable proxies for them), ask why each influential feature is needed, and look for a less discriminatory alternative.</p>"
  },
  {
   "h": "Consumer protection: deception, unfairness and AI claims",
   "body": "\n<p><b>The situation.</b> Marketing wants the website to say \"Our AI guarantees fair, unbiased decisions.\" A customer whose payment pause was declined asks why, and the team's draft reply says \"our automated system determined you were not eligible.\"</p>\n<p>Consumer protection law reaches AI in three ways:</p>\n<ol>\n<li><b>Claims about the AI.</b> Section 5 of the US FTC Act bans unfair or deceptive acts or practices, and the EU Unfair Commercial Practices Directive does the same. Saying a product uses AI when it doesn't, or overstating what it does (\"guarantees unbiased decisions\"), is a deceptive claim unless it can be substantiated. The FTC's 2024 \"Operation AI Comply\" sweep targeted exactly this, and the SEC settled charges with two investment advisers in March 2024 for misleading statements about their use of AI (\"AI washing\").</li>\n<li><b>Unfair practices.</b> A practice is unfair under the FTC Act if it causes substantial injury that consumers can't reasonably avoid and that isn't outweighed by benefits. Deploying an AI tool without reasonable testing, or one that quietly steers customers into worse options, can meet that test.</li>\n<li><b>Explaining decisions.</b> Some laws require reasons. Under the Equal Credit Opportunity Act and Regulation B (12 CFR 1002.9), a creditor taking adverse action must give the specific principal reasons; \"the model decided\" is not a reason. The Fair Credit Reporting Act adds notice duties when consumer report data is used.</li>\n</ol>\n<p><b>The vendor's claims become your claims.</b> If a vendor says its AI is \"proprietary\" or \"bias-tested\" and the company repeats that to customers or regulators, the company owns the statement. Ask for the evidence before repeating it.</p>\n<p><b>Disclosure.</b> Telling customers when AI is involved, in plain words, lowers deception risk. Several US states require it in specific settings (for example, Utah for generative AI in regulated occupations), and the EU AI Act adds its own transparency duties (M6).</p>"
  },
  {
   "h": "Product liability: who pays when AI causes harm",
   "body": "\n<p><b>The situation.</b> DocAssist misreads a medical letter, recommends closing a claim, the employee accepts, and the customer suffers a loss. The customer's lawyer asks who is responsible: the employee, the company, the vendor or the model provider.</p>\n<p><b>In the EU</b>, the revised Product Liability Directive, Directive (EU) 2024/2853, settles one big question: software, including AI systems, is a \"product.\" Its main points for AI:</p>\n<ul>\n<li>Strict (no-fault) liability for harm caused by a defective product: death, personal injury, damage to property, and destruction or corruption of data not used for professional purposes.</li>\n<li>A product can be defective because of updates, or the lack of them, and because of what it learns after release, while the manufacturer still controls it.</li>\n<li>Courts can order defendants to disclose evidence, and defect or causation can be presumed where technical complexity makes proof excessively difficult.</li>\n<li>Member States had to transpose it by 9 December 2026; it applies to products placed on the market or put into service after that date.</li>\n</ul>\n<p>The separate AI Liability Directive the Commission proposed in 2022 was withdrawn in 2025, so fault-based AI claims stay under national law.</p>\n<p><b>In the US</b>, whether software is a \"product\" for strict liability is still unsettled and varies by state. Claims usually run through negligence (was reasonable care taken in designing, testing and deploying it?), breach of warranty, and consumer protection. Courts are starting to let product-liability claims against AI applications proceed; a 2025 federal ruling declined to dismiss such claims against a chatbot app.</p>\n<p><b>For a deployer</b>, the customer's claim usually comes to the company first. Whether the company can recover from the vendor depends on the contract and on the evidence: testing records, review logs, and proof the tool was used as intended.</p>\n<p class=\"callout\">Using a tool outside its intended purpose shifts responsibility toward the company that did it. Record intended use, and keep records showing the tool was used within it.</p>"
  },
  {
   "h": "Contract and disclosure points that limit exposure",
   "body": "\n<p><b>The situation.</b> Procurement sends you DocAssist's draft contract with a note: \"Standard terms, all fine?\" Most AI legal exposure is either reduced or locked in at this point.</p>\n<p><b>Contract points to look for</b>:</p>\n<ul>\n<li><b>IP indemnity</b>: does the vendor defend the company against claims that the model or its outputs infringe? Check exclusions (modified outputs, combined use, ignored filters) and whether the cap is too low to matter.</li>\n<li><b>Warranties</b>: the vendor has the rights to the model and data it uses; the product was tested for accuracy and for disparate outcomes; it complies with applicable law.</li>\n<li><b>Model and provider disclosure, and change notification</b>: which model, from which provider, with notice before it changes.</li>\n<li><b>Data terms</b>: no training on company inputs or outputs without consent; retention limits; confidentiality that survives termination.</li>\n<li><b>Evidence and cooperation</b>: bias and accuracy test results on request, audit rights, explanations sufficient to give customers reasons, and help with regulatory inquiries.</li>\n<li><b>Liability</b>: caps and carve-outs that match the real exposure (data breach, IP and discrimination claims are often carved out of the cap).</li>\n</ul>\n<p><b>Disclosure points on the company's side</b>:</p>\n<ul>\n<li>Plain-language notice to customers that AI assists with their case, where required or expected.</li>\n<li>Specific reasons for adverse decisions, not \"the system decided.\"</li>\n<li>Marketing and regulatory statements about the AI reviewed against evidence before release.</li>\n<li>Records of human review and overrides, which are also the company's best evidence if a claim arrives.</li>\n</ul>\n<p class=\"callout\">A contract allocates loss between the company and the vendor. It does not remove the company's duties to its customers or regulators, so pair every contract term with an internal control.</p>\n<p>Each of these risks goes into Artifact 2 with its layer: discrimination usually sits in layer 1 (decisions influenced), IP and confidentiality in layers 2 and 3 (model and data).</p>"
  }
 ],
 "scene": {
  "title": "Same letter, different postcode",
  "product": "DocAssist",
  "idle": "DocAssist · hardship recommendations by region",
  "intro": "DocAssist has been in pilot for two months. A customer-outcomes analyst has been comparing its hardship recommendations across regions and asks you to join a call with the vendor.",
  "cast": [
   {
    "id": "priya",
    "name": "Priya",
    "role": "Customer outcomes analyst",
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
    "who": "priya",
    "say": "I matched letters that ask for the same thing, a payment pause after illness or job loss. DocAssist's recommendation changes with the customer's postcode.",
    "note": [
     "rows:a2"
    ],
    "action": {
     "aid": "analysis",
     "label": "Show the outcome analysis",
     "note": true,
     "a": "Pilot, 2 months, 1,840 hardship letters. Recommended generous plan B: 68% in postcode group North, 37% in postcode group East. Letter content matched on request type and stated hardship. Reviewer acceptance of DocAssist recommendations: 96%."
    }
   },
   {
    "who": "raj",
    "say": "DocAssist never sees race, religion or anything protected. Postcode is just one input; it helps match regional hardship programs."
   },
   {
    "cap": "Priya opens one recommendation and asks DocAssist to explain it.",
    "action": {
     "aid": "why",
     "label": "Ask DocAssist why",
     "q": "Why was plan C, not plan B, recommended for letter 4471?",
     "a": "Recommendation based on document content, prior correspondence and customer region factors. Similar historical cases in this region were resolved with plan C."
    }
   },
   {
    "who": "priya",
    "say": "\"Similar historical cases in this region.\" So it learned from what we used to do there."
   },
   {
    "who": "raj",
    "say": "And an employee approves every recommendation, so the decision is always human."
   },
   {
    "who": "you",
    "think": "No protected field, but postcode can stand in for one. Reviewers accept 96%. And the explanation points back to past decisions in that region.",
    "note": [
     "rows:a2"
    ]
   },
   {
    "pause": true,
    "prompt": "What would you ask here?",
    "options": [
     {
      "lv": 1,
      "q": "Is postcode a protected characteristic?",
      "note": "Checks the input against the list of protected characteristics.",
      "outcome": "Your L1 question got an accurate \"no\" that settled nothing. Postcode isn't protected, but it can act as a proxy, and nobody tested outcomes by group, asked why postcode was needed or checked what the contract commits the vendor to.",
      "branch": [
       {
        "who": "raj",
        "say": "No. Postcode isn't on any protected list. We're clean."
       },
       {
        "who": "priya",
        "say": "Then I suppose the gap is just regional variation."
       },
       {
        "cap": "The pilot is extended unchanged. Four months later a complaint arrives.",
        "note": [
         "rows:a2"
        ],
        "action": {
         "aid": "complaint",
         "label": "Show the complaint summary",
         "note": true,
         "a": "Complaint via a consumer advocacy group: customers in postcode group East, which has a majority of residents from minority ethnic groups, were offered less favourable hardship terms for the same circumstances. Request for the company's testing records and reasons for each decision. Records held: none."
        }
       },
       {
        "who": "priya",
        "say": "We had the numbers in month two. We just asked the wrong question about them."
       }
      ]
     },
     {
      "lv": 2,
      "q": "Could postcode be acting as a proxy for a protected group, and have you tested outcomes across groups?",
      "note": "Names the proxy and disparate-impact risk.",
      "outcome": "Your L2 question named the proxy risk and got outcome testing started. But nobody asked whether postcode was needed at all, why reviewers almost never override, or what evidence the contract obliges the vendor to provide, so the fix and the record of it were left open.",
      "branch": [
       {
        "who": "raj",
        "say": "We haven't tested by group. We can run your pilot data against census proxies for the regions."
       },
       {
        "who": "you",
        "say": "Please do. If the gap tracks protected groups, that's a disparate-impact problem even with no protected input."
       },
       {
        "cap": "The test is scheduled. The contract is checked a week later.",
        "note": [
         "rows:a2"
        ],
        "action": {
         "aid": "contract",
         "label": "Show the contract clause",
         "note": true,
         "a": "Section 9.4: Vendor makes no warranty as to the outcomes of recommendations. Customer is solely responsible for decisions made using the Service. No provision for bias testing results, explanations or regulatory cooperation."
        }
       },
       {
        "who": "priya",
        "say": "So if the test shows a problem, the vendor isn't obliged to fix it or help us explain it."
       }
      ]
     },
     {
      "lv": 3,
      "q": "Can we see outcomes by group using reasonable proxies, why postcode is needed and whether results hold without it, how often reviewers override and what they can see, and what the contract commits you to on bias testing, explanations and regulator questions?",
      "note": "Covers outcome testing, a less discriminatory alternative, real human review and the contract.",
      "outcome": "Your L3 question covered the whole legal picture: outcome testing across groups, the business need for postcode and a less discriminatory alternative, whether review is real, and the contract terms that decide who fixes and explains a problem. Each went into Artifact 2 as a legal risk with an owner.",
      "branch": [
       {
        "who": "raj",
        "say": "Postcode is only there to pick regional programs. We could pass the program list in directly and drop postcode from the recommendation model."
       },
       {
        "who": "priya",
        "say": "Reviewers see the recommendation and a one-line reason. No wonder they accept nearly all of them."
       },
       {
        "who": "you",
        "say": "Then three things before the pilot continues: run the group comparison with and without postcode, show reviewers the factors behind each recommendation, and add bias-testing evidence, explanation support and regulatory cooperation to the contract.",
        "note": [
         "rows:a2"
        ]
       },
       {
        "cap": "The pilot pauses the hardship recommendations in two regions while the comparison runs. The vendor agrees to a contract addendum on testing evidence and explanations."
       }
      ]
     }
    ]
   },
   {
    "end": true,
    "takeaway": "Leaving protected characteristics out of a model doesn't remove discrimination risk. Test outcomes across groups, question every proxy, make human review real, and get the vendor's testing and explanation duties into the contract.",
    "terms": [
     "Disparate impact",
     "Proxy variable",
     "Less discriminatory alternative",
     "Specific reasons for adverse action"
    ],
    "sec": 2
   }
  ]
 },
 "keyQs": [
  {
   "lv": 1,
   "who": "owner",
   "when": "A business owner says there's no AI law that applies",
   "q": "Which existing laws apply to these outputs: IP, nondiscrimination, consumer protection, product liability?"
  },
  {
   "lv": 1,
   "who": "vendor",
   "when": "A vendor says the model uses no protected characteristics",
   "q": "Which inputs could act as proxies, such as postcode, language or age-linked data?"
  },
  {
   "lv": 1,
   "who": "owner",
   "when": "Marketing wants to publish AI-drafted content",
   "q": "Who owns these outputs, and has anyone checked them for copied material before publication?"
  },
  {
   "lv": 2,
   "who": "vendor",
   "when": "Recommendations differ between customer groups",
   "q": "Have you tested outcomes across groups, and what is the business need for each influential feature?"
  },
  {
   "lv": 2,
   "who": "owner",
   "when": "A draft reply to a declined customer says \"the system decided\"",
   "q": "What are the specific reasons for this decision, and can the reviewer see them?"
  },
  {
   "lv": 2,
   "who": "vendor",
   "when": "The contract offers an IP indemnity",
   "q": "What does the indemnity exclude, does it cover outputs as well as the model, and what is the cap?"
  },
  {
   "lv": 3,
   "who": "vendor",
   "when": "A disparity shows up in pilot data",
   "q": "Can we compare outcomes with and without the suspect feature, and will you share the test results and fix what they show?"
  },
  {
   "lv": 3,
   "who": "vendor",
   "when": "The contract makes the customer solely responsible for decisions",
   "q": "Will you commit to bias-testing evidence, explanations we can give customers, and cooperation with regulators?"
  },
  {
   "lv": 3,
   "who": "leadership",
   "when": "Leadership asks why legal risk is high when there's no AI law",
   "q": "Existing laws already reach AI decisions; our exposure is discrimination, deceptive claims and liability, and the contract currently leaves all three with us."
  }
 ],
 "quiz": [
  {
   "id": "m05-1a",
   "lv": 1,
   "bok": "II.B",
   "q": "What is disparate impact?",
   "opts": [
    "A neutral-looking practice that falls more heavily on a protected group without adequate justification",
    "Treating a person less favourably because of a protected characteristic such as race or religion",
    "A difference in outcomes between groups that is caused entirely by random error in the model",
    "A model's tendency to give different answers when the same question is worded differently"
   ],
   "a": 0,
   "term": "Disparate impact",
   "def": "A neutral-looking practice that falls more heavily on a protected group and isn't justified, or where a less discriminatory alternative exists.",
   "sec": 2,
   "why": "Disparate impact needs no intent and no protected input. Treating someone worse because of the characteristic itself is disparate treatment, a different theory.",
   "ds": {
    "review": "2026-12-04",
    "src": "Executive Order 14281 (23 Apr 2025); Title VII s.703(k); ECOA / Regulation B 12 CFR 1002.9"
   }
  },
  {
   "id": "m05-1b",
   "lv": 1,
   "bok": "II.B",
   "q": "A rule never mentions race, but in practice it gives one racial group worse results and nobody can show it is needed. What is this called?",
   "opts": [
    "Disparate treatment",
    "Model drift",
    "Disparate impact",
    "Confabulation"
   ],
   "a": 2,
   "term": "Disparate impact",
   "def": "A neutral-looking practice that falls more heavily on a protected group and isn't justified, or where a less discriminatory alternative exists.",
   "sec": 2,
   "why": "A neutral rule with an unjustified uneven effect is disparate impact. Disparate treatment would mean the rule used race on purpose.",
   "twin": "m05-1a"
  },
  {
   "id": "m05-1c",
   "lv": 1,
   "bok": "II.B",
   "q": "In discrimination analysis, what is a proxy variable?",
   "opts": [
    "An input that is not protected itself but correlates closely with a protected characteristic",
    "A synthetic record created to replace real customer data during model testing",
    "A variable the vendor adds so the model's real inputs stay confidential",
    "A backup input the model uses when the main input is missing"
   ],
   "a": 0,
   "term": "Proxy variable",
   "def": "An input that isn't a protected characteristic but stands in for one, such as postcode for race.",
   "sec": 2,
   "why": "Postcode, language or school can stand in for race, national origin or age, so leaving the protected field out doesn't stop discrimination."
  },
  {
   "id": "m05-1d",
   "lv": 1,
   "bok": "II.B",
   "q": "According to the US Copyright Office's 2025 report on copyrightability, what protects text an AI generated from a user's prompt?",
   "opts": [
    "Only the human contribution, such as selection, arrangement or substantial editing",
    "The prompt alone, because writing the prompt makes the user the output's author",
    "The model provider's licence, which assigns copyright in every output to the user",
    "Nothing ever, because any work involving AI is excluded from copyright protection"
   ],
   "a": 0,
   "term": "Human authorship requirement",
   "def": "In the US, copyright protects only human-authored expression; prompts alone don't make the user the author of an AI output.",
   "sec": 1,
   "why": "The Office said prompts alone aren't enough, but human selection, arrangement or editing can be protected. AI involvement doesn't bar protection of the human part.",
   "ds": {
    "review": "2026-12-04",
    "src": "US Copyright Office, Copyright and AI Part 2: Copyrightability (Jan 2025); Thaler v. Perlmutter (D.C. Cir., 18 Mar 2025)"
   }
  },
  {
   "id": "m05-1e",
   "lv": 1,
   "bok": "II.B",
   "q": "What is \"AI washing\"?",
   "opts": [
    "Removing personal data from a training set before a model is trained",
    "Retraining a model to remove bias that was found during testing",
    "Rebranding an AI product after the vendor is acquired by another company",
    "Making misleading claims about how much, or how well, a product uses AI"
   ],
   "a": 3,
   "term": "AI washing",
   "def": "Misleading claims about a product's use or capabilities of AI; treated as deceptive under consumer protection and securities law.",
   "sec": 3,
   "why": "Overstated AI claims are deceptive claims. Regulators have acted against them under the FTC Act and securities law."
  },
  {
   "id": "m05-1f",
   "lv": 1,
   "bok": "II.B",
   "q": "A company advertises that its tool is \"powered by advanced AI,\" but it really runs simple fixed rules. Which kind of law is most directly at risk?",
   "opts": [
    "Copyright law on ownership of outputs",
    "Product liability law on defective goods",
    "Consumer protection law against deceptive claims",
    "Employment law on hiring decisions"
   ],
   "a": 2,
   "term": "AI washing",
   "def": "Misleading claims about a product's use or capabilities of AI; treated as deceptive under consumer protection and securities law.",
   "sec": 3,
   "why": "A false statement about what a product does is a deception issue. The other laws could matter elsewhere, but not for this claim.",
   "twin": "m05-1e"
  },
  {
   "id": "m05-1g",
   "lv": 1,
   "bok": "II.B",
   "q": "Under the revised EU Product Liability Directive, Directive (EU) 2024/2853, how is software, including an AI system, treated?",
   "opts": [
    "As a service, so claims must prove negligence under each Member State's contract law",
    "As a product, so a defective one can trigger no-fault liability for the harm it causes",
    "As outside the directive, because AI liability is handled only by the AI Act",
    "As a product only when it is sold on a physical medium such as a disk or device"
   ],
   "a": 1,
   "term": "Product Liability Directive (EU) 2024/2853",
   "def": "The revised EU directive that treats software, including AI, as a product subject to no-fault liability for defects.",
   "sec": 4,
   "why": "The revised directive expressly brings software in, however it is supplied. The AI Act regulates conformity; it doesn't replace product liability.",
   "ds": {
    "review": "2026-12-04",
    "src": "Directive (EU) 2024/2853 (EUR-Lex); Jones Day, 'The revised EU Product Liability Directive: state of play' (Jun 2026)"
   }
  },
  {
   "id": "m05-1h",
   "lv": 1,
   "bok": "II.B",
   "q": "In an AI vendor contract, what does an IP indemnity do?",
   "opts": [
    "The customer agrees not to copy or reverse engineer the vendor's model, prompts or code",
    "The vendor agrees to defend the customer and cover losses if the product or its outputs infringe someone's rights",
    "The vendor assigns ownership of the model's weights to the customer when the contract ends",
    "The customer promises that its own documents don't contain anyone else's copyrighted material"
   ],
   "a": 1,
   "term": "IP indemnity",
   "def": "A vendor's promise to defend the customer and cover losses from claims that its product or outputs infringe intellectual property.",
   "sec": 5,
   "why": "An indemnity moves the cost of an infringement claim to the vendor. Read its exclusions and cap: they decide whether it helps."
  },
  {
   "id": "m05-2a",
   "lv": 2,
   "bok": "II.B",
   "q": "A vendor says its recommendation model is fair because it never uses race, sex or age as inputs. Why is that answer incomplete?",
   "opts": [
    "Other inputs can act as proxies, and disparate impact is judged on outcomes, not on which inputs were used",
    "Discrimination law applies only to decisions made by people, so model inputs are not legally relevant at all",
    "The vendor must include protected characteristics as inputs, because the law requires the model to use them",
    "Fairness can only be judged after a regulator has reviewed the model and issued a formal certificate"
   ],
   "a": 0,
   "term": "Proxy discrimination",
   "def": "Discrimination produced through inputs that correlate with protected characteristics, even when those characteristics are excluded.",
   "sec": 2,
   "why": "Excluding protected fields defends against disparate treatment only. Postcode or language can carry the same pattern, so outcomes must be tested."
  },
  {
   "id": "m05-2b",
   "lv": 2,
   "bok": "II.B",
   "q": "A tool doesn't look at anyone's race, but it does look at where they live. Why might it still treat groups unfairly?",
   "opts": [
    "Where people live is itself on the legal list of protected characteristics, alongside race and sex",
    "Tools that use location data are banned outright under consumer protection law in every state",
    "Location only matters if the tool sends that information to a model provider outside the country",
    "Where people live can line up closely with race, so the tool can treat groups differently anyway"
   ],
   "a": 3,
   "term": "Proxy discrimination",
   "def": "Discrimination produced through inputs that correlate with protected characteristics, even when those characteristics are excluded.",
   "sec": 2,
   "why": "Postcode isn't protected, but it often tracks race and national origin. That is how redlining worked.",
   "twin": "m05-2a"
  },
  {
   "id": "m05-2c",
   "lv": 2,
   "bok": "II.B",
   "q": "Why doesn't \"an employee approves every recommendation\" by itself remove a company's legal exposure for AI-assisted decisions?",
   "opts": [
    "If reviewers can't see the reasons and rarely override, the AI's pattern passes through, and the company still owns the decision",
    "Human approval moves all legal responsibility for the decision onto the individual employee who clicked approve",
    "Courts treat any AI involvement as a fully automated decision, so human review is legally ignored",
    "Approval only counts when a manager two levels up signs off on each recommendation the AI makes"
   ],
   "a": 0,
   "term": "Meaningful human review",
   "def": "Review in which the person can see why a recommendation was made and has the information and authority to override it.",
   "sec": 0,
   "why": "A 96% acceptance rate with a one-line reason is a sign of automation bias. The company is accountable for its decisions either way."
  },
  {
   "id": "m05-2d",
   "lv": 2,
   "bok": "II.B",
   "q": "A creditor declines a customer's request with a notice saying only \"declined by our automated system.\" Why is that a problem under Regulation B?",
   "opts": [
    "Regulation B bans the use of automated systems in any credit decision that affects a consumer",
    "The notice must name the vendor and model version used, so the customer can file a complaint",
    "Adverse action notices must give the specific principal reasons, and \"the system decided\" is not a reason",
    "Regulation B only requires a notice when a human made the decision, so this one was unnecessary"
   ],
   "a": 2,
   "term": "Specific reasons for adverse action",
   "def": "Under ECOA and Regulation B, a creditor must tell an applicant the specific principal reasons for adverse action.",
   "sec": 3,
   "why": "Using a complex model doesn't relax the duty to give specific reasons. If the model can't support reasons, that is a deployment problem.",
   "ds": {
    "review": "2026-12-04",
    "src": "Executive Order 14281 (23 Apr 2025); Title VII s.703(k); ECOA / Regulation B 12 CFR 1002.9"
   }
  },
  {
   "id": "m05-2e",
   "lv": 2,
   "bok": "II.B",
   "q": "A customer is turned down and the letter just says \"the computer said no.\" What's wrong with that, legally, for a credit decision?",
   "opts": [
    "The letter should have been sent by a lawyer, not the business",
    "Computers are not allowed to take part in any credit decisions",
    "The customer must be offered a refund of any fees they paid",
    "The customer must be told the actual main reasons for the decision"
   ],
   "a": 3,
   "term": "Specific reasons for adverse action",
   "def": "Under ECOA and Regulation B, a creditor must tell an applicant the specific principal reasons for adverse action.",
   "sec": 3,
   "why": "For credit, the law requires the specific reasons. Pointing at the computer doesn't meet that duty.",
   "twin": "m05-2d"
  },
  {
   "id": "m05-2f",
   "lv": 2,
   "bok": "II.B",
   "q": "An employee pastes a confidential client strategy into a public AI chatbot whose terms allow the provider to keep and reuse inputs. Which legal risk is most direct?",
   "opts": [
    "Losing copyright in the chatbot's summary, which would belong to the provider instead",
    "Weakening trade-secret protection and breaching confidentiality duties owed to the client",
    "Disparate-impact liability, because the chatbot may treat client groups differently",
    "Strict product liability, because the chatbot is now a defective product the company sold"
   ],
   "a": 1,
   "term": "Trade secret protection",
   "def": "Legal protection that lasts only while reasonable steps keep the information secret.",
   "sec": 1,
   "why": "Trade secrets need reasonable secrecy measures. Sending them to a service that may keep and reuse inputs undermines that and can breach client terms."
  },
  {
   "id": "m05-2g",
   "lv": 2,
   "bok": "II.B",
   "q": "A vendor contract has a strong indemnity for discrimination claims. Why does the company still need its own controls?",
   "opts": [
    "Indemnities for discrimination claims are void in every jurisdiction, so the clause gives no protection",
    "The vendor can cancel any indemnity at will, so it should be treated as having no value at all",
    "Regulators require the company to hold insurance instead, which makes vendor indemnities irrelevant",
    "The indemnity moves some cost to the vendor but not the company's duties to customers and regulators"
   ],
   "a": 3,
   "term": "Contractual risk allocation",
   "def": "Using contract terms to move the cost of a risk between parties; it doesn't change who owes the legal duty.",
   "sec": 5,
   "why": "Regulators and customers deal with the company. The indemnity helps pay afterwards; controls stop the harm and produce the evidence."
  },
  {
   "id": "m05-2h",
   "lv": 2,
   "bok": "II.B",
   "q": "Under Directive (EU) 2024/2853, why can a software update after release matter for liability?",
   "opts": [
    "Updates move liability from the manufacturer to the customer, who chose to install them on its systems",
    "Only the original release version can be defective, so later updates are outside the directive",
    "A product can become defective through an update, or the lack of one, while the manufacturer still controls it",
    "An update restarts the transposition period, so the old national rules apply to that version"
   ],
   "a": 2,
   "term": "Manufacturer control and updates",
   "def": "Under the revised EU directive, defects can arise from updates, missing updates or post-release learning while the manufacturer controls the product.",
   "sec": 4,
   "why": "The directive looks beyond the release date: updates, missing security patches and learned behaviour within the manufacturer's control can all make a product defective.",
   "ds": {
    "review": "2026-12-04",
    "src": "Directive (EU) 2024/2853 (EUR-Lex); Jones Day, 'The revised EU Product Liability Directive: state of play' (Jun 2026)"
   }
  },
  {
   "id": "m05-3a",
   "lv": 3,
   "bok": "II.B",
   "q": "Pilot data shows DocAssist recommends the generous hardship plan far more often in some postcodes than others for matched letters. The vendor says no protected data is used. What is the best next step?",
   "opts": [
    "Accept the vendor's statement, because excluding protected data is a complete defence to discrimination",
    "Test outcomes by group with reasonable proxies, ask why postcode is needed, and compare results without it",
    "Ask reviewers to approve recommendations more slowly, and leave the model and its inputs unchanged",
    "End the pilot and ban AI from all customer-facing decisions until a specific AI law is passed"
   ],
   "a": 1,
   "term": "Disparate impact testing",
   "def": "Comparing outcomes across protected groups, or reasonable proxies for them, and checking whether a less discriminatory alternative works.",
   "sec": 2,
   "why": "Testing outcomes and checking for a less discriminatory alternative addresses the actual legal risk. Excluding protected data only answers disparate treatment."
  },
  {
   "id": "m05-3b",
   "lv": 3,
   "bok": "II.B",
   "q": "A tool gives better offers to people in some neighbourhoods than others, for the same request. What do you do first?",
   "opts": [
    "Assume it reflects real regional differences and leave it alone",
    "Check whether the gap lines up with protected groups, and whether location is really needed",
    "Tell the team to write better customer letters",
    "Switch off the tool's reporting so the gap stops showing"
   ],
   "a": 1,
   "term": "Disparate impact testing",
   "def": "Comparing outcomes across protected groups, or reasonable proxies for them, and checking whether a less discriminatory alternative works.",
   "sec": 2,
   "why": "Location can stand in for race or national origin. Testing the gap and the need for the feature comes first.",
   "twin": "m05-3a"
  },
  {
   "id": "m05-3c",
   "lv": 3,
   "bok": "II.B",
   "q": "Marketing drafts web copy saying \"Our AI guarantees fair and unbiased decisions for every customer.\" What do you advise?",
   "opts": [
    "Approve it, since claims about fairness are opinions and are not covered by consumer protection law",
    "Remove or narrow the claim to what testing evidence supports, because an unsubstantiated claim can be deceptive",
    "Approve it if the vendor's sales materials make the same claim, because the vendor then carries the risk",
    "Approve it after adding a footnote saying the AI was supplied by a third-party vendor, not the company"
   ],
   "a": 1,
   "term": "Substantiation of AI claims",
   "def": "Claims about what an AI does must be backed by evidence; unsupported claims can be deceptive under consumer protection law.",
   "sec": 3,
   "why": "A guarantee of unbiased outcomes is a factual claim that needs evidence. Repeating a vendor's claim makes it the company's claim."
  },
  {
   "id": "m05-3d",
   "lv": 3,
   "bok": "II.B",
   "q": "DocAssist's draft contract offers an IP indemnity that excludes any output a user edits and is capped at one month's fees. Employees always edit outputs before sending. What is the best response?",
   "opts": [
    "Accept it, because any IP indemnity at all means the vendor has taken on the copyright risk",
    "Tell employees to stop editing outputs so that the indemnity will apply to everything they send",
    "Negotiate the exclusion and the cap, since as drafted the indemnity covers almost none of the actual use",
    "Reject the vendor outright, since a capped indemnity shows that its model infringes copyright"
   ],
   "a": 2,
   "term": "IP indemnity",
   "def": "A vendor's promise to defend the customer and cover losses from claims that its product or outputs infringe intellectual property.",
   "sec": 5,
   "why": "An indemnity is only as useful as its exclusions and cap allow. Removing human editing would trade one risk for a bigger one."
  },
  {
   "id": "m05-3e",
   "lv": 3,
   "bok": "II.B",
   "q": "The marketing team wants to publish customer guides drafted entirely by DocAssist and register copyright in them. What do you advise?",
   "opts": [
    "Protection would reach only human contributions, so add real human editing and check outputs for copied material",
    "Register them as is, because the company paid for the tool and therefore owns all copyright in its outputs",
    "Don't publish anything, because any text an AI helped write is in the public domain and anyone may copy it",
    "Ask the model provider to register the copyright, since the provider is the legal author of the outputs"
   ],
   "a": 0,
   "term": "Human authorship requirement",
   "def": "In the US, copyright protects only human-authored expression; prompts alone don't make the user the author of an AI output.",
   "sec": 1,
   "why": "Human selection, arrangement and editing can be protected; pure AI output can't. Publishing also carries a separate risk of reproducing someone else's work.",
   "ds": {
    "review": "2026-12-04",
    "src": "US Copyright Office, Copyright and AI Part 2: Copyrightability (Jan 2025); Thaler v. Perlmutter (D.C. Cir., 18 Mar 2025)"
   }
  },
  {
   "id": "m05-3f",
   "lv": 3,
   "bok": "II.B",
   "q": "Your team wants to claim copyright in booklets the AI wrote by itself, with no human changes. What's the best advice?",
   "opts": [
    "Claim copyright as is, because the company owns whatever its tools create",
    "Credit the AI as the author, since it did the writing",
    "Keep the booklets secret, because AI text can't be published",
    "Have people genuinely shape and edit the text, and check it doesn't copy others"
   ],
   "a": 3,
   "term": "Human authorship requirement",
   "def": "In the US, copyright protects only human-authored expression; prompts alone don't make the user the author of an AI output.",
   "sec": 1,
   "why": "Copyright follows human authorship, so real human contribution matters. Checking for copied text covers the infringement side.",
   "twin": "m05-3e",
   "ds": {
    "review": "2026-12-04",
    "src": "US Copyright Office, Copyright and AI Part 2: Copyrightability (Jan 2025); Thaler v. Perlmutter (D.C. Cir., 18 Mar 2025)"
   }
  },
  {
   "id": "m05-3g",
   "lv": 3,
   "bok": "II.B",
   "q": "DocAssist misreads a medical letter, an employee accepts its recommendation to close the claim, and the customer suffers a loss. The customer complains to the company. Which response is best?",
   "opts": [
    "Refer the customer to the vendor, because the vendor's product made the error and therefore owes the compensation",
    "Refer the customer to the model provider, because the underlying model is where the misreading happened",
    "Handle the customer's claim as the company's responsibility, then pursue the vendor under the contract with the evidence",
    "Treat the employee who accepted the recommendation as personally liable, since a human made the final decision"
   ],
   "a": 2,
   "term": "Deployer accountability",
   "def": "The company that uses an AI output to make a decision answers for that decision to the people affected.",
   "sec": 4,
   "why": "The customer's relationship is with the company. Recovery from the vendor depends on the contract and on records showing proper use and review."
  },
  {
   "id": "m05-3h",
   "lv": 3,
   "bok": "II.B",
   "q": "Leadership asks: \"Our state has no AI law. Why is legal reviewing DocAssist?\" What is the best answer?",
   "opts": [
    "Legal reviews every vendor contract regardless of content, so the AI features play no part in the review",
    "A federal AI statute already overrides state law and requires a legal review for every AI tool in use",
    "Existing laws on discrimination, deceptive practices, IP and liability already apply to AI decisions and outputs",
    "The review is only a precaution in case the state passes an AI law later and applies it retroactively"
   ],
   "a": 2,
   "term": "No AI exemption",
   "def": "The principle that existing laws apply to AI-assisted decisions and outputs even without an AI-specific statute.",
   "sec": 0,
   "why": "Most AI legal exposure today comes from general laws. There is no AI exemption from them, and \"the algorithm did it\" isn't a defence."
  }
 ],
 "buildTitle": "Artifact 2: legal risks",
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
   "minRows": 3,
   "title": "Legal risks for DocAssist",
   "intro": "Add at least three legal risks from existing law (not the AI Act, which comes in M6). Use the postcode scene for one; draw the others from IP, consumer protection and liability. Likelihood, controls and owners are completed in M14a.",
   "guide": {
    "category": "The body of law the risk comes from: nondiscrimination, intellectual property, consumer protection or product liability. Leadership cares because each brings a different regulator, claimant and remedy.",
    "layer": "The assessment layer (1 to 4) where the risk arises. Discrimination usually sits in layer 1 (decisions influenced); IP and confidentiality in layers 2 and 3. It tells leadership where the control belongs.",
    "description": "What could go wrong, in one or two sentences: the feature, the legal theory and who is affected. A risk leadership can't picture won't get funded.",
    "impact": "The business consequence if it happens: complaints, regulatory action, litigation, remediation costs, reputational damage. This is what leadership weighs against the benefit."
   },
   "prompt": {
    "category": "Which body of law would a complaining customer, rightsholder or regulator use for this risk?",
    "layer": "Is the risk in what DocAssist decides (layer 1), the model behind it (layer 2), the data it uses (layer 3) or what it connects to (layer 4)?",
    "description": "What DocAssist feature creates the risk, under what legal theory (for example disparate impact through a proxy), and which customers are affected?",
    "impact": "If a complaint or claim arrived tomorrow, what would it cost the company, and what records would it need to defend itself?"
   },
   "example": "Nondiscrimination · Layer 1 · DocAssist's hardship recommendations vary by postcode for matched letters; postcode may proxy for race or national origin, creating disparate-impact risk, and reviewers accept 96% of recommendations · Complaints and regulatory inquiry, remediation of affected customers, and no testing records to defend the outcomes."
  }
 ],
 "criteria": [
  "At least three legal risks are recorded, from at least two different bodies of law.",
  "The postcode disparity is recorded as a nondiscrimination risk that names postcode as a possible proxy.",
  "Each risk names its assessment layer and the feature that creates it.",
  "Each business impact states a concrete consequence (complaint, regulatory action, claim or cost), not just \"legal risk.\"",
  "At least one risk notes a contract or disclosure point that would reduce it."
 ],
 "explainPrompt": "Explain to a business owner why \"we don't use any protected data\" doesn't settle whether DocAssist's recommendations are lawful.",
 "terms": [
  {
   "t": "Disparate treatment",
   "d": "Treating someone less favourably because of a protected characteristic."
  },
  {
   "t": "Disparate impact",
   "d": "A neutral-looking practice that falls more heavily on a protected group without adequate justification."
  },
  {
   "t": "Proxy variable",
   "d": "An input that stands in for a protected characteristic, such as postcode for race."
  },
  {
   "t": "Less discriminatory alternative",
   "d": "Another way to meet the same business need with less disparate effect."
  },
  {
   "t": "Human authorship requirement",
   "d": "US copyright protects only the human contribution to AI-assisted work."
  },
  {
   "t": "AI washing",
   "d": "Misleading claims about a product's use or capabilities of AI."
  },
  {
   "t": "Specific reasons for adverse action",
   "d": "The ECOA / Regulation B duty to give the principal reasons for a credit denial."
  },
  {
   "t": "Product Liability Directive (EU) 2024/2853",
   "d": "Revised EU directive treating software, including AI, as a product subject to no-fault liability."
  },
  {
   "t": "IP indemnity",
   "d": "A vendor's promise to defend and cover the customer against infringement claims."
  }
 ],
 "refs": [
  {
   "t": "IAPP AIGP Body of Knowledge and study guide",
   "u": "https://iapp.org/certify/free-study-guides",
   "note": "Domain II.B, other existing laws"
  },
  {
   "t": "Directive (EU) 2024/2853 on liability for defective products",
   "u": "https://eur-lex.europa.eu/eli/dir/2024/2853/oj",
   "note": "Articles 4 (definitions), 7 (defectiveness), 9 and 10 (disclosure, presumptions)"
  },
  {
   "t": "US Copyright Office, Copyright and Artificial Intelligence",
   "u": "https://www.copyright.gov/ai/",
   "note": "Part 2, Copyrightability (January 2025)"
  }
 ]
};
