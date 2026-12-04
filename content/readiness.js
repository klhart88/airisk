/* Held-back AIGP readiness bank: used only by practice sets and the readiness view, never by module quizzes.
   Generated from tools/src/readiness.py by tools/gen_unit.py; edit the source, not this file. */
window.READINESS.push(...[
 {
  "id": "r1-01",
  "domain": "I",
  "bok": "I.A",
  "q": "A bank's fraud team trains a model on past transactions that were labelled \"fraud\" or \"not fraud\" so it can flag new ones. Which type of machine learning is this?",
  "opts": [
   "Unsupervised learning",
   "Supervised learning",
   "Reinforcement learning",
   "Generative pre-training"
  ],
  "a": 1,
  "why": "The model learns from labelled examples, which is supervised learning. Unsupervised learning finds patterns in unlabelled data, such as clustering customers."
 },
 {
  "id": "r1-02",
  "domain": "I",
  "bok": "I.A",
  "q": "A retailer groups customers into segments by purchasing behaviour without telling the model what the segments should be. Which technique is being used?",
  "opts": [
   "Unsupervised learning, such as clustering",
   "Supervised learning, such as classification",
   "Reinforcement learning, such as reward tuning",
   "Rule-based automation, such as a decision tree"
  ],
  "a": 0,
  "why": "No labels are provided, so the model discovers the groups itself. Classification would need labelled examples of each segment."
 },
 {
  "id": "r1-03",
  "domain": "I",
  "bok": "I.A",
  "q": "A model performs very well on its training data but poorly on new data from the same business process. What is the most likely cause?",
  "opts": [
   "Underfitting: it was too simple to learn the patterns in the training data",
   "Data drift: the business process changed after the model was deployed",
   "Concept drift: the definition of the target outcome changed over time",
   "Overfitting: it learned noise in the training data rather than general patterns"
  ],
  "a": 3,
  "why": "Strong training results with weak results on comparable new data is the signature of overfitting. Drift describes change after deployment, which this scenario doesn't involve."
 },
 {
  "id": "r1-04",
  "domain": "I",
  "bok": "I.A",
  "q": "Which description best matches the OECD's definition of an AI system, as updated in 2023?",
  "opts": [
   "Any software that automates a business process that a person previously carried out by hand",
   "A computer system that shows human-level general intelligence across a wide range of different tasks and settings",
   "A statistical model trained only on data that has been labelled by human experts",
   "A machine-based system that infers from its input how to generate outputs such as predictions, content or decisions"
  ],
  "a": 3,
  "why": "The OECD definition centres on inference from input to outputs that can influence environments. It doesn't require human-level intelligence or labelled data, and plain automation isn't enough."
 },
 {
  "id": "r1-05",
  "domain": "I",
  "bok": "I.A",
  "q": "A company uses a large model trained on broad data that can be adapted to many tasks, such as drafting, summarizing and classifying. What is this kind of model usually called?",
  "opts": [
   "A narrow expert system",
   "A discriminative classifier",
   "A foundation model",
   "A rules engine"
  ],
  "a": 2,
  "why": "Foundation models are trained on broad data and adapted to many downstream tasks. A discriminative classifier is built for one prediction task."
 },
 {
  "id": "r1-06",
  "domain": "I",
  "bok": "I.A",
  "q": "A model that predicted claim volumes well last year is now consistently wrong, although the model itself hasn't changed. Customer behaviour shifted after a new product launch. What is this?",
  "opts": [
   "Overfitting: the model memorized its training data and can't generalize to new data",
   "Drift: the data or relationships the model learned no longer match the real world",
   "Hallucination: the model is inventing outputs that aren't supported by its inputs",
   "Bias: the model was trained to favour one group of customers over another"
  ],
  "a": 1,
  "why": "A change in the real world that degrades an unchanged model is drift. It is one reason AI needs ongoing monitoring rather than a one-time test."
 },
 {
  "id": "r1-07",
  "domain": "I",
  "bok": "I.A",
  "q": "Why are AI systems often described as socio-technical?",
  "opts": [
   "Their risks and outcomes depend on how people, processes and context interact with the technology",
   "They are always designed by teams that include both social scientists and software engineers",
   "They must be approved by both a technical committee and a social impact board before use",
   "They are used mainly for social media and communications rather than business operations"
  ],
  "a": 0,
  "why": "NIST AI RMF 1.0 stresses that AI risk emerges from the interplay of technical and societal factors, such as who uses the output and how. It isn't about who designs the system."
 },
 {
  "id": "r1-08",
  "domain": "I",
  "bok": "I.A",
  "q": "A lender's credit model gives lower scores to applicants from certain neighbourhoods, which correlate with a protected characteristic, although that characteristic isn't an input. What is this an example of?",
  "opts": [
   "Proxy discrimination through correlated features",
   "Overfitting caused by a small training dataset",
   "A security failure caused by data poisoning",
   "A transparency failure caused by model opacity"
  ],
  "a": 0,
  "why": "A neutral-looking feature can stand in for a protected characteristic. Removing the protected attribute alone doesn't remove bias."
 },
 {
  "id": "r1-09",
  "domain": "I",
  "bok": "I.A",
  "q": "Which harm is best described as a harm to an ecosystem rather than to an individual or an organization?",
  "opts": [
   "A customer being wrongly refused a service they qualified for because of an inaccurate AI recommendation",
   "A company paying a regulatory fine after its AI tool exposed customers' personal data",
   "Many firms relying on one model provider, so a single failure disrupts a whole market at once",
   "An employee losing trust in a tool after it produced a misleading summary"
  ],
  "a": 2,
  "why": "Ecosystem harm affects interconnected systems, such as concentration on a single provider. The other options harm an individual or an organization."
 },
 {
  "id": "r1-10",
  "domain": "I",
  "bok": "I.A",
  "q": "A team wants to know why its deep learning model rejected a specific application, but even the developers can't trace the reasoning. Which characteristic of trustworthy AI is weakest here?",
  "opts": [
   "Security and resilience",
   "Validity, accuracy and reliability",
   "Explainability and interpretability",
   "Privacy enhancement"
  ],
  "a": 2,
  "why": "Not being able to explain an individual output is an explainability gap. The model may still be accurate, so validity isn't necessarily the weak point."
 },
 {
  "id": "r1-11",
  "domain": "I",
  "bok": "I.A",
  "q": "A generative AI tool produces a legal memo citing court cases that don't exist. Which risk does this illustrate?",
  "opts": [
   "Data poisoning: tampered data in the training set",
   "Confabulation: confident output not grounded in fact",
   "Model inversion: training data extracted from outputs",
   "Prompt injection: hidden instructions in the input"
  ],
  "a": 1,
  "why": "Invented citations are a classic confabulation (hallucination). The other three are security attacks, which nothing in the scenario points to."
 },
 {
  "id": "r1-12",
  "domain": "I",
  "bok": "I.B",
  "q": "A software company builds an AI recruiting tool and sells it under its brand. A retailer licenses the tool to screen job applicants. Which roles do they hold?",
  "opts": [
   "The software company is the provider; the retailer is the deployer",
   "The retailer is the provider; the software company is the deployer",
   "Both are providers, because both have a commercial interest",
   "Both are deployers, because neither built the base model"
  ],
  "a": 0,
  "why": "The party that develops and markets the system under its name is the provider; the party using it in its operations is the deployer."
 },
 {
  "id": "r1-13",
  "domain": "I",
  "bok": "I.B",
  "q": "A company is setting up AI governance for the first time. Which step should come first?",
  "opts": [
   "Buy an AI governance software platform to track every model in the company",
   "Ban all AI use until a complete set of policies has been written and approved",
   "Secure an accountable executive sponsor and define the governance body's mandate",
   "Ask each business unit to write its own AI policy to suit its local needs"
  ],
  "a": 2,
  "why": "Governance needs authority and a mandate before tools or policies. A ban or fully local policies would either stall the business or fragment the approach."
 },
 {
  "id": "r1-14",
  "domain": "I",
  "bok": "I.B",
  "q": "An AI governance committee includes data science, IT and the business, but not legal, privacy or compliance. What is the main risk of this make-up?",
  "opts": [
   "Decisions will take longer, because too many functions need to agree on each one",
   "Internal audit will lose its independence by having to fill the missing roles",
   "The committee will focus too much on ethics and not enough on business value",
   "Legal, privacy and regulatory issues may be missed until after an AI use is live"
  ],
  "a": 3,
  "why": "AI risk crosses functions. Leaving out legal, privacy and compliance creates blind spots on exactly the issues regulators examine."
 },
 {
  "id": "r1-15",
  "domain": "I",
  "bok": "I.B",
  "q": "A large company has AI uses in many business units with very different risk levels. Which governance model usually balances consistency and speed best?",
  "opts": [
   "A hybrid model: central policy and high-risk approvals, with local reviewers for low-risk uses",
   "A fully centralized model: one central team reviews and approves every AI use in the company",
   "A fully federated model: each business unit sets its own rules and approves its own uses",
   "An outsourced model: an external consultancy reviews and approves every AI use on request"
  ],
  "a": 0,
  "why": "Hybrid models keep standards consistent where risk is high while letting low-risk uses move quickly. Full centralization bottlenecks; full federation drifts."
 },
 {
  "id": "r1-16",
  "domain": "I",
  "bok": "I.B",
  "q": "Under the IIA Three Lines Model, where does the AI governance or AI risk function usually sit?",
  "opts": [
   "The first line: it owns, operates and manages each AI use day to day",
   "The third line: it gives independent assurance to the board",
   "Outside the model: AI risk isn't covered by the Three Lines Model",
   "The second line: it sets frameworks, advises and challenges the first line"
  ],
  "a": 3,
  "why": "AI governance sets standards and challenges business owners, which is a second-line role. Independent assurance belongs to internal audit."
 },
 {
  "id": "r1-17",
  "domain": "I",
  "bok": "I.B",
  "q": "A business unit deploys an AI chatbot for customers. When it gives wrong answers, the unit says the AI team is accountable because it approved the tool. Who should be accountable for the chatbot's outcomes?",
  "opts": [
   "The AI governance team, because it approved the tool before launch",
   "The business unit that deploys it, as owner of the use and its controls",
   "The chatbot vendor, because its product produced the wrong answers",
   "Internal audit, because it is responsible for checking all controls"
  ],
  "a": 1,
  "why": "Approval doesn't transfer ownership. The first line owns the risk of its own use; governance sets standards and the vendor owns its product."
 },
 {
  "id": "r1-18",
  "domain": "I",
  "bok": "I.B",
  "q": "A company wants staff to use AI tools safely. Which approach best meets the organizational expectation for AI awareness?",
  "opts": [
   "Role-based training: general guidance for all staff, deeper training for those who build, buy or approve AI",
   "A single annual e-learning module, identical for every employee, completed with a short multiple-choice quiz",
   "Training only for data scientists, since they are the ones who build and operate the models",
   "No formal training, since the acceptable-use policy already tells staff what they can do"
  ],
  "a": 0,
  "why": "Different roles carry different AI risks. Role-based training matches depth to responsibility; a policy alone doesn't build understanding."
 },
 {
  "id": "r1-19",
  "domain": "I",
  "bok": "I.B",
  "q": "Leadership asks the AI governance committee to set the company's risk appetite for AI. What does that mean in practice?",
  "opts": [
   "Listing every AI risk the company faces and assigning each a numeric score",
   "Stating how much and which kinds of AI risk the company will accept in pursuit of its goals",
   "Approving the annual budget for AI projects and setting financial targets for their expected returns",
   "Choosing which AI vendors the company will buy from over the next year"
  ],
  "a": 1,
  "why": "Risk appetite is a statement of the kinds and amount of risk accepted. It guides decisions such as which uses need high-level approval."
 },
 {
  "id": "r1-20",
  "domain": "I",
  "bok": "I.B",
  "q": "A company builds an AI tool on a provider's model, and fine-tunes it on its own data, for use by its own staff only. Which statement is most accurate?",
  "opts": [
   "It is both developer and deployer of the tool, with duties for building and for using it",
   "It is only a deployer, because the base model still belongs to the original model provider",
   "It has no governance duties, because the tool will only be used internally",
   "It is only a user, because its own staff are the ones operating the tool"
  ],
  "a": 0,
  "why": "Building and fine-tuning makes the company a developer of its tool; using it makes it a deployer. Internal use doesn't remove either set of duties."
 },
 {
  "id": "r1-21",
  "domain": "I",
  "bok": "I.B",
  "q": "Which practice best supports clear accountability for decisions about AI systems?",
  "opts": [
   "Documenting roles and decision rights, for example in a RACI, for each key AI decision",
   "Requiring every AI decision to be approved unanimously by the full governance committee",
   "Allowing whichever team first identifies an AI risk to decide how it is treated",
   "Assigning all AI decisions to the chief technology officer as a single owner"
  ],
  "a": 0,
  "why": "NIST AI RMF GOVERN 2.1 calls for documented roles and lines of communication. Unanimity diffuses ownership, and one person can't own every decision."
 },
 {
  "id": "r1-22",
  "domain": "I",
  "bok": "I.B",
  "q": "A company plans an AI tool that will affect how customers' claims are handled. Which stakeholders should governance make sure are considered?",
  "opts": [
   "Only the internal teams that will operate the tool every day",
   "Affected customers as well as internal users, owners and oversight functions",
   "Only the vendor and the procurement team that is negotiating the vendor's contract",
   "Only shareholders, since they bear the financial risk of the tool"
  ],
  "a": 1,
  "why": "Affected people hold no role in the system but carry the harm. Good governance considers them alongside internal stakeholders."
 },
 {
  "id": "r1-23",
  "domain": "I",
  "bok": "I.C",
  "q": "Staff are pasting customer data into free consumer AI chatbots to draft replies. Which policy response is most effective?",
  "opts": [
   "An acceptable-use policy naming approved tools and prohibited data, backed by an approved alternative",
   "A total ban on all AI tools, enforced by blocking every known AI website on the company's network and devices",
   "A reminder email asking staff to be careful with customer data when they use AI tools",
   "No action, since the chatbots' providers are responsible for protecting what users enter"
  ],
  "a": 0,
  "why": "Clear rules plus an approved alternative address shadow AI at its cause. A blanket ban tends to push use out of sight."
 },
 {
  "id": "r1-24",
  "domain": "I",
  "bok": "I.C",
  "q": "A company wants to know where AI is used across the business, including AI features in vendor tools. What should it establish first?",
  "opts": [
   "An AI ethics statement published on the company's website",
   "An AI inventory, linked to the application inventory and vendor records",
   "A list of the AI vendors that hold the company's largest annual contracts",
   "A training course on generative AI for the leadership team"
  ],
  "a": 1,
  "why": "You can't govern what you can't see. An inventory linked to existing records captures embedded AI as well as standalone tools."
 },
 {
  "id": "r1-25",
  "domain": "I",
  "bok": "I.C",
  "q": "A company's AI policy requires the same full review for every AI use, from spell-checkers to credit decisions. What is the main problem?",
  "opts": [
   "Without risk tiering, low-risk uses get stuck in review and high-risk uses don't get extra attention",
   "Every AI use should get the same full review, so the policy is working exactly as intended",
   "Full reviews are only legally required for the AI tools that the company designs and builds for itself",
   "The policy should exempt all vendor AI tools from review, because vendors carry the risk"
  ],
  "a": 0,
  "why": "Proportionality is a core principle. Risk tiering puts effort where harm is greatest and lets low-risk uses move."
 },
 {
  "id": "r1-26",
  "domain": "I",
  "bok": "I.C",
  "q": "During due diligence on an AI vendor, which contract term most directly protects against the vendor silently changing the model behind its product?",
  "opts": [
   "A duty to notify the customer before material changes to models or model providers",
   "A service-level agreement guaranteeing 99.9% uptime for the vendor's application",
   "A clause giving the customer ownership of all outputs produced by the application",
   "A limitation of liability capped at twelve months of fees paid to the vendor"
  ],
  "a": 0,
  "why": "Change notification addresses silent model changes directly. Uptime, output ownership and liability caps matter, but none of them reveal a model swap."
 },
 {
  "id": "r1-27",
  "domain": "I",
  "bok": "I.C",
  "q": "A vendor describes its AI as \"proprietary\" and refuses to say whether it relies on a third-party foundation model. What should third-party risk policy require?",
  "opts": [
   "Acceptance of the claim, since proprietary technology is protected as a trade secret",
   "Disclosure of the model supply chain before approval, or escalation if the vendor won't provide it",
   "Approval on condition that the vendor carries enough cyber insurance to cover any AI-related incidents",
   "Rejection of every vendor that uses any third-party model in its product"
  ],
  "a": 1,
  "why": "The model supply chain is its own risk dimension. Policy should require disclosure, with escalation if refused; automatic rejection of any third-party model is disproportionate."
 },
 {
  "id": "r1-28",
  "domain": "I",
  "bok": "I.C",
  "q": "A vendor tool approved two years ago adds a generative AI assistant in a routine update. Under a well-designed life-cycle policy, what should happen?",
  "opts": [
   "The new AI feature triggers a reassessment of the tool before the feature is enabled",
   "Nothing, because the tool was approved and updates are covered by the original approval",
   "The tool is removed immediately, because it now differs from the version that was approved",
   "The vendor is asked to re-sign the original contract with no changes to its terms"
  ],
  "a": 0,
  "why": "A new AI capability changes the risk profile, so it should trigger reassessment. Removing the tool outright is out of proportion."
 },
 {
  "id": "r1-29",
  "domain": "I",
  "bok": "I.C",
  "q": "A company is retiring an AI model that scored customer applications. Which step is most important to include in the decommissioning policy?",
  "opts": [
   "Decide what happens to the model, its data and logs, and keep records needed to explain past decisions",
   "Delete the model and all of its records immediately, so that no personal data remains after retirement at all",
   "Keep the model running in the background in case the replacement system performs worse",
   "Tell the vendor that supplied the training data that the model is no longer in use"
  ],
  "a": 0,
  "why": "Retirement has to balance data disposal with keeping what is needed to explain past decisions and meet retention duties."
 },
 {
  "id": "r1-30",
  "domain": "I",
  "bok": "I.C",
  "q": "An AI chatbot gives customers incorrect information about refunds for several days before anyone notices. Which policy would most help the company respond?",
  "opts": [
   "An AI incident response procedure covering detection, escalation, customer remediation and lessons learned",
   "A procurement policy requiring at least three competing bids before any new AI tool can be purchased by a team",
   "An acceptable-use policy reminding staff not to enter confidential data into AI tools",
   "A data retention policy setting how long chatbot transcripts are kept before deletion"
  ],
  "a": 0,
  "why": "Incident response addresses detection, escalation and fixing harm to customers. The other policies matter but don't govern the response."
 },
 {
  "id": "r1-31",
  "domain": "I",
  "bok": "I.C",
  "q": "A company's records retention policy predates AI. Staff now use an AI tool whose prompts and outputs inform decisions about customers. What is the best update to the policy?",
  "opts": [
   "Delete all prompts and outputs at the end of each day, so that no AI data is kept by the company",
   "Treat prompts and outputs that inform decisions as records, with retention set by what they support",
   "Keep every prompt and output indefinitely, in case any of them are needed for a future dispute",
   "Leave retention to the AI vendor, since the prompts and outputs are stored on the vendor's systems"
  ],
  "a": 1,
  "why": "AI outputs that inform decisions are records like any other. Deleting them daily loses evidence; keeping everything forever breaches storage limits; the vendor's defaults aren't the company's policy."
 },
 {
  "id": "r1-32",
  "domain": "I",
  "bok": "I.C",
  "q": "The AI governance lead grants an exception for a vendor whose model provider is outside the approved list. Which condition best keeps the exception under control?",
  "opts": [
   "Make the exception permanent, so the business unit doesn't need to ask for it again",
   "Set an expiry and review date, record its conditions and owner, and log it in the AI inventory",
   "Keep the exception informal, so the vendor relationship stays flexible for both sides",
   "Apply the exception to every vendor using the same provider, to avoid repeat reviews"
  ],
  "a": 1,
  "why": "Exceptions drift into permanent, invisible approvals unless they are time-limited, conditioned, owned and recorded. Extending one exception to every vendor skips their own reviews."
 },
 {
  "id": "r2-01",
  "domain": "II",
  "bok": "II.A",
  "q": "An EU bank's system rejects consumer loan applications automatically, with no person involved, and the applicant receives only the outcome. Under the GDPR, which provision is most directly engaged?",
  "opts": [
   "Article 22, on decisions based solely on automated processing with legal or similarly significant effects",
   "Article 20, on the right to receive personal data in a portable, machine-readable format",
   "Article 17, on the right to have personal data erased when it is no longer necessary",
   "Article 30, on the controller's duty to keep records of all its processing activities"
  ],
  "a": 0,
  "why": "A solely automated loan refusal has a legal or similarly significant effect, so Article 22 applies, with its safeguards of human intervention, the right to express a view and to contest. The other articles exist but don't address this decision."
 },
 {
  "id": "r2-02",
  "domain": "II",
  "bok": "II.A",
  "q": "An insurer plans to use an AI tool to analyse the medical records of hundreds of thousands of policyholders to flag claims for review. What must it do before starting, under the GDPR?",
  "opts": [
   "Notify every policyholder's doctor, because medical records were created by healthcare professionals",
   "Carry out a data protection impact assessment, because this is large-scale processing of health data",
   "Obtain approval from the national data protection authority, which must authorise all AI processing",
   "Appoint an EU representative, because AI processing of health data always needs one under the GDPR"
  ],
  "a": 1,
  "why": "Article 35 requires a DPIA where processing is likely to result in high risk, including large-scale processing of special category data. Prior authorisation and doctor notification aren't general requirements; an EU representative concerns non-EU controllers."
 },
 {
  "id": "r2-03",
  "domain": "II",
  "bok": "II.A",
  "q": "A company collected customer emails to handle complaints. Marketing now wants to use them to train a model that writes sales campaigns. Which GDPR principle is the main obstacle?",
  "opts": [
   "Storage limitation: the emails must be deleted as soon as each complaint has been formally closed",
   "Purpose limitation: the new use must be compatible with the purpose for which the data was collected",
   "Accuracy: the emails must be checked and corrected before any of them can be used for training",
   "Integrity and confidentiality: the emails must be encrypted before they are sent to a model"
  ],
  "a": 1,
  "why": "Reusing complaint data for sales model training is a new purpose, so it must pass the compatibility test or have its own lawful basis. The other principles still apply but aren't the main obstacle here."
 },
 {
  "id": "r2-04",
  "domain": "II",
  "bok": "II.A",
  "q": "A claims tool sends entire customer files to an external LLM, although the task only needs the policy number, claim date and incident description. Which principle does this most clearly breach?",
  "opts": [
   "Lawfulness: the company has no lawful basis at all for processing any of its customers' claim files",
   "Accountability: the company has failed to appoint a data protection officer to supervise the tool",
   "Data minimisation: only data adequate, relevant and limited to what is necessary should be processed",
   "Accuracy: the external model may change the customer data while it processes the claim files"
  ],
  "a": 2,
  "why": "Sending whole files when three fields would do is a minimisation failure. A lawful basis for claims handling likely exists; DPO appointment and accuracy are separate issues."
 },
 {
  "id": "r2-05",
  "domain": "II",
  "bok": "II.A",
  "q": "A vendor processes a company's customer documents to provide its AI service, and its terms also let it use those documents to improve its own models for all customers. How should the vendor's role be analysed?",
  "opts": [
   "Processor for delivering the service, but likely a controller for training its own models for its own purposes",
   "Processor for everything, because the company that collected the documents remains the only controller",
   "Controller for everything, because any AI vendor that touches personal data is automatically a controller",
   "Neither, because a vendor that only processes documents automatically falls outside the GDPR's scope"
  ],
  "a": 0,
  "why": "Roles follow purposes. Processing on the company's instructions is processor activity; deciding to train its own models for its own ends makes the vendor a controller for that processing, which needs its own lawful basis."
 },
 {
  "id": "r2-06",
  "domain": "II",
  "bok": "II.A",
  "q": "A company wants its AI assistant to read customers' medical letters to recommend hardship plans. It has identified legitimate interests as its lawful basis. What else does the GDPR require?",
  "opts": [
   "Nothing further, because legitimate interests covers all categories of personal data equally",
   "A condition under Article 9 for processing health data, in addition to the Article 6 lawful basis",
   "A separate contract with each customer, because health data can only be processed under a contract",
   "Approval from a medical ethics committee, because AI analysis of health data is treated as research"
  ],
  "a": 1,
  "why": "Health data is special category data. Processing it needs both an Article 6 basis and an Article 9 condition, such as explicit consent or another listed ground."
 },
 {
  "id": "r2-07",
  "domain": "II",
  "bok": "II.A",
  "q": "A customer subject to a solely automated decision asks the company to explain it. The company replies that the model is a trade secret and refuses to say anything about how it works. What is the main problem?",
  "opts": [
   "The GDPR requires the company to release the model's full source code and training data on request",
   "The GDPR requires meaningful information about the logic involved and the significance of the decision",
   "The GDPR allows trade-secret refusals only when the customer has not first exhausted a complaint",
   "The GDPR requires the explanation to come from the model provider rather than the company itself"
  ],
  "a": 1,
  "why": "Articles 13 to 15 require meaningful information about the logic involved in automated decision-making. Trade secrets can limit detail, but they don't justify saying nothing, and source code isn't required."
 },
 {
  "id": "r2-08",
  "domain": "II",
  "bok": "II.A",
  "q": "A company wants to rely on legitimate interests to fine-tune a model on customer support transcripts. According to the European Data Protection Board's approach, what must it be able to show?",
  "opts": [
   "That every customer gave explicit consent, because legitimate interests can't be used for model training",
   "That the transcripts were anonymised by the vendor, because only anonymous data may be used in training",
   "A legitimate interest, that the processing is necessary for it, and that individuals' rights don't override it",
   "That a court has approved the interest in advance, because training is a high-risk processing activity"
  ],
  "a": 2,
  "why": "The EDPB's December 2024 opinion on AI models applies the three-step legitimate interests test: interest, necessity and balancing. Consent and anonymisation are alternatives, not requirements."
 },
 {
  "id": "r2-09",
  "domain": "II",
  "bok": "II.A",
  "q": "A customer asks a company to erase their personal data, which was used months ago to fine-tune an in-house model. What is the most appropriate response?",
  "opts": [
   "Refuse outright, because once personal data has been used in training, erasure rights no longer apply",
   "Delete the customer's account record only, because a trained model never contains any personal data",
   "Delete the entire model at once, because the GDPR requires destroying any model trained on that person's data",
   "Assess whether the model retains the data and use available measures, such as retraining or output suppression"
  ],
  "a": 3,
  "why": "Erasure rights still apply, but models may or may not retain personal data. The company should assess that and use proportionate measures; blanket refusal or automatic model deletion are both wrong."
 },
 {
  "id": "r2-10",
  "domain": "II",
  "bok": "II.B",
  "q": "A hiring model never sees applicants' race, but it heavily penalises long commute distances. In the city where it is used, commute distance closely tracks racial segregation. What is the main legal risk?",
  "opts": [
   "Disparate impact, because a neutral factor that acts as a proxy can produce unlawful discrimination",
   "Disparate treatment, because the employer intended to exclude applicants from particular groups",
   "No discrimination risk, because the model does not use race or any other protected characteristic",
   "Only a privacy risk, because using applicants' home addresses requires their explicit consent"
  ],
  "a": 0,
  "why": "A neutral factor that tracks a protected characteristic can create disparate impact without intent. Excluding race doesn't remove that risk."
 },
 {
  "id": "r2-11",
  "domain": "II",
  "bok": "II.B",
  "q": "Testing shows an underwriting model's results differ significantly across racial groups. The lender says the model's factors are predictive. Under a disparate-impact analysis, what else matters?",
  "opts": [
   "Whether the model was built by a third-party vendor rather than by the lender itself",
   "Whether the lender disclosed in its privacy notice that an AI model was being used",
   "Whether the model's predictions were reviewed by a human before each decision",
   "Whether a less discriminatory alternative would meet the same legitimate business need"
  ],
  "a": 3,
  "why": "Even a predictive, justified practice can be unlawful if a less discriminatory alternative would serve the same need. Vendor origin and notices don't answer the question."
 },
 {
  "id": "r2-12",
  "domain": "II",
  "bok": "II.B",
  "q": "A designer generates an image entirely from a text prompt and asks to register copyright in it in the United States. What is the most likely outcome?",
  "opts": [
   "Registration refused for the AI-generated material, because US copyright requires human authorship",
   "Registration granted to the designer, because writing the prompt makes the designer the author",
   "Registration granted to the model provider, because its system created the expressive content",
   "Registration granted to both, because the work is a joint work of the designer and the AI system"
  ],
  "a": 0,
  "why": "The US Copyright Office and the courts require human authorship. Prompts alone don't make the user the author, and AI systems can't be authors."
 },
 {
  "id": "r2-13",
  "domain": "II",
  "bok": "II.B",
  "q": "Engineers paste proprietary source code into a free AI coding assistant whose terms allow the provider to retain inputs and use them to improve its services. Which legal interest is most directly at risk?",
  "opts": [
   "Patent protection, which is lost as soon as any code is shared outside the company",
   "Trade-secret protection, which depends on reasonable steps to keep the information secret",
   "Trademark protection, which requires the company to control every use of its brand",
   "Moral rights, which entitle the engineers to object to any modification of their code"
  ],
  "a": 1,
  "why": "Trade secrets are protected only while reasonable secrecy measures are kept. Disclosing them to a service that retains and reuses inputs undermines that. The other rights don't turn on this disclosure."
 },
 {
  "id": "r2-14",
  "domain": "II",
  "bok": "II.B",
  "q": "A company advertises that its AI claims assistant is \"99% accurate\" based on one internal test of twenty easy cases. Which law is most directly engaged?",
  "opts": [
   "Copyright law, because accuracy claims depend on who owns the model's training data",
   "Consumer protection law, because objective claims must be substantiated by adequate evidence",
   "Product liability law, because an advertising claim makes the product defective by itself",
   "Employment law, because the claims assistant replaces work done by employees"
  ],
  "a": 1,
  "why": "Under FTC Act Section 5 and similar laws, objective performance claims need a reasonable basis. Twenty easy cases don't substantiate \"99% accurate.\""
 },
 {
  "id": "r2-15",
  "domain": "II",
  "bok": "II.B",
  "q": "A US lender uses a complex machine-learning model and tells declined applicants only that they \"did not meet our scoring criteria.\" What is the main compliance problem?",
  "opts": [
   "ECOA prohibits lenders from using machine-learning models for any decision about consumer credit",
   "Regulation B requires the lender to give each declined applicant a copy of the scoring model",
   "The Fair Housing Act requires a human loan officer to sign every adverse action notice personally",
   "ECOA and Regulation B require the specific principal reasons for adverse action, whatever model is used"
  ],
  "a": 3,
  "why": "The duty to give specific principal reasons applies regardless of model complexity. Generic statements don't meet it; the law doesn't ban models or require disclosing them."
 },
 {
  "id": "r2-16",
  "domain": "II",
  "bok": "II.B",
  "q": "An AI-enabled medical scheduling device sold in the EU has a software defect that corrupts a patient's personal files. Under the revised EU Product Liability Directive, which statement is correct?",
  "opts": [
   "Software is a service, so the patient must sue in contract and prove the manufacturer's negligence",
   "Only physical injury is compensable, so the patient has no claim for the corrupted personal files",
   "The AI Act's penalty regime replaces product liability claims for any device that contains AI",
   "Software counts as a product, and destruction or corruption of non-professional data is compensable damage"
  ],
  "a": 3,
  "why": "Directive (EU) 2024/2853 treats software, including AI, as a product and adds loss or corruption of data not used for professional purposes as damage. The AI Act doesn't displace product liability."
 },
 {
  "id": "r2-17",
  "domain": "II",
  "bok": "II.B",
  "q": "A vendor's AI contract includes an IP indemnity that excludes outputs the customer modifies or combines with other content. Users routinely edit every output. What should the assessor flag?",
  "opts": [
   "Nothing, because any IP indemnity transfers all infringement risk to the vendor",
   "The exclusion may remove coverage from almost all actual use, so it should be negotiated",
   "That the customer should stop editing outputs so that the indemnity remains valid",
   "That the vendor's model must infringe copyright, otherwise it wouldn't limit the indemnity"
  ],
  "a": 1,
  "why": "An indemnity's value depends on its exclusions and cap. If normal use triggers an exclusion, the protection is largely illusory."
 },
 {
  "id": "r2-18",
  "domain": "II",
  "bok": "II.B",
  "q": "An AI video-interview tool scores candidates on speech patterns, and candidates with speech impairments consistently score lower. Under US employment law, what is the most relevant obligation?",
  "opts": [
   "The FCRA duty to give candidates a copy of any consumer report used before hiring",
   "The ECOA duty to give specific reasons when credit is denied to an applicant",
   "The ADA duty to avoid screening out disabled candidates and to provide reasonable accommodations",
   "The GLBA duty to protect the confidentiality of customers' financial information"
  ],
  "a": 2,
  "why": "The Americans with Disabilities Act bars selection criteria that screen out people with disabilities unless job-related, and requires reasonable accommodation. The other laws address different situations."
 },
 {
  "id": "r2-19",
  "domain": "II",
  "bok": "II.C",
  "q": "A bank deploys an AI system to evaluate the creditworthiness of individual loan applicants in the EU. How is it classified under the EU AI Act?",
  "opts": [
   "As prohibited, because AI may not be used in any decision that affects a person's finances",
   "As minimal risk, because credit decisions are already regulated by EU consumer credit law",
   "As high-risk, because creditworthiness evaluation of natural persons is listed in Annex III",
   "As a transparency-only system, because the bank must simply disclose that AI is used"
  ],
  "a": 2,
  "why": "Annex III point 5(b) lists creditworthiness evaluation and credit scoring of natural persons as high-risk. It isn't prohibited, and other laws don't take it out of scope."
 },
 {
  "id": "r2-20",
  "domain": "II",
  "bok": "II.C",
  "q": "An employer wants to use AI to infer employees' emotions from webcam images during meetings, to measure engagement. Under the EU AI Act, how is this treated?",
  "opts": [
   "High-risk, because employment uses are listed in Annex III and need a conformity assessment",
   "Permitted with notice, because employees only need to be told that emotion recognition is in use",
   "Minimal risk, because the system measures engagement rather than making decisions about staff",
   "Prohibited, because emotion recognition in the workplace is banned except for medical or safety reasons"
  ],
  "a": 3,
  "why": "Article 5 bans emotion recognition in workplaces and education, with narrow medical and safety exceptions. Notice doesn't cure a prohibited practice."
 },
 {
  "id": "r2-21",
  "domain": "II",
  "bok": "II.C",
  "q": "A payments company uses AI solely to detect fraudulent card transactions in the EU. Which statement about its AI Act classification is correct?",
  "opts": [
   "Fraud detection is expressly excluded from the Annex III credit-scoring point, so that point doesn't make it high-risk",
   "Fraud detection is listed as prohibited, because it involves profiling customers without their consent",
   "Fraud detection is always high-risk, because every AI system in financial services is high-risk",
   "Fraud detection is exempt from every AI Act provision, because financial regulators already supervise it"
  ],
  "a": 0,
  "why": "Annex III 5(b) excludes systems used to detect financial fraud. That doesn't exempt the system from other provisions, such as AI literacy or transparency where relevant."
 },
 {
  "id": "r2-22",
  "domain": "II",
  "bok": "II.C",
  "q": "A provider argues its Annex III employment system isn't high-risk because it only performs a preparatory task. The system ranks candidates by inferred personality traits. Is the argument sound?",
  "opts": [
   "No, because the system profiles natural persons, and profiling keeps an Annex III system high-risk",
   "Yes, because any preparatory task falls outside high-risk classification regardless of what it does",
   "Yes, because a recruiter reviews the ranking, which automatically removes the system from Annex III",
   "No, because the preparatory-task exception is only available to public authorities, not to companies"
  ],
  "a": 0,
  "why": "Article 6(3) allows certain narrow or preparatory systems out of high-risk, but never one that profiles natural persons. Human review isn't a condition of that test."
 },
 {
  "id": "r2-23",
  "domain": "II",
  "bok": "II.C",
  "q": "A company buys a general HR chatbot and reconfigures it, under its own brand, to score and rank job applicants. What is the likely consequence under the EU AI Act?",
  "opts": [
   "The original vendor automatically becomes responsible for the company's new hiring use",
   "The chatbot becomes a prohibited system, because it was modified after being placed on the market",
   "The company may become the provider of a high-risk system, with the provider's obligations",
   "Nothing changes, because the company bought the chatbot and remains only its deployer"
  ],
  "a": 2,
  "why": "Under Article 25, a deployer that rebrands, substantially modifies or changes the intended purpose of a system so it becomes high-risk takes on provider obligations."
 },
 {
  "id": "r2-24",
  "domain": "II",
  "bok": "II.C",
  "q": "A company launches a customer service chatbot in the EU that isn't obviously an AI system to users. Which AI Act obligation applies?",
  "opts": [
   "Registering the chatbot in the EU database as a high-risk system before it is made available",
   "Carrying out a fundamental rights impact assessment before each customer conversation begins",
   "Obtaining customers' explicit consent before any conversation, because chatbots are high-risk",
   "Informing people that they are interacting with an AI system, unless that is obvious from the context"
  ],
  "a": 3,
  "why": "Article 50 transparency duties require that people are told they're interacting with AI unless it's obvious. A chatbot isn't high-risk by default."
 },
 {
  "id": "r2-25",
  "domain": "II",
  "bok": "II.C",
  "q": "Which obligation applies to every provider of a general-purpose AI model under the EU AI Act, not only those with systemic risk?",
  "opts": [
   "Conducting adversarial testing and reporting serious incidents to the AI Office",
   "Obtaining a conformity assessment from a notified body before placing the model on the market",
   "Completing a fundamental rights impact assessment for each downstream deployer",
   "Putting in place a copyright policy and publishing a summary of the content used for training"
  ],
  "a": 3,
  "why": "Article 53 duties, including the copyright policy and training content summary, apply to all GPAI providers. Adversarial testing and incident reporting are additional duties for systemic-risk models."
 },
 {
  "id": "r2-26",
  "domain": "II",
  "bok": "II.C",
  "q": "A private bank deploys a high-risk credit-scoring system in the EU. Beyond its general deployer duties, what specific assessment must it carry out before first use?",
  "opts": [
   "A conformity assessment, which every deployer must complete for each high-risk system it uses",
   "A fundamental rights impact assessment, which Article 27 requires of credit-scoring deployers",
   "A cybersecurity certification, which the AI Act requires before any credit model is deployed",
   "An environmental impact assessment, which the AI Act requires for all financial AI systems"
  ],
  "a": 1,
  "why": "Article 27 requires a fundamental rights impact assessment from public bodies, private providers of public services, and deployers of Annex III 5(b) credit and 5(c) insurance systems. Conformity assessment is the provider's job."
 },
 {
  "id": "r2-27",
  "domain": "II",
  "bok": "II.C",
  "q": "A company is found to have placed a prohibited AI practice on the EU market. What is the maximum fine under the EU AI Act?",
  "opts": [
   "Up to EUR 20 million or 4% of worldwide annual turnover, whichever is higher",
   "Up to EUR 35 million or 7% of worldwide annual turnover, whichever is higher",
   "Up to EUR 15 million or 3% of worldwide annual turnover, whichever is higher",
   "Up to EUR 10 million or 2% of worldwide annual turnover, whichever is higher"
  ],
  "a": 1,
  "why": "Prohibited practices carry the top tier, EUR 35 million or 7%. EUR 20 million or 4% is the GDPR's top tier; EUR 15 million or 3% is the AI Act's tier for most other obligations."
 },
 {
  "id": "r2-28",
  "domain": "II",
  "bok": "II.C",
  "q": "A US insurer with no EU establishment uses an AI system whose outputs are used to make decisions about policyholders living in the EU. Does the EU AI Act apply?",
  "opts": [
   "No, because the Act applies only to organisations that are established or registered in the EU",
   "Yes, because the Act covers providers and deployers outside the EU where the system's output is used in the EU",
   "No, because the Act applies only to providers, and deployers outside the EU are always excluded",
   "Only if the insurer has more than 250 employees and its turnover exceeds EUR 50 million"
  ],
  "a": 1,
  "why": "Article 2 reaches third-country providers and deployers where the output is used in the EU, similar to the GDPR's extraterritorial reach."
 },
 {
  "id": "r2-29",
  "domain": "II",
  "bok": "II.C",
  "q": "A New York City employer uses an automated tool to screen job applicants. Under the city's Local Law 144, what is required?",
  "opts": [
   "An independent bias audit within the past year, a public summary of results, and notice to candidates",
   "A state licence for the tool, renewed annually, and a human interview for every rejected applicant",
   "Registration of the tool with the federal government and a conformity assessment by a notified body",
   "Explicit written consent from every applicant, and deletion of all applicant data within thirty days"
  ],
  "a": 0,
  "why": "Local Law 144 requires a bias audit by an independent auditor within one year before use, publication of a summary, and notice to candidates and employees."
 },
 {
  "id": "r2-30",
  "domain": "II",
  "bok": "II.D",
  "q": "A company's third-party review of an AI vendor checks only security certifications. Which NIST AI RMF category most directly calls for policies covering risks from third-party AI software and data?",
  "opts": [
   "GOVERN 6",
   "MAP 1",
   "MEASURE 3",
   "MANAGE 1"
  ],
  "a": 0,
  "why": "GOVERN 6 addresses AI risks and benefits from third-party software, data and other supply chain issues. MAP 1 establishes context, MEASURE 3 tracks risks over time, MANAGE 1 prioritises responses."
 },
 {
  "id": "r2-31",
  "domain": "II",
  "bok": "II.D",
  "q": "Before assessing an AI system's risks, a team documents its intended purpose, users, affected people, components and deployment context. Which NIST AI RMF function is this?",
  "opts": [
   "MAP",
   "GOVERN",
   "MEASURE",
   "MANAGE"
  ],
  "a": 0,
  "why": "MAP establishes the context needed to frame risks. GOVERN sets policy and culture, MEASURE assesses mapped risks, and MANAGE acts on them."
 },
 {
  "id": "r2-32",
  "domain": "II",
  "bok": "II.D",
  "q": "A team runs bias tests, accuracy evaluations and red-teaming on a model, and tracks the results over time. Which NIST AI RMF function does this activity mainly serve?",
  "opts": [
   "MAP",
   "GOVERN",
   "MEASURE",
   "MANAGE"
  ],
  "a": 2,
  "why": "MEASURE uses testing, evaluation, verification and validation (TEVV) to analyse and track risks. Acting on the results is MANAGE."
 },
 {
  "id": "r2-33",
  "domain": "II",
  "bok": "II.D",
  "q": "Monitoring shows a deployed model's error rate has risen sharply, and the team decides to roll back to the prior version and notify affected users. Which NIST AI RMF function covers this response?",
  "opts": [
   "MANAGE",
   "MEASURE",
   "MAP",
   "GOVERN"
  ],
  "a": 0,
  "why": "MANAGE covers prioritising and responding to risks, including incident response, recovery and decommissioning. MEASURE detected the problem; MANAGE acts on it."
 },
 {
  "id": "r2-34",
  "domain": "II",
  "bok": "II.D",
  "q": "In the NIST AI RMF, which trustworthiness characteristic is described as a necessary condition for the others?",
  "opts": [
   "Valid and reliable",
   "Explainable and interpretable",
   "Privacy-enhanced",
   "Accountable and transparent"
  ],
  "a": 0,
  "why": "The RMF presents valid and reliable as the base on which the other characteristics rest, with accountable and transparent spanning all of them."
 },
 {
  "id": "r2-35",
  "domain": "II",
  "bok": "II.D",
  "q": "A multinational wants independent, auditable proof that its AI governance meets an international standard, as it has for information security. Which option fits best?",
  "opts": [
   "Adoption of the NIST AI RMF Playbook's suggested actions",
   "Alignment with the OECD AI Principles' recommendations",
   "Use of ISO/IEC 22989's AI concepts and terminology",
   "Certification of its AI management system against ISO/IEC 42001"
  ],
  "a": 3,
  "why": "ISO/IEC 42001 is the certifiable AI management system standard. The NIST Playbook and OECD principles are voluntary guidance; 22989 is terminology."
 },
 {
  "id": "r2-36",
  "domain": "II",
  "bok": "II.D",
  "q": "A governance team needs guidance on how to assess an AI system's potential effects on individuals, groups and society, to support its management system. Which standard is designed for this?",
  "opts": [
   "ISO/IEC 22989",
   "ISO/IEC 27001",
   "ISO/IEC 42001 Annex B",
   "ISO/IEC 42005"
  ],
  "a": 3,
  "why": "ISO/IEC 42005 gives guidance on AI system impact assessment. 22989 is vocabulary, 27001 is information security management, and 42001 Annex B is implementation guidance for its controls."
 },
 {
  "id": "r2-37",
  "domain": "II",
  "bok": "II.D",
  "q": "A company wants a NIST resource that applies the AI RMF specifically to generative AI, listing risks such as confabulation and information integrity. What should it use?",
  "opts": [
   "NIST AI 100-1, Part 1 on framing risk",
   "The NIST Cybersecurity Framework 2.0",
   "The NIST Privacy Framework core",
   "NIST AI 600-1, the Generative AI Profile"
  ],
  "a": 3,
  "why": "NIST AI 600-1 is the RMF profile for generative AI, with twelve risks and suggested actions. AI 100-1 is the RMF itself; the Cybersecurity and Privacy Frameworks address other domains."
 },
 {
  "id": "r3-01",
  "domain": "III",
  "bok": "III.A",
  "q": "A retailer's product team wants to add an AI assistant to its returns process. Before any vendor is selected, which step should come first?",
  "opts": [
   "Define the business problem, intended use, affected people and success measures",
   "Run a proof of concept with the most widely used large language model",
   "Ask procurement to shortlist vendors that already serve the retail sector",
   "Draft the model card that will be published once the assistant is live"
  ],
  "a": 0,
  "why": "Design starts from the business context: problem, intended use, who is affected and how success is measured. Vendor choice and documentation follow from it."
 },
 {
  "id": "r3-02",
  "domain": "III",
  "bok": "III.A",
  "q": "An insurer is choosing between a rules-based workflow and a generative AI tool to route customer emails. Both meet the accuracy target. What should most influence the choice?",
  "opts": [
   "Whether the AI tool is newer and therefore more likely to be supported for longer",
   "Whether the added capability of the AI tool justifies its added risk for this use",
   "Whether the AI vendor offers a larger discount for a multi-year commitment",
   "Whether the AI tool would let the insurer describe the process as AI-driven"
  ],
  "a": 1,
  "why": "Part of design governance is asking whether AI is the right tool. If a simpler approach meets the need, extra AI risk needs a reason."
 },
 {
  "id": "r3-03",
  "domain": "III",
  "bok": "III.A",
  "q": "Which statement best describes ISO/IEC 42005?",
  "opts": [
   "Requirements for an AI management system against which organizations can be certified",
   "Guidance on assessing how an AI system and its foreseeable uses may affect people and society",
   "A vocabulary of AI concepts and terms shared across the ISO/IEC AI standards",
   "A technical specification for measuring the accuracy of machine learning models"
  ],
  "a": 1,
  "why": "ISO/IEC 42005:2025 gives guidance on AI system impact assessment. The management system standard is 42001, and the vocabulary standard is 22989."
 },
 {
  "id": "r3-04",
  "domain": "III",
  "bok": "III.A",
  "q": "A hospital group's AI impact assessment lists the clinicians who will use a triage tool but not the patients whose cases it ranks. What is the main weakness?",
  "opts": [
   "It names too many users, making the assessment hard to maintain",
   "It should list the vendor's engineers who built the triage model",
   "It focuses on users when it should focus on the hospital's finances",
   "It omits the people most directly affected by the tool's outputs"
  ],
  "a": 3,
  "why": "Affected people include those the outputs act upon, not only the users. Patients ranked by a triage tool are the group most exposed to its errors."
 },
 {
  "id": "r3-05",
  "domain": "III",
  "bok": "III.A",
  "q": "A lender's credit model is designed for consumer loans. Branch staff begin using its scores to set limits on small-business accounts. In impact assessment terms, what is this?",
  "opts": [
   "An approved secondary use, since the same customers may hold both account types",
   "Foreseeable misuse outside the intended use, which should be assessed and controlled",
   "A data quality issue, which is resolved by retraining the model on more data",
   "A vendor management issue, which belongs in the next contract renewal discussion"
  ],
  "a": 1,
  "why": "Using a model outside the population it was designed for is a predictable misuse. It should be anticipated in the assessment and prevented or assessed separately."
 },
 {
  "id": "r3-06",
  "domain": "III",
  "bok": "III.A",
  "q": "Which arrangement gives the strongest accountability for an AI impact assessment?",
  "opts": [
   "The vendor completes and signs the assessment, since it designed and built the system",
   "The assessor documents the findings and an accountable business owner signs off the residual impact",
   "The data science team signs off, since it understands the model's behaviour best",
   "The assessment is approved automatically once all fields in the template are completed"
  ],
  "a": 1,
  "why": "Sign-off by the person who answers for the business outcome ties the assessment to a decision. Assessors, vendors and data scientists contribute but don't own the use."
 },
 {
  "id": "r3-07",
  "domain": "III",
  "bok": "III.A",
  "q": "A software company plans to customize a third-party model for a client. Which technique would most likely embed the client's data in the model itself?",
  "opts": [
   "Fine-tuning the model on the client's documents",
   "Retrieving client documents at the time of each request",
   "Adjusting the system prompt with client-specific instructions",
   "Filtering outputs against a list of client-approved terms"
  ],
  "a": 0,
  "why": "Fine-tuning changes the model's weights using the data. Retrieval, prompts and filters leave the model unchanged."
 },
 {
  "id": "r3-08",
  "domain": "III",
  "bok": "III.A",
  "q": "A vendor's AI impact assessment was completed for model version 2. The client is about to deploy version 4. What should the client do?",
  "opts": [
   "Accept the version 2 assessment, since later versions are usually improvements",
   "Request an assessment that reflects version 4, and assess its own use against it",
   "Delay deployment until version 5 is released and assessed by the vendor",
   "Ask the vendor to sign a statement that version 4 behaves the same as version 2"
  ],
  "a": 1,
  "why": "An impact assessment is tied to the system assessed. Significant changes call for reassessment, and the deployer still assesses its own use."
 },
 {
  "id": "r3-09",
  "domain": "III",
  "bok": "III.A",
  "q": "A city council's AI chatbot will answer residents' questions about benefits. Which harm should the impact assessment weigh most heavily?",
  "opts": [
   "Council staff needing training time before they can supervise the chatbot",
   "The chatbot's hosting costs rising if more residents use it than expected",
   "Residents preferring the chatbot's tone to that of the council's call centre",
   "Residents receiving wrong eligibility information and missing benefits they are owed"
  ],
  "a": 3,
  "why": "Impact assessments weigh harms to people by likelihood and severity. Losing benefits through wrong information is a serious, plausible harm."
 },
 {
  "id": "r3-10",
  "domain": "III",
  "bok": "III.A",
  "q": "During design, a team records why it chose a particular model, the alternatives it rejected and the reasons. Why does this matter for governance?",
  "opts": [
   "It is required so that the model can be registered for patent protection",
   "It lets reviewers and auditors understand and challenge design decisions later",
   "It allows the team to reuse the model without any further testing",
   "It replaces the need for an impact assessment for the same system"
  ],
  "a": 1,
  "why": "A documented rationale makes design choices reviewable after the people involved have moved on. It complements, and does not replace, the impact assessment."
 },
 {
  "id": "r3-11",
  "domain": "III",
  "bok": "III.A",
  "q": "Under ISO/IEC 42005's approach, when should an AI system impact assessment be revisited?",
  "opts": [
   "Only when a regulator formally requests an updated assessment in writing",
   "When significant changes occur, such as a new use, new data or a changed environment",
   "Only at the end of the system's life, as part of decommissioning",
   "Only when the original assessor leaves the organization"
  ],
  "a": 1,
  "why": "Impact assessment runs across the life cycle and is revisited on significant change, not only on demand or at the end."
 },
 {
  "id": "r3-12",
  "domain": "III",
  "bok": "III.A",
  "q": "An organization already completes data protection impact assessments (DPIAs). Why might it still need AI impact assessments?",
  "opts": [
   "AI can cause harms that don't involve personal data, such as unfair outcomes or loss of a service",
   "DPIAs are no longer recognized under privacy law once a system uses any form of AI",
   "AI impact assessments are shorter, so they can replace DPIAs to save time",
   "DPIAs cover only paper records, while AI impact assessments cover digital data"
  ],
  "a": 0,
  "why": "A DPIA focuses on personal data risks. An AI impact assessment is broader, though it can reuse DPIA work where they overlap."
 },
 {
  "id": "r3-13",
  "domain": "III",
  "bok": "III.A",
  "q": "A bank's design review finds that a summarization tool trained on past case notes now suggests case outcomes. What design risk has emerged?",
  "opts": [
   "The capability has shifted from summarizing to recommending, and may reproduce past bias",
   "The tool has become faster, which may overload the case management system",
   "The tool now needs a larger licence, which raises the project's costs",
   "The case notes have become out of date, so they should be archived"
  ],
  "a": 0,
  "why": "Learning from outcomes can change what a tool does and carry forward patterns in past decisions. Both require reassessment."
 },
 {
  "id": "r3-14",
  "domain": "III",
  "bok": "III.A",
  "q": "A vendor provides an \"impact assessment\" that covers service availability, cybersecurity and contractual liability. What should the deployer conclude?",
  "opts": [
   "It is a complete impact assessment, since it covers the main technical risks",
   "It is a DPIA, so the deployer only needs to add an AI-specific annex to it",
   "It is a vendor risk assessment and doesn't assess effects on affected people",
   "It is a release readiness report, so the system can be deployed immediately"
  ],
  "a": 2,
  "why": "Availability, security and liability are risks to the vendor and its client. An impact assessment must address effects on individuals, groups and society."
 },
 {
  "id": "r3-15",
  "domain": "III",
  "bok": "III.B",
  "q": "A model developer keeps a record of each data source used in training, its licence, and every filtering and merging step before training. Which two concepts does this record support?",
  "opts": [
   "Data minimization and data retention",
   "Data encryption and data masking",
   "Data provenance and data lineage",
   "Data residency and data sovereignty"
  ],
  "a": 2,
  "why": "Sources and licences are provenance; the filtering and merging steps are lineage."
 },
 {
  "id": "r3-16",
  "domain": "III",
  "bok": "III.B",
  "q": "A healthcare AI developer wants to use patient records collected for treatment to train a diagnostic model. What must be established first?",
  "opts": [
   "That a lawful basis and compatible purpose exist for using the records to train the model",
   "That the records are stored in a format compatible with the training pipeline",
   "That the model will outperform the clinicians who currently make the diagnosis",
   "That the patients' records are from the last twelve months only"
  ],
  "a": 0,
  "why": "Data collected for one purpose is not automatically available for another. Lawful basis and purpose compatibility come before technical preparation."
 },
 {
  "id": "r3-17",
  "domain": "III",
  "bok": "III.B",
  "q": "Under the EU AI Act, which quality criteria apply to training, validation and testing data sets for high-risk AI systems?",
  "opts": [
   "Relevant, sufficiently representative and, as far as possible, free of errors and complete",
   "Larger than one million records and refreshed at least once every calendar year",
   "Collected only within the EU and stored on servers located inside the Union",
   "Anonymized in full so that no record relates to an identifiable natural person"
  ],
  "a": 0,
  "why": "Article 10(3) sets these criteria in view of the intended purpose. It does not set volume thresholds or require full anonymization.",
  "ds": {
   "review": "2026-12-04",
   "src": "EU AI Act (Regulation (EU) 2024/1689) as amended by Regulation (EU) 2026/1744"
  }
 },
 {
  "id": "r3-18",
  "domain": "III",
  "bok": "III.B",
  "q": "A fraud model performs well in testing but poorly in production. Investigation shows many test transactions also appeared in the training data. What is the problem called?",
  "opts": [
   "Concept drift after release",
   "Deliberate data poisoning",
   "Model inversion attack",
   "Test contamination (data leakage)"
  ],
  "a": 3,
  "why": "Overlap between training and test data inflates test results. Drift occurs after release; poisoning is deliberate corruption."
 },
 {
  "id": "r3-19",
  "domain": "III",
  "bok": "III.B",
  "q": "Which document is designed to record a data set's motivation, composition, collection process and recommended uses?",
  "opts": [
   "A datasheet for the data set",
   "A model card for the model",
   "A system security plan",
   "A data processing agreement"
  ],
  "a": 0,
  "why": "Datasheets (data cards) describe data sets. Model cards describe models; security plans and processing agreements serve other purposes."
 },
 {
  "id": "r3-20",
  "domain": "III",
  "bok": "III.B",
  "q": "A vendor cannot say where much of its fine-tuning corpus came from. Which risk is hardest for the deployer to rule out as a result?",
  "opts": [
   "That the corpus contains unlicensed, personal or deliberately corrupted data",
   "That the vendor's model responds more slowly than its competitors' models",
   "That the vendor's user interface is difficult for new employees to learn",
   "That the corpus was stored in a compressed format to save space"
  ],
  "a": 0,
  "why": "Without provenance, intellectual property, privacy and poisoning risks can't be assessed. Speed and usability are unrelated to the data's origin."
 },
 {
  "id": "r3-21",
  "domain": "III",
  "bok": "III.B",
  "q": "A credit scoring model was trained mostly on applicants from urban areas. It will be used nationally. Which data governance requirement is most at risk?",
  "opts": [
   "Retention of the training data for the period required by the records policy",
   "Encryption of the training data while it is stored on the developer's servers",
   "Minimization of the number of fields collected in the original applications",
   "Representativeness of the training data for the population the model will serve"
  ],
  "a": 3,
  "why": "Data that doesn't reflect the deployment population can produce poor or unfair results for under-represented groups."
 },
 {
  "id": "r3-22",
  "domain": "III",
  "bok": "III.B",
  "q": "Under NIST AI 600-1, which of these is named as one of the four primary considerations for generative AI risk management?",
  "opts": [
   "Cost optimization",
   "Model compression",
   "Content provenance",
   "Vendor consolidation"
  ],
  "a": 2,
  "why": "NIST AI 600-1 names governance, content provenance, pre-deployment testing and incident disclosure as primary considerations."
 },
 {
  "id": "r3-23",
  "domain": "III",
  "bok": "III.B",
  "q": "During a demo, a generative model outputs a real person's address that was not in the prompt. What does this most likely indicate?",
  "opts": [
   "The user entered the address in an earlier, unrelated session",
   "The model memorized personal data from its training data",
   "The model is connected to a live public address directory",
   "The address was generated at random and matches by chance"
  ],
  "a": 1,
  "why": "Reproducing details absent from the prompt suggests memorization. The control is upstream: keep such data out of training or de-identify it, and test for leakage."
 },
 {
  "id": "r3-24",
  "domain": "III",
  "bok": "III.B",
  "q": "An organization builds an inventory of its AI applications. Which addition best supports oversight of training-data risk across vendors?",
  "opts": [
   "Columns for training-data sources, lineage evidence and customer data used for training, with gaps recorded explicitly",
   "A column for each vendor's annual revenue and its number of customers in the organization's sector",
   "A column for the date each application was first demonstrated to the business owner",
   "A column for the number of users of each application in each department"
  ],
  "a": 0,
  "why": "An inventory that records data practices, including where vendors could not answer, gives an enterprise view of training-data risk."
 },
 {
  "id": "r3-25",
  "domain": "III",
  "bok": "III.B",
  "q": "A vendor states its model was trained on \"high-quality licensed data\" but provides nothing further. How should an assessor treat this?",
  "opts": [
   "As sufficient evidence, since vendors are legally liable for false statements",
   "As irrelevant, since deployers have no interest in a vendor's training data",
   "As an assertion: record it, request supporting evidence, and note the evidence gap",
   "As proof of compliance with the EU AI Act's data governance requirements"
  ],
  "a": 2,
  "why": "A statement without supporting documents is weak evidence. The assessor records it, asks for evidence, and keeps the gap visible."
 },
 {
  "id": "r3-26",
  "domain": "III",
  "bok": "III.B",
  "q": "A company plans to label historical complaint letters to train a classifier. Which governance step most reduces the risk of biased labels?",
  "opts": [
   "Using a single experienced labeller so that every label is applied consistently",
   "Letting the model label the data itself after a short initial training run",
   "Labelling only the most recent letters so the data is as current as possible",
   "Documenting labelling guidelines, using several labellers and checking their agreement"
  ],
  "a": 3,
  "why": "Clear guidelines, multiple labellers and agreement checks expose inconsistency and individual bias. A single labeller or self-labelling hides it."
 },
 {
  "id": "r3-27",
  "domain": "III",
  "bok": "III.B",
  "q": "A team fills gaps in its training data with synthetic records produced by another model. What governance practice should accompany this?",
  "opts": [
   "Label and track the synthetic data separately and test for errors it may amplify",
   "Mix the synthetic data with real data so the model cannot tell them apart",
   "Delete the original real data once the synthetic records have been generated",
   "Report the synthetic data as real data to keep the documentation simple"
  ],
  "a": 0,
  "why": "Synthetic data can carry and amplify its generator's errors. Tracking it separately preserves lineage and allows targeted testing."
 },
 {
  "id": "r3-28",
  "domain": "III",
  "bok": "III.C",
  "q": "A team is preparing an AI system for release. Which practice makes the go/no-go decision most defensible?",
  "opts": [
   "Agreeing release criteria before testing and recording evidence against each one",
   "Testing until the results look good and then writing criteria that match them",
   "Releasing once the vendor confirms its own internal tests have been passed",
   "Releasing on the planned date and setting criteria for the next version"
  ],
  "a": 0,
  "why": "Criteria set in advance prevent the goalposts moving. Evidence against each criterion makes the decision reviewable."
 },
 {
  "id": "r3-29",
  "domain": "III",
  "bok": "III.C",
  "q": "Why does NIST AI 600-1 caution against relying only on pre-deployment benchmark results?",
  "opts": [
   "Benchmarks are confidential and cannot be shared with the deploying organization",
   "Benchmarks are only valid for traditional machine learning, not generative models",
   "Benchmarks often fail to predict how a system behaves in its real deployment context",
   "Benchmarks always overstate performance because vendors design them to do so"
  ],
  "a": 2,
  "why": "The profile notes that lab benchmarks often fail to predict real-world behaviour, which is why testing in context and monitoring matter."
 },
 {
  "id": "r3-30",
  "domain": "III",
  "bok": "III.C",
  "q": "Six months after launch, a document classifier's accuracy has slowly declined, although nobody changed the model. What is the most likely explanation?",
  "opts": [
   "Poisoning: an attacker has corrupted the original training data set",
   "Contamination: the test set was drawn from the training data",
   "Memorization: the model has begun reproducing its training examples",
   "Drift: the incoming documents or their relationship to the labels have changed"
  ],
  "a": 3,
  "why": "Performance can decline after release as inputs change, even with no change to the model. Monitoring is the control."
 },
 {
  "id": "r3-31",
  "domain": "III",
  "bok": "III.C",
  "q": "Which of the following is a corrective control for an AI system?",
  "opts": [
   "Reviewing a weekly sample of outputs for errors against source documents",
   "Requiring sign-off on the impact assessment before the system goes live",
   "Rolling back to the previous model version after a confirmed problem",
   "Including a model-change notice clause in the vendor contract"
  ],
  "a": 2,
  "why": "Corrective controls fix a problem once found. Sampling is detective; sign-off and contract clauses are preventive."
 },
 {
  "id": "r3-32",
  "domain": "III",
  "bok": "III.C",
  "q": "A SaaS vendor's AI outputs change noticeably one weekend, and the vendor's release notes show nothing. What should the deploying organization suspect first?",
  "opts": [
   "A change in the organization's own users' expectations of the outputs",
   "A change to the underlying model, version or provider that was not announced",
   "A fault in the organization's internet connection to the vendor's service",
   "A licensing problem that has reduced the features available to the account"
  ],
  "a": 1,
  "why": "Unexplained behaviour change with no release is a classic sign of a silent model change upstream, for example a provider auto-upgrade."
 },
 {
  "id": "r3-33",
  "domain": "III",
  "bok": "III.C",
  "q": "Which control lets a deployer detect a vendor's unannounced model change without relying on the vendor?",
  "opts": [
   "Reading the vendor's quarterly newsletter for announcements of product changes",
   "Running fixed reference inputs on a schedule and comparing outputs to a baseline",
   "Asking the vendor's account manager at each annual contract review meeting",
   "Relying on the vendor's independent audit report covering its change process"
  ],
  "a": 1,
  "why": "A fixed test set gives the deployer its own detector. The other options depend on the vendor telling the deployer, or come too late."
 },
 {
  "id": "r3-34",
  "domain": "III",
  "bok": "III.C",
  "q": "A monitoring report shows an AI tool's override rate jumped from 5% to 30% in a week. Under a well-designed monitoring control, what should happen next?",
  "opts": [
   "The figure is noted in the monthly report and reviewed at the next scheduled meeting",
   "The threshold breach is escalated to the named owner, who investigates within the agreed time",
   "The override option is removed so that staff accept the tool's outputs more often",
   "The vendor is asked to explain the figure at the next annual contract review"
  ],
  "a": 1,
  "why": "A monitoring control has a threshold, an owner and an escalation path. A jump this large should trigger them, not wait for routine reporting."
 },
 {
  "id": "r3-35",
  "domain": "III",
  "bok": "III.C",
  "q": "An AI tool wrongly flagged 200 customers as high risk over two weeks before the error was found. After fixing the tool, what remains essential?",
  "opts": [
   "Identifying and correcting the outcomes for the affected customers and recording the root cause",
   "Issuing a public statement that the tool has been fixed and is now reliable",
   "Retraining the staff who used the tool on how to use it more carefully",
   "Replacing the tool's vendor before the end of the current financial year"
  ],
  "a": 0,
  "why": "Fixing the tool stops new harm; people already affected still need remediation, and the root cause shows which control failed."
 },
 {
  "id": "r3-36",
  "domain": "III",
  "bok": "III.C",
  "q": "Under the EU AI Act, a provider of a high-risk AI system learns of a serious incident involving a person's death. What is the outer reporting deadline?",
  "opts": [
   "No later than 72 hours after becoming aware",
   "No later than 30 days after becoming aware",
   "No later than the next annual report",
   "No later than 10 days after becoming aware"
  ],
  "a": 3,
  "why": "Article 73 sets 10 days for a death, 2 days for widespread infringement or critical infrastructure disruption, and 15 days otherwise. 72 hours is the GDPR breach period.",
  "ds": {
   "review": "2026-12-04",
   "src": "EU AI Act (Regulation (EU) 2024/1689) as amended by Regulation (EU) 2026/1744"
  }
 },
 {
  "id": "r3-37",
  "domain": "III",
  "bok": "III.C",
  "q": "Under the EU AI Act, a deployer of a high-risk AI system identifies a serious incident. What is the deployer's duty?",
  "opts": [
   "Do nothing, since only providers have obligations relating to serious incidents",
   "Suspend the system permanently and destroy all logs relating to the incident",
   "Inform the provider immediately, and then the relevant parties and authorities as required",
   "Publish details of the incident on its website within 24 hours"
  ],
  "a": 2,
  "why": "Deployers must inform the provider first when they identify a serious incident; the provider carries the reporting duty to market surveillance authorities.",
  "ds": {
   "review": "2026-12-04",
   "src": "EU AI Act (Regulation (EU) 2024/1689) as amended by Regulation (EU) 2026/1744"
  }
 },
 {
  "id": "r3-38",
  "domain": "III",
  "bok": "III.C",
  "q": "A company's AI assessment file was completed at approval two years ago and never revisited. The vendor has since added features and changed models. What practice was missing?",
  "opts": [
   "Periodic reassessment by risk tier plus reassessment on each change trigger",
   "An initial assessment, since the approval appears to have skipped one",
   "A larger approval committee, so that more reviewers saw the original file",
   "A longer initial assessment covering possible future vendor changes"
  ],
  "a": 0,
  "why": "Assessments go stale. Periodic review and change-triggered reassessment keep them current; a longer initial assessment can't predict future changes."
 },
 {
  "id": "r3-39",
  "domain": "III",
  "bok": "III.C",
  "q": "According to the NIST AI RMF, MANAGE 2.4 concerns which capability?",
  "opts": [
   "Mechanisms to calculate the return on investment of AI systems after deployment",
   "Mechanisms to translate AI system outputs into multiple languages for users",
   "Mechanisms to supersede, disengage or deactivate AI systems that perform outside intended use",
   "Mechanisms to accelerate the training of AI systems using specialized hardware"
  ],
  "a": 2,
  "why": "MANAGE 2.4 covers the ability, with assigned responsibilities, to supersede, disengage or deactivate an AI system. It should be planned before it is needed."
 },
 {
  "id": "r3-40",
  "domain": "III",
  "bok": "III.C",
  "q": "During an AI incident investigation, the team cannot tell which customers received outputs from the faulty model version. Which practice would have prevented this?",
  "opts": [
   "Encrypting all outputs before they are sent to users",
   "Logging inputs, outputs and the model version for each request",
   "Limiting the number of users who can access the system",
   "Requiring users to rate each output on a five-point scale"
  ],
  "a": 1,
  "why": "Logs that tie each output to a model version make impact assessment of an incident possible. Without them, the affected population is guesswork."
 },
 {
  "id": "r3-41",
  "domain": "III",
  "bok": "III.C",
  "q": "A vendor contract for an AI service is being negotiated. Which clause best addresses the risk of silent model changes?",
  "opts": [
   "A cap on annual price increases tied to an inflation index over the contract term",
   "Advance notice of changes to the model, version or provider, with a right to test before adoption",
   "A commitment that the vendor's support desk responds to tickets within four hours",
   "A requirement that the vendor's staff complete annual security awareness training"
  ],
  "a": 1,
  "why": "Notice plus a right to test is the preventive control for silent changes. It should be paired with the deployer's own detection."
 },
 {
  "id": "r4-01",
  "domain": "IV",
  "bok": "IV.A",
  "q": "A regional lender wants an AI tool to help underwriters read bank statements. Before comparing vendors, what should the governance team establish first?",
  "opts": [
   "Which vendor offers the largest model and the most features at the lowest per-seat price",
   "Whether competitors have already deployed similar tools and what results they have published",
   "The business goal, performance needs, available data and whether staff are ready to use the output",
   "Which cloud region the vendor uses, since data location decides everything else in the review"
  ],
  "a": 2,
  "why": "Deployment decisions start with context: goals, performance needs, data, ethics and workforce readiness. Vendor features and location come later."
 },
 {
  "id": "r4-02",
  "domain": "IV",
  "bok": "IV.A",
  "q": "A hospital network needs to classify incoming referral letters into twelve fixed categories, with measurable accuracy. Which model type best fits the need?",
  "opts": [
   "A large generative model, because it can write a fresh explanation for every classification",
   "A multimodal model, because referral letters always include images that must be analyzed",
   "An agentic system, because classification requires the model to call tools for each letter",
   "A classic (discriminative) classifier, because its errors are measurable labels against a test set"
  ],
  "a": 3,
  "why": "A fixed-label task with measurable accuracy suits a classic classifier. Generative output adds hallucination risk the task doesn't need."
 },
 {
  "id": "r4-03",
  "domain": "IV",
  "bok": "IV.A",
  "q": "A retailer chooses to run an open-weight model on its own servers rather than use a provider's API. Which responsibility shifts most clearly to the retailer?",
  "opts": [
   "Negotiating the provider's data retention terms for each request sent",
   "Security patching, testing and monitoring of the model it now runs",
   "Obtaining the provider's notice before each model version is retired",
   "Paying the provider per token for every request processed in production"
  ],
  "a": 1,
  "why": "Self-hosting open weights gives control, and moves the duties a provider would otherwise carry to whoever runs the model."
 },
 {
  "id": "r4-04",
  "domain": "IV",
  "bok": "IV.A",
  "q": "A field-inspection app must work offline in remote areas and keep photos on the device. Which deployment option best fits?",
  "opts": [
   "A large model reached through a provider's cloud API",
   "An on-premises model in the company's data center",
   "A vendor SaaS tool with a nightly batch upload",
   "Edge deployment of a small model on the device"
  ],
  "a": 3,
  "why": "Edge deployment runs a small model locally: it works offline and keeps data on the device, at the cost of harder updates and monitoring."
 },
 {
  "id": "r4-05",
  "domain": "IV",
  "bok": "IV.A",
  "q": "An insurer's AI assistant must answer questions using the latest version of its policy manuals, which change monthly. Which enhancement technique best fits?",
  "opts": [
   "Fine-tuning the model on the manuals once a quarter",
   "A longer system prompt summarizing last year's manuals",
   "Retrieval-augmented generation over the current manuals",
   "Training a new model from scratch on the manuals"
  ],
  "a": 2,
  "why": "RAG retrieves current content at request time, so monthly changes are reflected without retraining. Fine-tuning would lag behind each change."
 },
 {
  "id": "r4-06",
  "domain": "IV",
  "bok": "IV.A",
  "q": "A vendor proposes an agentic version of its scheduling tool that can book, cancel and email on staff's behalf. What risk most distinguishes it from the current suggestion-only version?",
  "opts": [
   "Errors and manipulated inputs can now become actions taken in other systems",
   "The model will need far more training data before it can be used in production",
   "Staff will no longer be able to read the tool's suggestions before they appear",
   "The tool will have to be hosted on-premises because agents can't run in the cloud"
  ],
  "a": 0,
  "why": "Agentic architectures act through tools. Permissions, confirmation steps and the ability to stop the agent become central controls."
 },
 {
  "id": "r4-07",
  "domain": "IV",
  "bok": "IV.A",
  "q": "A company has approved Provider Q's models on its enterprise AI platform. A sales vendor's app calls Provider Q's model from the vendor's own account. How should the governance team view the vendor app?",
  "opts": [
   "As already approved, because Provider Q's models passed review on the enterprise platform",
   "As a separate decision, because the contract, data terms and controls differ from the platform's",
   "As prohibited, because only the enterprise platform may ever call Provider Q's models",
   "As out of scope, because the vendor rather than the company is Provider Q's customer"
  ],
  "a": 1,
  "why": "Approval attaches to an arrangement. The same provider under a vendor's account and terms is a distinct governance decision."
 },
 {
  "id": "r4-08",
  "domain": "IV",
  "bok": "IV.A",
  "q": "A vendor's AI feature uses a provider outside the company's approved list. The vendor names the provider and shares its data terms. Under a three-scenario approval model, what is the expected handling?",
  "opts": [
   "Standard application-level review, as for any approved provider",
   "Withholding approval until the vendor moves to an approved provider",
   "A provider assessment, or a time-limited policy exception with conditions",
   "Approval by the business owner, who carries the operational risk"
  ],
  "a": 2,
  "why": "A named provider outside the approved list is the new-provider scenario: assess it, or except it with conditions and an expiry."
 },
 {
  "id": "r4-09",
  "domain": "IV",
  "bok": "IV.A",
  "q": "A vendor cannot say which model provider its product uses and admits it switches providers to manage cost. Under a three-scenario approval model, what is the right handling?",
  "opts": [
   "Grant a short policy exception while the vendor gathers details",
   "Withhold approval until transparency and controls are sufficient",
   "Approve under standard review, since provider choice is the vendor's",
   "Run a provider assessment on the provider used most often last month"
  ],
  "a": 1,
  "why": "An undisclosed or uncontrolled provider can't be assessed or excepted. Approval waits for transparency."
 },
 {
  "id": "r4-10",
  "domain": "IV",
  "bok": "IV.A",
  "q": "A vendor's product calls a model through an alias that updates to each new version automatically. What is the main governance concern?",
  "opts": [
   "The newest version will always be slower than the last",
   "Aliases are only permitted for open-weight models",
   "The alias exposes the company's data to other clients",
   "The assessed model can change without notice or review"
  ],
  "a": 3,
  "why": "An auto-updating alias means the model in production may no longer be the one assessed. Pinning plus notice addresses it."
 },
 {
  "id": "r4-11",
  "domain": "IV",
  "bok": "IV.A",
  "q": "A logistics firm plans to fine-tune a third-party model on its customer complaint history. Which question matters most before agreeing?",
  "opts": [
   "Whether the fine-tuned model will answer faster than the base model does",
   "Who owns the tuned model, who else may use it, and whether it can be deleted",
   "Whether the provider will feature the firm in its marketing case studies",
   "Whether the complaint history is long enough to fill the model's context"
  ],
  "a": 1,
  "why": "Fine-tuning embeds data in model weights. Ownership, reuse and deletion decide whether the firm keeps control of its data."
 },
 {
  "id": "r4-12",
  "domain": "IV",
  "bok": "IV.A",
  "q": "A company deploys a vendor's general-purpose chatbot and re-labels it under its own brand for use in a high-risk setting in the EU. Under the EU AI Act, what is the key consequence?",
  "opts": [
   "The company may be treated as the provider of the high-risk system, with provider obligations",
   "The vendor's provider obligations are cancelled, and the system leaves the Act's scope",
   "The company must register as a general-purpose model provider with the AI Office",
   "The company must obtain the vendor's written consent before each customer interaction"
  ],
  "a": 0,
  "why": "Article 25(1) treats a party that puts its name or trademark on a high-risk system, or changes its purpose so it becomes high-risk, as its provider."
 },
 {
  "id": "r4-13",
  "domain": "IV",
  "bok": "IV.A",
  "q": "A vendor's app normally uses an approved model but, during outages, silently routes requests to a second provider. What should the assessor require?",
  "opts": [
   "Nothing further, as the approved model handles nearly all requests",
   "Disclosure of the fallback provider for assessment, or disabling the fallback",
   "A discount on the subscription to reflect the lower-quality fallback",
   "A monthly uptime report showing how often outages occur and how long each one lasted"
  ],
  "a": 1,
  "why": "Any provider that receives company data must be known and assessed. An undisclosed fallback is an uncontrolled path."
 },
 {
  "id": "r4-14",
  "domain": "IV",
  "bok": "IV.A",
  "q": "A bank is choosing between a vendor tool that calls a model from the vendor's account and one that calls the same model through the bank's own approved AI platform. Everything else is equal. Which is generally preferable, and why?",
  "opts": [
   "The vendor route, because the vendor has tested its own account configuration more",
   "The platform route, because the bank's contract, logging and version control then apply",
   "Either, because the same model behaves identically wherever it is called from",
   "The vendor route, because keeping calls off the platform limits the bank's liability"
  ],
  "a": 1,
  "why": "Routing through the approved platform puts the model call under the bank's own terms and controls, often turning a new-provider case into an approved one."
 },
 {
  "id": "r4-15",
  "domain": "IV",
  "bok": "IV.B",
  "q": "A vendor provides an impact assessment for its claims triage AI, tested on another insurer's motor claims. Your company will use it for travel claims. What is the best response?",
  "opts": [
   "Accept it, because impact assessments transfer between customers of the same product",
   "Treat it as partial evidence and assess the gaps for your claim types and affected customers",
   "Reject it, because vendor-prepared assessments can never be relied on as evidence",
   "Ask the other insurer to confirm the results and then accept the assessment as complete"
  ],
  "a": 1,
  "why": "A vendor assessment reflects its test context. Your review identifies where your use, data and affected people differ."
 },
 {
  "id": "r4-16",
  "domain": "IV",
  "bok": "IV.B",
  "q": "Which item is most often missing from a vendor's own AI impact assessment, and matters most to a deployer?",
  "opts": [
   "A description of the vendor's corporate values and AI principles",
   "The vendor's general security certifications and audit history",
   "A summary of the model's architecture and number of parameters",
   "Performance and harms in the deployer's own use case and population"
  ],
  "a": 3,
  "why": "Vendors assess their product in general. The deployer's context is what the vendor usually can't see."
 },
 {
  "id": "r4-17",
  "domain": "IV",
  "bok": "IV.B",
  "q": "A SaaS contract permits the vendor to use customer inputs \"to improve and develop the services.\" What should the deployer seek for its AI use?",
  "opts": [
   "A clear prohibition on training or fine-tuning models with its data without written consent",
   "A clause raising the vendor's liability cap to match the annual subscription fee paid",
   "A commitment that service improvements will be delivered within each calendar year",
   "A right to receive a copy of every model the vendor develops during the contract term"
  ],
  "a": 0,
  "why": "\"Improve and develop\" can include model training. Narrowing it in writing is a core AI contract protection."
 },
 {
  "id": "r4-18",
  "domain": "IV",
  "bok": "IV.B",
  "q": "A vendor's contract is silent on changes to the AI models it uses. Which clause best protects the deployer?",
  "opts": [
   "Advance written notice of any model or provider change, with a right to object or exit",
   "A right to visit the vendor's offices once a year to review its development roadmap",
   "A requirement that the vendor use only the latest model version available at any time",
   "A clause fixing the subscription price for the length of the initial contract term"
  ],
  "a": 0,
  "why": "Change notice turns a silent model change into a reviewed one and gives the deployer a remedy."
 },
 {
  "id": "r4-19",
  "domain": "IV",
  "bok": "IV.B",
  "q": "A vendor describes its AI as \"proprietary,\" but its sub-processor list includes a large model provider. What should the assessor conclude?",
  "opts": [
   "The vendor's description is false, so the relationship should be ended immediately",
   "The listed provider is only used for hosting, so the AI is entirely the vendor's own",
   "A third-party model likely sits in the supply chain, so the vendor should name it and its role",
   "Sub-processor lists are out of scope for AI reviews, so the entry can be safely disregarded here"
  ],
  "a": 2,
  "why": "\"Proprietary\" can wrap a third-party foundation model. A sub-processor entry is a lead that calls for a named answer."
 },
 {
  "id": "r4-20",
  "domain": "IV",
  "bok": "IV.B",
  "q": "A vendor processing patient records declines to identify its foundation model provider, even under a non-disclosure agreement. What is the most appropriate outcome?",
  "opts": [
   "Approve, provided the vendor holds a security certification",
   "Withhold approval until the provider is disclosed",
   "Approve, with a plan to revisit the question at renewal",
   "Accept the vendor's description of the AI as proprietary"
  ],
  "a": 1,
  "why": "With sensitive data, the model provider must be known. Disclosure under NDA is acceptable; no disclosure is not."
 },
 {
  "id": "r4-21",
  "domain": "IV",
  "bok": "IV.B",
  "q": "Why does an AI vendor's list of sub-processors matter to a deployer's privacy assessment?",
  "opts": [
   "It shows which vendor staff hold administrator access to the deployer's account and data",
   "It shows every other party, such as a model provider, that may receive and keep the deployer's data",
   "It shows the vendor's main competitors, which helps the deployer negotiate on price",
   "It shows which regulators have audited the vendor, which removes the need for further review"
  ],
  "a": 1,
  "why": "Each AI sub-processor is a recipient of data with its own retention and terms. The list maps the data flow."
 },
 {
  "id": "r4-22",
  "domain": "IV",
  "bok": "IV.B",
  "q": "A company plans to build and deploy its own proprietary model rather than buy one. Which statement best describes the governance consequence?",
  "opts": [
   "It avoids third-party risk entirely, so its AI governance obligations become much lighter",
   "It must license the model to at least one outside party to qualify as proprietary",
   "It gains control but takes on the developer's duties and liability, with no vendor to share them",
   "It can rely on the base model provider's documentation for all of its testing duties"
  ],
  "a": 2,
  "why": "Deploying your own proprietary model brings greater obligations and liability: documentation, testing, monitoring and incident handling are all yours."
 },
 {
  "id": "r4-23",
  "domain": "IV",
  "bok": "IV.B",
  "q": "A company fine-tunes an open-weight model for internal use. Which licensing point should legal review first?",
  "opts": [
   "The model licence's use restrictions, attribution and acceptable-use terms",
   "Whether the model's publisher offers a paid support contract for the model",
   "Whether the model is the most downloaded option in its size category",
   "Whether the publisher will list the company as a reference customer"
  ],
  "a": 0,
  "why": "Open-weight licences can restrict uses and impose acceptable-use policies that bind the company."
 },
 {
  "id": "r4-24",
  "domain": "IV",
  "bok": "IV.B",
  "q": "A vendor's questionnaire answer to \"Is company data sent to third-party model providers?\" reads: \"All data is processed securely.\" How should the assessor record it?",
  "opts": [
   "As a satisfactory answer, since it confirms the vendor applies security to all processing",
   "As a refusal to answer, which should end the review and disqualify the vendor",
   "As a strong answer, provided the vendor also holds a recognized security certification",
   "As a weak answer: record it as given, mark it, and follow up for named recipients and data types"
  ],
  "a": 3,
  "why": "A reassurance isn't a fact. The question asks who receives which data; the answer doesn't say."
 },
 {
  "id": "r4-25",
  "domain": "IV",
  "bok": "IV.B",
  "q": "Under the EU AI Act, what must providers of general-purpose AI models make available to providers who integrate those models into AI systems?",
  "opts": [
   "A copy of the full training dataset, so integrators can verify and audit every one of the model's sources",
   "A warranty that the model will not produce errors in any downstream use",
   "A list of all other integrators so that they can share their testing results",
   "Information and documentation that helps integrators understand the model and meet their duties"
  ],
  "a": 3,
  "why": "Article 53(1)(b) requires documentation for downstream integrators. Training data copies and error-free warranties aren't required."
 },
 {
  "id": "r4-26",
  "domain": "IV",
  "bok": "IV.B",
  "q": "During contract negotiation for an AI document tool, which term best addresses the risk that outputs infringe a third party's intellectual property?",
  "opts": [
   "An indemnity covering IP claims arising from outputs, with a liability cap that doesn't exclude it",
   "A clause requiring the deployer to review every output for possible infringement before it leaves the company",
   "A clause stating that the vendor owns all outputs the tool produces for the deployer",
   "A warranty that the vendor's staff have completed training on copyright law"
  ],
  "a": 0,
  "why": "IP risk from outputs is allocated by indemnity and liability terms. A cap that excludes AI claims empties the protection."
 },
 {
  "id": "r4-27",
  "domain": "IV",
  "bok": "IV.B",
  "q": "A third-party risk team wants to answer quickly which applications send customer data to external model providers. What best supports this?",
  "opts": [
   "A shared folder of vendor questionnaire replies, organized by the date on which each one was received",
   "An annual survey of business owners asking which of their tools use any AI",
   "A list of approved vendors with the contract value and renewal date of each",
   "An AI dependency inventory linking each application to its providers, models and data sent"
  ],
  "a": 3,
  "why": "An inventory turns scattered disclosures into a searchable view of what AI the company has indirectly authorized."
 },
 {
  "id": "r4-28",
  "domain": "IV",
  "bok": "IV.B",
  "q": "A vendor's impact assessment is two years old and describes a model the vendor has since replaced. What should the deployer do?",
  "opts": [
   "Accept it, since impact assessments remain valid for the product's whole life",
   "Accept it, provided the vendor confirms the new model is more accurate",
   "Reject the vendor, since any assessment over a year old is disqualifying",
   "Request a current assessment or evidence covering the model now in production"
  ],
  "a": 3,
  "why": "An assessment describes a specific system at a specific time. After a model change, it no longer describes what is deployed."
 },
 {
  "id": "r4-29",
  "domain": "IV",
  "bok": "IV.C",
  "q": "An approved HR application adds an AI feature that drafts responses to employee grievances. No new purchase request is raised. What should happen?",
  "opts": [
   "Treat the new AI feature as a trigger for proportionate reassessment of the affected layers",
   "Nothing, because the application as a whole was approved before the new feature was added to it",
   "A full re-procurement of the application, as for any new vendor",
   "A note in the contract file, to be reviewed at the next renewal"
  ],
  "a": 0,
  "why": "A new AI feature is a change trigger. The review is proportionate to what changed, not a restart."
 },
 {
  "id": "r4-30",
  "domain": "IV",
  "bok": "IV.C",
  "q": "A vendor announces it is being acquired by a larger firm and will rebrand next quarter. Why is this a reassessment trigger?",
  "opts": [
   "Acquisitions automatically void all existing AI approvals and vendor contracts under most AI laws in force today",
   "Contracts, roadmaps, model choices and accountability may change, and documentation may be outdated",
   "The new owner must re-register every AI system with each national regulator",
   "Rebranded products cannot legally use the same model as the original product"
  ],
  "a": 1,
  "why": "Ownership changes can shift terms, providers and priorities. Documentation may no longer describe the current architecture."
 },
 {
  "id": "r4-31",
  "domain": "IV",
  "bok": "IV.C",
  "q": "A customer-service AI's responses change tone overnight. The vendor sent no notice. Which control is designed to detect this kind of change?",
  "opts": [
   "A contractual clause requiring notice before any change to the model",
   "An approval policy that applies only to new application requests",
   "An annual satisfaction survey sent to the customer-service team",
   "Monitoring of outputs and vendor signals, backed by periodic re-attestation"
  ],
  "a": 3,
  "why": "Notice is preventive and was missed. Output monitoring and re-attestation are the detective controls that catch silent changes."
 },
 {
  "id": "r4-32",
  "domain": "IV",
  "bok": "IV.C",
  "q": "A vendor adds an MCP connection giving its assistant write access to the company's ticketing system through one shared service account. What is the best condition for approval?",
  "opts": [
   "A vendor promise that the assistant will only write tickets when users ask it to",
   "Per-user permissions with the narrowest scope needed, and a company-held off switch",
   "A monthly report from the vendor summarizing tickets written by the assistant",
   "A training session reminding staff that the assistant can now write tickets"
  ],
  "a": 1,
  "why": "Least privilege, traceable identity and an off switch limit what an error or injection can do. Promises and reports don't."
 },
 {
  "id": "r4-33",
  "domain": "IV",
  "bok": "IV.C",
  "q": "An MCP server accepts tokens issued for another service and forwards them unchanged to a downstream API. What is the main problem?",
  "opts": [
   "It slows every request, because the downstream API then has to decrypt each forwarded token twice",
   "It exposes the model's weights to the downstream API with every request",
   "It breaks audit trails and can bypass security controls tied to the token's audience",
   "It prevents the assistant from using more than one tool in a session"
  ],
  "a": 2,
  "why": "Token passthrough is forbidden in the MCP authorization specification: it confuses who acted and skips controls."
 },
 {
  "id": "r4-34",
  "domain": "IV",
  "bok": "IV.C",
  "q": "A marketing team starts using an approved meeting-summary AI to profile customers' buying intent from sales calls. What is this, and what should follow?",
  "opts": [
   "Normal use; the tool was approved for summaries and profiling is a summary",
   "A security incident; report it to the regulator and suspend the tool at once",
   "A secondary use; assess the new purpose and affected people before relying on it",
   "A licence breach; ask the vendor whether profiling costs extra before continuing"
  ],
  "a": 2,
  "why": "A new purpose with new affected people falls outside the original assessment. It should come back through review."
 },
 {
  "id": "r4-35",
  "domain": "IV",
  "bok": "IV.C",
  "q": "Which control best reduces the chance of an AI tool's outputs being used for purposes it wasn't assessed for?",
  "opts": [
   "A higher subscription tier that unlocks additional features and usage analytics for the most advanced users",
   "A written intended-use statement naming out-of-scope uses, with output labels and usage review",
   "A rule that only senior staff may use the tool, regardless of their role",
   "A requirement that all outputs be deleted at the end of each working day"
  ],
  "a": 1,
  "why": "Naming out-of-scope uses in advance, labelling outputs and reviewing usage make secondary use visible early."
 },
 {
  "id": "r4-36",
  "domain": "IV",
  "bok": "IV.C",
  "q": "A new law in one country restricts an AI feature a multinational uses. The feature is lawful and performing well elsewhere. What is the most proportionate action?",
  "opts": [
   "Deactivate the feature globally until every country's law is reviewed",
   "Continue using it everywhere until a regulator raises the issue directly",
   "Localize: disable the feature in that country while keeping it elsewhere",
   "Ask the vendor to confirm the law doesn't apply to its customers"
  ],
  "a": 2,
  "why": "Localizing restricts the system to where it is lawful, which is what the Body of Knowledge's 'deactivate or localize' control is for."
 },
 {
  "id": "r4-37",
  "domain": "IV",
  "bok": "IV.C",
  "q": "Under NIST AI RMF 1.0, MANAGE 2.4, what should be in place for AI systems whose outcomes are inconsistent with intended use?",
  "opts": [
   "An annual board report on the system's accuracy and customer satisfaction",
   "A public register listing every AI system the organization has deployed, with its vendor",
   "Mechanisms and assigned responsibilities to supersede, disengage or deactivate them",
   "A requirement to retrain the system each quarter on the most recent data"
  ],
  "a": 2,
  "why": "MANAGE 2.4 calls for mechanisms, with responsibilities assigned and understood, to supersede, disengage or deactivate AI systems."
 },
 {
  "id": "r4-38",
  "domain": "IV",
  "bok": "IV.C",
  "q": "A deployer of a high-risk AI system in the EU has reason to believe its use could present a risk. Under Article 26 of the EU AI Act, what must it do?",
  "opts": [
   "Inform the provider or distributor and the market surveillance authority, and suspend use",
   "Continue use under closer human supervision, and record the concern in the system's own logs",
   "Retrain the system on its own data and resume use once outputs improve",
   "Notify all affected individuals within 72 hours and continue use meanwhile"
  ],
  "a": 0,
  "why": "Article 26(5) pairs prompt notification with suspension of use. Retraining could itself be a substantial modification."
 },
 {
  "id": "r4-39",
  "domain": "IV",
  "bok": "IV.C",
  "q": "A bank's chatbot answers customer questions. Under Article 50 of the EU AI Act, which applies from 2 August 2026, what transparency duty is most relevant to the chatbot's design?",
  "opts": [
   "Every chatbot answer must be reviewed by a person before it is shown to the customer",
   "Each answer must include a citation to the bank's terms and conditions",
   "People must be told they are interacting with an AI system unless that is obvious",
   "Customers must consent in writing before any conversation can start"
  ],
  "a": 2,
  "why": "Article 50(1) requires systems that interact directly with people to be designed so they are informed they are dealing with AI, unless obvious."
 },
 {
  "id": "r4-40",
  "domain": "IV",
  "bok": "IV.C",
  "q": "A company's website says \"every application is reviewed by a person,\" but staff now approve most AI recommendations without reading the file. What is the main risk?",
  "opts": [
   "A breach of the vendor's licence, which limits how the tool's outputs may be described publicly",
   "A data retention problem, since reviewed files must be kept for longer",
   "A misleading statement about AI use, creating consumer-protection and trust exposure",
   "A security risk, since the website reveals which AI vendor is being used"
  ],
  "a": 2,
  "why": "External statements about AI use must be accurate. Overstating human review is a misleading claim."
 },
 {
  "id": "r4-41",
  "domain": "IV",
  "bok": "IV.C",
  "q": "After an AI tool wrongly declined several customer requests, what should the incident communication plan ensure?",
  "opts": [
   "Affected customers and relevant parties are told what happened and how it is being fixed, per a set process",
   "Only the vendor is told, since the tool is the vendor's product and responsibility",
   "Nothing is said externally until the root cause has been fully proven by an independent audit of the tool",
   "A general press release is issued, without contacting the customers who were affected"
  ],
  "a": 0,
  "why": "NIST AI RMF MANAGE 4.3 expects incidents to be communicated to relevant AI actors, including affected communities, through a documented process."
 }
]);
