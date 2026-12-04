/* Portfolio artifact specifications (plan v0.5, Section 8).
   kind "doc": named sections of fields, one copy per subject (DocAssist, and the AI Risk app for Artifact 1).
   kind "rows": a table; each unit's Build step adds rows tagged with that unit. */
window.ARTIFACTS = {
  a1: {
    n: 1, title: "AI Application Intake & Exposure Map", kind: "doc", format: "Word", user: "Assessor, business owner",
    subjects: { docassist: "DocAssist", airisk: "AI Risk app (worked example)" },
    sections: [
      { id: "app", h: "Layer 1 · Application / AI capability", fields: [
        ["purpose_owner", "Purpose and business owner"], ["users_use", "Users and intended use"],
        ["ai_capabilities", "AI capabilities, including embedded or background AI"], ["decisions", "Decisions or actions influenced"]] },
      { id: "model", h: "Layer 2 · Model / provider", fields: [
        ["providers", "Provider(s)"], ["model_version", "Model family and version"], ["hosting", "Hosted by vendor or reached through an external API"],
        ["deployment_option", "Deployment option"], ["routing", "Dynamic routing between models"], ["subprocessors", "Downstream AI sub-processors"],
        ["provider_status", "Approved-provider status (Appendix B scenario A, B or C)"]] },
      { id: "data", h: "Layer 3 · Data grounding and retrieval", fields: [
        ["sources_grounding", "Data sources and grounding"], ["transmitted", "What is transmitted to model providers"],
        ["lawful_basis", "Lawful basis and purpose limitation"], ["sensitive_categories", "Sensitive data categories"],
        ["retention", "Storage and retention"], ["training_use", "Use for training or fine-tuning"], ["flows", "Data flows"]] },
      { id: "integ", h: "Layer 4 · Integration / MCP / tool access", fields: [
        ["integrations_mcp", "APIs, integrations and MCP servers"], ["permissions", "Permissions"], ["agents_autonomy", "Agents and autonomy"],
        ["oversight", "Human oversight"], ["downstream", "Downstream systems and consequential actions"]] },
      { id: "impact", h: "AI impact assessment", fields: [
        ["intended_use", "Intended use"], ["affected", "Affected people"], ["misuse", "Foreseeable misuse"],
        ["harms", "Harms and their likelihood"], ["mitigations", "Mitigations"], ["signoff", "Sign-off"]] },
      { id: "change", h: "Change trigger", fields: [["trigger", "New application, new AI feature, new MCP/integration, or provider/model change"]] }
    ]
  },
  a2: {
    n: 2, title: "AI Risk Classification Matrix", kind: "rows", format: "Excel", user: "Assessor",
    columns: [["rid", "Risk ID"], ["category", "Category"], ["layer", "Assessment layer (1–4)"], ["description", "Risk description"],
      ["impact", "Business impact"], ["likelihood", "Likelihood (1–5)"], ["severity", "Impact (1–5)"], ["inherent", "Inherent risk"],
      ["controls", "Existing controls"], ["residual", "Residual risk"], ["treatment", "Treatment recommendation"], ["owner", "Assigned owner"]]
  },
  a3: {
    n: 3, title: "AI Governance & Control Framework", kind: "rows", format: "Excel", user: "Governance, Risk",
    columns: [["principle", "Governance principle"], ["risk", "Risk addressed"], ["control", "Expected control"], ["owner", "Control owner"],
      ["ctype", "Preventive, detective or corrective"], ["reference", "Framework or legal reference"], ["monitoring", "Monitoring and escalation expectations"]]
  },
  a4: {
    n: 4, title: "AI Control Assessment & Evidence Register", kind: "rows", format: "Excel", user: "Assessor, Audit",
    columns: [["control", "Control objective and activity (from Artifact 3)"], ["ev_requested", "Evidence requested"], ["ev_received", "Evidence received"],
      ["reliability", "Evidence reliability"], ["testing", "Testing performed"], ["design", "Design assessment"], ["operating", "Operating effectiveness"],
      ["gaps", "Identified gaps"], ["remediation", "Remediation recommendation"]]
  },
  a5: {
    n: 5, title: "Executive AI Risk Assessment Report", kind: "doc", format: "Word", user: "Leadership, approvers",
    subjects: { docassist: "DocAssist" },
    sections: [
      { id: "report", h: "Report", fields: [
        ["exec_summary", "Executive summary"], ["overview", "Application overview and scope"], ["architecture", "AI architecture and exposure by layer"],
        ["dependencies", "AI technology dependencies and ecosystem fit"], ["findings", "Risk classifications and findings"],
        ["governance", "Governance and control observations"], ["regulatory", "Regulatory considerations"], ["residual", "Residual risk"],
        ["remediation", "Remediation recommendations and owners"], ["decision", "Management decisions and approval"], ["monitoring", "Ongoing monitoring expectations"]] }
    ]
  },
  a6: {
    n: 6, title: "AI Dependency & Model Inventory", kind: "rows", format: "Excel", user: "Governance, TPRM",
    columns: [["application", "Application"], ["app_type", "Application type"], ["capability", "Primary capability"], ["classification", "AI classification"],
      ["ownership", "Model ownership"], ["provider", "Foundation model provider"], ["model_version", "Model / version"], ["provider_status", "Approved-provider status"],
      ["grounding", "Data grounding"], ["training_sources", "Training-data sources"], ["lineage", "Data lineage and provenance evidence"],
      ["customer_training", "Customer data used for training or fine-tuning"], ["sensitive_sent", "Sensitive data sent to provider"], ["integrations", "Integrations / MCP"],
      ["business_area", "Business area"], ["transparency", "Model transparency"], ["change_notice", "Change notification commitment"], ["last_verified", "Last verified"]]
  },
  qa: {
    n: "A", title: "Vendor AI technology disclosure questionnaire (Appendix A)", kind: "doc", format: "Word", user: "Assessor, vendor",
    subjects: { docassist: "DocAssist vendor" },
    sections: [
      { id: "q", h: "Questions (1–7 mandatory when sensitive data is processed)", fields: [
        ["q1", "1 Model provider: which foundation models and LLMs power the application today?"],
        ["q2", "2 Third-party models: are any models provided by OpenAI, Anthropic, Google, Microsoft or other third parties?"],
        ["q3", "3 Hosting: are models hosted in the vendor's environment or reached through external APIs?"],
        ["q4", "4 Routing: does the application route requests dynamically between different models?"],
        ["q5", "5 Data transmission: is company data transmitted to third-party model providers? Which data?"],
        ["q6", "6 Training use: are customer inputs or outputs used for model training or fine-tuning?"],
        ["q7", "7 Change notification: will the vendor notify the company when underlying models or providers change?"],
        ["q8", "8 Model identification: what model family and version is deployed?"],
        ["q9", "9 Retention: how long are inputs and outputs retained, and where?"],
        ["q10", "10 Grounding: what internal or external sources can the model access?"],
        ["q11", "11 Security: how are identity, permissions and sensitive data protected?"],
        ["q12", "12 Governance: can the company audit, monitor and restrict AI functionality?"],
        ["q13", "13 Sub-processors: which additional AI service providers are involved in processing?"],
        ["q14", "14 Integrations: which MCP servers, APIs or agents are used, and what can they access or execute?"]] }
    ]
  }
};
