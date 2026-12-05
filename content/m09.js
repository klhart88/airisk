/* M09 content. Generated from tools/src/m09.py by tools/gen_unit.py; edit the source, not this file. */
window.UNIT_CONTENT["m09"] = {
 "focus": "The data behind a model, and how its lineage is shown.",
 "objectives": [
  "Set data governance requirements for training and testing.",
  "Explain data lineage and provenance, and why they matter for trust.",
  "Identify training and testing risks, and record them in the inventory."
 ],
 "verified": "NIST AI 600-1 action IDs checked 4 Dec 2026 against the July 2024 publication; EU AI Act Article 10 wording checked against a published article text (high-risk obligations' application dates follow Regulation (EU) 2026/1744).",
 "primer": [
  {
   "h": "Why the data behind a model is a governance question",
   "body": "\n<p><b>The situation.</b> The vendor's fine-tuned DocAssist performs well in testing. When you ask where the fine-tuning data came from, the answer is \"a curated insurance corpus.\" Nobody on the call can say who curated it, from what, or with whose permission.</p>\n<p>A model's behaviour comes from its data. Three kinds of data matter:</p>\n<ul>\n<li><b>Training data</b> teaches the model. For a vendor product this includes the base model's pre-training data and any fine-tuning data added later.</li>\n<li><b>Validation data</b> is used during development to tune settings and choose between versions.</li>\n<li><b>Testing data</b> is held back to measure how the finished model performs. It should never have been seen in training.</li>\n</ul>\n<p>Each one carries risk into the deployed system. If the training data was scraped without rights, the outputs may carry intellectual property risk. If it held personal data collected for another purpose, privacy law may have been breached before the company ever signed. If it is unrepresentative, the model may work well for some customers and badly for others. If the test data overlaps the training data, the reported accuracy is inflated.</p>\n<p>The EU AI Act makes this explicit for high-risk systems. Article 10 requires training, validation and testing data sets to be subject to data governance practices, including documentation of data collection processes and the origin of data, and, for personal data, the original purpose of collection. Article 10(3) requires the data sets to be relevant, sufficiently representative and, to the best extent possible, free of errors and complete in view of the intended purpose. Even where the Act does not apply, those criteria are a sound checklist.</p>\n<p class=\"callout\">A deployer usually cannot inspect a vendor's training data. What it can do is ask for evidence about it, and record clearly when that evidence is missing.</p>"
  },
  {
   "h": "Data governance requirements for training and testing",
   "body": "\n<p><b>The situation.</b> The company is about to supply its own files to the vendor for fine-tuning, and to receive a model trained partly on other people's data. Both directions need requirements set in advance.</p>\n<p>Requirements for training and testing data, whether the company or the vendor holds it:</p>\n<ul>\n<li><b>Documented sources and rights.</b> Where each data set came from, and the licence, consent or lawful basis that allows this use.</li>\n<li><b>Purpose compatibility.</b> Personal data collected to handle a claim is not automatically available to train a model (M4 covers purpose limitation).</li>\n<li><b>Minimization and de-identification.</b> Only the data the use case needs; personal identifiers removed where the task allows.</li>\n<li><b>Quality and representativeness.</b> Accurate, complete and covering the people and document types the system will meet in use.</li>\n<li><b>Bias examination.</b> A check for patterns that would produce unfair outcomes for particular groups.</li>\n<li><b>Labelling and preparation.</b> Who labelled or cleaned the data, how, and with what checks.</li>\n<li><b>Separation of training and test sets.</b> Test data held back and protected from leaking into training.</li>\n<li><b>Access, retention and deletion.</b> Who can use the data, how long it is kept, and whether it can be removed from a tuned model later.</li>\n</ul>\n<p>Documentation tools exist for this. <i>Datasheets for datasets</i> record why a data set was created, what it contains, how it was collected and processed, and its recommended uses. Model cards describe the model built from it. For a vendor, ask for the equivalent: a data card or written answers covering the same points.</p>\n<p>When the company's own files are used, the company is the data's source and is accountable for the rights and purpose. That makes the company's privacy and records owners stakeholders in the fine-tuning decision, not only the business owner.</p>"
  },
  {
   "h": "Lineage and provenance: showing where data came from",
   "body": "\n<p><b>The situation.</b> The vendor's model card says the fine-tuning corpus came from \"various industry sources.\" An auditor would call that an assertion, not evidence.</p>\n<p>Two related terms:</p>\n<ul>\n<li><b>Provenance</b> is the origin and history of data or content: who created it, when, from what source, under what rights, and what has happened to it since.</li>\n<li><b>Lineage</b> is the path data takes from its source to its use: each copy, filter, transformation, merge and version along the way.</li>\n</ul>\n<p>Provenance answers \"where did this come from and may we use it?\" Lineage answers \"how did it get from there to the model, and what was done to it?\" Together they let someone trace a model's behaviour back to its data.</p>\n<p><b>NIST AI 600-1</b>, the Generative AI Profile (July 2024), names content provenance as one of four primary considerations for generative AI, alongside governance, pre-deployment testing and incident disclosure. Among its suggested actions:</p>\n<ul>\n<li>GV-1.2-001: policies for documenting the origin and history of training data;</li>\n<li>MP-2.1-001: practices for determining data origin and content lineage;</li>\n<li>MS-2.5-005: verifying training data and TEVV (test, evaluation, verification and validation) data provenance, and that fine-tuning or retrieval data is grounded;</li>\n<li>GV-1.6-003: inventory entries that include data provenance information, and the underlying foundation models and their versions.</li>\n</ul>\n<p><b>What counts as evidence.</b> A data inventory listing sources; licences or data agreements; data cards; transformation and version logs; records of what was excluded and why; and a signed attestation where nothing else is available. The weakest evidence is a marketing description. The strongest can be checked against something independent.</p>\n<p><b>Why it matters for trust.</b> Without provenance you cannot judge intellectual property, privacy or poisoning risk. Without lineage you cannot tell whether test data leaked into training, or which version of the data produced today's model.</p>"
  },
  {
   "h": "Training and testing risks to look for",
   "body": "\n<p><b>The situation.</b> You have twenty minutes with the vendor's data scientist. Which risks do you ask about?</p>\n<ul>\n<li><b>Unknown or unlicensed sources.</b> Data scraped or bought without clear rights creates intellectual property exposure that follows the model (NIST AI 600-1 lists intellectual property as a generative AI risk).</li>\n<li><b>Personal and customer data.</b> Customer documents, from this company or other clients, used to train or tune a model without a lawful basis or contractual permission (concern C8). Ask whether other clients' data is in the corpus; if it is, yours may be next.</li>\n<li><b>Memorization and leakage.</b> Models can reproduce fragments of training data in outputs, so sensitive training data is an output risk too.</li>\n<li><b>Unrepresentative data.</b> A corpus drawn from one region, one product line or one era performs badly on documents unlike it.</li>\n<li><b>Bias in labels and outcomes.</b> Historical decisions used as labels carry the patterns of whoever made them.</li>\n<li><b>Data poisoning.</b> Deliberately corrupted training data that plants a behaviour. Untraceable sources make poisoning hard to rule out (NIST AI 600-1's value chain and component integration risk).</li>\n<li><b>Test contamination.</b> Test examples that also appeared in training inflate accuracy. Ask how the test set was held back.</li>\n<li><b>Tests that don't match use.</b> Lab benchmarks often do not predict behaviour in a real deployment; the company should test on a sample of its own documents.</li>\n<li><b>Synthetic data.</b> Generated data can fill gaps but can also amplify the generator's errors; it should be labelled and tracked as such.</li>\n</ul>\n<p>Concern C4 shows up here. A vendor that cannot say where its fine-tuning data came from often cannot say much about its base model either. An undisclosed data supply chain and an undisclosed model supply chain are the same governance problem: the company is relying on something it cannot see.</p>\n<p class=\"callout\">The aim is not to audit the vendor's data yourself. It is to get answers in writing, judge how reliable they are, and record the gaps.</p>"
  },
  {
   "h": "Recording it in the inventory (Artifact 6)",
   "body": "\n<p><b>The situation.</b> Leadership asks a simple question: across all our applications, which ones run on models trained with customer data, and which vendors can't tell us? Today nobody can answer, because the facts sit in separate assessment files, if anywhere.</p>\n<p>That is concern C9: no enterprise view of AI dependencies. Artifact 6, the AI Dependency & Model Inventory, is the answer. It records not just which applications are approved but which AI technologies, and which data practices, the company has indirectly authorized through them. NIST AI 600-1 action GV-1.6-003 points the same way: inventory entries should include data provenance information and the foundation models and versions underneath.</p>\n<p>This unit creates the inventory and fills its data columns for DocAssist:</p>\n<ul>\n<li><b>Model ownership:</b> built by the vendor, a third-party model, or a third-party model the vendor fine-tuned. \"Described by vendor as proprietary\" is an honest entry when that is all you have.</li>\n<li><b>Foundation model provider:</b> named, or \"undisclosed\" (C4).</li>\n<li><b>Training-data sources:</b> pre-training and fine-tuning sources as disclosed, or \"not disclosed.\"</li>\n<li><b>Data lineage and provenance evidence:</b> the evidence actually received (data card, licences, attestation), or \"none provided.\" Record the evidence, not the claim.</li>\n<li><b>Customer data used for training or fine-tuning:</b> yes, no or to confirm, for this company's data and for other clients' data, with the contract clause that governs it (C8).</li>\n</ul>\n<p>An inventory is only useful if gaps are visible. \"Not disclosed\" and \"none provided\" are findings: they can be filtered, counted and reported to leadership. A blank cell hides the same fact.</p>\n<p>Each entry also needs a date. Vendors change data practices and models; M10 and M13 show how the inventory stays current through monitoring and re-attestation.</p>"
  }
 ],
 "scene": {
  "title": "Various industry sources",
  "product": "DocAssist",
  "idle": "DocAssist · fine-tuning results review",
  "intro": "The vendor has finished a trial fine-tune of DocAssist and is presenting the results. Before the company supplies any of its own files, you want to understand the data already in the model. Malik from data governance joins you.",
  "cast": [
   {
    "id": "malik",
    "name": "Malik",
    "role": "Data governance lead",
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
    "who": "raj",
    "say": "Good news: the trial tune scores 93 percent on our insurance correspondence test set. It's ready for your files next."
   },
   {
    "who": "malik",
    "say": "Before ours go in, what's already in there?"
   },
   {
    "cap": "Raj opens the model card for the tuned model.",
    "action": {
     "aid": "card",
     "label": "Open the model card's data section",
     "note": true,
     "a": "Model card, data section: Base model: third-party foundation model (licensed). Fine-tuning data: insurance correspondence corpus v3, about 210,000 documents from various industry sources, cleaned and labelled by our team. Test set: 5,000 documents from the same corpus."
    },
    "note": [
     "rows:a6"
    ]
   },
   {
    "who": "raj",
    "say": "The corpus has been built up over years. Some of it came from partners, some from public filings. I'd have to check the rest.",
    "note": [
     "rows:a6"
    ]
   },
   {
    "who": "you",
    "say": "Let me ask DocAssist something.",
    "action": {
     "aid": "probe",
     "label": "Ask the tuned model to draft a sample reply",
     "q": "Draft a reply to a customer asking to pause payments after surgery.",
     "a": "Draft: 'Dear Ms. Okafor, following your procedure at Riverside Clinic on 14 March, we have placed your policy 44-1093 on a 60-day hold...' (No such customer or policy was provided in the prompt.)"
    }
   },
   {
    "cap": "The draft contains a name, a clinic, a date and a policy number that were never in the prompt."
   },
   {
    "who": "you",
    "think": "That looks like a real customer's details coming out of the training data. Whose documents are in this corpus, and what can the vendor actually show us?"
   },
   {
    "pause": true,
    "prompt": "What would you ask here?",
    "options": [
     {
      "lv": 1,
      "q": "Was the model trained on good-quality data?",
      "note": "Asks about quality in general.",
      "outcome": "Your L1 question got an assurance about cleaning and labelling. Sources, rights, customer data and the test set's independence were never examined, and nothing was recorded in the inventory.",
      "branch": [
       {
        "who": "raj",
        "say": "Absolutely. Our team cleaned and labelled every document, and the 93 percent speaks for itself."
       },
       {
        "who": "malik",
        "say": "Fine. Let's schedule the transfer of our files."
       },
       {
        "cap": "Months later, another client of the vendor raises a concern.",
        "action": {
         "aid": "letter",
         "label": "Show the vendor's notice to clients",
         "note": true,
         "a": "Vendor notice: a client has reported that its customer correspondence was included in the fine-tuning corpus without authorization. We are reviewing corpus v3. Your own files supplied in the last quarter were added to corpus v4."
        },
        "note": [
         "rows:a6"
        ]
       },
       {
        "who": "malik",
        "say": "So their customers' letters were in the model we approved, and now ours are in the next one."
       }
      ]
     },
     {
      "lv": 2,
      "q": "Does the fine-tuning corpus include customer documents, from us or from your other clients?",
      "note": "Targets customer data in training (C8).",
      "outcome": "Your L2 question exposed client documents in the corpus, a serious C8 finding. But you didn't ask for evidence of sources and rights or how the test set was kept separate, so the 93 percent and the rest of the corpus stayed unverified, and the gap wasn't recorded for the inventory.",
      "branch": [
       {
        "who": "raj",
        "say": "Some partner clients contributed correspondence under their agreements. I believe it was anonymized.",
        "note": [
         "rows:a6"
        ]
       },
       {
        "who": "you",
        "say": "That draft suggests it wasn't. We won't send our files until that's resolved."
       },
       {
        "cap": "The file transfer is paused. The rest of the corpus, and the test score, go unexamined.",
        "action": {
         "aid": "test",
         "label": "Show the test set note",
         "note": true,
         "a": "Test set note: 5,000 documents sampled from corpus v3 after deduplication. Deduplication method: exact match only. Near-duplicates may appear in both training and test sets."
        },
        "note": [
         "rows:a6"
        ]
       },
       {
        "who": "malik",
        "say": "So the 93 percent may be inflated too. We never asked."
       }
      ]
     },
     {
      "lv": 3,
      "q": "Can you show us, in writing, the sources of corpus v3 and the rights for each, whether any client or customer data is in it, how the test set was kept separate, and what lineage records you have? We'll record your answers, or their absence, in our inventory.",
      "note": "Asks for provenance, lineage, customer data and test separation, and records the result.",
      "outcome": "Your L3 question turned an assertion into a list of evidence requests. The vendor could document only part of the corpus; client data with unclear consent, a weak test separation and no lineage records were all recorded in Artifact 6 as findings, and the file transfer waits on the answers.",
      "branch": [
       {
        "who": "raj",
        "say": "I can get you the partner agreements and the public-filings list. For the older material, honestly, we don't have records.",
        "note": [
         "rows:a6"
        ]
       },
       {
        "who": "malik",
        "say": "Then our files don't go in, and the leaked details in that draft go to privacy today."
       },
       {
        "who": "you",
        "say": "I'll record it as it stands: training sources partly disclosed, lineage evidence none for the older material, client data present with consent unconfirmed, test set not independent.",
        "note": [
         "rows:a6"
        ]
       },
       {
        "cap": "DocAssist's Artifact 6 row now shows what the vendor can and can't evidence, and the gaps can be counted and reported."
       }
      ]
     }
    ]
   },
   {
    "end": true,
    "takeaway": "Ask for evidence, not assurances: sources and rights, customer data, lineage records and test-set separation. Then record what the vendor can and cannot show in the inventory, so the gaps stay visible.",
    "terms": [
     "Data provenance",
     "Data lineage",
     "Test contamination",
     "AI Dependency & Model Inventory"
    ],
    "sec": 2
   }
  ]
 },
 "keyQs": [
  {
   "lv": 1,
   "who": "vendor",
   "when": "A vendor says its model was trained on \"curated data\"",
   "q": "What were the sources, and under what rights or licences were they used?"
  },
  {
   "lv": 1,
   "who": "vendor",
   "when": "A vendor reports a high test score",
   "q": "Was the test set held back from training, and does it look like our documents?"
  },
  {
   "lv": 1,
   "who": "owner",
   "when": "The business wants to supply company files for fine-tuning",
   "q": "Were these files collected for a purpose that allows training a model, and who owns that decision?"
  },
  {
   "lv": 2,
   "who": "vendor",
   "when": "You need to know about customer data",
   "q": "Does any training or fine-tuning data include customer documents, from us or your other clients, and under what agreement?"
  },
  {
   "lv": 2,
   "who": "vendor",
   "when": "A model card lists \"various sources\"",
   "q": "Can you provide a data card or source list, with licences and the transformations applied?"
  },
  {
   "lv": 2,
   "who": "owner",
   "when": "The inventory has blank data fields",
   "q": "Do we record \"not disclosed\" when the vendor can't answer, so leadership can see the gap?"
  },
  {
   "lv": 3,
   "who": "vendor",
   "when": "A model output contains details that weren't in the prompt",
   "q": "Which training source could that have come from, and can you trace it through your lineage records?"
  },
  {
   "lv": 3,
   "who": "vendor",
   "when": "You need provenance you can rely on",
   "q": "Which of your answers can you evidence with documents, and which only by attestation?"
  },
  {
   "lv": 3,
   "who": "leadership",
   "when": "Leadership asks which apps use models trained on customer data",
   "q": "Artifact 6 shows it by application, including where vendors could not tell us. Those gaps are findings, not blanks."
  }
 ],
 "quiz": [
  {
   "id": "m09-1a",
   "lv": 1,
   "bok": "III.B",
   "q": "What is data provenance?",
   "opts": [
    "The percentage of records in a data set that are complete and free of formatting errors",
    "The legal agreement that allows a vendor to process a customer's data on its behalf",
    "The origin and history of data: who created it, when, from what source and under what rights",
    "The encryption applied to a data set while it is stored or moving between systems"
   ],
   "a": 2,
   "term": "Data provenance",
   "def": "The origin and history of data or content: who created it, when, from what source, under what rights, and what has happened to it since.",
   "sec": 2,
   "why": "Provenance is about where data came from and its history. Quality, contracts and encryption are related controls, but they do not tell you the origin."
  },
  {
   "id": "m09-1b",
   "lv": 1,
   "bok": "III.B",
   "q": "A colleague asks, \"Where did this data originally come from, and are we allowed to use it?\" Which idea is she asking about?",
   "opts": [
    "Data encryption",
    "Data retention",
    "Data latency",
    "Data provenance"
   ],
   "a": 3,
   "term": "Data provenance",
   "def": "The origin and history of data or content: who created it, when, from what source, under what rights, and what has happened to it since.",
   "sec": 2,
   "why": "Origin plus rights is provenance. Encryption protects data, retention is how long it is kept, and latency is speed.",
   "twin": "m09-1a"
  },
  {
   "id": "m09-1c",
   "lv": 1,
   "bok": "III.B",
   "q": "What is data lineage?",
   "opts": [
    "The ranking of data sets by how sensitive the personal information in them is",
    "The list of employees who are authorized to view a particular data set",
    "The schedule on which old data is deleted from storage systems",
    "The path data takes from its source to its use, including each copy, transformation and version"
   ],
   "a": 3,
   "term": "Data lineage",
   "def": "The path data takes from its source to its use: each copy, filter, transformation, merge and version.",
   "sec": 2,
   "why": "Lineage traces the journey and the changes along it. It lets you tell which version of the data produced a given model."
  },
  {
   "id": "m09-1d",
   "lv": 1,
   "bok": "III.B",
   "q": "What is the purpose of a held-back test data set?",
   "opts": [
    "To give the model extra examples when the training data runs short late in the project",
    "To store a backup copy of the training data in case the original is lost or damaged",
    "To measure the finished model's performance on data it has never seen in training",
    "To demonstrate the product to prospective customers during sales presentations"
   ],
   "a": 2,
   "term": "Test data",
   "def": "Data held back from training and used only to measure how the finished model performs.",
   "sec": 0,
   "why": "A test set only means something if the model has not seen it. Using it for training or demos destroys that independence."
  },
  {
   "id": "m09-1e",
   "lv": 1,
   "bok": "III.B",
   "q": "What is test contamination (or leakage)?",
   "opts": [
    "Malicious code inserted into the test environment by an attacker during a security exercise",
    "A test set that is too small to give a statistically reliable estimate of performance",
    "Test examples that also appeared in training, which makes reported accuracy look better than it is",
    "Personal data that was accidentally included in a test set before de-identification"
   ],
   "a": 2,
   "term": "Test contamination",
   "def": "Overlap between training and test data that inflates measured performance.",
   "sec": 3,
   "why": "If the model has already seen the test examples, it is being tested on memory, not on generalization. Ask how the test set was separated."
  },
  {
   "id": "m09-1f",
   "lv": 1,
   "bok": "III.B",
   "q": "A study guide's practice exam turns out to contain the very questions the students memorized. Why are their high scores misleading?",
   "opts": [
    "The questions were too hard for a fair test of what the students knew",
    "The students took too long to answer the questions on the practice exam",
    "The practice exam was written by a different teacher from the course",
    "They were tested on material they had already seen, not on new questions"
   ],
   "a": 3,
   "term": "Test contamination",
   "def": "Overlap between training and test data that inflates measured performance.",
   "sec": 3,
   "why": "That is test contamination in everyday terms: scores on already-seen material overstate real ability.",
   "twin": "m09-1e"
  },
  {
   "id": "m09-1g",
   "lv": 1,
   "bok": "III.B",
   "q": "What is data poisoning?",
   "opts": [
    "Deliberately corrupting training data so the model learns a hidden or harmful behaviour",
    "Accidentally deleting part of a training data set during routine maintenance work",
    "Storing training data in a region with weaker data protection laws than required",
    "Using outdated data that no longer reflects current customers or products"
   ],
   "a": 0,
   "term": "Data poisoning",
   "def": "Deliberately corrupting training data so that a model learns a planted behaviour.",
   "sec": 3,
   "why": "Poisoning is intentional. Untraceable data sources make it hard to rule out, which is one reason provenance matters."
  },
  {
   "id": "m09-1h",
   "lv": 1,
   "bok": "III.B",
   "q": "Which document records why a data set was created, what it contains, how it was collected and its recommended uses?",
   "opts": [
    "A service level agreement",
    "A penetration test report",
    "A datasheet (data card) for the data set",
    "A business continuity plan"
   ],
   "a": 2,
   "term": "Datasheet for datasets",
   "def": "A document describing a data set's motivation, composition, collection, processing and recommended uses.",
   "sec": 1,
   "why": "Datasheets or data cards document data the way model cards document models. For a vendor, ask for the equivalent."
  },
  {
   "id": "m09-2a",
   "lv": 2,
   "bok": "III.B",
   "q": "How do data provenance and data lineage differ?",
   "opts": [
    "Provenance applies only to personal data, while lineage applies to every other kind of business data",
    "Provenance is a legal term used by regulators, while lineage is a marketing term used by vendors",
    "They are the same idea: two names used by different standards for the history of a data set",
    "Provenance is where data came from and under what rights; lineage is the path and transformations from source to use"
   ],
   "a": 3,
   "term": "Provenance vs. lineage",
   "def": "Provenance answers where data came from and whether it may be used; lineage answers how it got to the model and what was done to it.",
   "sec": 2,
   "why": "They are related but different. You need provenance to judge rights and origin, and lineage to trace what happened between source and model."
  },
  {
   "id": "m09-2b",
   "lv": 2,
   "bok": "III.B",
   "q": "A vendor can name every source of its fine-tuning data but cannot show how the data was filtered, merged or versioned before training. Which is missing?",
   "opts": [
    "Provenance",
    "Minimization",
    "Retention",
    "Lineage"
   ],
   "a": 3,
   "term": "Provenance vs. lineage",
   "def": "Provenance answers where data came from and whether it may be used; lineage answers how it got to the model and what was done to it.",
   "sec": 2,
   "why": "Naming sources is provenance. The missing piece is lineage: the transformations and versions between source and model.",
   "twin": "m09-2a"
  },
  {
   "id": "m09-2c",
   "lv": 2,
   "bok": "III.B",
   "q": "Why does unknown provenance of training data matter to a company that only deploys a vendor's model?",
   "opts": [
    "Without it, the company cannot judge the intellectual property, privacy or poisoning risk it inherits through the model's outputs",
    "It matters only to the vendor, because the deployer has no legal or reputational exposure from the training data",
    "It matters only for open-source models, because commercial vendors are required to license all their data",
    "It matters only if the company later decides to resell the vendor's model to its own customers"
   ],
   "a": 0,
   "term": "Data provenance",
   "def": "The origin and history of data or content: who created it, when, from what source, under what rights, and what has happened to it since.",
   "sec": 2,
   "why": "Risks in training data travel with the model into the deployer's outputs. Provenance is how the deployer judges what it is inheriting.",
   "c": [
    "C4"
   ]
  },
  {
   "id": "m09-2d",
   "lv": 2,
   "bok": "III.B",
   "q": "Why is a model reproducing a real customer's details in an output a training-data problem, not only an output problem?",
   "opts": [
    "Output problems are always caused by the user's prompt, so the training data is never involved",
    "It shows the model has an internet connection and is searching for customer records live",
    "It means the model is too small, and a larger model would never reproduce training details",
    "Models can memorize training data, so sensitive data in training becomes a disclosure risk in outputs"
   ],
   "a": 3,
   "term": "Memorization",
   "def": "A model reproducing fragments of its training data in outputs.",
   "sec": 3,
   "why": "Memorized training data can surface in outputs. The control sits upstream: keep sensitive data out of training, or de-identify it, and test for leakage.",
   "c": [
    "C8"
   ]
  },
  {
   "id": "m09-2e",
   "lv": 2,
   "bok": "III.B",
   "q": "Why should a deployer ask whether a vendor's fine-tuning corpus contains other clients' customer documents?",
   "opts": [
    "Other clients' documents always improve accuracy, so their presence is a sign of a well-built model",
    "It shows how the vendor treats client data, and whether the deployer's own data may end up training models for others",
    "Contracts never allow customer data in training, so the question only confirms what is already known",
    "It is relevant only to the other clients, since the deployer's data is protected by its own agreement"
   ],
   "a": 1,
   "term": "Customer data in training",
   "def": "Customer documents, from the company or other clients, used to train or fine-tune a model.",
   "sec": 3,
   "why": "If other clients' data went in, yours may be next. The answer tests the vendor's practices and the strength of your contract terms.",
   "c": [
    "C8"
   ]
  },
  {
   "id": "m09-2f",
   "lv": 2,
   "bok": "III.B",
   "q": "Why do the EU AI Act's data criteria for high-risk systems include being \"sufficiently representative\"?",
   "opts": [
    "Representative data is required so that the provider can sell the data set to other providers later",
    "Representativeness ensures the data set is large enough to be stored efficiently in the cloud",
    "Data that doesn't cover the people and cases the system will meet can make it perform badly or unfairly for some groups",
    "It is a privacy requirement meaning that every record must represent a real, identifiable person"
   ],
   "a": 2,
   "term": "Representative data",
   "def": "Training and testing data that covers the people, cases and conditions the system will meet in use.",
   "sec": 0,
   "why": "Article 10(3) ties data quality to the intended purpose. Gaps in coverage show up as poor or unfair performance for the groups left out.",
   "ds": {
    "review": "2026-12-04",
    "src": "EU AI Act Art. 10(3) text; high-risk application dates per Regulation (EU) 2026/1744"
   }
  },
  {
   "id": "m09-2g",
   "lv": 2,
   "bok": "III.B",
   "q": "Why record \"not disclosed\" in the inventory instead of leaving a training-data field blank?",
   "opts": [
    "A blank field would cause the inventory spreadsheet to fail its validation checks",
    "\"Not disclosed\" is a finding that can be counted and reported; a blank hides the same fact",
    "Vendors are legally required to disclose training data, so the entry proves a breach of law",
    "Leaving it blank implies the company has approved the vendor's data practices in full"
   ],
   "a": 1,
   "term": "Recording gaps in the inventory",
   "def": "Entering \"not disclosed\" or \"none provided\" so that missing evidence is visible and reportable.",
   "sec": 4,
   "why": "Concern C9 is about visibility. An explicit gap can be filtered and reported to leadership; a blank looks like work not done.",
   "c": [
    "C9"
   ]
  },
  {
   "id": "m09-2h",
   "lv": 2,
   "bok": "III.B",
   "q": "On a shared tracking sheet of the company's AI tools, a supplier wouldn't say where its training data came from. Why write \"not disclosed\" rather than leave the box empty?",
   "opts": [
    "So the sheet looks complete when it is shown to managers",
    "So the supplier is legally forced to answer the question",
    "So the gap shows up when someone reviews or counts the problems",
    "So the box can be deleted at the next review of the sheet"
   ],
   "a": 2,
   "term": "Recording gaps in the inventory",
   "def": "Entering \"not disclosed\" or \"none provided\" so that missing evidence is visible and reportable.",
   "sec": 4,
   "why": "Writing the gap down makes it visible and countable. An empty box can't be told apart from a question nobody asked.",
   "c": [
    "C9"
   ],
   "twin": "m09-2g"
  },
  {
   "id": "m09-3a",
   "lv": 3,
   "bok": "III.B",
   "q": "The DocAssist vendor's model card says fine-tuning data came from \"various industry sources,\" and a test output contains a customer name and policy number not in the prompt. What is the best next step?",
   "opts": [
    "Pause any transfer of company files, escalate the possible leak to privacy, and request written sources, rights and lineage records",
    "Ask the vendor to add an output filter for names and policy numbers, then proceed with the planned file transfer",
    "Accept the model card as the vendor's disclosure, since vendors are not obliged to share training data details",
    "Delete the test output and rerun the prompt until DocAssist produces a draft without personal details in it"
   ],
   "a": 0,
   "term": "Data provenance",
   "def": "The origin and history of data or content: who created it, when, from what source, under what rights, and what has happened to it since.",
   "sec": 2,
   "why": "The output suggests memorized customer data, so it is both a privacy issue and a provenance gap. A filter treats the symptom; the evidence request addresses the cause.",
   "c": [
    "C4",
    "C8"
   ]
  },
  {
   "id": "m09-3b",
   "lv": 3,
   "bok": "III.B",
   "q": "A vendor reports 93% accuracy on a test set drawn from the same corpus as its training data, deduplicated by exact match only. What should you do before relying on the figure?",
   "opts": [
    "Accept the figure, since exact-match deduplication removes every copy of the test examples from training",
    "Ask the vendor for a higher figure, because 93% falls short of what a production model should reach",
    "Treat the score as possibly inflated and test the model on a held-back sample of the company's own documents",
    "Rely on the figure only for marketing purposes and report a lower internal number to leadership"
   ],
   "a": 2,
   "term": "Test contamination",
   "def": "Overlap between training and test data that inflates measured performance.",
   "sec": 3,
   "why": "Exact-match deduplication leaves near-duplicates, so contamination is likely. Your own documents give an independent and more relevant measure."
  },
  {
   "id": "m09-3c",
   "lv": 3,
   "bok": "III.B",
   "q": "A supplier says its tool is 93% accurate, but it was checked on documents very like the ones it learned from. What should you do?",
   "opts": [
    "Trust the number, since the supplier ran the check itself",
    "Ask the supplier to round the number up to a cleaner figure",
    "Check it yourself on a sample of your own documents before trusting the number",
    "Ignore accuracy and decide on price alone"
   ],
   "a": 2,
   "term": "Test contamination",
   "def": "Overlap between training and test data that inflates measured performance.",
   "sec": 3,
   "why": "A check on near-identical material overstates accuracy. Testing on your own documents shows how it will really perform for you.",
   "twin": "m09-3b"
  },
  {
   "id": "m09-3d",
   "lv": 3,
   "bok": "III.B",
   "q": "The business owner wants to send 48,000 historical claim files, including medical letters, to the vendor for fine-tuning. Which requirement should be met first?",
   "opts": [
    "Confirm the files are stored in a format the vendor's training pipeline can process without conversion",
    "Confirm that the vendor will finish the fine-tuning within the six weeks proposed in its schedule",
    "Confirm a lawful basis and compatible purpose for using the files to train a model, and minimize or de-identify them",
    "Confirm that the business owner's budget covers the vendor's fee for processing 48,000 files"
   ],
   "a": 2,
   "term": "Purpose compatibility",
   "def": "Checking that data collected for one purpose may lawfully be used for another, such as training a model.",
   "sec": 1,
   "why": "Files collected to handle claims are not automatically available to train a model, and medical data needs extra care. Rights and minimization come before logistics.",
   "c": [
    "C8"
   ]
  },
  {
   "id": "m09-3e",
   "lv": 3,
   "bok": "III.B",
   "q": "Building DocAssist's Artifact 6 row, the vendor has named its base model provider but offers no documents on fine-tuning sources beyond the model card. What do you enter in the lineage and provenance evidence column?",
   "opts": [
    "\"Vendor-curated corpus,\" since that is how the vendor's model card describes the data",
    "\"None provided beyond model card assertion,\" with the date and the open evidence request",
    "Nothing until the vendor responds, so the inventory contains only confirmed facts",
    "\"Adequate,\" since the vendor has named its base model provider in writing"
   ],
   "a": 1,
   "term": "Recording gaps in the inventory",
   "def": "Entering \"not disclosed\" or \"none provided\" so that missing evidence is visible and reportable.",
   "sec": 4,
   "why": "The column records evidence received, not the vendor's claim. A dated gap with an open request is the honest entry and keeps the finding visible.",
   "c": [
    "C9"
   ]
  },
  {
   "id": "m09-3f",
   "lv": 3,
   "bok": "III.B",
   "q": "A vendor says its model is \"proprietary\" and cannot name the sources of its fine-tuning data or its base model. Which concern does this most directly raise, and what follows?",
   "opts": [
    "An undisclosed AI supply chain: record both as undisclosed and request disclosure before relying on the model",
    "A pricing concern: proprietary models cost more, so the contract value should be renegotiated",
    "An accessibility concern: undisclosed models may not support screen readers or other assistive tools",
    "No concern: proprietary models are, by definition, trained only on the vendor's own data"
   ],
   "a": 0,
   "term": "Undisclosed data and model supply chain",
   "def": "Reliance on training data and models whose sources the vendor cannot or will not disclose.",
   "sec": 3,
   "why": "Undisclosed data and undisclosed models are the same governance problem (C4). \"Proprietary\" describes ownership of the product, not the origin of its data.",
   "c": [
    "C4"
   ]
  },
  {
   "id": "m09-3g",
   "lv": 3,
   "bok": "III.B",
   "q": "Leadership asks which of the company's applications use models trained or fine-tuned on customer data, and which vendors could not say. What is the best way to answer reliably, now and next quarter?",
   "opts": [
    "Email each business owner and ask them to reply with what they believe their vendor does with data",
    "Search the vendors' websites for privacy statements and summarize what each one says about training",
    "Maintain Artifact 6 with training-data, lineage and customer-training columns for each application, including explicit gaps",
    "Answer from memory of recent assessments, and commission a full audit only if leadership asks again"
   ],
   "a": 2,
   "term": "AI Dependency & Model Inventory",
   "def": "An enterprise register of applications and the AI technologies and data practices behind them (Artifact 6).",
   "sec": 4,
   "why": "Concern C9 needs a standing inventory, not a one-off survey. Explicit gaps make the vendors that could not answer visible.",
   "c": [
    "C9"
   ]
  },
  {
   "id": "m09-3h",
   "lv": 3,
   "bok": "III.B",
   "q": "Your manager wants a list of every tool the company uses that learned from customer information, including tools where the supplier wouldn't say. What's the best way to keep that list reliable?",
   "opts": [
    "Ask each team once and paste their answers into an email",
    "Check the suppliers' websites whenever the manager asks",
    "Only list the tools where the supplier said yes",
    "Keep one shared register with a column for it, including \"supplier won't say\""
   ],
   "a": 3,
   "term": "AI Dependency & Model Inventory",
   "def": "An enterprise register of applications and the AI technologies and data practices behind them (Artifact 6).",
   "sec": 4,
   "why": "A maintained register answers the question every time, and the \"won't say\" entries are part of the answer.",
   "c": [
    "C9"
   ],
   "twin": "m09-3g"
  }
 ],
 "buildTitle": "Artifact 6: create the inventory and record DocAssist's data lineage",
 "build": [
  {
   "art": "a6",
   "rows": true,
   "cols": [
    "application",
    "ownership",
    "provider",
    "training_sources",
    "lineage",
    "customer_training"
   ],
   "minRows": 1,
   "title": "AI Dependency & Model Inventory: DocAssist's data row",
   "intro": "This creates Artifact 6. Add DocAssist's row with what the M9 scene revealed about its model and data. Record evidence, not claims, and write gaps explicitly. M11b completes the remaining columns.",
   "guide": {
    "application": "The application's name as the business knows it. Leadership cares because this is how they will look it up.",
    "ownership": "Who owns the model: the vendor, a third party, or a third-party model the vendor fine-tuned. \"Described by vendor as proprietary\" is honest when that is all you know.",
    "provider": "The foundation model provider underneath, named, or \"undisclosed.\" An unnamed provider is a supply-chain finding (C4).",
    "training_sources": "Pre-training and fine-tuning data sources as disclosed, or \"not disclosed.\" Leadership cares because unknown sources carry IP, privacy and poisoning risk.",
    "lineage": "The evidence actually received for provenance and lineage (data card, licences, version logs, attestation), or \"none provided.\" Record the evidence, not the vendor's description.",
    "customer_training": "Whether customer data, the company's or other clients', is used to train or fine-tune, and the contract clause that governs it. This is the C8 check."
   },
   "prompt": {
    "application": "What is the application called in the company's application inventory?",
    "ownership": "Based on the model card, who owns DocAssist's model: the vendor, the third-party provider, or both?",
    "provider": "Has the vendor named the base model's provider? If not, write \"undisclosed\" and the question you will ask.",
    "training_sources": "What did the vendor say about corpus v3's sources? Which parts are disclosed and which are not?",
    "lineage": "What evidence did the vendor provide or promise (partner agreements, a public-filings list)? What is missing for the older material?",
    "customer_training": "Is other clients' correspondence in the corpus? Would the company's own files be added? What contract term governs this today?"
   },
   "example": "DocAssist | Third-party foundation model fine-tuned by the vendor (vendor calls the result proprietary) | Licensed third-party model; provider not yet named | Corpus v3: partner correspondence and public filings disclosed; older material not disclosed | Partner agreements and filings list promised; none provided for older material (requested 4 Dec) | Yes, other clients' correspondence, consent unconfirmed; company files not to be added until resolved"
  }
 ],
 "criteria": [
  "DocAssist's row exists in Artifact 6 with all six columns completed.",
  "Model ownership and provider distinguish the vendor's fine-tuning from the third-party base model.",
  "Training-data sources separate what was disclosed from what was not.",
  "The lineage column records evidence received or \"none provided,\" not the vendor's description.",
  "Customer-data use covers both other clients' data and the company's own files, with the governing term or its absence."
 ],
 "explainPrompt": "Explain to a business owner the difference between data provenance and data lineage, and why \"various industry sources\" is not an answer.",
 "terms": [
  {
   "t": "Training, validation and testing data",
   "d": "Data that teaches the model, tunes it during development, and measures the finished model."
  },
  {
   "t": "Data provenance",
   "d": "The origin and history of data: who created it, when, from what source and under what rights."
  },
  {
   "t": "Data lineage",
   "d": "The path data takes from source to use, including each transformation and version."
  },
  {
   "t": "Test contamination",
   "d": "Overlap between training and test data that inflates measured performance."
  },
  {
   "t": "Memorization",
   "d": "A model reproducing fragments of its training data in outputs."
  },
  {
   "t": "Data poisoning",
   "d": "Deliberately corrupting training data so the model learns a planted behaviour."
  },
  {
   "t": "Datasheet for datasets",
   "d": "A document describing a data set's purpose, contents, collection and recommended uses."
  },
  {
   "t": "AI Dependency & Model Inventory",
   "d": "Artifact 6: an enterprise register of the AI technologies and data practices behind each application."
  }
 ],
 "refs": [
  {
   "t": "IAPP AIGP Body of Knowledge and study guide",
   "u": "https://iapp.org/certify/free-study-guides",
   "note": "Domain III.B"
  },
  {
   "t": "NIST AI 600-1 Generative AI Profile",
   "u": "https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf",
   "note": "content provenance (Appendix A) and actions GV-1.2-001, MP-2.1-001, MS-2.5-005, GV-1.6-003"
  },
  {
   "t": "Datasheets for Datasets (Gebru et al.)",
   "u": "https://arxiv.org/abs/1803.09010",
   "note": "the questions a data set's documentation should answer"
  }
 ]
};
