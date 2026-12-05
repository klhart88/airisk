/* Program constants for plan v0.5. Loaded first; content/*.js files then fill in each unit. */
window.PROGRAM = {
  title: "AI Risk, Governance & Audit Readiness",
  version: "Plan v0.5 · App V1 (rebuilt on the AI Fluency engine)",
  build: "2026-12-05a",

  parts: [
    { id: "A", name: "Foundations of AI governance", end: "m03" },
    { id: "B", name: "Laws, standards and frameworks", end: "m07" },
    { id: "C", name: "Governing AI development", end: "m10" },
    { id: "D", name: "Governing deployment and use", end: "m12" },
    { id: "E", name: "Assure and communicate", end: "m14a" }
  ],

  levels: [
    { n: 0, name: "Not started", short: "—" },
    { n: 1, name: "Aware", short: "L1", desc: "Knows the term and what it means." },
    { n: 2, name: "Conversant", short: "L2", desc: "Explains why, and tells look-alikes apart." },
    { n: 3, name: "Applied", short: "L3", desc: "Picks the right move in a realistic scenario." }
  ],

  /* AIGP Body of Knowledge v2.1 (effective 2 Feb 2026): min-max exam questions per domain. */
  bok: [
    { id: "I", name: "Foundations of AI governance", min: 16, max: 20, comps: { "I.A": "What AI is and why it needs governance", "I.B": "Organizational expectations and roles", "I.C": "Policies across the life cycle, including third-party risk" } },
    { id: "II", name: "Laws, standards and frameworks", min: 19, max: 23, comps: { "II.A": "Privacy law applied to AI", "II.B": "Other existing laws", "II.C": "AI-specific laws", "II.D": "OECD, NIST AI RMF, ISO/IEC standards" } },
    { id: "III", name: "Governing AI development", min: 21, max: 25, comps: { "III.A": "Design, build and impact assessments", "III.B": "Training and testing data, lineage and provenance", "III.C": "Release, monitoring, incidents and disclosures" } },
    { id: "IV", name: "Governing deployment and use", min: 21, max: 25, comps: { "IV.A": "Deployment decision, model types and options", "IV.B": "Impact assessments, vendor terms, proprietary models", "IV.C": "Monitoring, secondary uses, external communication, deactivation" } }
  ],
  readinessTarget: 0.75,
  setSize: 25,

  /* Company concern patterns, worded generically for app content (plan v0.5, Section 10.3). */
  concerns: {
    C1: "Applications not marketed as AI can still contain AI",
    C2: "Approving an application is not approving its AI",
    C3: "A vendor's AI provider may sit outside the approved AI platform",
    C4: "Undisclosed model supply chain behind \"proprietary\" AI",
    C5: "Silent model or provider changes",
    C6: "Changes to an existing application should trigger reassessment",
    C7: "Integrations and tool access decide what the AI can reach and do",
    C8: "Sensitive data sent to, kept by or used to train third-party models",
    C9: "No enterprise view of the AI the company has indirectly authorized"
  },

  /* Competencies (plan v0.5, Section 9.4). */
  competencies: [
    { id: "arch", name: "AI architecture and exposure", units: ["m01", "m08"], art: "Artifact 1" },
    { id: "dep", name: "AI technology dependency assessment", units: ["m09", "m11a", "m11b"], art: "Artifact 6, Appendix A" },
    { id: "law", name: "Laws and regulatory awareness", units: ["m04", "m05", "m06"], art: "Artifacts 2 and 3" },
    { id: "std", name: "NIST AI RMF and standards application", units: ["m07"], art: "Artifact 3 crosswalk" },
    { id: "risk", name: "Risk identification and classification", units: ["m02", "m05"], art: "Artifact 2" },
    { id: "gov", name: "Governance and control mapping", units: ["m03", "m10", "m12"], art: "Artifact 3" },
    { id: "aud", name: "Audit evidence evaluation", units: ["m13"], art: "Artifact 4" },
    { id: "com", name: "Executive risk communication", units: ["m14b"], art: "Artifact 5" }
  ],

  /* The 16 units. Content files add primer, scene, keyQs, quiz, build and terms to each. */
  units: [
    { id: "m01", code: "M1", part: "A", title: "AI architecture and hidden AI exposure", bok: ["I.A", "IV.A"], concerns: ["C1", "C7"] },
    { id: "m02", code: "M2", part: "A", title: "AI risks, harms and responsible AI principles", bok: ["I.A"], concerns: ["C1", "C8"] },
    { id: "m03", code: "M3", part: "A", title: "Governance operating model, roles and policies", bok: ["I.B", "I.C"], concerns: ["C2", "C3"] },
    { id: "m04", code: "M4", part: "B", title: "Privacy law applied to AI", bok: ["II.A"], concerns: ["C8"] },
    { id: "m05", code: "M5", part: "B", title: "Other existing laws applied to AI", bok: ["II.B"], concerns: [] },
    { id: "m06", code: "M6", part: "B", title: "AI-specific laws", bok: ["II.C"], concerns: ["C8"] },
    { id: "m07", code: "M7", part: "B", title: "Standards and frameworks", bok: ["II.D"], concerns: ["C2", "C4"] },
    { id: "m08", code: "M8", part: "C", title: "Design, build and impact assessments", bok: ["III.A"], concerns: ["C1"] },
    { id: "m09", code: "M9", part: "C", title: "Data governance for training and testing", bok: ["III.B"], concerns: ["C4", "C8", "C9"] },
    { id: "m10", code: "M10", part: "C", title: "Release readiness, monitoring and incidents", bok: ["III.C"], concerns: ["C5", "C6"] },
    { id: "m11a", code: "M11a", part: "D", title: "The deployment decision", bok: ["IV.A"], concerns: ["C2", "C3"] },
    { id: "m11b", code: "M11b", part: "D", title: "Assessing the vendor", bok: ["I.C", "IV.B"], concerns: ["C2", "C4", "C9"] },
    { id: "m12", code: "M12", part: "D", title: "Governing use", bok: ["IV.C"], concerns: ["C5", "C6", "C7"] },
    { id: "m13", code: "M13", part: "E", title: "Audit readiness and evidence", bok: ["III.C", "IV.C"], concerns: ["C4", "C5", "C6"] },
    { id: "m14a", code: "M14a", part: "E", title: "Capstone assessment", bok: ["I.A", "II.D", "III.C", "IV.B"], concerns: ["C1", "C2", "C3", "C4", "C5", "C6", "C7", "C8", "C9"] },
    { id: "m14b", code: "M14b", part: "E", title: "Executive reporting", bok: ["I.B", "IV.C"], concerns: [] }
  ]
};
/* Content files register a unit's full content here, keyed by unit id. */
window.UNIT_CONTENT = {};
window.READINESS = [];
